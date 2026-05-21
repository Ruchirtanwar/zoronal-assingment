export class ReviewController {
  constructor({ reviewService }) {
    this.reviewService = reviewService;
  }

  async getReviewsForCompany(req, res) {
    try {
      const { companyId } = req.params;
      const reviews = await this.reviewService.getReviewsForCompany(companyId);
      return res.status(200).json({
        success: true,
        data: reviews
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  async createReview(req, res) {
    try {
      const result = await this.reviewService.createReview(req.body);
      return res.status(201).json({
        success: true,
        data: result
      });
    } catch (error) {
      if (error.message === 'Validation failed') {
        return res.status(400).json({
          success: false,
          errors: error.errors
        });
      }
      const status = error.message.includes('does not exist') ? 404 : 500;
      return res.status(status).json({
        success: false,
        error: error.message
      });
    }
  }
}
