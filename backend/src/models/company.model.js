export class Company {
  constructor({ id, name, location, city, foundedOn, logoBgColor, logoType, rating = 0, reviewCount = 0 }) {
    this.id = id;
    this.name = name;
    this.location = location;
    this.city = city;
    this.foundedOn = foundedOn; // Format: YYYY-MM-DD
    this.logoBgColor = logoBgColor || '#6c5ce7';
    this.logoType = logoType || 'default';
    this.rating = Number(rating);
    this.reviewCount = Number(reviewCount);
  }

  static validate(data) {
    const errors = [];
    if (!data.name || typeof data.name !== 'string' || data.name.trim() === '') {
      errors.push('Company name is required and must be a non-empty string.');
    }
    if (!data.location || typeof data.location !== 'string' || data.location.trim() === '') {
      errors.push('Location is required.');
    }
    if (!data.city || typeof data.city !== 'string' || data.city.trim() === '') {
      errors.push('City is required.');
    }
    if (!data.foundedOn || !/^\d{4}-\d{2}-\d{2}$/.test(data.foundedOn)) {
      errors.push('Founded On date is required and must be in YYYY-MM-DD format.');
    }
    return {
      isValid: errors.length === 0,
      errors
    };
  }
}
