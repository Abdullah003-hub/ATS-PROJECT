# ATS - Recruitment & Applicant Tracking System

A modern, full-stack Applicant Tracking System (ATS) designed to streamline the hiring process. Built with the MERN stack (MongoDB, Express, React, Node.js), this platform offers a seamless experience for both recruiters and candidates.

## 🚀 Key Features

### For Candidates
- **User Authentication**: Secure signup and login with role-based access.
- **Job Browsing**: Explore active job openings with advanced filtering (Category, Salary, Location).
- **One-Click Application**: Apply for jobs directly with stored profile data and resumes.
- **Application Tracking**: Monitor the status of your applications (Pending, Reviewed, Shortlisted, etc.) in real-time.
- **Profile Management**: Maintain a professional profile with skills, bio, and resume.

### For Recruiters (Admin/HR)
- **Job Management**: Create, update, and manage job listings.
- **Applicant Management**: View and track candidates for each job.
- **Status Updates**: Review and move candidates through the hiring pipeline.

### General
- **Responsive Design**: Premium, mobile-friendly UI with Dark/Light mode support.
- **Cloud Integration**: Resume uploads handled via Cloudinary.
- **AI-Ready**: Designed for integration with AI-powered candidate matching.

## 🛠️ Technology Stack

- **Frontend**: React.js, Vite, Tailwind CSS, Lucide Icons, React Router.
- **Backend**: Node.js, Express.js.
- **Database**: MongoDB Atlas.
- **Authentication**: JWT (JSON Web Tokens) & Bcrypt.js.
- **File Uploads**: Multer & Cloudinary.
- **Notifications**: Nodemailer for automated emails.

## 📦 Getting Started

### Prerequisites
- Node.js installed.
- MongoDB Atlas account or local MongoDB instance.
- Cloudinary account for file storage.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Abdullah003-hub/ATS-PROJECT.git
   cd ATS-PROJECT
   ```

2. **Backend Setup:**
   ```bash
   cd backend
   npm install
   ```
   Create a `.env` file in the `backend` folder:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_uri
   JWT_SECRET=your_secret_key
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_app_password
   ```

3. **Frontend Setup:**
   ```bash
   cd ../frontend
   npm install
   ```

### Running the Application

From the project root directory, run both servers concurrently:
```bash
npm run dev
```

- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:5000

## 🧪 Database Seeding
To populate the database with sample job data, run:
```bash
cd backend
node seed.js
```

## 🛤️ API Endpoints Overview

| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| POST | `/api/auth/register` | Register new user | Public |
| POST | `/api/auth/login` | Login user | Public |
| GET | `/api/jobs` | Get all open jobs | Public |
| GET | `/api/users/profile` | Get user profile | Private |
| POST | `/api/applications/:jobId` | Apply for a job | Private |
| GET | `/api/applications/my` | Get candidate's apps | Private |

## 📄 License
This project is licensed under the MIT License.
