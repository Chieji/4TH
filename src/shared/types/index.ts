// Core Browser Types
export interface Tab {
  id: string;
  url: string;
  title: string;
  favicon?: string;
  loading: boolean;
  canGoBack: boolean;
  canGoForward: boolean;
  isActive: boolean;
  agentMode?: AgentMode;
  createdAt: number;
  updatedAt: number;
}

export interface Bookmark {
  id: string;
  url: string;
  title: string;
  favicon?: string;
  folder?: string;
  tags?: string[];
  createdAt: number;
}

export interface HistoryEntry {
  id: string;
  url: string;
  title: string;
  visitTime: number;
  visitCount: number;
}

// Agent Types
export type AgentMode = 'disabled' | 'copilot' | 'agentic' | 'autopilot';

export interface AgentState {
  mode: AgentMode;
  isActive: boolean;
  currentTask?: AgentTask;
  taskHistory: AgentTask[];
  permissions: AgentPermissions;
}

export interface AgentTask {
  id: string;
  type: TaskType;
  description: string;
  status: TaskStatus;
  subtasks: SubTask[];
  result?: TaskResult;
  startTime: number;
  endTime?: number;
  error?: string;
}

export type TaskType =
  | 'web_search'
  | 'web_navigation'
  | 'data_extraction'
  | 'form_filling'
  | 'shopping'
  | 'video_summary'
  | 'content_synthesis'
  | 'slide_generation'
  | 'travel_planning'
  | 'grocery_ordering'
  | 'code_assistance'
  | 'research'
  | 'custom';

export type TaskStatus = 'pending' | 'in_progress' | 'completed' | 'failed' | 'cancelled';

export interface SubTask {
  id: string;
  description: string;
  status: TaskStatus;
  model?: string;
  result?: any;
  error?: string;
}

export interface TaskResult {
  success: boolean;
  data: any;
  metadata?: Record<string, any>;
}

export interface AgentPermissions {
  canNavigate: boolean;
  canFillForms: boolean;
  canMakePurchases: boolean;
  canAccessApis: boolean;
  canModifyPage: boolean;
  requiresConfirmation: boolean;
  allowedDomains?: string[];
  blockedDomains?: string[];
}

// AI Processing Types
export interface AIModel {
  id: string;
  name: string;
  provider: AIProvider;
  type: ModelType;
  capabilities: ModelCapability[];
  maxTokens: number;
  costPer1kTokens?: number;
  isLocal: boolean;
}

export type AIProvider = 'local' | 'openai' | 'anthropic' | 'google' | 'custom';

export type ModelType = 'language' | 'vision' | 'audio' | 'embedding' | 'multimodal';

export type ModelCapability =
  | 'text_generation'
  | 'code_generation'
  | 'image_understanding'
  | 'audio_transcription'
  | 'function_calling'
  | 'reasoning'
  | 'summarization';

export interface AIRequest {
  prompt: string;
  model?: string;
  context?: string[];
  maxTokens?: number;
  temperature?: number;
  stream?: boolean;
}

export interface AIResponse {
  content: string;
  model: string;
  tokensUsed: number;
  processingTime: number;
  cached?: boolean;
}

// MCP Types
export interface MCPIntegration {
  id: string;
  name: string;
  description: string;
  icon?: string;
  category: MCPCategory;
  version: string;
  author: string;
  enabled: boolean;
  config?: Record<string, any>;
  capabilities: string[];
  rating?: number;
  downloads?: number;
}

export type MCPCategory =
  | 'productivity'
  | 'communication'
  | 'development'
  | 'data'
  | 'social'
  | 'entertainment'
  | 'finance'
  | 'utilities'
  | 'other';

export interface MCPAction {
  integrationId: string;
  action: string;
  params: Record<string, any>;
}

export interface MCPResult {
  success: boolean;
  data?: any;
  error?: string;
}

// Sparkpage Types
export interface Sparkpage {
  id: string;
  title: string;
  query: string;
  sources: SparkSource[];
  content: string;
  format: SparkpageFormat;
  createdAt: number;
  updatedAt: number;
}

export interface SparkSource {
  url: string;
  title: string;
  snippet: string;
  reliability?: number;
  timestamp: number;
}

export type SparkpageFormat = 'article' | 'slides' | 'report' | 'summary';

// Toolkit Types
export interface Toolkit {
  id: string;
  name: string;
  description: string;
  category: ToolkitCategory;
  actions: ToolkitAction[];
  icon?: string;
  enabled: boolean;
}

export type ToolkitCategory =
  | 'shopping'
  | 'travel'
  | 'productivity'
  | 'content'
  | 'development'
  | 'research'
  | 'automation';

export interface ToolkitAction {
  id: string;
  name: string;
  description: string;
  parameters: ToolkitParameter[];
  handler: string;
}

export interface ToolkitParameter {
  name: string;
  type: 'string' | 'number' | 'boolean' | 'array' | 'object';
  required: boolean;
  description?: string;
  default?: any;
}

// Web Automation Types
export interface WebAction {
  type: WebActionType;
  selector?: string;
  value?: any;
  options?: Record<string, any>;
}

export type WebActionType =
  | 'click'
  | 'type'
  | 'select'
  | 'hover'
  | 'scroll'
  | 'screenshot'
  | 'extract'
  | 'wait'
  | 'navigate';

export interface PageContext {
  url: string;
  title: string;
  content: string;
  metadata: Record<string, any>;
  dom?: any;
  screenshot?: string;
}

// Settings Types
export interface BrowserSettings {
  general: GeneralSettings;
  ai: AISettings;
  agent: AgentSettings;
  privacy: PrivacySettings;
  performance: PerformanceSettings;
}

export interface GeneralSettings {
  defaultSearchEngine: string;
  homepage: string;
  newTabPage: 'homepage' | 'blank' | 'sparkpage';
  theme: 'light' | 'dark' | 'auto';
  language: string;
}

export interface AISettings {
  defaultModel: string;
  preferLocalModels: boolean;
  maxTokensPerRequest: number;
  enableCache: boolean;
  streamResponses: boolean;
}

export interface AgentSettings {
  defaultMode: AgentMode;
  autoEnableOnQuery: boolean;
  confirmAutonomousActions: boolean;
  maxTaskDuration: number;
  enabledToolkits: string[];
}

export interface PrivacySettings {
  blockAds: boolean;
  blockTrackers: boolean;
  enableDNT: boolean;
  clearHistoryOnExit: boolean;
  enableIncognito: boolean;
  localAIOnly: boolean;
}

export interface PerformanceSettings {
  enableHardwareAcceleration: boolean;
  maxMemoryUsage: number;
  enablePrefetch: boolean;
  enableCaching: boolean;
  lazyLoadTabs: boolean;
}

// Event Types
export interface BrowserEvent {
  type: BrowserEventType;
  data: any;
  timestamp: number;
}

export type BrowserEventType =
  | 'tab_created'
  | 'tab_closed'
  | 'tab_updated'
  | 'navigation'
  | 'agent_started'
  | 'agent_completed'
  | 'agent_error'
  | 'mcp_action'
  | 'sparkpage_created';

// IPC Types
export interface IPCRequest {
  channel: string;
  data: any;
}

export interface IPCResponse {
  success: boolean;
  data?: any;
  error?: string;
}
