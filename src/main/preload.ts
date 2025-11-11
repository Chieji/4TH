import { contextBridge, ipcRenderer } from 'electron';
import { IPC_CHANNELS } from '../shared/constants';

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
  // Tab Management
  createTab: (url: string) => ipcRenderer.invoke(IPC_CHANNELS.TAB_CREATE, url),
  closeTab: (tabId: string) => ipcRenderer.invoke(IPC_CHANNELS.TAB_CLOSE, tabId),
  updateTab: (tabId: string, data: any) => ipcRenderer.invoke(IPC_CHANNELS.TAB_UPDATE, tabId, data),
  switchTab: (tabId: string) => ipcRenderer.invoke(IPC_CHANNELS.TAB_SWITCH, tabId),
  reloadTab: (tabId: string) => ipcRenderer.invoke(IPC_CHANNELS.TAB_RELOAD, tabId),
  navigateTab: (tabId: string, url: string) => ipcRenderer.invoke(IPC_CHANNELS.TAB_NAVIGATE, tabId, url),
  goBack: (tabId: string) => ipcRenderer.invoke(IPC_CHANNELS.TAB_GO_BACK, tabId),
  goForward: (tabId: string) => ipcRenderer.invoke(IPC_CHANNELS.TAB_GO_FORWARD, tabId),

  // Agent
  startAgent: (mode: string) => ipcRenderer.invoke(IPC_CHANNELS.AGENT_START, mode),
  stopAgent: () => ipcRenderer.invoke(IPC_CHANNELS.AGENT_STOP),
  setAgentMode: (mode: string) => ipcRenderer.invoke(IPC_CHANNELS.AGENT_SET_MODE, mode),
  executeAgentTask: (task: any) => ipcRenderer.invoke(IPC_CHANNELS.AGENT_EXECUTE_TASK, task),
  getAgentState: () => ipcRenderer.invoke(IPC_CHANNELS.AGENT_GET_STATE),

  // AI
  chatWithAI: (request: any) => ipcRenderer.invoke(IPC_CHANNELS.AI_CHAT, request),
  generateWithAI: (request: any) => ipcRenderer.invoke(IPC_CHANNELS.AI_GENERATE, request),
  analyzePage: (context: any) => ipcRenderer.invoke(IPC_CHANNELS.AI_ANALYZE_PAGE, context),
  getAIModels: () => ipcRenderer.invoke(IPC_CHANNELS.AI_GET_MODELS),

  // MCP
  getMCPIntegrations: () => ipcRenderer.invoke(IPC_CHANNELS.MCP_GET_INTEGRATIONS),
  installMCP: (integrationId: string) => ipcRenderer.invoke(IPC_CHANNELS.MCP_INSTALL, integrationId),
  uninstallMCP: (integrationId: string) => ipcRenderer.invoke(IPC_CHANNELS.MCP_UNINSTALL, integrationId),
  executeMCP: (action: any) => ipcRenderer.invoke(IPC_CHANNELS.MCP_EXECUTE, action),
  configureMCP: (integrationId: string, config: any) => ipcRenderer.invoke(IPC_CHANNELS.MCP_CONFIGURE, integrationId, config),

  // Sparkpages
  createSparkpage: (query: string, options: any) => ipcRenderer.invoke(IPC_CHANNELS.SPARK_CREATE, query, options),
  getSparkpage: (id: string) => ipcRenderer.invoke(IPC_CHANNELS.SPARK_GET, id),
  deleteSparkpage: (id: string) => ipcRenderer.invoke(IPC_CHANNELS.SPARK_DELETE, id),
  exportSparkpage: (id: string, format: string) => ipcRenderer.invoke(IPC_CHANNELS.SPARK_EXPORT, id, format),

  // Bookmarks
  addBookmark: (bookmark: any) => ipcRenderer.invoke(IPC_CHANNELS.BOOKMARK_ADD, bookmark),
  removeBookmark: (id: string) => ipcRenderer.invoke(IPC_CHANNELS.BOOKMARK_REMOVE, id),
  getAllBookmarks: () => ipcRenderer.invoke(IPC_CHANNELS.BOOKMARK_GET_ALL),

  // History
  addHistoryEntry: (entry: any) => ipcRenderer.invoke(IPC_CHANNELS.HISTORY_ADD, entry),
  getHistory: (limit: number, offset: number) => ipcRenderer.invoke(IPC_CHANNELS.HISTORY_GET, limit, offset),
  clearHistory: () => ipcRenderer.invoke(IPC_CHANNELS.HISTORY_CLEAR),
  searchHistory: (query: string) => ipcRenderer.invoke(IPC_CHANNELS.HISTORY_SEARCH, query),

  // Settings
  getSettings: () => ipcRenderer.invoke(IPC_CHANNELS.SETTINGS_GET),
  updateSettings: (settings: any) => ipcRenderer.invoke(IPC_CHANNELS.SETTINGS_UPDATE, settings),

  // Web Automation
  executeWebAction: (tabId: string, action: any) => ipcRenderer.invoke(IPC_CHANNELS.WEB_EXECUTE_ACTION, tabId, action),
  getPageContext: (tabId: string) => ipcRenderer.invoke(IPC_CHANNELS.WEB_GET_CONTEXT, tabId),
  takeScreenshot: (tabId: string) => ipcRenderer.invoke(IPC_CHANNELS.WEB_SCREENSHOT, tabId),

  // Event Listeners
  onTabUpdated: (callback: (data: any) => void) => {
    ipcRenderer.on('tab:updated', (_, data) => callback(data));
  },
  onAgentEvent: (callback: (data: any) => void) => {
    ipcRenderer.on('agent:event', (_, data) => callback(data));
  },
  onAIResponse: (callback: (data: any) => void) => {
    ipcRenderer.on('ai:response', (_, data) => callback(data));
  },

  // Remove listeners
  removeAllListeners: (channel: string) => {
    ipcRenderer.removeAllListeners(channel);
  },
});

// Expose platform info
contextBridge.exposeInMainWorld('platform', {
  name: process.platform,
  version: process.versions,
});
