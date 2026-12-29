import { Component } from 'react';
import { Link } from 'react-router-dom';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[60vh] flex-col items-center justify-center bg-cream px-4 text-center">
          <h1 className="font-heading text-2xl font-bold text-forest">
            Something went wrong
          </h1>
          <p className="mt-2 max-w-md text-sm text-charcoal/80">
            Please refresh the page or return to the homepage.
          </p>
          <Link to="/" className="btn-primary mt-6" onClick={() => this.setState({ hasError: false })}>
            Back to Home
          </Link>
        </div>
      );
    }
    return this.props.children;
  }
}
