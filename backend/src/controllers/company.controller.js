export class CompanyController {
  constructor({ companyService }) {
    this.companyService = companyService;
  }

  async getAllCompanies(req, res) {
    try {
      const { search, city, sort } = req.query;
      const companies = await this.companyService.getAllCompanies({ search, city, sort });
      return res.status(200).json({
        success: true,
        data: companies
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  async getCompanyById(req, res) {
    try {
      const { id } = req.params;
      const company = await this.companyService.getCompanyById(id);
      return res.status(200).json({
        success: true,
        data: company
      });
    } catch (error) {
      const status = error.message.includes('not found') ? 404 : 400;
      return res.status(status).json({
        success: false,
        error: error.message
      });
    }
  }

  async createCompany(req, res) {
    try {
      const company = await this.companyService.createCompany(req.body);
      return res.status(201).json({
        success: true,
        data: company
      });
    } catch (error) {
      if (error.message === 'Validation failed') {
        return res.status(400).json({
          success: false,
          errors: error.errors
        });
      }
      return res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  async getCities(req, res) {
    try {
      const cities = await this.companyService.getCities();
      return res.status(200).json({
        success: true,
        data: cities
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }
}
