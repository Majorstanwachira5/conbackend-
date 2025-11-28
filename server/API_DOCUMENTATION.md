# API Documentation

## Swagger UI

The complete interactive API documentation is available at:

**http://localhost:4000/api-docs**

This Swagger UI provides:
- Complete API endpoint documentation
- Request/response schemas
- Interactive testing interface
- Authentication support (JWT Bearer tokens)

## Quick Start

1. Start the server: `npm run dev` or `npm start`
2. Open browser: http://localhost:4000/api-docs
3. Test endpoints directly from the Swagger UI

## Authentication Flow

### For Regular Users

1. **Sign Up**: POST `/api/user/signup`
   - Create a new user account
   - Requires: firstName, lastName, email, role, password

2. **Sign In**: POST `/api/user/signin`
   - Login and receive JWT token
   - Requires: email, password
   - Returns: token, user details

### For Admin Users

1. **Register** (Dev only): POST `/api/auth/register`
   - Create admin account
   - Requires: email, password, name (optional)

2. **Login**: POST `/api/auth/login`
   - Admin login with role-based access
   - Requires: email, password
   - Returns: token with role (super-admin, editor, viewer)

## Using Authentication

After login, use the JWT token in subsequent requests:

```
Authorization: Bearer <your-jwt-token>
```

In Swagger UI:
1. Click the "Authorize" button (lock icon)
2. Enter: `Bearer <your-token>`
3. Click "Authorize"

## API Endpoints Overview

### User Authentication
- `POST /api/user/signup` - Register new user
- `POST /api/user/signin` - User login

### Admin Authentication
- `POST /api/auth/register` - Register admin (dev only)
- `POST /api/auth/login` - Admin login

### Dashboard
- `GET /api/dashboard` - Get statistics (resources, certifications, content, visits, leads)

### Resources
- `GET /api/resources` - List all resources
- `POST /api/resources` - Create resource (admin/editor)
- `PUT /api/resources/:id` - Update resource (admin/editor)
- `DELETE /api/resources/:id` - Delete resource (super-admin only)
- `GET /api/resources/search?q=query&category=cat&type=doc` - Search resources

### Content
- `GET /api/contents` - List all content
- `POST /api/contents` - Create content (admin/editor)
- `PUT /api/contents/:id` - Update content (admin/editor)
- `DELETE /api/contents/:id` - Delete content (super-admin only)
- `GET /api/contents/search?q=query&status=published` - Search content

### Certifications
- `GET /api/certifications` - List all certifications
- `POST /api/certifications` - Create certification (admin/editor)
- `PUT /api/certifications/:id` - Update certification (admin/editor)
- `DELETE /api/certifications/:id` - Delete certification (super-admin only)

### Analytics
- `GET /api/analytics` - Get analytics events (super-admin only)
- `POST /api/analytics` - Record analytics event (super-admin only)

## Role-Based Access Control

### Roles
- **super-admin**: Full access to all endpoints
- **editor**: Can create, read, and update (no delete)
- **viewer**: Read-only access

### Permissions Matrix

| Endpoint | super-admin | editor | viewer |
|----------|-------------|--------|--------|
| Dashboard | ✓ | ✓ | ✓ |
| Resources GET | ✓ | ✓ | ✓ |
| Resources POST/PUT | ✓ | ✓ | ✗ |
| Resources DELETE | ✓ | ✗ | ✗ |
| Content GET | ✓ | ✓ | ✓ |
| Content POST/PUT | ✓ | ✓ | ✗ |
| Content DELETE | ✓ | ✗ | ✗ |
| Certifications GET | ✓ | ✓ | ✓ |
| Certifications POST/PUT | ✓ | ✓ | ✗ |
| Certifications DELETE | ✓ | ✗ | ✗ |
| Analytics | ✓ | ✗ | ✗ |

## Example Requests

### 1. User Sign Up
```bash
curl -X POST http://localhost:4000/api/user/signup \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "phoneNumber": "+1234567890",
    "role": "consultant",
    "password": "SecurePass123!"
  }'
```

### 2. User Sign In
```bash
curl -X POST http://localhost:4000/api/user/signin \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "SecurePass123!"
  }'
```

### 3. Add Resource (with auth)
```bash
curl -X POST http://localhost:4000/api/resources \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "title": "GDPR Compliance Guide",
    "type": "document",
    "url": "https://example.com/gdpr.pdf",
    "category": "compliance",
    "metadata": {"author": "John Doe", "pages": 50}
  }'
```

### 4. Search Resources
```bash
curl -X GET "http://localhost:4000/api/resources/search?q=GDPR&category=compliance" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### 5. Add Content
```bash
curl -X POST http://localhost:4000/api/contents \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "title": "Data Protection Best Practices",
    "slug": "data-protection-best-practices",
    "body": "Full content here...",
    "status": "published"
  }'
```

### 6. Record Analytics Event
```bash
curl -X POST http://localhost:4000/api/analytics \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "event": "visits",
    "value": 1
  }'
```

### 7. Get Dashboard Stats
```bash
curl -X GET http://localhost:4000/api/dashboard \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Response Formats

### Success Response
```json
{
  "ok": true
}
```

### Error Response
```json
{
  "error": "Error message description"
}
```

### Authentication Response
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "role": "consultant"
}
```

## Testing

Use the included test script:
```bash
chmod +x test_endpoints.sh
./test_endpoints.sh
```

Or use the Swagger UI for interactive testing at http://localhost:4000/api-docs

## Environment Variables

Required in `.env`:
```
PORT=4000
MONGO_URI=mongodb://localhost:27017/dataprotect
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_DB=dataprotect
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
JWT_SECRET=your_secret_key_change_in_production
```

## Notes

- All timestamps are in ISO 8601 format
- JWT tokens expire after 8 hours
- Search is case-insensitive
- MongoDB is used for: Users, Admins, Resources, Content, Certifications
- PostgreSQL is used for: Analytics events
