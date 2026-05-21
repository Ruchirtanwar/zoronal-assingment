import { Review } from '../models/review.model.js';

export class ReviewService {
  constructor({ reviewRepository, companyRepository }) {
    this.reviewRepository = reviewRepository;
    this.companyRepository = companyRepository;
  }

  async getReviewsForCompany(companyId) {
    if (!companyId) {
      throw new Error('Company ID is required.');
    }
    return await this.reviewRepository.findByCompanyId(companyId);
  }

  async createReview(reviewData) {
    // 1. Core validations
    const validation = Review.validate(reviewData);
    if (!validation.isValid) {
      const err = new Error('Validation failed');
      err.errors = validation.errors;
      throw err;
    }

    // 2. Verify target company exists
    const company = await this.companyRepository.findById(reviewData.companyId);
    if (!company) {
      throw new Error(`Target company with ID ${reviewData.companyId} does not exist.`);
    }

    // 3. Create the review
    const newReview = await this.reviewRepository.create(reviewData);

    // 4. Calculate new average rating & count for the company
    const newCount = company.reviewCount + 1;
    // Calculate new average: (oldAverage * oldCount + newRating) / newCount
    // Round to nearest 0.5 or 0.1 for high precision. Standard rounded to 1 decimal place.
    const rawRating = ((company.rating * company.reviewCount) + Number(reviewData.rating)) / newCount;
    const newRating = Math.round(rawRating * 10) / 10;

    // 5. Update the company in the repo
    company.reviewCount = newCount;
    company.rating = newRating;
    await this.companyRepository.update(company);

    return {
      review: newReview,
      updatedCompany: company
    };
  }
}
