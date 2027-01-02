# CodeFolio – System Design Document

## 1. Project Overview

CodeFolio is a MERN Stack-based Developer Portfolio Builder. It allows developers to create, save and showcase their professional portfolios using ready-made templates.

## 2. Objectives

- Provide an easy way to create developer portfolios.
- Store user profile information, skills and projects.
- Offer multiple portfolio templates.
- Make portfolios publicly accessible through usernames.
- Allow visitors to contact portfolio owners.

## 3. Technologies Used

| Component | Technology |
|---|---|
| Frontend | React.js, Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JWT, bcryptjs |
| Email Service | Resend |
| Frontend Hosting | Vercel |
| Backend Hosting | Render |
| Version Control | Git and GitHub |

## 4. System Architecture

CodeFolio follows a three-tier architecture:

1. **Presentation Layer:** React frontend displays the website, dashboard and portfolio templates.
2. **Application Layer:** Node.js and Express handle API requests, authentication and portfolio operations.
3. **Database Layer:** MongoDB stores user information, skills and projects.

The frontend communicates with the backend using HTTP requests and JSON data.

## 5. Main Modules

### User Module
- User registration API.
- User login API.
- Password hashing using bcryptjs.
- JWT-based authentication.

### Portfolio Builder Module
- Enter personal information.
- Add skills and projects.
- Select a portfolio template.
- Save portfolio information in MongoDB.

### Template Module
CodeFolio provides two templates:
- Minimalist
- Cyberpunk

### Public Portfolio Module
- Displays saved portfolio information.
- Uses a public username-based URL.
- Supports dynamic page titles and SEO metadata.

### Contact Module
- Visitors can submit their name, email and message.
- Messages are sent to the portfolio owner's configured email using Resend.
- The contact form is currently available in the Minimalist template.

## 6. Database Design

The application uses a MongoDB collection named `users`.

The user document includes:

- Name
- Username
- Email
- Password (hashed)
- Bio
- Skills
- Projects
- Template ID
- Pro membership status

## 7. API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/users/register | Register a user |
| POST | /api/users/login | Authenticate a user |
| PUT | /api/portfolio/save | Save portfolio |
| GET | /api/portfolio/:username | Display public portfolio |
| POST | /api/contact/send | Send contact message |

## 8. Application Workflow

1. The user opens CodeFolio.
2. The user enters portfolio information.
3. The frontend sends portfolio data to the backend.
4. The backend validates and processes the request.
5. Portfolio information is stored in MongoDB.
6. The public portfolio route retrieves the saved information.
7. The selected template displays the portfolio.
8. Visitors can use the contact form to message the portfolio owner.

## 9. Deployment

- Frontend: https://code-folio-seven.vercel.app/
- Backend: https://codefolio-backend-28ey.onrender.com
- GitHub: https://github.com/CorreiaSien/CodeFolio

## 10. Future Enhancements

- Add frontend registration and login pages.
- Add email confirmation for visitors.
- Add payment integration for Pro memberships.
- Add more portfolio templates.
- Add profile image uploads.
- Add more customization options.

## 11. Conclusion

CodeFolio demonstrates how the MERN Stack can be used to develop a full-stack web application. It combines React, Node.js, Express and MongoDB to provide a platform for developers to build and showcase their professional portfolios.