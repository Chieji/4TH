import { Tab, AgentState, AIRequest, AIResponse, AIModel, MCPIntegration, MCPAction, MCPResult, Bookmark, HistoryEntry, BrowserSettings, WebAction, PageContext } from '../../shared/types';

declare global {
  interface Window {
    electronAPI: {
      // Tab Management
      createTab: (url: string) => Promise<Tab>;
      closeTab: (tabId: string) => Promise<boolean>;
      updateTab: (tabId: string, data: any) => Promise<void>;
      switchTab: (tabId: string) => Promise<boolean>;
      reloadTab: (tabId: string) => Promise<boolean>;
      navigateTab: (tabId: string, url: string) => Promise<boolean>;
      goBack: (tabId: string) => Promise<boolean>;
      goForward: (tabId: string) => Promise<boolean>;

      // Agent
      startAgent: (mode: string) => Promise<void>;
      stopAgent: () => Promise<void>;
      setAgentMode: (mode: string) => Promise<void>;
      executeAgentTask: (task: any) => Promise<any>;
      getAgentState: () => Promise<AgentState>;

      // AI
      chatWithAI: (request: AIRequest) => Promise<AIResponse>;
      generateWithAI: (request: AIRequest) => Promise<AIResponse>;
      analyzePage: (context: any) => Promise<AIResponse>;
      getAIModels: () => Promise<AIModel[]>;

      // MCP
      getMCPIntegrations: () => Promise<MCPIntegration[]>;
      installMCP: (integrationId: string) => Promise<boolean>;
      uninstallMCP: (integrationId: string) => Promise<boolean>;
      executeMCP: (action: MCPAction) => Promise<MCPResult>;
      configureMCP: (integrationId: string, config: any) => Promise<boolean>;

      // Sparkpages
      createSparkpage: (query: string, options: any) => Promise<any>;
      getSparkpage: (id: string) => Promise<any>;
      deleteSparkpage: (id: string) => Promise<boolean>;
      exportSparkpage: (id: string, format: string) => Promise<any>;

      // Bookmarks
      addBookmark: (bookmark: Omit<Bookmark, 'id' | 'createdAt'>) => Promise<Bookmark>;
      removeBookmark: (id: string) => Promise<boolean>;
      getAllBookmarks: () => Promise<Bookmark[]>;

      // History
      addHistoryEntry: (entry: { url: string; title: string }) => Promise<HistoryEntry>;
      getHistory: (limit: number, offset: number) => Promise<HistoryEntry[]>;
      clearHistory: () => Promise<void>;
      searchHistory: (query: string) => Promise<HistoryEntry[]>;

      // Settings
      getSettings: () => Promise<BrowserSettings>;
      updateSettings: (settings: Partial<BrowserSettings>) => Promise<BrowserSettings>;

      // Web Automation
      executeWebAction: (tabId: string, action: WebAction) => Promise<any>;
      getPageContext: (tabId: string) => Promise<PageContext>;
      takeScreenshot: (tabId: string) => Promise<string>;

      // Event Listeners
      onTabUpdated: (callback: (data: any) => void) => void;
      onAgentEvent: (callback: (data: any) => void) => void;
      onAIResponse: (callback: (data: any) => void) => void;
      removeAllListeners: (channel: string) => void;
    };

    platform: {
      name: string;
      version: any;
    };
  }
}

export {};
