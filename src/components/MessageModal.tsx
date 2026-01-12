import { useState, FormEvent } from 'react';
import { Send, X, Loader2 } from 'lucide-react';

// Configuration for your Google Apps Script Web App
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzyerEdMifHNzZI16CRrzV5VzOosZGaz05p4zpRpSj2WTxWrDNCibmvQJvNkH8PXkY/exec';

interface MessageModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface FormData {
  name: string;
  email: string;
  message: string;
}

interface SubmissionState {
  isSubmitting: boolean;
  error: string | null;
  success: boolean;
}

const MessageModal = ({ isOpen, onClose }: MessageModalProps) => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    message: ''
  });
  
  const [submissionState, setSubmissionState] = useState<SubmissionState>({
    isSubmitting: false,
    error: null,
    success: false
  });

  if (!isOpen) return null;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear any errors when user starts typing
    if (submissionState.error) {
      setSubmissionState(prev => ({ ...prev, error: null }));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setSubmissionState({
        isSubmitting: false,
        error: 'Please fill in all fields',
        success: false
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setSubmissionState({
        isSubmitting: false,
        error: 'Please enter a valid email address',
        success: false
      });
      return;
    }

    setSubmissionState({
      isSubmitting: true,
      error: null,
      success: false
    });

    try {
      // Prepare the data for Google Sheets
      const payload = {
        timestamp: new Date().toISOString(),
        name: formData.name.trim(),
        email: formData.email.trim(),
        message: formData.message.trim()
      };

      // Send to Google Apps Script Web App
      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors', // Important for Google Apps Script
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
      });

      // Note: With 'no-cors' mode, we can't read the response directly
      // The data should still be submitted to Google Sheets
      
      // Success state
      setSubmissionState({
        isSubmitting: false,
        error: null,
        success: true
      });

      // Reset form
      setFormData({
        name: '',
        email: '',
        message: ''
      });

      // Auto-close modal after 2 seconds
      setTimeout(() => {
        onClose();
        // Reset success state when modal closes
        setSubmissionState({
          isSubmitting: false,
          error: null,
          success: false
        });
      }, 2000);

    } catch (error) {
      console.error('Submission error:', error);
      setSubmissionState({
        isSubmitting: false,
        error: 'Failed to send message. Please try again.',
        success: false
      });
    }
  };

  const handleClose = () => {
    // Reset all states when closing
    setFormData({
      name: '',
      email: '',
      message: ''
    });
    setSubmissionState({
      isSubmitting: false,
      error: null,
      success: false
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
        onClick={handleClose}
      />
      
      {/* Modal */}
      <div className="relative glass-effect rounded-3xl p-8 w-full max-w-md animate-scale-in neon-border">
        {/* Close button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-muted flex items-center justify-center hover:bg-primary/20 transition-colors"
          aria-label="Close"
          disabled={submissionState.isSubmitting}
        >
          <X className="w-4 h-4 text-muted-foreground" />
        </button>

        {/* Header */}
        <h2 className="font-orbitron text-2xl font-bold text-foreground mb-2 text-glow">
          Send a Message To Musfiqure Rahman
        </h2>
        <p className="font-rajdhani text-muted-foreground mb-6">
          Your message will be saved to Google Sheets
        </p>

        {/* Success Message */}
        {submissionState.success && (
          <div className="mb-6 p-4 rounded-xl bg-green-500/10 border border-green-500/30">
            <p className="font-rajdhani text-green-500 text-center">
              ✓ Message sent successfully! Closing...
            </p>
          </div>
        )}

        {/* Error Message */}
        {submissionState.error && (
          <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30">
            <p className="font-rajdhani text-red-500 text-center">
              {submissionState.error}
            </p>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-rajdhani text-sm text-muted-foreground mb-2">
              Your Name *
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-input border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all font-rajdhani text-foreground disabled:opacity-50"
              placeholder="Enter your name"
              required
              disabled={submissionState.isSubmitting || submissionState.success}
            />
          </div>

          <div>
            <label className="block font-rajdhani text-sm text-muted-foreground mb-2">
              Email Address *
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-input border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all font-rajdhani text-foreground disabled:opacity-50"
              placeholder="your@email.com"
              required
              disabled={submissionState.isSubmitting || submissionState.success}
            />
          </div>

          <div>
            <label className="block font-rajdhani text-sm text-muted-foreground mb-2">
              Message *
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={4}
              className="w-full px-4 py-3 rounded-xl bg-input border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all font-rajdhani text-foreground resize-none disabled:opacity-50"
              placeholder="Type your message..."
              required
              disabled={submissionState.isSubmitting || submissionState.success}
            />
          </div>

          <button
            type="submit"
            className="glow-button w-full px-8 py-3 rounded-full font-rajdhani font-semibold text-primary-foreground flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={submissionState.isSubmitting || submissionState.success}
          >
            {submissionState.isSubmitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <Send className="w-5 h-5" />
                Send Message
              </>
            )}
          </button>

          {/* Info note about submission */}
          <p className="font-rajdhani text-xs text-muted-foreground text-center pt-2">
            This form submits data directly to Google Sheets via Apps Script
          </p>
        </form>
      </div>
    </div>
  );
};

export default MessageModal;