# Genspark AI Browser - Development Guide

## Table of Contents

1. [Getting Started](#getting-started)
2. [Project Structure](#project-structure)
3. [Architecture Overview](#architecture-overview)
4. [Development Workflow](#development-workflow)
5. [Core Systems](#core-systems)
6. [Adding New Features](#adding-new-features)
7. [Testing](#testing)
8. [Deployment](#deployment)
9. [Troubleshooting](#troubleshooting)

## Getting Started

### Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0
- Git

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd genspark-ai-browser

# Install dependencies
npm install

# Start development server
npm run dev
```

The browser will launch in development mode with hot-reload enabled.

### Building for Production

```bash
# Build for current platform
npm run build
npm run package

# Build for specific platforms
npm run package:win   # Windows
npm run package:mac   # macOS
npm run package:linux # Linux
```

## Project Structure

```
genspark-ai-browser/
├── src/
│   ├── main/              # Electron main process
│   │   ├── index.ts       # Main entry point
│   │   ├── preload.ts     # Preload script for renderer
│   │   ├── ipc.ts         # IPC communication setup
│   │   ├── services/      # Core services
│   │   │   ├── TabManager.ts
│   │   │   ├── AgentService.ts
│   │   │   ├── AIService.ts
│   │   │   ├── MCPService.ts
│   │   │   ├── BookmarkService.ts
│   │   │   ├── HistoryService.ts
│   │   │   ├── SettingsService.ts
│   │   │   └── WebAutomationService.ts
│   │   └── utils/
│   │       └── adBlocker.ts
│   │
│   ├── renderer/          # React UI
│   │   ├── main.tsx       # React entry point
│   │   ├── App.tsx        # Main App component
│   │   ├── index.css      # Global styles
│   │   ├── components/    # Reusable components
│   │   │   ├── BrowserChrome.tsx
│   │   │   └── AICopilot.tsx
│   │   ├── pages/         # Full-page views
│   │   │   ├── MCPStore.tsx
│   │   │   └── Settings.tsx
│   │   ├── store/         # State management
│   │   │   └── browserStore.ts
│   │   └── types/
│   │       └── global.d.ts
│   │
│   ├── shared/            # Shared code between main and renderer
│   │   ├── types/
│   │   │   └── index.ts   # TypeScript type definitions
│   │   └── constants.ts   # Shared constants
│   │
│   ├── agent/             # Agent system (to be implemented)
│   │   ├── SuperAgent.ts
│   │   ├── AutopilotMode.ts
│   │   └── toolkits/
│   │
│   └── mcp/               # MCP integrations (to be implemented)
│       └── integrations/
│
├── build/                 # Build assets (icons, etc.)
├── dist/                  # Compiled output
├── release/               # Packaged apps
│
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
├── ARCHITECTURE.md
└── README.md
```

## Architecture Overview

### Main Process (Electron)

The main process manages:
- Browser window creation and management
- Tab management with BrowserViews
- Service initialization and coordination
- IPC communication with renderer
- Security and privacy features

### Renderer Process (React)

The renderer provides:
- User interface components
- State management with Zustand
- Browser chrome (address bar, tabs, buttons)
- AI Copilot sidebar
- Settings and MCP Store interfaces

### Services Layer

Core services handle specific functionality:

1. **TabManager**: Manages browser tabs and BrowserViews
2. **AgentService**: Orchestrates AI agents and task execution
3. **AIService**: Handles AI model selection and inference
4. **MCPService**: Manages MCP integrations
5. **BookmarkService**: Handles bookmark storage and retrieval
6. **HistoryService**: Manages browsing history
7. **SettingsService**: Persists user settings
8. **WebAutomationService**: Executes web automation actions

### Communication Flow

```
Renderer (React)
    ↕ IPC (electronAPI)
Main Process (Services)
    ↕ BrowserViews
Web Content
```

## Development Workflow

### Starting Development

1. Start the development server:
   ```bash
   npm run dev
   ```

2. The app will launch with:
   - Main process in watch mode
   - Renderer with Vite HMR
   - DevTools open by default

### Code Organization

- **Main Process Code**: `src/main/` - Use CommonJS, Node.js APIs
- **Renderer Code**: `src/renderer/` - Use ES modules, React, browser APIs
- **Shared Code**: `src/shared/` - Use only portable code

### Adding Dependencies

```bash
# For main process (Node.js)
npm install <package>

# For renderer (browser)
npm install <package>

# Dev dependencies
npm install -D <package>
```

## Core Systems

### 1. Tab Management System

**Location**: `src/main/services/TabManager.ts`

The TabManager handles:
- Creating and destroying tabs
- BrowserView lifecycle
- Tab navigation (back, forward, reload)
- Tab state synchronization

**Usage Example**:
```typescript
// In main process
const tab = tabManager.createTab('https://example.com');
tabManager.switchTab(tab.id);

// From renderer
await window.electronAPI.createTab('https://example.com');
```

### 2. Agent System

**Location**: `src/main/services/AgentService.ts`

The AgentService provides:
- Multiple agent modes (copilot, agentic, autopilot)
- Task decomposition and execution
- Model routing and selection
- Permission management

**Agent Modes**:
- **Disabled**: No AI assistance
- **Copilot**: AI assists but doesn't take actions
- **Agentic**: AI can take actions with confirmation
- **Autopilot**: Fully autonomous operation

**Usage Example**:
```typescript
// Set agent mode
await window.electronAPI.setAgentMode('agentic');

// Execute a task
const result = await window.electronAPI.executeAgentTask({
  type: 'web_search',
  description: 'Find the best laptop under $1000',
});
```

### 3. AI Service

**Location**: `src/main/services/AIService.ts`

The AIService manages:
- Multiple AI models (local and cloud)
- Response caching
- Model selection based on task
- Context-aware processing

**Available Models**:
- **Local**: Phi-3 Mini (on-device)
- **Cloud**: GPT-4 Turbo, Claude 3 Sonnet, GPT-4 Vision

**Usage Example**:
```typescript
const response = await window.electronAPI.chatWithAI({
  prompt: 'Explain this webpage',
  model: 'gpt-4-turbo',
  maxTokens: 1024,
});
```

### 4. MCP Integration System

**Location**: `src/main/services/MCPService.ts`

The MCPService handles:
- Integration discovery and installation
- Configuration management
- Action execution
- Permission control

**Usage Example**:
```typescript
// Get available integrations
const integrations = await window.electronAPI.getMCPIntegrations();

// Install an integration
await window.electronAPI.installMCP('notion');

// Execute an action
const result = await window.electronAPI.executeMCP({
  integrationId: 'notion',
  action: 'create_page',
  params: { title: 'My Note' },
});
```

### 5. Web Automation System

**Location**: `src/main/services/WebAutomationService.ts`

The WebAutomationService enables:
- DOM interaction (click, type, select)
- Page navigation
- Screenshot capture
- Content extraction

**Usage Example**:
```typescript
// Execute a web action
await window.electronAPI.executeWebAction(tabId, {
  type: 'click',
  selector: '#submit-button',
});

// Get page context
const context = await window.electronAPI.getPageContext(tabId);
```

## Adding New Features

### Adding a New Service

1. Create the service file:
```typescript
// src/main/services/MyNewService.ts
export class MyNewService {
  constructor() {
    // Initialize
  }

  async myMethod(): Promise<void> {
    // Implementation
  }

  async shutdown(): Promise<void> {
    // Cleanup
  }
}
```

2. Initialize in main process:
```typescript
// src/main/index.ts
import { MyNewService } from './services/MyNewService';

const myNewService = new MyNewService();
```

3. Add IPC handlers:
```typescript
// src/main/ipc.ts
ipcMain.handle('mynew:action', async () => {
  return myNewService.myMethod();
});
```

4. Expose in preload:
```typescript
// src/main/preload.ts
contextBridge.exposeInMainWorld('electronAPI', {
  // ...existing methods
  myNewAction: () => ipcRenderer.invoke('mynew:action'),
});
```

5. Add type definitions:
```typescript
// src/renderer/types/global.d.ts
interface Window {
  electronAPI: {
    // ...existing methods
    myNewAction: () => Promise<void>;
  };
}
```

### Adding a New React Component

1. Create component file:
```typescript
// src/renderer/components/MyComponent.tsx
import React from 'react';

interface MyComponentProps {
  title: string;
}

export const MyComponent: React.FC<MyComponentProps> = ({ title }) => {
  return (
    <div className="p-4">
      <h1 className="text-xl font-bold">{title}</h1>
    </div>
  );
};
```

2. Use in App or parent component:
```typescript
import { MyComponent } from './components/MyComponent';

<MyComponent title="Hello World" />
```

### Adding a New Agent Toolkit

1. Create toolkit file:
```typescript
// src/agent/toolkits/MyToolkit.ts
import { Toolkit, ToolkitAction } from '../../shared/types';

export const myToolkit: Toolkit = {
  id: 'my-toolkit',
  name: 'My Toolkit',
  description: 'Does something useful',
  category: 'automation',
  enabled: true,
  actions: [
    {
      id: 'my-action',
      name: 'My Action',
      description: 'Performs an action',
      parameters: [
        {
          name: 'input',
          type: 'string',
          required: true,
          description: 'Input parameter',
        },
      ],
      handler: 'handleMyAction',
    },
  ],
};

export async function handleMyAction(params: any): Promise<any> {
  // Implementation
  return { success: true, data: 'Result' };
}
```

2. Register toolkit:
```typescript
// src/main/services/AgentService.ts
import { myToolkit, handleMyAction } from '../../agent/toolkits/MyToolkit';

// In constructor or init method
this.registerToolkit(myToolkit, handleMyAction);
```

## Testing

### Unit Tests

```bash
npm test
```

### Manual Testing Checklist

- [ ] Create new tab
- [ ] Close tab
- [ ] Navigate to URL
- [ ] Back/forward navigation
- [ ] Open AI Copilot
- [ ] Send message to AI
- [ ] Change agent mode
- [ ] Install MCP integration
- [ ] Change settings
- [ ] Test ad blocking
- [ ] Test performance

## Deployment

### Building

```bash
# Development build
npm run build

# Production package
npm run package
```

### Distribution

Packaged applications are in `release/` directory:
- Windows: `.exe` installer, portable `.exe`
- macOS: `.dmg` installer, `.zip`
- Linux: `.AppImage`, `.deb`

### Auto-Update

The app uses `electron-updater` for automatic updates. Configure in `package.json`:

```json
{
  "build": {
    "publish": {
      "provider": "github",
      "owner": "your-username",
      "repo": "genspark-ai-browser"
    }
  }
}
```

## Troubleshooting

### Common Issues

**Issue**: App won't start
- Check Node.js version (>= 18)
- Run `npm install` again
- Delete `node_modules` and `dist`, reinstall

**Issue**: TypeScript errors
- Run `npm run type-check`
- Check `tsconfig.json` configuration
- Ensure all type definitions are imported

**Issue**: IPC communication fails
- Check preload script is loaded
- Verify IPC channel names match
- Check context isolation settings

**Issue**: BrowserView not showing
- Verify bounds are set correctly
- Check if view is attached to window
- Ensure URL is valid

### Debug Mode

Enable debug logging:
```typescript
// src/main/index.ts
app.commandLine.appendSwitch('enable-logging');
process.env.DEBUG = '*';
```

### Performance Profiling

1. Open DevTools
2. Go to Performance tab
3. Record profile
4. Analyze bottlenecks

## Next Steps

### Immediate Priorities

1. **Implement Local AI**:
   - Integrate transformers.js for on-device AI
   - Add model downloading and caching
   - Optimize inference performance

2. **Build Super Agent**:
   - Implement task orchestration
   - Add specialized toolkits (shopping, travel, etc.)
   - Create workflow automation system

3. **Expand MCP Store**:
   - Add real MCP protocol implementation
   - Build 700+ integration connectors
   - Create custom extension API

4. **Implement Sparkpages**:
   - Multi-source content aggregation
   - Real-time synthesis engine
   - Export to various formats

5. **Add Autopilot Mode**:
   - Autonomous navigation system
   - Context-aware decision making
   - Error recovery mechanisms

### Long-term Goals

- Cross-platform optimization
- Extension marketplace
- Sync across devices
- Enterprise features
- Mobile companion app

## Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## Resources

- [Electron Documentation](https://www.electronjs.org/docs)
- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)
- [Vite Documentation](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Zustand](https://github.com/pmndrs/zustand)

## License

MIT License - see LICENSE file for details
