import { ipcMain } from 'electron';
import { IPC_CHANNELS } from '../shared/constants';
import { TabManager } from './services/TabManager';
import { AgentService } from './services/AgentService';
import { AIService } from './services/AIService';
import { MCPService } from './services/MCPService';
import { BookmarkService } from './services/BookmarkService';
import { HistoryService } from './services/HistoryService';
import { SettingsService } from './services/SettingsService';
import { WebAutomationService } from './services/WebAutomationService';

interface Services {
  tabManager: TabManager;
  agentService: AgentService;
  aiService: AIService;
  mcpService: MCPService;
  bookmarkService: BookmarkService;
  historyService: HistoryService;
  settingsService: SettingsService;
  webAutomationService: WebAutomationService;
}

export function setupIPC(services: Services): void {
  const {
    tabManager,
    agentService,
    aiService,
    mcpService,
    bookmarkService,
    historyService,
    settingsService,
    webAutomationService,
  } = services;

  // Tab Management
  ipcMain.handle(IPC_CHANNELS.TAB_CREATE, async (_, url: string) => {
    return tabManager.createTab(url);
  });

  ipcMain.handle(IPC_CHANNELS.TAB_CLOSE, async (_, tabId: string) => {
    return tabManager.closeTab(tabId);
  });

  ipcMain.handle(IPC_CHANNELS.TAB_SWITCH, async (_, tabId: string) => {
    return tabManager.switchTab(tabId);
  });

  ipcMain.handle(IPC_CHANNELS.TAB_RELOAD, async (_, tabId: string) => {
    return tabManager.reloadTab(tabId);
  });

  ipcMain.handle(IPC_CHANNELS.TAB_NAVIGATE, async (_, tabId: string, url: string) => {
    return tabManager.navigateTab(tabId, url);
  });

  ipcMain.handle(IPC_CHANNELS.TAB_GO_BACK, async (_, tabId: string) => {
    return tabManager.goBack(tabId);
  });

  ipcMain.handle(IPC_CHANNELS.TAB_GO_FORWARD, async (_, tabId: string) => {
    return tabManager.goForward(tabId);
  });

  // Agent
  ipcMain.handle(IPC_CHANNELS.AGENT_START, async (_, mode: string) => {
    return agentService.start(mode as any);
  });

  ipcMain.handle(IPC_CHANNELS.AGENT_STOP, async () => {
    return agentService.stop();
  });

  ipcMain.handle(IPC_CHANNELS.AGENT_SET_MODE, async (_, mode: string) => {
    return agentService.setMode(mode as any);
  });

  ipcMain.handle(IPC_CHANNELS.AGENT_EXECUTE_TASK, async (_, task: any) => {
    return agentService.executeTask(task.type, task.description, task.params);
  });

  ipcMain.handle(IPC_CHANNELS.AGENT_GET_STATE, async () => {
    return agentService.getState();
  });

  // AI
  ipcMain.handle(IPC_CHANNELS.AI_CHAT, async (_, request: any) => {
    return aiService.chat(request);
  });

  ipcMain.handle(IPC_CHANNELS.AI_GENERATE, async (_, request: any) => {
    return aiService.generate(request);
  });

  ipcMain.handle(IPC_CHANNELS.AI_ANALYZE_PAGE, async (_, context: any) => {
    return aiService.analyzePage(context);
  });

  ipcMain.handle(IPC_CHANNELS.AI_GET_MODELS, async () => {
    return aiService.getModels();
  });

  // MCP
  ipcMain.handle(IPC_CHANNELS.MCP_GET_INTEGRATIONS, async () => {
    return mcpService.getIntegrations();
  });

  ipcMain.handle(IPC_CHANNELS.MCP_INSTALL, async (_, integrationId: string) => {
    return mcpService.install(integrationId);
  });

  ipcMain.handle(IPC_CHANNELS.MCP_UNINSTALL, async (_, integrationId: string) => {
    return mcpService.uninstall(integrationId);
  });

  ipcMain.handle(IPC_CHANNELS.MCP_EXECUTE, async (_, action: any) => {
    return mcpService.execute(action);
  });

  ipcMain.handle(IPC_CHANNELS.MCP_CONFIGURE, async (_, integrationId: string, config: any) => {
    return mcpService.configure(integrationId, config);
  });

  // Bookmarks
  ipcMain.handle(IPC_CHANNELS.BOOKMARK_ADD, async (_, bookmark: any) => {
    return bookmarkService.add(bookmark);
  });

  ipcMain.handle(IPC_CHANNELS.BOOKMARK_REMOVE, async (_, id: string) => {
    return bookmarkService.remove(id);
  });

  ipcMain.handle(IPC_CHANNELS.BOOKMARK_GET_ALL, async () => {
    return bookmarkService.getAll();
  });

  // History
  ipcMain.handle(IPC_CHANNELS.HISTORY_ADD, async (_, entry: any) => {
    return historyService.add(entry.url, entry.title);
  });

  ipcMain.handle(IPC_CHANNELS.HISTORY_GET, async (_, limit: number, offset: number) => {
    return historyService.get(limit, offset);
  });

  ipcMain.handle(IPC_CHANNELS.HISTORY_CLEAR, async () => {
    return historyService.clear();
  });

  ipcMain.handle(IPC_CHANNELS.HISTORY_SEARCH, async (_, query: string) => {
    return historyService.search(query);
  });

  // Settings
  ipcMain.handle(IPC_CHANNELS.SETTINGS_GET, async () => {
    return settingsService.getSettings();
  });

  ipcMain.handle(IPC_CHANNELS.SETTINGS_UPDATE, async (_, settings: any) => {
    return settingsService.updateSettings(settings);
  });

  // Web Automation
  ipcMain.handle(IPC_CHANNELS.WEB_EXECUTE_ACTION, async (_, tabId: string, action: any) => {
    return webAutomationService.executeAction(tabId, action);
  });

  ipcMain.handle(IPC_CHANNELS.WEB_GET_CONTEXT, async (_, tabId: string) => {
    return webAutomationService.getPageContext(tabId);
  });

  ipcMain.handle(IPC_CHANNELS.WEB_SCREENSHOT, async (_, tabId: string) => {
    return webAutomationService.takeScreenshot(tabId);
  });
}
