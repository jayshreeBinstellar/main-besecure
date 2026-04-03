import { Injectable } from '@nestjs/common';
import { AsyncLocalStorage } from 'async_hooks';

@Injectable()
export class UserContextService {
  private static readonly storage = new AsyncLocalStorage<Map<string, any>>();

  setUserId(userId: string) {
    const store = UserContextService.storage.getStore();
    if (store) {
      store.set('userId', userId);
    }
  }

  getUserId(): string | null {
    const store = UserContextService.storage.getStore();
    return store ? store.get('userId') : null;
  }

  runWithContext(callback: () => any) {
    return UserContextService.storage.run(new Map(), callback);
  }
}
