import React, { useState, useEffect } from 'react';
import { BrowserSettings } from '../../shared/types';

interface SettingsProps {
  onNavigate: (view: 'browser' | 'mcp-store' | 'settings') => void;
}

export const Settings: React.FC<SettingsProps> = ({ onNavigate }) => {
  const [settings, setSettings] = useState<BrowserSettings | null>(null);
  const [activeTab, setActiveTab] = useState<'general' | 'ai' | 'agent' | 'privacy'>('general');

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    if (window.electronAPI) {
      const data = await window.electronAPI.getSettings();
      setSettings(data);
    }
  };

  const handleSave = async () => {
    if (window.electronAPI && settings) {
      await window.electronAPI.updateSettings(settings);
      alert('Settings saved!');
    }
  };

  if (!settings) {
    return <div>Loading...</div>;
  }

  return (
    <div className="w-full h-full flex bg-white">
      {/* Sidebar */}
      <div className="w-64 border-r border-gray-200 p-6">
        <h2 className="text-xl font-bold mb-4">Settings</h2>
        <nav className="space-y-2">
          {['general', 'ai', 'agent', 'privacy'].map((tab) => (
            <button
              key={tab}
              className={`w-full text-left px-4 py-2 rounded-lg capitalize ${
                activeTab === tab ? 'bg-blue-500 text-white' : 'hover:bg-gray-100'
              }`}
              onClick={() => setActiveTab(tab as any)}
            >
              {tab}
            </button>
          ))}
        </nav>
        <button
          className="w-full mt-6 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100"
          onClick={() => onNavigate('browser')}
        >
          Back to Browser
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-8">
        <h3 className="text-2xl font-bold capitalize mb-6">{activeTab} Settings</h3>

        {activeTab === 'general' && (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Theme</label>
              <select
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                value={settings.general.theme}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    general: { ...settings.general, theme: e.target.value as any },
                  })
                }
              >
                <option value="light">Light</option>
                <option value="dark">Dark</option>
                <option value="auto">Auto</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Default Search Engine</label>
              <input
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                value={settings.general.defaultSearchEngine}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    general: { ...settings.general, defaultSearchEngine: e.target.value },
                  })
                }
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Homepage</label>
              <input
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                value={settings.general.homepage}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    general: { ...settings.general, homepage: e.target.value },
                  })
                }
              />
            </div>
          </div>
        )}

        {activeTab === 'ai' && (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Default Model</label>
              <select
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                value={settings.ai.defaultModel}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    ai: { ...settings.ai, defaultModel: e.target.value },
                  })
                }
              >
                <option value="phi-3-mini">Phi-3 Mini (Local)</option>
                <option value="gpt-4-turbo">GPT-4 Turbo</option>
                <option value="claude-3-sonnet">Claude 3 Sonnet</option>
              </select>
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="preferLocal"
                className="mr-2"
                checked={settings.ai.preferLocalModels}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    ai: { ...settings.ai, preferLocalModels: e.target.checked },
                  })
                }
              />
              <label htmlFor="preferLocal" className="text-sm">
                Prefer local models for privacy
              </label>
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="enableCache"
                className="mr-2"
                checked={settings.ai.enableCache}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    ai: { ...settings.ai, enableCache: e.target.checked },
                  })
                }
              />
              <label htmlFor="enableCache" className="text-sm">
                Enable response caching
              </label>
            </div>
          </div>
        )}

        {activeTab === 'agent' && (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Default Agent Mode</label>
              <select
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                value={settings.agent.defaultMode}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    agent: { ...settings.agent, defaultMode: e.target.value as any },
                  })
                }
              >
                <option value="disabled">Disabled</option>
                <option value="copilot">Copilot</option>
                <option value="agentic">Agentic</option>
                <option value="autopilot">Autopilot</option>
              </select>
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="confirmActions"
                className="mr-2"
                checked={settings.agent.confirmAutonomousActions}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    agent: { ...settings.agent, confirmAutonomousActions: e.target.checked },
                  })
                }
              />
              <label htmlFor="confirmActions" className="text-sm">
                Confirm autonomous actions
              </label>
            </div>
          </div>
        )}

        {activeTab === 'privacy' && (
          <div className="space-y-6">
            <div className="flex items-center">
              <input
                type="checkbox"
                id="blockAds"
                className="mr-2"
                checked={settings.privacy.blockAds}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    privacy: { ...settings.privacy, blockAds: e.target.checked },
                  })
                }
              />
              <label htmlFor="blockAds" className="text-sm">
                Block ads and trackers
              </label>
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="localAI"
                className="mr-2"
                checked={settings.privacy.localAIOnly}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    privacy: { ...settings.privacy, localAIOnly: e.target.checked },
                  })
                }
              />
              <label htmlFor="localAI" className="text-sm">
                Use only local AI (no cloud)
              </label>
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="clearHistory"
                className="mr-2"
                checked={settings.privacy.clearHistoryOnExit}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    privacy: { ...settings.privacy, clearHistoryOnExit: e.target.checked },
                  })
                }
              />
              <label htmlFor="clearHistory" className="text-sm">
                Clear history on exit
              </label>
            </div>
          </div>
        )}

        <div className="mt-8">
          <button
            className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
            onClick={handleSave}
          >
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
};
