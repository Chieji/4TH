import React, { useState, useEffect } from 'react';
import { BrowserChrome } from './components/BrowserChrome';
import { AICopilot } from './components/AICopilot';
import { MCPStore } from './pages/MCPStore';
import { Settings } from './pages/Settings';
import { useBrowserStore } from './store/browserStore';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<'browser' | 'mcp-store' | 'settings'>('browser');
  const { copilotOpen } = useBrowserStore();

  useEffect(() => {
    // Initialize the browser with a default tab
    const init = async () => {
      if (window.electronAPI) {
        await window.electronAPI.createTab('browser://newtab');
      }
    };

    init();
  }, []);

  return (
    <div className="w-full h-full flex flex-col bg-gray-50">
      {currentView === 'browser' && (
        <>
          <BrowserChrome onNavigate={setCurrentView} />
          <div className="flex-1 flex overflow-hidden">
            <div className="flex-1 relative">
              {/* Browser view container - Electron BrowserView will be rendered here */}
              <div id="browser-view" className="w-full h-full" />
            </div>
            {copilotOpen && (
              <div className="w-96 border-l border-gray-300 bg-white">
                <AICopilot />
              </div>
            )}
          </div>
        </>
      )}

      {currentView === 'mcp-store' && (
        <MCPStore onNavigate={setCurrentView} />
      )}

      {currentView === 'settings' && (
        <Settings onNavigate={setCurrentView} />
      )}
    </div>
  );
};

export default App;
