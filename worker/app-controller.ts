import { DurableObject } from 'cloudflare:workers';
import type { SessionInfo } from './types';
import type { Env } from './core-utils';
import type { Comment } from '../../shared/types';
interface StoredState {
  sessions: Record<string, SessionInfo>;
  comments: Record<string, Comment[]>; // slug -> comments[]
}
// 🤖 AI Extension Point: Add session management features
export class AppController extends DurableObject<Env> {
  private state: StoredState = {
    sessions: {},
    comments: {},
  };
  private loaded = false;
  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
  }
  private async ensureLoaded(): Promise<void> {
    if (!this.loaded) {
      this.state = await this.ctx.storage.get<StoredState>('state') || { sessions: {}, comments: {} };
      // Ensure both keys exist for backward compatibility
      if (!this.state.sessions) this.state.sessions = {};
      if (!this.state.comments) this.state.comments = {};
      this.loaded = true;
    }
  }
  private async persist(): Promise<void> {
    await this.ctx.storage.put('state', this.state);
  }
  async addSession(sessionId: string, title?: string): Promise<void> {
    await this.ensureLoaded();
    const now = Date.now();
    this.state.sessions[sessionId] = {
      id: sessionId,
      title: title || `Chat ${new Date(now).toLocaleDateString()}`,
      createdAt: now,
      lastActive: now
    };
    await this.persist();
  }
  async removeSession(sessionId: string): Promise<boolean> {
    await this.ensureLoaded();
    const deleted = delete this.state.sessions[sessionId];
    if (deleted) await this.persist();
    return deleted;
  }
  async updateSessionActivity(sessionId: string): Promise<void> {
    await this.ensureLoaded();
    const session = this.state.sessions[sessionId];
    if (session) {
      session.lastActive = Date.now();
      await this.persist();
    }
  }
  async updateSessionTitle(sessionId: string, title: string): Promise<boolean> {
    await this.ensureLoaded();
    const session = this.state.sessions[sessionId];
    if (session) {
      session.title = title;
      await this.persist();
      return true;
    }
    return false;
  }
  async listSessions(): Promise<SessionInfo[]> {
    await this.ensureLoaded();
    return Object.values(this.state.sessions).sort((a, b) => b.lastActive - a.lastActive);
  }
  async getSessionCount(): Promise<number> {
    await this.ensureLoaded();
    return Object.keys(this.state.sessions).length;
  }
  async getSession(sessionId: string): Promise<SessionInfo | null> {
    await this.ensureLoaded();
    return this.state.sessions[sessionId] || null;
  }
  async clearAllSessions(): Promise<number> {
    await this.ensureLoaded();
    const count = Object.keys(this.state.sessions).length;
    this.state.sessions = {};
    await this.persist();
    return count;
  }
  // New Comment Methods
  async addComment(slug: string, comment: Comment): Promise<void> {
    await this.ensureLoaded();
    if (!this.state.comments[slug]) {
      this.state.comments[slug] = [];
    }
    this.state.comments[slug].push(comment);
    await this.persist();
  }
  async getComments(slug: string): Promise<Comment[]> {
    await this.ensureLoaded();
    return this.state.comments[slug] || [];
  }
}