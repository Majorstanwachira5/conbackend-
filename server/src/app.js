require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./config/swagger');

const connectMongo = require('./config/mongo');
const pg = require('./config/postgres');
const authRoutes = require('./routes/auth');
const dashboardRoutes = require('./routes/dashboard');
const resourcesRoutes = require('./routes/resources');
const certificationsRoutes = require('./routes/certifications');
const contentsRoutes = require('./routes/contents');
const analyticsRoutes = require('./routes/analytics');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Connect databases
connectMongo().then(()=>console.log('MongoDB connected')).catch(err=>console.error('Mongo connection error',err));
pg.init().then(()=>console.log('Postgres connected')).catch(err=>console.error('PG connection error',err));

// Swagger Documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
  customCss: '.swagger-ui .topbar { display: none }',
  customSiteTitle: 'DataProtect Co. API Documentation'
}));

// Public health
app.get('/', (req, res) => {
  res.json({ 
    message: 'Welcome to the DataProtect Co. consultancy platform API.',
    documentation: 'http://localhost:4000/api-docs'
  });
});

app.get('/health', (req,res)=> res.json({ok:true, env: process.env.NODE_ENV || 'development'}));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/resources', resourcesRoutes);
app.use('/api/certifications', certificationsRoutes);
app.use('/api/contents', contentsRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/user', require('./routes/user'));

const PORT = process.env.PORT || 4000;
app.listen(PORT, ()=> console.log(`Server listening on http://localhost:${PORT}`));
