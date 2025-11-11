import { create } from 'zustand';
import { Tab, AgentState, AgentMode } from '../../shared/types';

interface BrowserStore {
  tabs: Tab[];
  activeTabId: string | null;
  copilotOpen: boolean;
  agentState: AgentState | null;

  // Actions
  setTabs: (tabs: Tab[]) => void;
  addTab: (tab: Tab) => void;
  removeTab: (tabId: string) => void;
  setActiveTab: (tabId: string) => void;
  updateTab: (tabId: string, updates: Partial<Tab>) => void;
  toggleCopilot: () => void;
  setAgentState: (state: AgentState) => void;
  setAgentMode: (mode: AgentMode) => void;
}

export const useBrowserStore = create<BrowserStore>((set) => ({
  tabs: [],
  activeTabId: null,
  copilotOpen: false,
  agentState: null,

  setTabs: (tabs) => set({ tabs }),

  addTab: (tab) =>
    set((state) => ({
      tabs: [...state.tabs, tab],
      activeTabId: tab.id,
    })),

  removeTab: (tabId) =>
    set((state) => {
      const newTabs = state.tabs.filter((t) => t.id !== tabId);
      let newActiveTabId = state.activeTabId;

      if (state.activeTabId === tabId && newTabs.length > 0) {
        newActiveTabId = newTabs[0].id;
      }

      return {
        tabs: newTabs,
        activeTabId: newActiveTabId,
      };
    }),

  setActiveTab: (tabId) => set({ activeTabId: tabId }),

  updateTab: (tabId, updates) =>
    set((state) => ({
      tabs: state.tabs.map((tab) =>
        tab.id === tabId ? { ...tab, ...updates } : tab
      ),
    })),

  toggleCopilot: () =>
    set((state) => ({ copilotOpen: !state.copilotOpen })),

  setAgentState: (agentState) => set({ agentState }),

  setAgentMode: (mode) =>
    set((state) => ({
      agentState: state.agentState
        ? { ...state.agentState, mode }
        : null,
    })),
}));
