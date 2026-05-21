import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

import { CompanyRepository } from './repositories/company.repository.js';
import { ReviewRepository } from './repositories/review.repository.js';

import { CompanyService } from './services/company.service.js';
import { ReviewService } from './services/review.service.js';

import { CompanyController } from './controllers/company.controller.js';
import { ReviewController } from './controllers/review.controller.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// 4-Layer Architecture Dependency Wires (Simple Dependency Injection Container)
const companyRepository = new CompanyRepository();
const reviewRepository = new ReviewRepository();

const companyService = new CompanyService({ companyRepository });
const reviewService = new ReviewService({ reviewRepository, companyRepository });

const companyController = new CompanyController({ companyService });
const reviewController = new ReviewController({ reviewService });

// API Endpoints
// Company Routes
app.get('/api/companies', (req, res) => companyController.getAllCompanies(req, res));
app.get('/api/companies/cities', (req, res) => companyController.getCities(req, res));
app.get('/api/companies/:id', (req, res) => companyController.getCompanyById(req, res));
app.post('/api/companies', (req, res) => companyController.createCompany(req, res));

// Review Routes
app.get('/api/reviews/company/:companyId', (req, res) => reviewController.getReviewsForCompany(req, res));
app.post('/api/reviews', (req, res) => reviewController.createReview(req, res));

// Serve Frontend static build assets in production
const frontendDistPath = path.join(__dirname, '../../frontend/dist');
app.use(express.static(frontendDistPath));

// Fallback to SPA for any non-API routes (helps React Router/SPA flow)
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api')) {
    return next();
  }
  res.sendFile(path.join(frontendDistPath, 'index.html'), (err) => {
    if (err) {
      // If frontend hasn't been built yet, output a helper message
      res.status(200).send(`
        <html>
          <head><title>Review & RATE Backend</title></head>
          <body style="font-family: sans-serif; padding: 40px; text-align: center;">
            <h2>Review & RATE Server Running Successfully</h2>
            <p>API service is live at <code>/api/companies</code>.</p>
            <p style="color: #666;">Frontend static files will be served here once built (run <code>npm run build</code> in the frontend folder).</p>
          </body>
        </html>
      `);
    }
  });
});

export default app;
