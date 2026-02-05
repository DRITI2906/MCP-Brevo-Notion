import { useState } from 'react';
import Head from 'next/head';
import BrevoSection from '@/components/BrevoSection';
import NotionSection from '@/components/NotionSection';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'brevo' | 'notion'>('brevo');

  return (
    <>
      <Head>
        <title>Brevo & Notion MCP Dashboard</title>
        <meta name="description" content="MCP Server Integration for Brevo and Notion" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="py-6">
              <h1 className="text-3xl font-bold text-gray-900">
                MCP Dashboard
              </h1>
              <p className="mt-2 text-sm text-gray-600">
                Interact with Brevo and Notion through MCP Servers
              </p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8" aria-label="Tabs">
              <button
                onClick={() => setActiveTab('brevo')}
                className={`${
                  activeTab === 'brevo'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors`}
              >
                Brevo
              </button>
              <button
                onClick={() => setActiveTab('notion')}
                className={`${
                  activeTab === 'notion'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors`}
              >
                Notion
              </button>
            </nav>
          </div>

          {/* Content */}
          <div className="mt-8 pb-12">
            {activeTab === 'brevo' && <BrevoSection />}
            {activeTab === 'notion' && <NotionSection />}
          </div>
        </div>
      </main>
    </>
  );
}
