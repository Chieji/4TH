import { v4 as uuidv4 } from 'uuid';
import {
  AgentState,
  AgentTask,
  AgentMode,
  TaskType,
  SubTask,
  TaskResult,
  AgentPermissions,
} from '../../shared/types';
import { AGENT_MODES, DEFAULT_SETTINGS } from '../../shared/constants';
import { AIService } from './AIService';
import { SettingsService } from './SettingsService';

export class AgentService {
  private state: AgentState;
  private aiService: AIService;
  private settingsService: SettingsService;
  private currentTaskPromise: Promise<TaskResult> | null = null;

  constructor(aiService: AIService, settingsService: SettingsService) {
    this.aiService = aiService;
    this.settingsService = settingsService;

    this.state = {
      mode: 'disabled',
      isActive: false,
      taskHistory: [],
      permissions: this.getDefaultPermissions(),
    };
  }

  async start(mode: AgentMode): Promise<void> {
    this.state.mode = mode;
    this.state.isActive = true;

    console.log(`Agent started in ${mode} mode`);
  }

  async stop(): Promise<void> {
    this.state.isActive = false;

    if (this.currentTaskPromise) {
      // Wait for current task to complete or timeout
      await Promise.race([
        this.currentTaskPromise,
        new Promise(resolve => setTimeout(resolve, 5000)),
      ]);
    }

    console.log('Agent stopped');
  }

  async setMode(mode: AgentMode): Promise<void> {
    this.state.mode = mode;

    // Adjust permissions based on mode
    if (mode === 'autopilot') {
      this.state.permissions = {
        ...this.state.permissions,
        canNavigate: true,
        canFillForms: true,
        requiresConfirmation: false,
      };
    } else if (mode === 'agentic') {
      this.state.permissions = {
        ...this.state.permissions,
        canNavigate: true,
        requiresConfirmation: true,
      };
    } else if (mode === 'copilot') {
      this.state.permissions = {
        ...this.state.permissions,
        canNavigate: false,
        canFillForms: false,
        requiresConfirmation: true,
      };
    }
  }

  async executeTask(taskType: TaskType, description: string, params?: any): Promise<TaskResult> {
    if (!this.state.isActive) {
      throw new Error('Agent is not active');
    }

    const task: AgentTask = {
      id: uuidv4(),
      type: taskType,
      description,
      status: 'pending',
      subtasks: [],
      startTime: Date.now(),
    };

    this.state.currentTask = task;
    this.state.taskHistory.push(task);

    try {
      task.status = 'in_progress';

      // Decompose task into subtasks
      const subtasks = await this.decomposeTask(task, params);
      task.subtasks = subtasks;

      // Execute subtasks
      const results = await this.executeSubtasks(subtasks);

      // Synthesize results
      const result = await this.synthesizeResults(task, results);

      task.status = 'completed';
      task.result = result;
      task.endTime = Date.now();

      return result;
    } catch (error) {
      task.status = 'failed';
      task.error = error instanceof Error ? error.message : 'Unknown error';
      task.endTime = Date.now();

      throw error;
    } finally {
      this.state.currentTask = undefined;
    }
  }

  getState(): AgentState {
    return { ...this.state };
  }

  private async decomposeTask(task: AgentTask, params?: any): Promise<SubTask[]> {
    const subtasks: SubTask[] = [];

    // Use AI to decompose complex tasks
    const prompt = `Decompose the following task into concrete subtasks:

Task Type: ${task.type}
Description: ${task.description}
Parameters: ${JSON.stringify(params || {})}

Provide a JSON array of subtasks with the following structure:
[
  {
    "description": "Subtask description",
    "model": "appropriate_model_id"
  }
]

Keep subtasks atomic and executable.`;

    try {
      const response = await this.aiService.chat({
        prompt,
        maxTokens: 1024,
        temperature: 0.3,
      });

      // Parse AI response
      const decomposed = JSON.parse(response.content);

      decomposed.forEach((item: any) => {
        subtasks.push({
          id: uuidv4(),
          description: item.description,
          status: 'pending',
          model: item.model,
        });
      });
    } catch (error) {
      console.error('Task decomposition error:', error);

      // Fallback: create basic subtasks
      subtasks.push({
        id: uuidv4(),
        description: task.description,
        status: 'pending',
        model: 'gpt-4-turbo',
      });
    }

    return subtasks;
  }

  private async executeSubtasks(subtasks: SubTask[]): Promise<any[]> {
    const results: any[] = [];

    for (const subtask of subtasks) {
      try {
        subtask.status = 'in_progress';

        // Execute subtask using appropriate AI model
        const response = await this.aiService.chat({
          prompt: subtask.description,
          model: subtask.model,
          maxTokens: 2048,
        });

        subtask.result = response.content;
        subtask.status = 'completed';
        results.push(response.content);
      } catch (error) {
        subtask.status = 'failed';
        subtask.error = error instanceof Error ? error.message : 'Unknown error';
        throw error;
      }
    }

    return results;
  }

  private async synthesizeResults(task: AgentTask, results: any[]): Promise<TaskResult> {
    // Use AI to synthesize subtask results into final result
    const prompt = `Synthesize the following subtask results into a coherent final result:

Task: ${task.description}
Subtask Results:
${results.map((r, i) => `${i + 1}. ${r}`).join('\n')}

Provide a comprehensive final result that addresses the original task.`;

    try {
      const response = await this.aiService.chat({
        prompt,
        maxTokens: 2048,
        temperature: 0.5,
      });

      return {
        success: true,
        data: response.content,
        metadata: {
          taskId: task.id,
          subtaskCount: task.subtasks.length,
          totalTime: Date.now() - task.startTime,
        },
      };
    } catch (error) {
      throw new Error('Failed to synthesize results');
    }
  }

  private getDefaultPermissions(): AgentPermissions {
    const settings = DEFAULT_SETTINGS.agent;

    return {
      canNavigate: false,
      canFillForms: false,
      canMakePurchases: false,
      canAccessApis: false,
      canModifyPage: false,
      requiresConfirmation: settings.confirmAutonomousActions,
    };
  }

  async shutdown(): Promise<void> {
    await this.stop();
  }
}
