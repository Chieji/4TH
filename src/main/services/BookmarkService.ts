import { v4 as uuidv4 } from 'uuid';
import Store from 'electron-store';
import { Bookmark } from '../../shared/types';

export class BookmarkService {
  private store: Store<{ bookmarks: Bookmark[] }>;

  constructor() {
    this.store = new Store({
      name: 'bookmarks',
      defaults: { bookmarks: [] },
    });
  }

  add(bookmark: Omit<Bookmark, 'id' | 'createdAt'>): Bookmark {
    const newBookmark: Bookmark = {
      ...bookmark,
      id: uuidv4(),
      createdAt: Date.now(),
    };

    const bookmarks = this.store.get('bookmarks');
    bookmarks.push(newBookmark);
    this.store.set('bookmarks', bookmarks);

    return newBookmark;
  }

  remove(id: string): boolean {
    const bookmarks = this.store.get('bookmarks');
    const filtered = bookmarks.filter(b => b.id !== id);

    if (filtered.length === bookmarks.length) return false;

    this.store.set('bookmarks', filtered);
    return true;
  }

  getAll(): Bookmark[] {
    return this.store.get('bookmarks');
  }

  search(query: string): Bookmark[] {
    const bookmarks = this.store.get('bookmarks');
    const lowerQuery = query.toLowerCase();

    return bookmarks.filter(
      b =>
        b.title.toLowerCase().includes(lowerQuery) ||
        b.url.toLowerCase().includes(lowerQuery) ||
        b.tags?.some(tag => tag.toLowerCase().includes(lowerQuery))
    );
  }
}
