import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { Review } from '../models/review.model.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_FILE = path.join(__dirname, '../data/reviews.json');

export class ReviewRepository {
  async _readData() {
    try {
      const data = await fs.readFile(DATA_FILE, 'utf-8');
      return JSON.parse(data);
    } catch (error) {
      if (error.code === 'ENOENT') {
        return [];
      }
      throw error;
    }
  }

  async _writeData(data) {
    await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8');
  }

  async findAll() {
    const list = await this._readData();
    return list.map(item => new Review(item));
  }

  async findByCompanyId(companyId) {
    const list = await this._readData();
    const filtered = list.filter(r => r.companyId === String(companyId));
    // Sort reviews by date descending (latest reviews first)
    return filtered
      .map(item => new Review(item))
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  }

  async create(reviewData) {
    const list = await this._readData();
    
    const nextId = list.length > 0 ? String(Math.max(...list.map(r => Number(r.id))) + 1) : '1';
    
    const newReview = new Review({
      ...reviewData,
      id: nextId,
      date: reviewData.date || new Date().toISOString()
    });

    list.push(newReview);
    await this._writeData(list);
    return newReview;
  }
}
