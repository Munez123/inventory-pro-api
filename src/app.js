const express = require('express');
const dotenv = require('dotenv');
const morgan = require('morgan');
const helmet = require('helmet');
const mongoSanitize = require('express-mongo-sanitize');
const cors = require('cors');
const YAML = require('yamljs');
const swaggerUi = require('swagger-ui-express');
const path = require('path');
const errorHandler = require('./middleware/error.middleware');
const auth = require('./routes/auth.routes');
const items = require('./routes/item.routes');
const audit = require('./routes/audit.routes');

// Load env vars
dotenv.config();

// Load the swagger document
const swaggerDocument = YAML.load(path.join(__dirname, '../swagger.yaml'));

const app = express();

// Body parser
app.use(express.json());

// Dev logging middleware
if (process.env.NODE_ENV === 'development') {
    app.use(morgan('dev'));
}

// Security Middlewares
app.use(helmet()); // Set security headers
app.use(cors());   // Enable CORS

// Documentation Route
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Mount Routers
app.use('/api/v1/auth', auth);
app.use('/api/v1/items', items);
app.use('/api/v1/audit', audit);

// Data sanitization against NoSQL query injection
app.use(mongoSanitize()); 
// Basic Health Check Route
app.get('/health', (req, res) => res.status(200).json({ status: 'API is running' }));

// Global Error Handler
app.use(errorHandler);

module.exports = app;