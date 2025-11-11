import { app, BrowserWindow, ipcMain, session } from 'electron';
import path from 'path';
import { TabManager } from './services/TabManager';
import { AgentService } from './services/AgentService';
import { AIService } from './services/AIService';
import { MCPService } from './services/MCPService';
import { BookmarkService } from './services/BookmarkService';
import { HistoryService } from './services/HistoryService';
import { SettingsService } from './services/SettingsService';
import { WebAutomationService } from './services/WebAutomationService';
import { setupIPC } from './ipc';
import { setupAdBlocker } from './utils/adBlocker';

class GensparkBrowser {
  private mainWindow: BrowserWindow | null = null;
  private tabManager: TabManager;
  private agentService: AgentService;
  private aiService: AIService;
  private mcpService: MCPService;
  private bookmarkService: BookmarkService;
  private historyService: HistoryService;
  private settingsService: SettingsService;
  private webAutomationService: WebAutomationService;

  constructor() {
    // Initialize services
    this.settingsService = new SettingsService();
    this.aiService = new AIService(this.settingsService);
    this.tabManager = new TabManager();
    this.agentService = new AgentService(this.aiService, this.settingsService);
    this.mcpService = new MCPService();
    this.bookmarkService = new BookmarkService();
    this.historyService = new HistoryService();
    this.webAutomationService = new WebAutomationService();

    this.setupApp();
  }

  private setupApp(): void {
    // Handle app ready
    app.whenReady().then(() => {
      this.createWindow();
      this.setupSecurity();
      this.setupAdBlocking();
      this.setupIPC();

      app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) {
          this.createWindow();
        }
      });
    });

    // Handle app quit
    app.on('window-all-closed', () => {
      if (process.platform !== 'darwin') {
        app.quit();
      }
    });

    // Handle app before quit
    app.on('before-quit', async () => {
      await this.cleanup();
    });
  }

  private createWindow(): void {
    this.mainWindow = new BrowserWindow({
      width: 1400,
      height: 900,
      minWidth: 800,
      minHeight: 600,
      title: 'Genspark AI Browser',
      backgroundColor: '#ffffff',
      webPreferences: {
        nodeIntegration: false,
        contextIsolation: true,
        sandbox: true,
        webSecurity: true,
        preload: path.join(__dirname, 'preload.js'),
      },
      titleBarStyle: 'hiddenInset',
      frame: false,
      show: false,
    });

    // Load the app
    if (process.env.NODE_ENV === 'development') {
      this.mainWindow.loadURL('http://localhost:3000');
      this.mainWindow.webContents.openDevTools();
    } else {
      this.mainWindow.loadFile(path.join(__dirname, '../renderer/index.html'));
    }

    // Show window when ready
    this.mainWindow.once('ready-to-show', () => {
      this.mainWindow?.show();
    });

    // Handle window closed
    this.mainWindow.on('closed', () => {
      this.mainWindow = null;
    });
  }

  private setupSecurity(): void {
    // Set CSP
    session.defaultSession.webRequest.onHeadersReceived((details, callback) => {
      callback({
        responseHeaders: {
          ...details.responseHeaders,
          'Content-Security-Policy': [
            "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline';",
          ],
        },
      });
    });

    // Block external protocols
    app.on('web-contents-created', (event, contents) => {
      contents.on('will-navigate', (event, navigationUrl) => {
        const parsedUrl = new URL(navigationUrl);
        if (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:' && parsedUrl.protocol !== 'browser:') {
          event.preventDefault();
        }
      });

      contents.setWindowOpenHandler(({ url }) => {
        const parsedUrl = new URL(url);
        if (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:') {
          return { action: 'deny' };
        }
        return { action: 'allow' };
      });
    });
  }

  private setupAdBlocking(): void {
    setupAdBlocker(session.defaultSession);
  }

  private setupIPC(): void {
    setupIPC({
      tabManager: this.tabManager,
      agentService: this.agentService,
      aiService: this.aiService,
      mcpService: this.mcpService,
      bookmarkService: this.bookmarkService,
      historyService: this.historyService,
      settingsService: this.settingsService,
      webAutomationService: this.webAutomationService,
    });
  }

  private async cleanup(): Promise<void> {
    // Cleanup services
    await this.agentService.shutdown();
    await this.aiService.shutdown();
    await this.mcpService.shutdown();
  }
}

// Start the browser
new GensparkBrowser();
