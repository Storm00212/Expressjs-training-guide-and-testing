# Express Training Guide

A comprehensive, step-by-step guide to building robust REST APIs with **Express.js** and **TypeScript**. This training guide takes you from basic API setup to advanced concepts like authentication, authorization, email integration, and comprehensive testing practices.

##  What You'll Learn

This guide is designed for beginners who want to master Express.js development. By the end, you'll be able to build production-ready APIs with:

- ✅ RESTful API design principles
- ✅ Database integration (SQL Server)
- ✅ Authentication & Authorization (JWT)
- ✅ Role-based access control
- ✅ Email functionality (Nodemailer)
- ✅ Unit & Integration testing (Jest, Supertest)
- ✅ Clean architecture patterns
- ✅ TypeScript best practices

##  Project Structure

The guide is organized into **9 progressive modules**, each building on the previous one:

```
Express-Training-Guide/
├── 0.api-setup/           # Basic Express + TypeScript setup
├── 1.db-conn/             # Database connection with SQL Server
├── 2.CRUD/                # CRUD operations with layered architecture
├── 3.Authentication/      # JWT-based authentication
├── 4.Authorization/       # Route protection with middleware
├── 5.Auth-Roles/          # Role-based access control
├── 6.Sending-Mails/       # Email integration with Nodemailer
├── 7.fundamentals-unit-testing/  # Unit testing basics with Jest
├── 8.unit-testing/        # Advanced unit testing patterns
└── 9.integration-testing/ # Integration testing with Supertest
```

##  Quick Start

### Prerequisites

Before starting, ensure you have:

- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **pnpm** (recommended) or npm - `npm install -g pnpm`
- **SQL Server** (Express edition is free) - [Download here](https://www.microsoft.com/en-us/sql-server/sql-server-downloads)
- **VS Code** (recommended) - [Download here](https://code.visualstudio.com/)
- **Git** - [Download here](https://git-scm.com/)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/express-training-guide.git
   cd express-training-guide
   ```

2. **Navigate to any module:**
   ```bash
   cd 0.api-setup  # Start with the basics
   ```

3. **Install dependencies:**
   ```bash
   pnpm install
   ```

4. **Set up environment variables** (for modules that need them):
   ```bash
   cp .env-example .env
   # Edit .env with your database credentials
   ```

5. **Run the application:**
   ```bash
   pnpm run dev
   ```

##  Module Guide

###  Module 0: API Setup
**Focus:** Express.js fundamentals with TypeScript

Learn the basics of setting up an Express server, handling HTTP requests/responses, and TypeScript configuration.

**Key Topics:**
- Express server setup
- TypeScript configuration
- Basic routing
- Request/Response objects
- Middleware basics

**Start here if:** You're new to Express.js or TypeScript

---

###  Module 1: Database Connection
**Focus:** Connecting Express to SQL Server

Master database connectivity, connection pooling, and basic SQL operations.

**Key Topics:**
- SQL Server setup and configuration
- Connection pooling
- Environment variables
- Basic database queries
- Error handling

**Prerequisites:** Module 0 completed

---

###  Module 2: CRUD Operations
**Focus:** Layered architecture and CRUD operations

Implement Create, Read, Update, Delete operations using a clean, scalable architecture.

**Key Topics:**
- Controller-Service-Repository pattern
- TypeScript interfaces
- SQL parameterized queries
- Error handling
- Modular code organization

**Prerequisites:** Modules 0 & 1 completed

---

###  Module 3: Authentication
**Focus:** User authentication with JWT and bcrypt

Implement secure user registration and login with password hashing.

**Key Topics:**
- JWT token generation/verification
- Password hashing with bcrypt
- User registration flow
- Login authentication
- Security best practices

**Prerequisites:** Module 2 completed

---

###  Module 4: Authorization
**Focus:** Route protection and middleware

Learn to protect API routes and implement access control.

**Key Topics:**
- Express middleware
- JWT authorization middleware
- Route protection strategies
- HTTP status codes
- Security considerations

**Prerequisites:** Module 3 completed

---

###  Module 5: Role-Based Access
**Focus:** Advanced authorization with user roles

Implement role-based access control (admin/user permissions).

**Key Topics:**
- Role-based middleware
- Database schema updates
- Flexible permission systems
- Access control patterns
- Security best practices

**Prerequisites:** Module 4 completed

---

###  Module 6: Email Integration
**Focus:** Email functionality with Nodemailer

Add email capabilities for user verification and notifications.

**Key Topics:**
- Gmail SMTP setup
- Email templates
- User verification system
- Welcome emails
- Error handling

**Prerequisites:** Module 5 completed

---

###  Module 7: Unit Testing Fundamentals
**Focus:** Testing basics with Jest

Learn the fundamentals of unit testing and test-driven development.

**Key Topics:**
- Jest setup and configuration
- Writing unit tests
- AAA testing pattern
- Mocking basics
- Code coverage

**Prerequisites:** Basic JavaScript/TypeScript knowledge

---

###  Module 8: Advanced Unit Testing
**Focus:** Comprehensive testing patterns

Master advanced unit testing techniques for service layers.

**Key Topics:**
- Mocking strategies
- Testing async operations
- Error handling tests
- Database mocking
- Testing best practices

**Prerequisites:** Module 7 completed

---

###  Module 9: Integration Testing
**Focus:** End-to-end API testing

Test complete request-response cycles with Supertest.

**Key Topics:**
- Supertest setup
- API endpoint testing
- Database integration tests
- Error scenario testing
- Test data management

**Prerequisites:** Modules 7 & 8 completed

##  Development Tools

### Essential Tools
- **TypeScript** - Type-safe JavaScript
- **Express.js** - Web framework
- **SQL Server** - Database
- **Jest** - Testing framework
- **Supertest** - HTTP testing
- **Nodemailer** - Email service

### Recommended VS Code Extensions
- TypeScript and JavaScript Language Features
- Prettier - Code formatter
- ESLint
- REST Client (for testing APIs)

##  How to Use This Guide

### For Complete Beginners
1. Start with **Module 0** - Get comfortable with Express basics
2. Follow the modules in order (0 → 1 → 2 → ...)
3. Read the detailed README in each module folder
4. Run the code and experiment with modifications
5. Complete the exercises and challenges

### For Experienced Developers
1. Skip to relevant modules based on your needs
2. Focus on advanced modules (4-9) for production patterns
3. Use the testing modules (7-9) to improve your testing skills
4. Reference the code examples for best practices

### Learning Tips
- **Code Along:** Type out the code instead of copying
- **Experiment:** Modify examples to understand how they work
- **Test Early:** Use the testing modules to validate your understanding
- **Build Projects:** Apply concepts to your own projects
- **Ask Questions:** Each module includes detailed explanations

##  Common Setup Issues

### Database Connection Issues
- Ensure SQL Server is running
- Check TCP/IP is enabled in SQL Server Configuration Manager
- Verify connection string and credentials in `.env`

### Port Already in Use
```bash
# Find process using port 8081
netstat -ano | findstr :8081
# Kill the process
taskkill /PID <PID> /F
```

### Permission Errors
- Run terminal as Administrator
- Check file permissions
- Ensure SQL Server allows your user account

##  Contributing

Contributions are welcome! This guide is designed to help beginners, so:

- **Report Issues:** Found a bug or unclear explanation?
- **Suggest Improvements:** Have a better way to explain something?
- **Add Examples:** More practical examples are always helpful
- **Fix Typos:** Help maintain quality documentation

##  License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

##  Acknowledgments

- Built with ❤️ for the developer community
- Inspired by real-world Express.js development patterns
- Designed for educational purposes

---

**Happy coding! 🚀**

If you find this guide helpful, please ⭐ star the repository and share it with fellow developers learning Express.js!