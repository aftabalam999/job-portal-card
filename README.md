[![React](https://img.shields.io/badge/React-v18.0+-blue.svg)](https://reactjs.org/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow.svg)](https://www.javascript.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Node](https://img.shields.io/badge/Node-v14+-brightgreen.svg)](https://nodejs.org/)

# Job Opening Portal

A modern, responsive job listing application built with React that showcases employment opportunities from top tech companies.

## 🎯 Features

- **Dynamic Job Listings**: Display 10+ job openings with real company data
- **Component-Based Architecture**: Reusable Card component for clean, maintainable code
- **Comprehensive Job Details**:
  - Company branding and logos
  - Job title and role
  - Experience level (Junior, Mid, Senior)
  - Employment type (Full Time, Part Time)
  - Salary range
  - Location
  - Posting date

## 🛠️ Tech Stack

- **Frontend Framework**: React.js
- **Styling**: CSS
- **Language**: JavaScript (ES6+)

## 📁 Project Structure

```
03-Job-opening-Project/
├── src/
│   ├── App.jsx          # Main application component
│   ├── App.css          # Application styles
│   ├── components/
│   │   └── card.jsx     # Reusable Card component
│   └── index.jsx        # Entry point
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:

```bash
cd 03-Job-opening-Project
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

## 📊 Featured Companies

- Google
- Meta (Facebook)
- Amazon
- Apple
- Netflix
- Microsoft
- Uber
- Airbnb
- Spotify
- Adobe

## 🔄 How It Works

The application uses a data-driven approach where job openings are stored in an array of objects. Each job object contains:

- Company branding information
- Job details (title, level, type)
- Compensation and location
- Posting timestamp

The data is then mapped through the Card component to render each job listing dynamically.

## 🎨 Component Details

### Card Component

Displays individual job openings with:

- Company logo
- Job title and company name
- Employment details (type, level)
- Salary information
- Location
- Posted date

## 📈 Future Enhancements

- Add filtering by job level, location, or salary range
- Implement search functionality
- Add sorting options (newest, highest paying, etc.)
- User authentication for saving favorite jobs
- Direct application submission
- Pagination for better performance with large datasets

## 👤 Author

Aftab Alam

## 📝 License

This project is open source and available under the MIT License.

---

**Happy coding! 🎉**
