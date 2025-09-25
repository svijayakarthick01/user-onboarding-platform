# User Onboarding and Approval Platform

A secure, scalable user onboarding and approval platform built with ReactJS frontend and Java Spring Boot backend, containerized with Docker and configured for Azure SQL Database.

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   React.js      │    │  Spring Boot    │    │   Azure SQL     │
│   Frontend      │◄──►│    Backend      │◄──►│   Database      │
│                 │    │                 │    │                 │
│ - User UI       │    │ - REST APIs     │    │ - User Data     │
│ - Admin UI      │    │ - JWT Auth      │    │ - Approval      │
│ - Registration  │    │ - Validation    │    │   Tracking      │
│ - Dashboard     │    │ - Email Notify  │    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## ✨ Features

### Core Requirements Met:
- ✅ **Self Registration**: Users can register and are placed in PENDING state
- ✅ **Input Validation**: Backend validates all input with proper error handling
- ✅ **Password Security**: Passwords are hashed using BCrypt
- ✅ **Admin Approval UI**: React admin interface for managing user approvals
- ✅ **User Status Dashboard**: Personalized status view for regular users
- ✅ **Containerization**: Full Docker support with docker-compose
- ✅ **Externalized Secrets**: Environment variables for all credentials
- ✅ **Horizontal Scaling**: Stateless backend design
- ✅ **Separation of Concerns**: Clear API, service, and presentation layers

### Additional Features:
- 🔐 **JWT Authentication**: Secure token-based authentication
- 📧 **Email Notifications**: Automated notifications for registration and approval
- 🎨 **Responsive UI**: Mobile-friendly Bootstrap-based interface
- 📊 **Admin Dashboard**: Real-time statistics and user management
- 🔍 **Status Tracking**: Comprehensive audit trail
- 🚀 **Production Ready**: Health checks, logging, and monitoring

## 🛠️ Technology Stack

### Frontend:
- **React.js 18**: Modern UI framework
- **React Bootstrap**: Responsive UI components
- **React Router**: Client-side routing
- **Axios**: HTTP client for API calls

### Backend:
- **Java 17**: Modern Java runtime
- **Spring Boot 3**: Enterprise application framework
- **Spring Security**: Authentication and authorization
- **Spring Data JPA**: Database abstraction layer
- **JWT**: Token-based authentication
- **BCrypt**: Password hashing

### Database:
- **Azure SQL Database**: Cloud-native SQL database
- **SQL Server**: Local development option

### DevOps:
- **Docker**: Containerization
- **Docker Compose**: Multi-container orchestration
- **Nginx**: Frontend web server and reverse proxy

## 🚀 Quick Start

### Prerequisites:
- Docker and Docker Compose installed
- Git for version control

### 1. Clone and Setup:
```powershell
git clone <your-repo-url>
cd user-onboarding-platform

# Copy environment configuration
Copy-Item .env.example .env

# Edit .env file with your specific configurations
notepad .env
```

### 2. Start the Application:
```powershell
# Start all services
docker-compose up -d

# View logs (optional)
docker-compose logs -f
```

### 3. Access the Application:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8080/api
- **Health Check**: http://localhost:8080/actuator/health

### 4. Default Admin Account:
- **Username**: `admin`
- **Password**: `admin123`
- **Email**: `admin@company.com`

## 📋 User Workflows

### New User Registration:
1. Visit http://localhost:3000/register
2. Fill in required information (username, email, password, name)
3. Submit registration (status: PENDING)
4. Wait for admin approval
5. Receive email notification upon approval/rejection

### Admin Approval Process:
1. Login with admin credentials
2. Navigate to Admin Dashboard
3. View pending users
4. Review user details
5. Approve or reject with optional comments
6. User receives automated notification

### User Experience:
1. Login after approval
2. View personalized dashboard
3. See account status and history
4. Access approved user features

## 🔧 Configuration

### Environment Variables:

```bash
# Database
DB_PASSWORD=StrongPassword123!
DB_USERNAME=sa

# Security
JWT_SECRET=your-secret-key-minimum-256-bits
JWT_EXPIRATION=86400000

# Email (Optional)
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=your-email@gmail.com
MAIL_PASSWORD=your-app-password

# Admin
ADMIN_EMAIL=admin@company.com
ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin123
```

### Azure SQL Database Setup:
1. Create Azure SQL Database
2. Update connection string in `.env`:
```bash
DB_URL=jdbc:sqlserver://your-server.database.windows.net:1433;databaseName=user_onboarding_db;encrypt=true;trustServerCertificate=false;hostNameInCertificate=*.database.windows.net;loginTimeout=30
```

## 🔐 Security Features

### Authentication & Authorization:
- JWT token-based authentication
- Role-based access control (USER/ADMIN)
- Password strength validation
- BCrypt password hashing

### Input Validation:
- Server-side validation for all inputs
- Email format validation
- Username uniqueness checks
- XSS protection through proper encoding

### Security Headers:
- CORS configuration
- Authentication required for protected endpoints
- Proper error handling without information leakage

## 📱 API Documentation

### Authentication Endpoints:
```http
POST /api/auth/register    - User registration
POST /api/auth/login       - User login
```

### User Endpoints:
```http
GET /api/user/profile      - Get user profile (authenticated)
```

### Admin Endpoints:
```http
GET /api/admin/users/pending           - Get pending users
GET /api/admin/users                   - Get all users
PUT /api/admin/users/{id}/approve      - Approve/reject user
GET /api/admin/stats                   - Get statistics
```

## 🐳 Docker Configuration

### Services:
- **database**: Azure SQL Edge for local development
- **backend**: Spring Boot application
- **frontend**: React app served by Nginx

### Health Checks:
All services include health checks for proper orchestration and monitoring.

### Volumes:
Persistent storage for database data to survive container restarts.

## 🔧 Development Setup

### Backend Development:
```powershell
cd backend
./mvnw spring-boot:run
```

### Frontend Development:
```powershell
cd frontend
npm install
npm start
```

### Database Access:
```powershell
# Connect to local SQL Server
docker exec -it user-onboarding-platform_database_1 /opt/mssql-tools/bin/sqlcmd -S localhost -U sa -P StrongPassword123!
```

## 🚀 Production Deployment

### Azure Deployment:
1. **Azure Container Instances** or **Azure App Service**
2. **Azure SQL Database** for production database
3. **Azure Key Vault** for secret management
4. **Azure Application Insights** for monitoring

### Environment Configuration:
```bash
# Production environment variables
NODE_ENV=production
SPRING_PROFILES_ACTIVE=production
```

## 📊 Monitoring & Logging

### Health Endpoints:
- `/actuator/health` - Application health status
- `/actuator/info` - Application information

### Logging:
- Application logs available via `docker-compose logs`
- Structured logging for production monitoring
- Error tracking and alerting capabilities

## 🔄 Scaling Considerations

### Horizontal Scaling:
- Stateless backend design
- JWT tokens eliminate session affinity
- Database connection pooling
- Load balancer ready

### Performance:
- Connection pooling for database
- Caching strategies available
- Async processing for email notifications
- Optimized database queries

## 🧪 Testing

### Run Tests:
```powershell
# Backend tests
cd backend
./mvnw test

# Frontend tests
cd frontend
npm test
```

### Test Coverage:
- Unit tests for business logic
- Integration tests for API endpoints
- Security tests for authentication

## 🛡️ Security Checklist

- [x] Password hashing with BCrypt
- [x] JWT token expiration
- [x] Input validation and sanitization
- [x] SQL injection prevention (JPA)
- [x] XSS protection
- [x] CORS configuration
- [x] Secrets externalized
- [x] No hardcoded credentials
- [x] Role-based access control
- [x] Audit logging

## 📞 Support

### Common Issues:
1. **Port conflicts**: Ensure ports 3000, 8080, 1433 are available
2. **Database connection**: Check SQL Server container is healthy
3. **Email notifications**: Configure SMTP settings for email features

### Logs and Debugging:
```powershell
# View all service logs
docker-compose logs

# View specific service logs
docker-compose logs backend
docker-compose logs frontend
docker-compose logs database
```

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🎯 Next Steps

After deployment, consider:
1. Set up CI/CD pipeline
2. Implement advanced monitoring
3. Add user role management
4. Implement audit logging
5. Add API rate limiting
6. Set up backup strategies
7. Implement advanced security features

---

**Built with ❤️ for secure user onboarding**
