export class Review {
  constructor({ id, companyId, fullName, subject, reviewText, rating, date }) {
    this.id = id;
    this.companyId = companyId;
    this.fullName = fullName;
    this.subject = subject;
    this.reviewText = reviewText;
    this.rating = Number(rating);
    this.date = date || new Date().toISOString();
  }

  static validate(data) {
    const errors = [];
    if (!data.companyId) {
      errors.push('Company ID is required.');
    }
    if (!data.fullName || typeof data.fullName !== 'string' || data.fullName.trim() === '') {
      errors.push('Full name is required.');
    }
    if (!data.subject || typeof data.subject !== 'string' || data.subject.trim() === '') {
      errors.push('Subject is required.');
    }
    if (!data.reviewText || typeof data.reviewText !== 'string' || data.reviewText.trim() === '') {
      errors.push('Review description is required.');
    }
    const rating = Number(data.rating);
    if (isNaN(rating) || rating < 1 || rating > 5) {
      errors.push('Rating must be a number between 1 and 5.');
    }
    return {
      isValid: errors.length === 0,
      errors
    };
  }
}
