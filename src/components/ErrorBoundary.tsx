import { tr } from '../i18n';
import { Component, type ReactNode, type ErrorInfo } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, error: null };

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('ErrorBoundary caught:', error, info);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback;
      return (
        <div style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#0a0a0f',
          color: '#e8e8f0',
          fontFamily: 'Inter, sans-serif',
          gap: '1.5rem',
          padding: '2rem',
          textAlign: 'center',
        }}>
          <AlertTriangle size={48} color="#ef4444" />
          <h2 style={{ fontSize: '1.5rem', fontWeight: 600 }}>{tr("Что-то пошло не так")}</h2>
          <p style={{ color: '#8888a8', maxWidth: 400 }}>
            {this.state.error?.message || tr("Произошла непредвиденная ошибка")}
          </p>
          <button
            onClick={this.handleReset}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.75rem 1.5rem',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              borderRadius: '10px',
              color: 'white',
              fontWeight: 500,
              border: 'none',
              cursor: 'pointer',
              fontSize: '1rem',
            }}
          >
            <RefreshCw size={18} />{tr("Попробовать снова")}</button>
        </div>
      );
    }
    return this.props.children;
  }
}
