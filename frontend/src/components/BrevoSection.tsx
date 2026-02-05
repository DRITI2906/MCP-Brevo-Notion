import { useState } from 'react';
import { brevoApi, SendEmailParams, CreateContactParams, UpdateContactParams } from '@/lib/brevo-api';

export default function BrevoSection() {
  const [activeAction, setActiveAction] = useState<'send_email' | 'create_contact' | 'update_contact' | 'get_contact'>('send_email');
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const handleSendEmail = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);

    const formData = new FormData(e.currentTarget);
    const params: SendEmailParams = {
      to: formData.get('to') as string,
      subject: formData.get('subject') as string,
      htmlContent: formData.get('htmlContent') as string,
      senderEmail: formData.get('senderEmail') as string || undefined,
      senderName: formData.get('senderName') as string || undefined,
    };

    try {
      const response = await brevoApi.sendEmail(params);
      setResult(response);
    } catch (err: any) {
      setError(err.response?.data?.detail || err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateContact = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);

    const formData = new FormData(e.currentTarget);
    const params: CreateContactParams = {
      email: formData.get('email') as string,
      attributes: formData.get('attributes') ? JSON.parse(formData.get('attributes') as string) : undefined,
    };

    try {
      const response = await brevoApi.createContact(params);
      setResult(response);
    } catch (err: any) {
      setError(err.response?.data?.detail || err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateContact = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);

    const formData = new FormData(e.currentTarget);
    const params: UpdateContactParams = {
      email: formData.get('email') as string,
      attributes: formData.get('attributes') ? JSON.parse(formData.get('attributes') as string) : undefined,
    };

    try {
      const response = await brevoApi.updateContact(params);
      setResult(response);
    } catch (err: any) {
      setError(err.response?.data?.detail || err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleGetContact = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);

    const formData = new FormData(e.currentTarget);
    const email = formData.get('email') as string;

    try {
      const response = await brevoApi.getContact(email);
      setResult(response);
    } catch (err: any) {
      setError(err.response?.data?.detail || err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Action Selector */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Brevo Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <button
            onClick={() => { setActiveAction('send_email'); setResult(null); setError(''); }}
            className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
              activeAction === 'send_email'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Send Email
          </button>
          <button
            onClick={() => { setActiveAction('create_contact'); setResult(null); setError(''); }}
            className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
              activeAction === 'create_contact'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Create Contact
          </button>
          <button
            onClick={() => { setActiveAction('update_contact'); setResult(null); setError(''); }}
            className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
              activeAction === 'update_contact'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Update Contact
          </button>
          <button
            onClick={() => { setActiveAction('get_contact'); setResult(null); setError(''); }}
            className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
              activeAction === 'get_contact'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Get Contact
          </button>
        </div>
      </div>

      {/* Forms */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        {activeAction === 'send_email' && (
          <form onSubmit={handleSendEmail} className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900">Send Transactional Email</h3>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">To (Email) *</label>
              <input
                type="email"
                name="to"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="recipient@example.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Subject *</label>
              <input
                type="text"
                name="subject"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Your email subject"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">HTML Content *</label>
              <textarea
                name="htmlContent"
                required
                rows={5}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="<h1>Hello!</h1><p>This is your email content.</p>"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Sender Email</label>
                <input
                  type="email"
                  name="senderEmail"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="sender@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Sender Name</label>
                <input
                  type="text"
                  name="senderName"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Your Name"
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 font-medium transition-colors"
            >
              {loading ? 'Sending...' : 'Send Email'}
            </button>
          </form>
        )}

        {activeAction === 'create_contact' && (
          <form onSubmit={handleCreateContact} className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900">Create Contact</h3>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
              <input
                type="email"
                name="email"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="contact@example.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Attributes (JSON)</label>
              <textarea
                name="attributes"
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder='{"FIRSTNAME": "John", "LASTNAME": "Doe"}'
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 font-medium transition-colors"
            >
              {loading ? 'Creating...' : 'Create Contact'}
            </button>
          </form>
        )}

        {activeAction === 'update_contact' && (
          <form onSubmit={handleUpdateContact} className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900">Update Contact</h3>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
              <input
                type="email"
                name="email"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="contact@example.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Attributes (JSON)</label>
              <textarea
                name="attributes"
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder='{"FIRSTNAME": "Jane", "LASTNAME": "Smith"}'
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 font-medium transition-colors"
            >
              {loading ? 'Updating...' : 'Update Contact'}
            </button>
          </form>
        )}

        {activeAction === 'get_contact' && (
          <form onSubmit={handleGetContact} className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900">Get Contact Info</h3>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
              <input
                type="email"
                name="email"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="contact@example.com"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 font-medium transition-colors"
            >
              {loading ? 'Fetching...' : 'Get Contact'}
            </button>
          </form>
        )}
      </div>

      {/* Results */}
      {(result || error) && (
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Response</h3>
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-red-800 text-sm font-medium">❌ Error</p>
              <p className="text-red-600 text-sm mt-1">{error}</p>
            </div>
          )}
          {result && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <p className="text-green-800 text-sm font-medium mb-2">✅ Success</p>
              <pre className="text-xs text-gray-700 overflow-x-auto bg-white p-3 rounded border">
                {JSON.stringify(result, null, 2)}
              </pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
