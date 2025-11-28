const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'DataProtect Co. Consultancy Platform API',
      version: '1.0.0',
      description: 'Complete API documentation for the DataProtect Co. consultancy platform including user authentication, resources, content management, certifications, and analytics.',
      contact: {
        name: 'API Support',
        email: 'support@dataprotect.co'
      }
    },
    servers: [
      {
        url: 'http://localhost:4000',
        description: 'Development server'
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Enter JWT token obtained from login/signin endpoint'
        }
      },
      schemas: {
        Error: {
          type: 'object',
          properties: {
            error: {
              type: 'string',
              example: 'Error message'
            }
          }
        },
        Success: {
          type: 'object',
          properties: {
            ok: {
              type: 'boolean',
              example: true
            }
          }
        },
        User: {
          type: 'object',
          required: ['firstName', 'lastName', 'email', 'role', 'password'],
          properties: {
            firstName: {
              type: 'string',
              example: 'John'
            },
            lastName: {
              type: 'string',
              example: 'Doe'
            },
            email: {
              type: 'string',
              format: 'email',
              example: 'john.doe@example.com'
            },
            phoneNumber: {
              type: 'string',
              example: '+1234567890'
            },
            role: {
              type: 'string',
              example: 'consultant'
            },
            password: {
              type: 'string',
              format: 'password',
              example: 'SecurePass123!'
            }
          }
        },
        UserResponse: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              example: '507f1f77bcf86cd799439011'
            },
            email: {
              type: 'string',
              example: 'john.doe@example.com'
            }
          }
        },
        SignInRequest: {
          type: 'object',
          required: ['email', 'password'],
          properties: {
            email: {
              type: 'string',
              format: 'email',
              example: 'john.doe@example.com'
            },
            password: {
              type: 'string',
              format: 'password',
              example: 'SecurePass123!'
            }
          }
        },
        AuthResponse: {
          type: 'object',
          properties: {
            token: {
              type: 'string',
              example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'
            },
            firstName: {
              type: 'string',
              example: 'John'
            },
            lastName: {
              type: 'string',
              example: 'Doe'
            },
            email: {
              type: 'string',
              example: 'john.doe@example.com'
            },
            role: {
              type: 'string',
              example: 'consultant'
            }
          }
        },
        AdminRegister: {
          type: 'object',
          required: ['email', 'password'],
          properties: {
            email: {
              type: 'string',
              format: 'email',
              example: 'admin@dataprotect.co'
            },
            password: {
              type: 'string',
              format: 'password',
              example: 'AdminPass123!'
            },
            name: {
              type: 'string',
              example: 'Admin User'
            }
          }
        },
        AdminLogin: {
          type: 'object',
          required: ['email', 'password'],
          properties: {
            email: {
              type: 'string',
              format: 'email',
              example: 'admin@dataprotect.co'
            },
            password: {
              type: 'string',
              format: 'password',
              example: 'AdminPass123!'
            }
          }
        },
        AdminAuthResponse: {
          type: 'object',
          properties: {
            token: {
              type: 'string',
              example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'
            },
            name: {
              type: 'string',
              example: 'Admin User'
            },
            email: {
              type: 'string',
              example: 'admin@dataprotect.co'
            },
            role: {
              type: 'string',
              enum: ['super-admin', 'editor', 'viewer'],
              example: 'super-admin'
            }
          }
        },
        Resource: {
          type: 'object',
          properties: {
            _id: {
              type: 'string',
              example: '507f1f77bcf86cd799439011'
            },
            title: {
              type: 'string',
              example: 'GDPR Compliance Guide'
            },
            type: {
              type: 'string',
              example: 'document'
            },
            url: {
              type: 'string',
              example: 'https://example.com/gdpr-guide.pdf'
            },
            category: {
              type: 'string',
              example: 'compliance'
            },
            metadata: {
              type: 'object',
              example: { author: 'John Doe', pages: 50 }
            },
            created_at: {
              type: 'string',
              format: 'date-time'
            },
            updated_at: {
              type: 'string',
              format: 'date-time'
            }
          }
        },
        ResourceInput: {
          type: 'object',
          required: ['title'],
          properties: {
            title: {
              type: 'string',
              example: 'GDPR Compliance Guide'
            },
            type: {
              type: 'string',
              example: 'document'
            },
            url: {
              type: 'string',
              example: 'https://example.com/gdpr-guide.pdf'
            },
            category: {
              type: 'string',
              example: 'compliance'
            },
            metadata: {
              type: 'object',
              example: { author: 'John Doe', pages: 50 }
            }
          }
        },
        Content: {
          type: 'object',
          properties: {
            _id: {
              type: 'string',
              example: '507f1f77bcf86cd799439011'
            },
            title: {
              type: 'string',
              example: 'Data Protection Best Practices'
            },
            slug: {
              type: 'string',
              example: 'data-protection-best-practices'
            },
            body: {
              type: 'string',
              example: 'Full content body here...'
            },
            status: {
              type: 'string',
              enum: ['draft', 'published'],
              example: 'published'
            },
            updated_at: {
              type: 'string',
              format: 'date-time'
            }
          }
        },
        ContentInput: {
          type: 'object',
          required: ['title', 'slug'],
          properties: {
            title: {
              type: 'string',
              example: 'Data Protection Best Practices'
            },
            slug: {
              type: 'string',
              example: 'data-protection-best-practices'
            },
            body: {
              type: 'string',
              example: 'Full content body here...'
            },
            status: {
              type: 'string',
              enum: ['draft', 'published'],
              example: 'draft'
            }
          }
        },
        Certification: {
          type: 'object',
          properties: {
            _id: {
              type: 'string',
              example: '507f1f77bcf86cd799439011'
            },
            title: {
              type: 'string',
              example: 'ISO 27001 Certification'
            },
            body: {
              type: 'string',
              example: 'Certification details...'
            },
            issued_by: {
              type: 'string',
              example: 'ISO Organization'
            },
            valid_until: {
              type: 'string',
              format: 'date',
              example: '2025-12-31'
            },
            created_at: {
              type: 'string',
              format: 'date-time'
            }
          }
        },
        CertificationInput: {
          type: 'object',
          required: ['title'],
          properties: {
            title: {
              type: 'string',
              example: 'ISO 27001 Certification'
            },
            body: {
              type: 'string',
              example: 'Certification details...'
            },
            issued_by: {
              type: 'string',
              example: 'ISO Organization'
            },
            valid_until: {
              type: 'string',
              format: 'date',
              example: '2025-12-31'
            }
          }
        },
        AnalyticsEvent: {
          type: 'object',
          properties: {
            id: {
              type: 'integer',
              example: 1
            },
            event: {
              type: 'string',
              example: 'visits'
            },
            value: {
              type: 'integer',
              example: 1
            },
            created_at: {
              type: 'string',
              format: 'date-time'
            }
          }
        },
        AnalyticsInput: {
          type: 'object',
          required: ['event'],
          properties: {
            event: {
              type: 'string',
              example: 'visits'
            },
            value: {
              type: 'integer',
              example: 1
            }
          }
        },
        Dashboard: {
          type: 'object',
          properties: {
            resources: {
              type: 'integer',
              example: 25
            },
            certifications: {
              type: 'integer',
              example: 5
            },
            contents: {
              type: 'integer',
              example: 42
            },
            visits: {
              type: 'integer',
              example: 1250
            },
            leads: {
              type: 'integer',
              example: 87
            }
          }
        }
      }
    },
    security: []
  },
  apis: ['./src/routes/*.js']
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
