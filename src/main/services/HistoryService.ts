import { v4 as uuidv4 } from 'uuid';
import Store from 'electron-store';
import { HistoryEntry } from '../../shared/types';

export class HistoryService {
  private store: Store<{ history: HistoryEntry[] }>;

  constructor() {
    this.store = new Store({
      name: 'history',
      defaults: { history: [] },
    });
  }

  add(url: string, title: string): HistoryEntry {
    const history = this.store.get('history');

    // Check if URL already exists
    const existing = history.find(h => h.url === url);

    if (existing) {
      existing.visitTime = Date.now();
      existing.visitCount++;
      this.store.set('history', history);
      return existing;
    }

    const entry: HistoryEntry = {
      id: uuidv4(),
      url,
      title,
      visitTime: Date.now(),
      visitCount: 1,
    };

    history.unshift(entry);

    // Keep only last 10000 entries
    if (history.length > 10000) {
      history.splice(10000);
    }

    this.store.set('history', history);
    return entry;
  }

  get(limit: number = 100, offset: number = 0): HistoryEntry[] {
    const history = this.store.get('history');
    return history.slice(offset, offset + limit);
  }

  search(query: string): HistoryEntry[] {
    const history = this.store.get('history');
    const lowerQuery = query.toLowerCase();

    return history.filter(
      h =>
        h.title.toLowerCase().includes(lowerQuery) ||
        h.url.toLowerCase().includes(lowerQuery)
    );
  }

  clear(): void {
    this.store.set('history', []);
  }
}
