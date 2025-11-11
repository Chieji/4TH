import React, { useState } from 'react';
import { useBrowserStore } from '../store/browserStore';

interface BrowserChromeProps {
  onNavigate: (view: 'browser' | 'mcp-store' | 'settings') => void;
}

export const BrowserChrome: React.FC<BrowserChromeProps> = ({ onNavigate }) => {
  const { tabs, activeTabId, addTab, removeTab, setActiveTab, toggleCopilot, agentState } =
    useBrowserStore();
  const [urlInput, setUrlInput] = useState('');

  const handleNewTab = async () => {
    if (window.electronAPI) {
      const tab = await window.electronAPI.createTab('browser://newtab');
      addTab(tab);
    }
  };

  const handleCloseTab = async (tabId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.electronAPI) {
      await window.electronAPI.closeTab(tabId);
      removeTab(tabId);
    }
  };

  const handleSwitchTab = async (tabId: string) => {
    if (window.electronAPI) {
      await window.electronAPI.switchTab(tabId);
      setActiveTab(tabId);
    }
  };

  const handleNavigate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeTabId || !urlInput.trim()) return;

    let url = urlInput.trim();

    // Add protocol if missing
    if (!url.startsWith('http://') && !url.startsWith('https://') && !url.startsWith('browser://')) {
      if (url.includes('.')) {
        url = `https://${url}`;
      } else {
        // Search query
        url = `https://www.google.com/search?q=${encodeURIComponent(url)}`;
      }
    }

    if (window.electronAPI) {
      await window.electronAPI.navigateTab(activeTabId, url);
    }
  };

  const activeTab = tabs.find((t) => t.id === activeTabId);

  return (
    <div className="bg-white border-b border-gray-200 shadow-sm">
      {/* Tab Bar */}
      <div className="flex items-center px-2 pt-2 space-x-1">
        {tabs.map((tab) => (
          <div
            key={tab.id}
            className={`
              group flex items-center px-4 py-2 rounded-t-lg cursor-pointer min-w-[120px] max-w-[200px]
              ${tab.id === activeTabId ? 'bg-gray-100' : 'bg-gray-50 hover:bg-gray-100'}
            `}
            onClick={() => handleSwitchTab(tab.id)}
          >
            <span className="flex-1 truncate text-sm">
              {tab.loading ? 'Loading...' : tab.title || 'New Tab'}
            </span>
            <button
              className="ml-2 opacity-0 group-hover:opacity-100 hover:bg-gray-200 rounded p-1"
              onClick={(e) => handleCloseTab(tab.id, e)}
            >
              ×
            </button>
          </div>
        ))}
        <button
          className="px-3 py-2 hover:bg-gray-100 rounded text-gray-600"
          onClick={handleNewTab}
        >
          +
        </button>
      </div>

      {/* Navigation Bar */}
      <div className="flex items-center px-4 py-3 space-x-3">
        <button
          className="p-2 hover:bg-gray-100 rounded disabled:opacity-30"
          disabled={!activeTab?.canGoBack}
          onClick={() =>
            activeTabId && window.electronAPI?.goBack(activeTabId)
          }
        >
          ←
        </button>
        <button
          className="p-2 hover:bg-gray-100 rounded disabled:opacity-30"
          disabled={!activeTab?.canGoForward}
          onClick={() =>
            activeTabId && window.electronAPI?.goForward(activeTabId)
          }
        >
          →
        </button>
        <button
          className="p-2 hover:bg-gray-100 rounded"
          onClick={() =>
            activeTabId && window.electronAPI?.reloadTab(activeTabId)
          }
        >
          ↻
        </button>

        <form className="flex-1" onSubmit={handleNavigate}>
          <input
            type="text"
            className="w-full px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:border-blue-500"
            placeholder={activeTab?.url || 'Enter URL or search...'}
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
          />
        </form>

        <button
          className={`p-2 rounded ${
            agentState?.isActive ? 'bg-green-100 text-green-600 agent-active' : 'hover:bg-gray-100'
          }`}
          onClick={toggleCopilot}
          title="AI Copilot"
        >
          🤖
        </button>

        <button
          className="p-2 hover:bg-gray-100 rounded"
          onClick={() => onNavigate('mcp-store')}
          title="MCP Store"
        >
          🔌
        </button>

        <button
          className="p-2 hover:bg-gray-100 rounded"
          onClick={() => onNavigate('settings')}
          title="Settings"
        >
          ⚙️
        </button>
      </div>
    </div>
  );
};
