import React, { useState, useEffect } from 'react';
import { MCPIntegration } from '../../shared/types';

interface MCPStoreProps {
  onNavigate: (view: 'browser' | 'mcp-store' | 'settings') => void;
}

export const MCPStore: React.FC<MCPStoreProps> = ({ onNavigate }) => {
  const [integrations, setIntegrations] = useState<MCPIntegration[]>([]);
  const [filter, setFilter] = useState<string>('all');
  const [search, setSearch] = useState<string>('');

  useEffect(() => {
    loadIntegrations();
  }, []);

  const loadIntegrations = async () => {
    if (window.electronAPI) {
      const data = await window.electronAPI.getMCPIntegrations();
      setIntegrations(data);
    }
  };

  const handleInstall = async (integrationId: string) => {
    if (window.electronAPI) {
      await window.electronAPI.installMCP(integrationId);
      await loadIntegrations();
    }
  };

  const handleUninstall = async (integrationId: string) => {
    if (window.electronAPI) {
      await window.electronAPI.uninstallMCP(integrationId);
      await loadIntegrations();
    }
  };

  const filteredIntegrations = integrations.filter((integration) => {
    const matchesSearch =
      integration.name.toLowerCase().includes(search.toLowerCase()) ||
      integration.description.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'all' || integration.category === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="w-full h-full flex flex-col bg-white">
      {/* Header */}
      <div className="border-b border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">MCP Store</h1>
            <p className="text-gray-600 mt-1">700+ integrations to extend your browser</p>
          </div>
          <button
            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg"
            onClick={() => onNavigate('browser')}
          >
            Back to Browser
          </button>
        </div>

        <div className="mt-4 flex space-x-4">
          <input
            type="text"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg"
            placeholder="Search integrations..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="px-4 py-2 border border-gray-300 rounded-lg"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">All Categories</option>
            <option value="productivity">Productivity</option>
            <option value="communication">Communication</option>
            <option value="development">Development</option>
            <option value="data">Data</option>
            <option value="social">Social</option>
            <option value="entertainment">Entertainment</option>
            <option value="finance">Finance</option>
            <option value="utilities">Utilities</option>
          </select>
        </div>
      </div>

      {/* Integrations Grid */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredIntegrations.map((integration) => (
            <div
              key={integration.id}
              className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold">{integration.name}</h3>
                  <p className="text-sm text-gray-600 mt-1">{integration.description}</p>
                </div>
                {integration.icon && (
                  <span className="text-3xl ml-4">{integration.icon}</span>
                )}
              </div>

              <div className="mt-4 flex items-center justify-between text-sm text-gray-500">
                <span className="capitalize">{integration.category}</span>
                <span>{integration.rating ? `⭐ ${integration.rating}` : ''}</span>
              </div>

              <div className="mt-4">
                {integration.enabled ? (
                  <button
                    className="w-full px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                    onClick={() => handleUninstall(integration.id)}
                  >
                    Uninstall
                  </button>
                ) : (
                  <button
                    className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                    onClick={() => handleInstall(integration.id)}
                  >
                    Install
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
