# DataProtect Co. - Backend API

Complete REST API with MongoDB and PostgreSQL for the DataProtect consultancy platform.

## Features

- ✅ Express.js REST API
- ✅ MongoDB (Mongoose) for document storage
- ✅ PostgreSQL (Knex) for relational data
- ✅ JWT Authentication
- ✅ Role-based access control
- ✅ Swagger API documentation
- ✅ Docker support

## Quick Start

### Using Docker (Recommended)

```bash
docker-compose up --build
```

The API will be available at http://localhost:4000

### Manual Setup

1. **Install dependencies**:
```bash
cd server
npm install
```

2. **Configure environment**:
```bash
cp server/.env.example server/.env
# Edit .env with your database credentials
```

3. **Start databases** (if not using Docker):
```bash
# MongoDB
mongod

# PostgreSQL
# Make sure PostgreSQL is running
```

4. **Run migrations**:
```bash
npm run migrate
```

5. **Seed database**:
```bash
npm run seed
```

6. **Start server**:
```bash
npm run dev
```

## Environment Variables

Copy `.env.example` to `.env` and configure:

```env
PORT=4000
JWT_SECRET=your-secret-key
MONGO_URI=mongodb://root:example@mongo:27017/oohokay?authSource=admin
PG_HOST=postgres
PG_PORT=5432
PG_USER=oohokay
PG_PASSWORD=oohokay_pass
PG_DATABASE=oohokay_db
```

## API Documentation

Interactive API documentation available at:
- **Swagger UI**: http://localhost:4000/api-docs

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register admin
- `POST /api/auth/login` - Admin login
- `POST /api/user/signup` - User signup
- `POST /api/user/signin` - User signin

### Resources
- `GET /api/resources` - List resources
- `POST /api/resources` - Create resource
- `PUT /api/resources/:id` - Update resource
- `DELETE /api/resources/:id` - Delete resource

### Content
- `GET /api/contents` - List content
- `POST /api/contents` - Create content
- `PUT /api/contents/:id` - Update content
- `DELETE /api/contents/:id` - Delete content

### Certifications
- `GET /api/certifications` - List certifications
- `POST /api/certifications` - Create certification
- `PUT /api/certifications/:id` - Update certification
- `DELETE /api/certifications/:id` - Delete certification

### Dashboard & Analytics
- `GET /api/dashboard` - Dashboard statistics
- `GET /api/analytics` - Analytics events
- `POST /api/analytics` - Record event

## Default Credentials

**Admin:**
- Email: admin@oohokay.com
- Password: Password123!

⚠️ **Change these in production!**

## Database Schema

### MongoDB Collections
- users
- admins
- resources
- contents
- certifications

### PostgreSQL Tables
- analytics_events

## Tech Stack

- Node.js
- Express.js
- MongoDB + Mongoose
- PostgreSQL + Knex
- JWT
- bcryptjs
- Swagger

## Scripts

```bash
npm start          # Start production server
npm run dev        # Start development server
npm run migrate    # Run database migrations
npm run seed       # Seed database
```

## Docker Services

- **server**: Node.js API (port 4000)
- **mongo**: MongoDB (port 27017)
- **postgres**: PostgreSQL (port 5432)
- **adminer**: Database admin UI (port 8080)

## Production Deployment

1. Use managed databases (MongoDB Atlas, AWS RDS)
2. Set strong JWT_SECRET
3. Enable HTTPS
4. Configure CORS for your domain
5. Set up monitoring and logging
6. Implement rate limiting

## Related Repositories

- **User Website**: https://github.com/Majorstanwachira5/consultancy-field
- **Admin CRM**: https://github.com/Majorstanwachira5/consultancy-crm

## License

Proprietary - DataProtect Co.
