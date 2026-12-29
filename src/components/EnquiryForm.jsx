import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle2, AlertCircle, Loader2, Send } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ENQUIRY_PRODUCT_OPTIONS, PURCHASE_FREQUENCIES } from '../data/products';
import { api } from '../lib/api';

const enquirySchema = z.object({
  companyName: z.string().trim().min(2, 'Company name is required'),
  contactPerson: z.string().trim().min(2, 'Contact person name is required'),
  country: z.string().trim().min(2, 'Country is required'),
  email: z.string().trim().email('Please enter a valid business email address'),
  whatsappNumber: z
    .string()
    .trim()
    .min(7, 'Please enter a valid WhatsApp number with country code')
    .regex(/^[+\d\s\-()]+$/, 'Use only digits, +, spaces, dashes or parentheses'),
  productsRequired: z.array(z.string()).min(1, 'Please select at least one product'),
  requiredQuantity: z.string().trim().min(1, 'Required quantity is required'),
  packagingSpecifications: z.string().trim().optional(),
  destinationPort: z.string().trim().min(2, 'Destination port is required'),
  purchaseFrequency: z.string().min(1, 'Please select an expected purchase frequency'),
  consent: z.literal(true, {
    errorMap: () => ({ message: 'You must agree to the privacy policy to submit' }),
  }),
  websiteHoneypot: z.string().max(0).optional(),
});

export default function EnquiryForm({ initialProduct = '' }) {
  const [submitState, setSubmitState] = useState({ type: 'idle', message: '' });

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      companyName: '',
      contactPerson: '',
      country: '',
      email: '',
      whatsappNumber: '',
      productsRequired: initialProduct ? [initialProduct] : [],
      requiredQuantity: '',
      packagingSpecifications: '',
      destinationPort: '',
      purchaseFrequency: 'One-time purchase',
      consent: false,
      websiteHoneypot: '',
    },
  });

  const selectedProducts = watch('productsRequired') || [];

  useEffect(() => {
    if (initialProduct && ENQUIRY_PRODUCT_OPTIONS.includes(initialProduct)) {
      setValue('productsRequired', [initialProduct], { shouldValidate: false });
    }
  }, [initialProduct, setValue]);

  const toggleProduct = (productName) => {
    const next = selectedProducts.includes(productName)
      ? selectedProducts.filter((p) => p !== productName)
      : [...selectedProducts, productName];
    setValue('productsRequired', next, { shouldValidate: true });
  };

  const onSubmit = async (values) => {
    // Silent spam trap
    if (values.websiteHoneypot) {
      setSubmitState({
        type: 'success',
        message: 'Thank you! Your business enquiry has been received.',
      });
      return;
    }

    setSubmitState({ type: 'idle', message: '' });

    try {
      await api.submitEnquiry({
        company_name: values.companyName,
        contact_person: values.contactPerson,
        country: values.country,
        email: values.email,
        whatsapp_number: values.whatsappNumber,
        products_required: values.productsRequired,
        required_quantity: values.requiredQuantity,
        packaging_specifications: values.packagingSpecifications || '',
        destination_port: values.destinationPort,
        purchase_frequency: values.purchaseFrequency,
        consent: values.consent,
        website_honeypot: values.websiteHoneypot || '',
      });

      setSubmitState({
        type: 'success',
        message:
          'Thank you for your enquiry! Our team at Dakshesh Agrosciences has received your business request and will respond promptly.',
      });
      reset();
    } catch (err) {
      setSubmitState({
        type: 'error',
        message:
          err.message ||
          'Unable to submit your enquiry right now. Please ensure the backend server is running or contact us via email/WhatsApp.',
      });
    }
  };

  return (
    <form
      id="enquiry-form"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-2xl border border-gray-200 bg-white p-6 shadow-card sm:p-8"
    >
      <div className="mb-6">
        <span className="section-eyebrow">B2B Quotation Request</span>
        <h2 className="font-heading text-2xl font-bold text-forest sm:text-3xl">
          Send Business Enquiry
        </h2>
        <p className="mt-2 text-sm text-body/80">
          All product availability, specifications, packaging and export feasibility are subject to
          buyer requirements and applicable regulations.
        </p>
      </div>

      {submitState.type === 'success' && (
        <div
          role="status"
          className="mb-6 flex items-start gap-3 rounded-xl border border-leaf/30 bg-leaf/10 p-4 text-sm text-forest"
        >
          <CheckCircle2 className="h-5 w-5 shrink-0 text-leaf mt-0.5" />
          <p>{submitState.message}</p>
        </div>
      )}

      {submitState.type === 'error' && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          <AlertCircle className="h-5 w-5 shrink-0 text-red-600 mt-0.5" />
          <p>{submitState.message}</p>
        </div>
      )}

      {/* Honeypot anti-spam field */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
        {...register('websiteHoneypot')}
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="companyName" className="mb-1.5 block text-sm font-medium text-forest">
            Company Name <span className="text-red-500">*</span>
          </label>
          <input
            id="companyName"
            type="text"
            placeholder="e.g. Global Foods Trading LLC"
            className="input-field"
            {...register('companyName')}
          />
          {errors.companyName && (
            <p className="mt-1 text-xs text-red-600">{errors.companyName.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="contactPerson" className="mb-1.5 block text-sm font-medium text-forest">
            Contact Person <span className="text-red-500">*</span>
          </label>
          <input
            id="contactPerson"
            type="text"
            placeholder="Full name"
            className="input-field"
            {...register('contactPerson')}
          />
          {errors.contactPerson && (
            <p className="mt-1 text-xs text-red-600">{errors.contactPerson.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="country" className="mb-1.5 block text-sm font-medium text-forest">
            Country <span className="text-red-500">*</span>
          </label>
          <input
            id="country"
            type="text"
            placeholder="e.g. UAE, Singapore, UK"
            className="input-field"
            {...register('country')}
          />
          {errors.country && (
            <p className="mt-1 text-xs text-red-600">{errors.country.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-forest">
            Email Address <span className="text-red-500">*</span>
          </label>
          <input
            id="email"
            type="email"
            placeholder="buyer@company.com"
            className="input-field"
            {...register('email')}
          />
          {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
        </div>

        <div>
          <label htmlFor="whatsappNumber" className="mb-1.5 block text-sm font-medium text-forest">
            WhatsApp Number <span className="text-red-500">*</span>
          </label>
          <input
            id="whatsappNumber"
            type="tel"
            placeholder="+971 50 123 4567"
            className="input-field"
            {...register('whatsappNumber')}
          />
          {errors.whatsappNumber && (
            <p className="mt-1 text-xs text-red-600">{errors.whatsappNumber.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="requiredQuantity" className="mb-1.5 block text-sm font-medium text-forest">
            Required Quantity <span className="text-red-500">*</span>
          </label>
          <input
            id="requiredQuantity"
            type="text"
            placeholder="e.g. 10 MT / 20ft Container / 500 Trays"
            className="input-field"
            {...register('requiredQuantity')}
          />
          {errors.requiredQuantity && (
            <p className="mt-1 text-xs text-red-600">{errors.requiredQuantity.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="destinationPort" className="mb-1.5 block text-sm font-medium text-forest">
            Destination Port <span className="text-red-500">*</span>
          </label>
          <input
            id="destinationPort"
            type="text"
            placeholder="e.g. Jebel Ali Port, Singapore Port"
            className="input-field"
            {...register('destinationPort')}
          />
          {errors.destinationPort && (
            <p className="mt-1 text-xs text-red-600">{errors.destinationPort.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="purchaseFrequency" className="mb-1.5 block text-sm font-medium text-forest">
            Expected Purchase Frequency <span className="text-red-500">*</span>
          </label>
          <select id="purchaseFrequency" className="input-field" {...register('purchaseFrequency')}>
            {PURCHASE_FREQUENCIES.map((freq) => (
              <option key={freq} value={freq}>
                {freq}
              </option>
            ))}
          </select>
          {errors.purchaseFrequency && (
            <p className="mt-1 text-xs text-red-600">{errors.purchaseFrequency.message}</p>
          )}
        </div>
      </div>

      {/* Multi-select Products */}
      <div className="mt-5">
        <span className="mb-2 block text-sm font-medium text-forest">
          Product Required (Select one or more) <span className="text-red-500">*</span>
        </span>
        <div className="flex flex-wrap gap-2">
          {ENQUIRY_PRODUCT_OPTIONS.map((productName) => {
            const active = selectedProducts.includes(productName);
            return (
              <button
                key={productName}
                type="button"
                onClick={() => toggleProduct(productName)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'border-forest bg-forest text-white shadow-sm'
                    : 'border-gray-200 bg-cream/60 text-body hover:border-leaf hover:text-forest'
                }`}
              >
                {productName}
              </button>
            );
          })}
        </div>
        {errors.productsRequired && (
          <p className="mt-1.5 text-xs text-red-600">{errors.productsRequired.message}</p>
        )}
      </div>

      {/* Packaging Specifications */}
      <div className="mt-5">
        <label
          htmlFor="packagingSpecifications"
          className="mb-1.5 block text-sm font-medium text-forest"
        >
          Packaging Specifications <span className="text-xs font-normal text-gray-500">(Optional)</span>
        </label>
        <textarea
          id="packagingSpecifications"
          rows={3}
          placeholder="Specify preferred carton size, mesh bags, tray grading, labeling or any custom handling instructions..."
          className="input-field"
          {...register('packagingSpecifications')}
        />
      </div>

      {/* Privacy Consent */}
      <div className="mt-5">
        <label className="flex items-start gap-2.5 text-xs leading-relaxed text-body/85 cursor-pointer">
          <input
            type="checkbox"
            className="mt-0.5 h-4 w-4 rounded border-gray-300 text-forest focus:ring-forest"
            {...register('consent')}
          />
          <span>
            I agree to the{' '}
            <Link to="/privacy-policy" className="font-semibold text-forest underline">
              Privacy Policy
            </Link>{' '}
            and consent to Dakshesh Agrosciences storing my enquiry details for responding to this
            business request.
          </span>
        </label>
        {errors.consent && <p className="mt-1 text-xs text-red-600">{errors.consent.message}</p>}
      </div>

      <div className="mt-7">
        <button type="submit" disabled={isSubmitting} className="btn-primary w-full sm:w-auto px-8 py-3.5">
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Submitting Enquiry...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              Submit Business Enquiry
            </>
          )}
        </button>
      </div>
    </form>
  );
}
