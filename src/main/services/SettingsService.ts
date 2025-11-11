import Store from 'electron-store';
import { BrowserSettings } from '../../shared/types';
import { DEFAULT_SETTINGS } from '../../shared/constants';

export class SettingsService {
  private store: Store<{ settings: BrowserSettings }>;

  constructor() {
    this.store = new Store({
      name: 'genspark-settings',
      defaults: {
        settings: DEFAULT_SETTINGS as BrowserSettings,
      },
    });
  }

  async getSettings(): Promise<BrowserSettings> {
    return this.store.get('settings', DEFAULT_SETTINGS as BrowserSettings);
  }

  async updateSettings(updates: Partial<BrowserSettings>): Promise<BrowserSettings> {
    const current = await this.getSettings();
    const updated = this.mergeDeep(current, updates);
    this.store.set('settings', updated);
    return updated;
  }

  async resetSettings(): Promise<BrowserSettings> {
    this.store.set('settings', DEFAULT_SETTINGS as BrowserSettings);
    return DEFAULT_SETTINGS as BrowserSettings;
  }

  private mergeDeep(target: any, source: any): any {
    const output = { ...target };
    if (this.isObject(target) && this.isObject(source)) {
      Object.keys(source).forEach(key => {
        if (this.isObject(source[key])) {
          if (!(key in target)) {
            Object.assign(output, { [key]: source[key] });
          } else {
            output[key] = this.mergeDeep(target[key], source[key]);
          }
        } else {
          Object.assign(output, { [key]: source[key] });
        }
      });
    }
    return output;
  }

  private isObject(item: any): boolean {
    return item && typeof item === 'object' && !Array.isArray(item);
  }
}
