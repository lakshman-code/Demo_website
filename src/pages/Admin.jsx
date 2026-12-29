import { useState, useEffect } from 'react';
import { Shield, LogOut, Trash2, Plus, RefreshCw } from 'lucide-react';
import SEO from '../components/SEO';
import { api } from '../lib/api';
import { PRODUCT_CATEGORIES } from '../data/products';

const STATUS_OPTIONS = ['New', 'In Review', 'Quoted', 'Closed'];

export default function Admin() {
  const [token, setToken] = useState(() => localStorage.getItem('dakshesh_admin_token') || '');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [tab, setTab] = useState('enquiries');

  const [enquiries, setEnquiries] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  const [newProduct, setNewProduct] = useState({
    name: '',
    category: 'Fresh Vegetables',
    description: '',
    image: '',
  });

  const loadData = async (activeToken = token) => {
    if (!activeToken) return;
    setLoading(true);
    try {
      const [enqData, prodData] = await Promise.all([
        api.getEnquiries(activeToken),
        api.getProducts(),
      ]);
      setEnquiries(enqData);
      setProducts(prodData);
    } catch (err) {
      if (String(err.message).includes('401')) {
        handleLogout();
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) loadData(token);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    try {
      const res = await api.adminLogin(username, password);
      localStorage.setItem('dakshesh_admin_token', res.access_token);
      setToken(res.access_token);
    } catch (err) {
      setAuthError(err.message || 'Invalid credentials');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('dakshesh_admin_token');
    setToken('');
    setEnquiries([]);
  };

  const handleStatusChange = async (id, status) => {
    try {
      await api.updateEnquiryStatus(id, status, token);
      setEnquiries((prev) => prev.map((e) => (e.id === id ? { ...e, status } : e)));
    } catch (err) {
      alert(err.message);
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    if (!newProduct.name || !newProduct.description) return;
    try {
      const created = await api.createProduct(newProduct, token);
      setProducts((prev) => [...prev, created]);
      setNewProduct({ name: '', category: 'Fresh Vegetables', description: '', image: '' });
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Remove this product from the catalogue?')) return;
    try {
      await api.deleteProduct(id, token);
      setProducts((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      alert(err.message);
    }
  };

  if (!token) {
    return (
      <>
        <SEO title="Admin Portal" description="Admin dashboard login" />
        <section className="flex min-h-[70vh] items-center justify-center bg-cream px-4 py-16">
          <form
            onSubmit={handleLogin}
            className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 shadow-card"
          >
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest text-harvest">
                <Shield className="h-6 w-6" />
              </div>
              <div>
                <h1 className="font-heading text-xl font-bold text-forest">Admin Dashboard</h1>
                <p className="text-xs text-body/75">Manage products &amp; B2B enquiries</p>
              </div>
            </div>

            {authError && (
              <div className="mb-4 rounded-lg bg-red-50 p-3 text-xs text-red-700 border border-red-200">
                {authError}
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-forest">Username</label>
                <input
                  type="text"
                  className="input-field"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-forest">Password</label>
                <input
                  type="password"
                  className="input-field"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="btn-primary w-full">
                Sign In
              </button>
            </div>
          </form>
        </section>
      </>
    );
  }

  return (
    <>
      <SEO title="Admin Dashboard" description="Manage products and business enquiries" />
      <section className="min-h-[75vh] bg-cream py-10">
        <div className="section-container">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="font-heading text-2xl font-bold text-forest">
                Dakshesh Agrosciences – Admin Portal
              </h1>
              <p className="text-sm text-body/80">
                Manage incoming B2B enquiries and product catalogue entries.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => loadData(token)}
                className="btn-secondary py-2 px-4 text-xs"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
                Refresh
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-white px-4 py-2 text-xs font-semibold text-red-600 hover:bg-red-50"
              >
                <LogOut className="h-3.5 w-3.5" />
                Logout
              </button>
            </div>
          </div>

          <div className="mb-6 flex gap-2">
            <button
              type="button"
              onClick={() => setTab('enquiries')}
              className={`rounded-lg px-4 py-2 text-sm font-semibold ${
                tab === 'enquiries' ? 'bg-forest text-white' : 'bg-white text-forest'
              }`}
            >
              Enquiries ({enquiries.length})
            </button>
            <button
              type="button"
              onClick={() => setTab('products')}
              className={`rounded-lg px-4 py-2 text-sm font-semibold ${
                tab === 'products' ? 'bg-forest text-white' : 'bg-white text-forest'
              }`}
            >
              Products ({products.length})
            </button>
          </div>

          {tab === 'enquiries' ? (
            <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-card">
              <table className="w-full text-left text-sm">
                <thead className="bg-cream text-xs uppercase text-forest">
                  <tr>
                    <th className="px-4 py-3">Company / Contact</th>
                    <th className="px-4 py-3">Country / Port</th>
                    <th className="px-4 py-3">Products</th>
                    <th className="px-4 py-3">Qty / Freq</th>
                    <th className="px-4 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {enquiries.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-4 py-10 text-center text-body/70">
                        No enquiries submitted yet.
                      </td>
                    </tr>
                  ) : (
                    enquiries.map((enq) => (
                      <tr key={enq.id} className="hover:bg-cream/40">
                        <td className="px-4 py-3">
                          <p className="font-semibold text-forest">{enq.company_name}</p>
                          <p className="text-xs text-body/80">{enq.contact_person}</p>
                          <p className="text-xs text-body/70">{enq.email}</p>
                          <p className="text-xs text-body/70">{enq.whatsapp_number}</p>
                        </td>
                        <td className="px-4 py-3">
                          <p className="font-medium">{enq.country}</p>
                          <p className="text-xs text-body/75">Port: {enq.destination_port}</p>
                        </td>
                        <td className="px-4 py-3 max-w-xs">
                          <div className="flex flex-wrap gap-1">
                            {(enq.products_required || []).map((p) => (
                              <span
                                key={p}
                                className="rounded bg-cream px-2 py-0.5 text-[11px] font-medium text-forest"
                              >
                                {p}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <p className="font-medium">{enq.required_quantity}</p>
                          <p className="text-xs text-body/75">{enq.purchase_frequency}</p>
                        </td>
                        <td className="px-4 py-3">
                          <select
                            value={enq.status}
                            onChange={(e) => handleStatusChange(enq.id, e.target.value)}
                            className="rounded-lg border border-gray-300 bg-white px-2.5 py-1.5 text-xs font-medium text-forest"
                          >
                            {STATUS_OPTIONS.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="space-y-6">
              <form
                onSubmit={handleAddProduct}
                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-card"
              >
                <h2 className="font-heading text-lg font-bold text-forest mb-4">Add New Product</h2>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <input
                    type="text"
                    placeholder="Product Name"
                    className="input-field"
                    value={newProduct.name}
                    onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                    required
                  />
                  <select
                    className="input-field"
                    value={newProduct.category}
                    onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                  >
                    {PRODUCT_CATEGORIES.filter((c) => c !== 'All').map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  <input
                    type="url"
                    placeholder="Image URL (optional)"
                    className="input-field"
                    value={newProduct.image}
                    onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
                  />
                  <button type="submit" className="btn-primary">
                    <Plus className="h-4 w-4" />
                    Add Product
                  </button>
                </div>
                <textarea
                  rows={2}
                  placeholder="Product Description"
                  className="input-field mt-4"
                  value={newProduct.description}
                  onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                  required
                />
              </form>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {products.map((prod) => (
                  <div
                    key={prod.id}
                    className="flex items-start justify-between gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm"
                  >
                    <div>
                      <span className="text-[11px] font-semibold text-leaf">{prod.category}</span>
                      <h3 className="font-heading text-sm font-bold text-forest">{prod.name}</h3>
                      <p className="mt-1 text-xs text-body/80 line-clamp-2">{prod.description}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteProduct(prod.id)}
                      className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                      title="Delete product"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
