import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DB_DIR = path.join(process.cwd(), 'data');

if (!fs.existsSync(DB_DIR)) {
  fs.mkdirSync(DB_DIR);
}

class SimpleDB<T extends { id: string }> {
  private filePath: string;

  constructor(collectionName: string) {
    this.filePath = path.join(DB_DIR, `${collectionName}.json`);
    if (!fs.existsSync(this.filePath)) {
      fs.writeFileSync(this.filePath, JSON.stringify([]));
    }
  }

  private read(): T[] {
    try {
      const data = fs.readFileSync(this.filePath, 'utf-8');
      return JSON.parse(data);
    } catch (e) {
      return [];
    }
  }

  private write(data: T[]): void {
    fs.writeFileSync(this.filePath, JSON.stringify(data, null, 2));
  }

  getAll(): T[] {
    return this.read();
  }

  getById(id: string): T | undefined {
    return this.read().find(item => item.id === id);
  }

  find(predicate: (item: T) => boolean): T[] {
    return this.read().filter(predicate);
  }

  findOne(predicate: (item: T) => boolean): T | undefined {
    return this.read().find(predicate);
  }

  create(item: Omit<T, 'id'>): T {
    const data = this.read();
    const newItem = { ...item, id: Math.random().toString(36).substr(2, 9) } as T;
    data.push(newItem);
    this.write(data);
    return newItem;
  }

  update(id: string, updates: Partial<T>): T | undefined {
    const data = this.read();
    const index = data.findIndex(item => item.id === id);
    if (index === -1) return undefined;
    data[index] = { ...data[index], ...updates };
    this.write(data);
    return data[index];
  }

  delete(id: string): boolean {
    const data = this.read();
    const newData = data.filter(item => item.id !== id);
    if (data.length === newData.length) return false;
    this.write(newData);
    return true;
  }
}

export const Users = new SimpleDB<any>('users');
export const Businesses = new SimpleDB<any>('businesses');
export const Tasks = new SimpleDB<any>('tasks');
export const Logs = new SimpleDB<any>('logs');
export const Content = new SimpleDB<any>('content');
export const Analytics = new SimpleDB<any>('analytics');
export const Referrals = new SimpleDB<any>('referrals');
export const Experiments = new SimpleDB<any>('experiments');
export const Campaigns = new SimpleDB<any>('campaigns');
