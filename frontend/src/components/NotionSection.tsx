import { useState } from 'react';
import { notionApi, CreatePageParams, AppendContentParams, ReadDatabaseParams } from '@/lib/notion-api';

export default function NotionSection() {
  const [activeAction, setActiveAction] = useState<'create_page' | 'append_content' | 'read_database'>('create_page');
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const handleCreatePage = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);

    const formData = new FormData(e.currentTarget);
    const params: CreatePageParams = {
      parentId: formData.get('parentId') as string,
      title: formData.get('title') as string,
      content: formData.get('content') as string || undefined,
    };

    try {
      const response = await notionApi.createPage(params);
      setResult(response);
    } catch (err: any) {
      setError(err.response?.data?.detail || err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleAppendContent = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);

    const formData = new FormData(e.currentTarget);
    const params: AppendContentParams = {
      pageId: formData.get('pageId') as string,
      content: formData.get('content') as string,
    };

    try {
      const response = await notionApi.appendContent(params);
      setResult(response);
    } catch (err: any) {
      setError(err.response?.data?.detail || err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleReadDatabase = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);

    const formData = new FormData(e.currentTarget);
    const params: ReadDatabaseParams = {
      databaseId: formData.get('databaseId') as string,
      pageSize: parseInt(formData.get('pageSize') as string) || 10,
    };

    try {
      const response = await notionApi.readDatabase(params);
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
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Notion Actions</h2>
        <div className="grid grid-cols-3 gap-3">
          <button
            onClick={() => { setActiveAction('create_page'); setResult(null); setError(''); }}
            className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
              activeAction === 'create_page'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Create Page
          </button>
          <button
            onClick={() => { setActiveAction('append_content'); setResult(null); setError(''); }}
            className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
              activeAction === 'append_content'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Append Content
          </button>
          <button
            onClick={() => { setActiveAction('read_database'); setResult(null); setError(''); }}
            className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
              activeAction === 'read_database'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Read Database
          </button>
        </div>
      </div>

      {/* Forms */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        {activeAction === 'create_page' && (
          <form onSubmit={handleCreatePage} className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900">Create Notion Page</h3>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Parent ID (Page or Database) *
              </label>
              <input
                type="text"
                name="parentId"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="abc123def456... or abc123de-f456-..."
              />
              <p className="text-xs text-gray-500 mt-1">
                Can be 32 chars without hyphens or 36 chars with hyphens (UUID format)
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
              <input
                type="text"
                name="title"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="My New Page"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Content</label>
              <textarea
                name="content"
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Page content goes here..."
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 font-medium transition-colors"
            >
              {loading ? 'Creating...' : 'Create Page'}
            </button>
          </form>
        )}

        {activeAction === 'append_content' && (
          <form onSubmit={handleAppendContent} className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900">Append Content to Page</h3>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Page ID *</label>
              <input
                type="text"
                name="pageId"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="abc123def456... or abc123de-f456-..."
              />
              <p className="text-xs text-gray-500 mt-1">
                Can be 32 chars without hyphens or 36 chars with hyphens
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Content *</label>
              <textarea
                name="content"
                required
                rows={5}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Content to append..."
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 font-medium transition-colors"
            >
              {loading ? 'Appending...' : 'Append Content'}
            </button>
          </form>
        )}

        {activeAction === 'read_database' && (
          <form onSubmit={handleReadDatabase} className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900">Read Database Entries</h3>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Database ID *</label>
              <input
                type="text"
                name="databaseId"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="abc123def456... or abc123de-f456-..."
              />
              <p className="text-xs text-gray-500 mt-1">
                Can be 32 chars without hyphens or 36 chars with hyphens
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Page Size</label>
              <input
                type="number"
                name="pageSize"
                defaultValue={10}
                min={1}
                max={100}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <p className="text-xs text-gray-500 mt-1">Number of entries to return (1-100)</p>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 font-medium transition-colors"
            >
              {loading ? 'Reading...' : 'Read Database'}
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
              <pre className="text-xs text-gray-700 overflow-x-auto bg-white p-3 rounded border max-h-96">
                {JSON.stringify(result, null, 2)}
              </pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
