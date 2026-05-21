import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { Company } from '../models/company.model.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_FILE = path.join(__dirname, '../data/companies.json');

export class CompanyRepository {
  async _readData() {
    try {
      const data = await fs.readFile(DATA_FILE, 'utf-8');
      return JSON.parse(data);
    } catch (error) {
      // If file doesn't exist, return empty array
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
    return list.map(item => new Company(item));
  }

  async findById(id) {
    const list = await this._readData();
    const item = list.find(c => c.id === String(id));
    return item ? new Company(item) : null;
  }

  async findByName(name) {
    const list = await this._readData();
    const item = list.find(c => c.name.toLowerCase() === name.toLowerCase().trim());
    return item ? new Company(item) : null;
  }

  async create(companyData) {
    const list = await this._readData();
    
    // Generate simple incremental ID
    const nextId = list.length > 0 ? String(Math.max(...list.map(c => Number(c.id))) + 1) : '1';
    
    const newCompany = new Company({
      ...companyData,
      id: nextId
    });

    list.push(newCompany);
    await this._writeData(list);
    return newCompany;
  }

  async update(company) {
    const list = await this._readData();
    const index = list.findIndex(c => c.id === String(company.id));
    if (index === -1) {
      throw new Error(`Company with ID ${company.id} not found.`);
    }

    list[index] = {
      ...list[index],
      name: company.name,
      location: company.location,
      city: company.city,
      foundedOn: company.foundedOn,
      logoBgColor: company.logoBgColor,
      logoType: company.logoType,
      rating: company.rating,
      reviewCount: company.reviewCount
    };

    await this._writeData(list);
    return new Company(list[index]);
  }
}
