import { Company } from '../models/company.model.js';

export class CompanyService {
  constructor({ companyRepository }) {
    this.companyRepository = companyRepository;
  }

  async getAllCompanies({ search = '', city = '', sort = 'Name' } = {}) {
    let list = await this.companyRepository.findAll();

    // 1. Filter by search query (case-insensitive on name, location)
    if (search.trim() !== '') {
      const query = search.toLowerCase().trim();
      list = list.filter(
        company =>
          company.name.toLowerCase().includes(query) ||
          company.location.toLowerCase().includes(query)
      );
    }

    // 2. Filter by City
    if (city.trim() !== '') {
      const cityQuery = city.toLowerCase().trim();
      list = list.filter(company => company.city.toLowerCase() === cityQuery);
    }

    // 3. Sort companies
    if (sort === 'Name') {
      list.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === 'Rating') {
      list.sort((a, b) => b.rating - a.rating || a.name.localeCompare(b.name));
    } else if (sort === 'ReviewsCount') {
      list.sort((a, b) => b.reviewCount - a.reviewCount || a.name.localeCompare(b.name));
    } else if (sort === 'Newest') {
      list.sort((a, b) => new Date(b.foundedOn) - new Date(a.foundedOn));
    }

    return list;
  }

  async getCompanyById(id) {
    if (!id) {
      throw new Error('Company ID is required.');
    }
    const company = await this.companyRepository.findById(id);
    if (!company) {
      throw new Error(`Company with ID ${id} not found.`);
    }
    return company;
  }

  async createCompany(companyData) {
    // Run domain validations
    const validation = Company.validate(companyData);
    if (!validation.isValid) {
      const err = new Error('Validation failed');
      err.errors = validation.errors;
      throw err;
    }

    // Check if company name already exists
    const existing = await this.companyRepository.findByName(companyData.name);
    if (existing) {
      const err = new Error('Validation failed');
      err.errors = ['A company with this name already exists.'];
      throw err;
    }

    // Generate random premium colors for branding avatars if not provided
    const premiumColors = ['#3b3e66', '#2d6a4f', '#d97706', '#3b82f6', '#7c3aed', '#db2777', '#0891b2', '#4b5563'];
    const randomColor = premiumColors[Math.floor(Math.random() * premiumColors.length)];

    // Generate logo initials/type based on name
    let logoType = 'default';
    const words = companyData.name.trim().split(/\s+/);
    let logoText = '';
    if (words.length >= 2) {
      logoText = (words[0][0] + words[1][0]).toUpperCase();
    } else if (words.length === 1) {
      logoText = words[0].substring(0, 2).toUpperCase();
    }

    const payload = {
      ...companyData,
      logoBgColor: companyData.logoBgColor || randomColor,
      logoType: companyData.logoType || logoType,
      logoText: logoText,
      rating: 0,
      reviewCount: 0
    };

    return await this.companyRepository.create(payload);
  }

  async getCities() {
    const list = await this.companyRepository.findAll();
    const cities = list.map(c => c.city);
    // Return unique sorted cities
    return [...new Set(cities)].sort();
  }
}
