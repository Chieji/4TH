# Genspark AI Browser

An advanced, AI-powered web browser with full agentic capabilities, autonomous browsing, and 700+ MCP integrations.

## Features

### Core Browser
- Lightning-fast Chromium-based rendering engine
- Advanced ad-blocking and tracker prevention
- Tab management with session persistence
- Bookmark and history management
- Cross-platform support (Windows, macOS, Linux)

### AI-Powered Capabilities
- **AI Copilot**: Interactive AI assistant on any webpage
- **Multiple AI Models**: Local (Phi-3) and cloud-based (GPT-4, Claude)
- **On-Device Processing**: Privacy-first local AI inference
- **Context-Aware**: Understands and analyzes page content

### Agentic Features
- **Full Agentic Mode**: Transform any webpage into an interactive AI interface
- **Autopilot Mode**: Autonomous browsing and task completion
- **Super Agent**: Central orchestrator for complex multi-step workflows
- **80+ Specialized Toolkits**: Shopping, travel, research, content creation, and more

### MCP Store
- **700+ Integrations**: Connect to Notion, Discord, GitHub, and hundreds more
- **Modular Extensions**: Customize your browser with specialized tools
- **One-Click Install**: Easy integration management
- **Permission Control**: Granular access management

### Sparkpages
- **Real-Time Synthesis**: Aggregate information from multiple sources
- **Citation Tracking**: Transparent source attribution
- **Multiple Formats**: Export to PDF, Markdown, Slides
- **Research Assistant**: Academic and professional research tools

### Web Automation
- **DOM Interaction**: Click, type, select, and more
- **Page Navigation**: Automated browsing workflows
- **Screenshot Capture**: Visual documentation
- **Content Extraction**: Intelligent data harvesting

## Quick Start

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

### Building

```bash
# Build for production
npm run build

# Package for distribution
npm run package

# Platform-specific builds
npm run package:win   # Windows
npm run package:mac   # macOS
npm run package:linux # Linux
```

## Architecture

The browser is built on a modern stack:

- **Electron**: Cross-platform desktop framework
- **React**: UI component library
- **TypeScript**: Type-safe development
- **Vite**: Ultra-fast bundling
- **Tailwind CSS**: Utility-first styling
- **Zustand**: Lightweight state management

### System Components

```
┌─────────────────────────────────────────────┐
│          User Interface (React)             │
├─────────────────────────────────────────────┤
│        Agent Orchestration Layer            │
├─────────────────────────────────────────────┤
│         AI Processing Layer                 │
├─────────────────────────────────────────────┤
│          Browser Core (Chromium)            │
├─────────────────────────────────────────────┤
│      Integration Layer (MCP Store)          │
└─────────────────────────────────────────────┘
```

## Usage

### Basic Browsing

1. Launch the browser
2. Enter a URL or search query in the address bar
3. Navigate using standard browser controls

### Using AI Copilot

1. Click the AI Copilot icon (🤖)
2. Select an agent mode:
   - **Disabled**: No AI assistance
   - **Copilot**: AI assists but doesn't take actions
   - **Agentic**: AI can take actions with confirmation
   - **Autopilot**: Fully autonomous operation
3. Chat with the AI about the current page or assign tasks

### Installing MCP Integrations

1. Click the MCP Store icon (🔌)
2. Browse or search for integrations
3. Click "Install" on any integration
4. Configure integration settings if needed

### Creating Sparkpages

1. Enter a research query in the address bar
2. The AI will aggregate information from multiple sources
3. View the synthesized content with citations
4. Export to your preferred format

### Configuring Settings

1. Click the Settings icon (⚙️)
2. Adjust preferences:
   - **General**: Theme, homepage, search engine
   - **AI**: Model selection, local vs cloud processing
   - **Agent**: Default mode, permissions, confirmations
   - **Privacy**: Ad blocking, tracking, data retention

## Agent Modes

### Copilot Mode
- AI provides suggestions and answers
- No autonomous actions
- User maintains full control
- Best for browsing assistance

### Agentic Mode
- AI can perform web actions
- Requires user confirmation
- Suitable for semi-automated tasks
- Balanced autonomy and control

### Autopilot Mode
- Fully autonomous operation
- No confirmation required
- Completes tasks independently
- Maximum automation

## Specialized Toolkits

### Shopping Assistant
- Price comparison across marketplaces
- Deal finding and alerts
- Product research and reviews

### Travel Planner
- Flight and hotel booking
- Itinerary creation
- Travel research

### Video Summarizer
- Extract key points from videos
- Generate transcripts
- Create summaries

### Content Creator
- Blog post generation
- Social media content
- Presentation slides from web content

### Code Assistant
- Programming help
- Debugging assistance
- Code review

## Performance

### Speed Targets
- Page load: < 2 seconds
- AI response (local): < 500ms
- AI response (cloud): < 2 seconds
- Tab switching: < 100ms

### Resource Efficiency
- Base memory: < 500MB
- CPU idle: < 5%
- Optimized for battery life

## Security & Privacy

### On-Device Processing
- Sensitive data never leaves your device
- Local AI models for privacy
- Encrypted data storage

### Permission System
- Granular control over agent actions
- Per-site permissions
- Transparent audit logs

### Content Filtering
- Advanced ad blocking
- Tracker prevention
- Do Not Track header

## Documentation

- [Architecture Document](./ARCHITECTURE.md) - System design and components
- [Development Guide](./DEVELOPMENT_GUIDE.md) - Development workflow and guides
- API Documentation - Coming soon
- User Manual - Coming soon

## Roadmap

### Phase 1: Core Browser ✅
- Basic browser functionality
- Tab management
- Ad-blocking
- Extension support

### Phase 2: AI Integration (In Progress)
- On-device AI setup
- AI Copilot interface
- Basic agent capabilities

### Phase 3: Agentic Features
- Full agentic mode
- Autopilot implementation
- Web automation APIs

### Phase 4: Super Agent
- Task orchestration
- Specialized toolkits
- Complex workflow automation

### Phase 5: MCP Store
- MCP protocol implementation
- Integration registry
- Custom extension system

### Phase 6: Sparkpages & Polish
- Real-time synthesis
- Performance optimization
- User onboarding

## Contributing

Contributions are welcome! Please see [DEVELOPMENT_GUIDE.md](./DEVELOPMENT_GUIDE.md) for details.

## Support

- GitHub Issues: [Report bugs](https://github.com/your-repo/issues)
- Discussions: [Ask questions](https://github.com/your-repo/discussions)
- Email: support@genspark.example

## License

MIT License - see [LICENSE](./LICENSE) for details

## Acknowledgments

Built with:
- Electron
- React
- TypeScript
- Chromium
- And many other open-source projects

---

**Note**: This is an ambitious project that implements cutting-edge AI browser technology. The current version includes the foundational architecture and core features. Advanced agentic capabilities, specialized toolkits, and full MCP integration are under active development.

For detailed development information, see [DEVELOPMENT_GUIDE.md](./DEVELOPMENT_GUIDE.md)