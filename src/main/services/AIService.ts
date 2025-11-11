import { AIRequest, AIResponse, AIModel, AIProvider } from '../../shared/types';
import { DEFAULT_MODELS } from '../../shared/constants';
import { SettingsService } from './SettingsService';

export class AIService {
  private models: Map<string, AIModel> = new Map();
  private cache: Map<string, AIResponse> = new Map();
  private settingsService: SettingsService;

  constructor(settingsService: SettingsService) {
    this.settingsService = settingsService;
    this.initializeModels();
  }

  private initializeModels(): void {
    // Initialize available AI models
    const models: AIModel[] = [
      {
        id: 'phi-3-mini',
        name: 'Phi-3 Mini',
        provider: 'local',
        type: 'language',
        capabilities: ['text_generation', 'reasoning'],
        maxTokens: 4096,
        isLocal: true,
      },
      {
        id: 'gpt-4-turbo',
        name: 'GPT-4 Turbo',
        provider: 'openai',
        type: 'language',
        capabilities: ['text_generation', 'code_generation', 'reasoning', 'function_calling'],
        maxTokens: 128000,
        costPer1kTokens: 0.01,
        isLocal: false,
      },
      {
        id: 'claude-3-sonnet',
        name: 'Claude 3 Sonnet',
        provider: 'anthropic',
        type: 'language',
        capabilities: ['text_generation', 'code_generation', 'reasoning', 'function_calling'],
        maxTokens: 200000,
        costPer1kTokens: 0.003,
        isLocal: false,
      },
      {
        id: 'gpt-4-vision',
        name: 'GPT-4 Vision',
        provider: 'openai',
        type: 'vision',
        capabilities: ['text_generation', 'image_understanding'],
        maxTokens: 128000,
        costPer1kTokens: 0.01,
        isLocal: false,
      },
    ];

    models.forEach(model => this.models.set(model.id, model));
  }

  async chat(request: AIRequest): Promise<AIResponse> {
    const startTime = Date.now();
    const settings = await this.settingsService.getSettings();

    // Check cache if enabled
    if (settings.ai.enableCache) {
      const cacheKey = this.getCacheKey(request);
      const cached = this.cache.get(cacheKey);
      if (cached) {
        return { ...cached, cached: true };
      }
    }

    // Select model
    const modelId = request.model || settings.ai.defaultModel;
    const model = this.models.get(modelId);

    if (!model) {
      throw new Error(`Model ${modelId} not found`);
    }

    let response: AIResponse;

    // Route to appropriate provider
    if (model.isLocal && settings.ai.preferLocalModels) {
      response = await this.processLocalModel(request, model);
    } else {
      response = await this.processCloudModel(request, model);
    }

    response.processingTime = Date.now() - startTime;

    // Cache response if enabled
    if (settings.ai.enableCache) {
      const cacheKey = this.getCacheKey(request);
      this.cache.set(cacheKey, response);
    }

    return response;
  }

  async generate(request: AIRequest): Promise<AIResponse> {
    return this.chat(request);
  }

  async analyzePage(context: any): Promise<AIResponse> {
    const prompt = `Analyze the following webpage and provide insights:

URL: ${context.url}
Title: ${context.title}

Content Summary:
${context.content.substring(0, 2000)}

Please provide:
1. A brief summary of the page
2. Key topics and themes
3. Actionable insights
4. Suggested actions or next steps`;

    return this.chat({
      prompt,
      maxTokens: 1024,
      temperature: 0.7,
    });
  }

  getModels(): AIModel[] {
    return Array.from(this.models.values());
  }

  private async processLocalModel(request: AIRequest, model: AIModel): Promise<AIResponse> {
    // For now, this is a placeholder for local LLM processing
    // In a real implementation, this would use transformers.js or llama.cpp

    // Simulate processing
    await new Promise(resolve => setTimeout(resolve, 300));

    return {
      content: `[Local AI Response] This is a simulated response from ${model.name}. In production, this would use on-device AI processing with transformers.js or similar libraries.`,
      model: model.id,
      tokensUsed: Math.floor(request.prompt.length / 4),
      processingTime: 0, // Will be set by caller
    };
  }

  private async processCloudModel(request: AIRequest, model: AIModel): Promise<AIResponse> {
    // Placeholder for cloud AI processing
    // In a real implementation, this would call OpenAI, Anthropic, etc.

    try {
      if (model.provider === 'openai') {
        return await this.processOpenAI(request, model);
      } else if (model.provider === 'anthropic') {
        return await this.processAnthropic(request, model);
      }

      throw new Error(`Provider ${model.provider} not implemented`);
    } catch (error) {
      console.error('Cloud AI error:', error);
      throw error;
    }
  }

  private async processOpenAI(request: AIRequest, model: AIModel): Promise<AIResponse> {
    // Placeholder for OpenAI API call
    // In production, would use OpenAI SDK

    await new Promise(resolve => setTimeout(resolve, 800));

    return {
      content: `[OpenAI Response] This is a simulated response from ${model.name}. In production, this would call the OpenAI API.`,
      model: model.id,
      tokensUsed: Math.floor(request.prompt.length / 4) + 100,
      processingTime: 0,
    };
  }

  private async processAnthropic(request: AIRequest, model: AIModel): Promise<AIResponse> {
    // Placeholder for Anthropic API call
    // In production, would use Anthropic SDK

    await new Promise(resolve => setTimeout(resolve, 1000));

    return {
      content: `[Anthropic Response] This is a simulated response from ${model.name}. In production, this would call the Anthropic API.`,
      model: model.id,
      tokensUsed: Math.floor(request.prompt.length / 4) + 150,
      processingTime: 0,
    };
  }

  private getCacheKey(request: AIRequest): string {
    return `${request.model || 'default'}_${request.prompt}_${request.temperature || 0.7}`;
  }

  async shutdown(): Promise<void> {
    // Cleanup resources
    this.cache.clear();
  }
}
