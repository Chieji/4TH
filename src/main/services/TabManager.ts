import { BrowserView, BrowserWindow } from 'electron';
import { v4 as uuidv4 } from 'uuid';
import { Tab } from '../../shared/types';

export class TabManager {
  private tabs: Map<string, Tab> = new Map();
  private views: Map<string, BrowserView> = new Map();
  private activeTabId: string | null = null;
  private mainWindow: BrowserWindow | null = null;

  setMainWindow(window: BrowserWindow): void {
    this.mainWindow = window;
  }

  createTab(url: string = 'browser://newtab'): Tab {
    const id = uuidv4();
    const tab: Tab = {
      id,
      url,
      title: 'New Tab',
      loading: true,
      canGoBack: false,
      canGoForward: false,
      isActive: false,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };

    this.tabs.set(id, tab);

    // Create browser view for the tab
    const view = new BrowserView({
      webPreferences: {
        nodeIntegration: false,
        contextIsolation: true,
        sandbox: true,
        webSecurity: true,
      },
    });

    this.views.set(id, view);

    // Setup view event handlers
    this.setupViewHandlers(id, view);

    // Load URL if not a browser protocol
    if (!url.startsWith('browser://')) {
      view.webContents.loadURL(url);
    }

    return tab;
  }

  closeTab(tabId: string): boolean {
    const tab = this.tabs.get(tabId);
    if (!tab) return false;

    const view = this.views.get(tabId);
    if (view && this.mainWindow) {
      this.mainWindow.removeBrowserView(view);
      (view.webContents as any).destroy();
    }

    this.tabs.delete(tabId);
    this.views.delete(tabId);

    // If closing active tab, switch to another
    if (this.activeTabId === tabId) {
      const remainingTabs = Array.from(this.tabs.keys());
      if (remainingTabs.length > 0) {
        this.switchTab(remainingTabs[0]);
      } else {
        this.activeTabId = null;
      }
    }

    return true;
  }

  switchTab(tabId: string): boolean {
    const tab = this.tabs.get(tabId);
    const view = this.views.get(tabId);

    if (!tab || !view || !this.mainWindow) return false;

    // Hide current tab
    if (this.activeTabId) {
      const currentTab = this.tabs.get(this.activeTabId);
      if (currentTab) {
        currentTab.isActive = false;
      }
    }

    // Show new tab
    tab.isActive = true;
    this.activeTabId = tabId;
    this.mainWindow.setBrowserView(view);

    // Set view bounds (accounting for browser chrome)
    const bounds = this.mainWindow.getBounds();
    view.setBounds({
      x: 0,
      y: 80, // Height of browser chrome
      width: bounds.width,
      height: bounds.height - 80,
    });

    return true;
  }

  navigateTab(tabId: string, url: string): boolean {
    const view = this.views.get(tabId);
    if (!view) return false;

    view.webContents.loadURL(url);
    return true;
  }

  reloadTab(tabId: string): boolean {
    const view = this.views.get(tabId);
    if (!view) return false;

    view.webContents.reload();
    return true;
  }

  goBack(tabId: string): boolean {
    const view = this.views.get(tabId);
    if (!view || !view.webContents.canGoBack()) return false;

    view.webContents.goBack();
    return true;
  }

  goForward(tabId: string): boolean {
    const view = this.views.get(tabId);
    if (!view || !view.webContents.canGoForward()) return false;

    view.webContents.goForward();
    return true;
  }

  getTab(tabId: string): Tab | undefined {
    return this.tabs.get(tabId);
  }

  getAllTabs(): Tab[] {
    return Array.from(this.tabs.values());
  }

  getActiveTab(): Tab | undefined {
    return this.activeTabId ? this.tabs.get(this.activeTabId) : undefined;
  }

  getView(tabId: string): BrowserView | undefined {
    return this.views.get(tabId);
  }

  private setupViewHandlers(tabId: string, view: BrowserView): void {
    const { webContents } = view;

    // Navigation handlers
    webContents.on('did-start-loading', () => {
      this.updateTab(tabId, { loading: true });
    });

    webContents.on('did-stop-loading', () => {
      this.updateTab(tabId, {
        loading: false,
        canGoBack: webContents.canGoBack(),
        canGoForward: webContents.canGoForward(),
      });
    });

    webContents.on('did-navigate', (event, url) => {
      this.updateTab(tabId, {
        url,
        canGoBack: webContents.canGoBack(),
        canGoForward: webContents.canGoForward(),
      });
    });

    webContents.on('did-navigate-in-page', (event, url) => {
      this.updateTab(tabId, { url });
    });

    webContents.on('page-title-updated', (event, title) => {
      this.updateTab(tabId, { title });
    });

    webContents.on('page-favicon-updated', (event, favicons) => {
      if (favicons.length > 0) {
        this.updateTab(tabId, { favicon: favicons[0] });
      }
    });

    // Error handling
    webContents.on('did-fail-load', (event, errorCode, errorDescription, validatedURL) => {
      console.error(`Failed to load ${validatedURL}: ${errorDescription} (${errorCode})`);
      this.updateTab(tabId, { loading: false });
    });
  }

  private updateTab(tabId: string, updates: Partial<Tab>): void {
    const tab = this.tabs.get(tabId);
    if (!tab) return;

    Object.assign(tab, updates, { updatedAt: Date.now() });

    // Notify renderer process
    if (this.mainWindow) {
      this.mainWindow.webContents.send('tab:updated', tab);
    }
  }
}
