export const APP_NAME = 'Genspark AI Browser';
export const APP_VERSION = '0.1.0';

// Performance Targets
export const PERFORMANCE = {
  MAX_PAGE_LOAD_TIME: 2000, // 2 seconds
  MAX_AI_RESPONSE_TIME: 500, // 500ms for on-device
  MAX_CLOUD_AI_RESPONSE_TIME: 2000, // 2 seconds for cloud
  MAX_TAB_SWITCH_TIME: 100, // 100ms
  MAX_EXTENSION_LOAD_TIME: 50, // 50ms
  MAX_MEMORY_BASE: 500 * 1024 * 1024, // 500MB
  MAX_CPU_IDLE: 5, // 5%
  MAX_CPU_ACTIVE: 50, // 50%
} as const;

// Agent Modes
export const AGENT_MODES = {
  DISABLED: 'disabled',
  COPILOT: 'copilot',
  AGENTIC: 'agentic',
  AUTOPILOT: 'autopilot',
} as const;

// Task Types
export const TASK_TYPES = {
  WEB_SEARCH: 'web_search',
  WEB_NAVIGATION: 'web_navigation',
  DATA_EXTRACTION: 'data_extraction',
  FORM_FILLING: 'form_filling',
  SHOPPING: 'shopping',
  VIDEO_SUMMARY: 'video_summary',
  CONTENT_SYNTHESIS: 'content_synthesis',
  SLIDE_GENERATION: 'slide_generation',
  TRAVEL_PLANNING: 'travel_planning',
  GROCERY_ORDERING: 'grocery_ordering',
  CODE_ASSISTANCE: 'code_assistance',
  RESEARCH: 'research',
  CUSTOM: 'custom',
} as const;

// AI Providers
export const AI_PROVIDERS = {
  LOCAL: 'local',
  OPENAI: 'openai',
  ANTHROPIC: 'anthropic',
  GOOGLE: 'google',
  CUSTOM: 'custom',
} as const;

// Default Models
export const DEFAULT_MODELS = {
  LOCAL_LANGUAGE: 'phi-3-mini',
  CLOUD_LANGUAGE: 'gpt-4-turbo',
  REASONING: 'claude-3-sonnet',
  VISION: 'gpt-4-vision',
  CODE: 'gpt-4-turbo',
  EMBEDDING: 'text-embedding-ada-002',
} as const;

// MCP Categories
export const MCP_CATEGORIES = [
  'productivity',
  'communication',
  'development',
  'data',
  'social',
  'entertainment',
  'finance',
  'utilities',
  'other',
] as const;

// Toolkit Categories
export const TOOLKIT_CATEGORIES = [
  'shopping',
  'travel',
  'productivity',
  'content',
  'development',
  'research',
  'automation',
] as const;

// IPC Channels
export const IPC_CHANNELS = {
  // Tab Management
  TAB_CREATE: 'tab:create',
  TAB_CLOSE: 'tab:close',
  TAB_UPDATE: 'tab:update',
  TAB_SWITCH: 'tab:switch',
  TAB_RELOAD: 'tab:reload',
  TAB_NAVIGATE: 'tab:navigate',
  TAB_GO_BACK: 'tab:goBack',
  TAB_GO_FORWARD: 'tab:goForward',

  // Agent
  AGENT_START: 'agent:start',
  AGENT_STOP: 'agent:stop',
  AGENT_SET_MODE: 'agent:setMode',
  AGENT_EXECUTE_TASK: 'agent:executeTask',
  AGENT_GET_STATE: 'agent:getState',

  // AI
  AI_CHAT: 'ai:chat',
  AI_GENERATE: 'ai:generate',
  AI_ANALYZE_PAGE: 'ai:analyzePage',
  AI_GET_MODELS: 'ai:getModels',

  // MCP
  MCP_GET_INTEGRATIONS: 'mcp:getIntegrations',
  MCP_INSTALL: 'mcp:install',
  MCP_UNINSTALL: 'mcp:uninstall',
  MCP_EXECUTE: 'mcp:execute',
  MCP_CONFIGURE: 'mcp:configure',

  // Sparkpages
  SPARK_CREATE: 'spark:create',
  SPARK_GET: 'spark:get',
  SPARK_DELETE: 'spark:delete',
  SPARK_EXPORT: 'spark:export',

  // Bookmarks
  BOOKMARK_ADD: 'bookmark:add',
  BOOKMARK_REMOVE: 'bookmark:remove',
  BOOKMARK_GET_ALL: 'bookmark:getAll',

  // History
  HISTORY_ADD: 'history:add',
  HISTORY_GET: 'history:get',
  HISTORY_CLEAR: 'history:clear',
  HISTORY_SEARCH: 'history:search',

  // Settings
  SETTINGS_GET: 'settings:get',
  SETTINGS_UPDATE: 'settings:update',

  // Web Automation
  WEB_EXECUTE_ACTION: 'web:executeAction',
  WEB_GET_CONTEXT: 'web:getContext',
  WEB_SCREENSHOT: 'web:screenshot',
} as const;

// Error Codes
export const ERROR_CODES = {
  UNKNOWN: 'UNKNOWN_ERROR',
  NETWORK: 'NETWORK_ERROR',
  TIMEOUT: 'TIMEOUT_ERROR',
  PERMISSION_DENIED: 'PERMISSION_DENIED',
  INVALID_INPUT: 'INVALID_INPUT',
  AI_ERROR: 'AI_ERROR',
  AGENT_ERROR: 'AGENT_ERROR',
  MCP_ERROR: 'MCP_ERROR',
  AUTOMATION_ERROR: 'AUTOMATION_ERROR',
} as const;

// Local Storage Keys
export const STORAGE_KEYS = {
  TABS: 'browser:tabs',
  BOOKMARKS: 'browser:bookmarks',
  SETTINGS: 'browser:settings',
  AGENT_HISTORY: 'agent:history',
  MCP_CONFIG: 'mcp:config',
  AI_CACHE: 'ai:cache',
} as const;

// URLs
export const URLS = {
  NEW_TAB: 'browser://newtab',
  SETTINGS: 'browser://settings',
  HISTORY: 'browser://history',
  BOOKMARKS: 'browser://bookmarks',
  MCP_STORE: 'browser://mcp-store',
  SPARKPAGES: 'browser://sparkpages',
} as const;

// Default Settings
export const DEFAULT_SETTINGS = {
  general: {
    defaultSearchEngine: 'https://www.google.com/search?q=',
    homepage: URLS.NEW_TAB,
    newTabPage: 'homepage' as const,
    theme: 'auto' as const,
    language: 'en',
  },
  ai: {
    defaultModel: DEFAULT_MODELS.LOCAL_LANGUAGE,
    preferLocalModels: true,
    maxTokensPerRequest: 4096,
    enableCache: true,
    streamResponses: true,
  },
  agent: {
    defaultMode: AGENT_MODES.COPILOT as any,
    autoEnableOnQuery: true,
    confirmAutonomousActions: true,
    maxTaskDuration: 300000, // 5 minutes
    enabledToolkits: [],
  },
  privacy: {
    blockAds: true,
    blockTrackers: true,
    enableDNT: true,
    clearHistoryOnExit: false,
    enableIncognito: false,
    localAIOnly: false,
  },
  performance: {
    enableHardwareAcceleration: true,
    maxMemoryUsage: 2048, // 2GB
    enablePrefetch: true,
    enableCaching: true,
    lazyLoadTabs: true,
  },
} as const;
