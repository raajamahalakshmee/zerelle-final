# Zerelle Frontend

A modern, responsive skincare AI web interface built with React, featuring personalized recommendations, interactive skin quizzes, and a beautiful user experience.

## 🚀 Features

### Core Features
- **AI-Powered Skin Quiz**: Interactive questionnaire to determine skin type and concerns
- **Personalized Recommendations**: AI-driven product suggestions based on quiz results
- **User Authentication**: Secure login/signup with form validation
- **Responsive Design**: Mobile-first approach with TailwindCSS
- **Modern UI/UX**: Beautiful animations and smooth interactions

### Key Components
- **Homepage**: Visually appealing landing page with brand messaging
- **Dashboard**: Personalized user dashboard with recommendations and routine tracking
- **Product Catalog**: Browse and search skincare products
- **Product Details**: Comprehensive product information with reviews
- **Skin Quiz**: Multi-step questionnaire with progress tracking
- **User Profile**: Account management and preferences

## 🎨 Design System

### Color Palette
- **Primary Coffee**: `#6F4E37` - Main brand color
- **Tortilla**: `#F4E2D8` - Light background and accents
- **Coffee Light**: `#8B6B4A` - Hover states
- **Coffee Dark**: `#5A3E2E` - Text and emphasis

### Typography
- **Primary Font**: Inter (Sans-serif)
- **Display Font**: Playfair Display (Serif)

## 🛠️ Tech Stack

- **React 18** - UI framework
- **React Router DOM** - Client-side routing
- **TailwindCSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Hook Form** - Form handling and validation
- **Axios** - HTTP client for API calls
- **React Hot Toast** - Toast notifications
- **Lucide React** - Icon library

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the frontend directory:
   ```env
   REACT_APP_API_URL=http://localhost:5000/api
   ```

4. **Start the development server**
   ```bash
   npm start
   ```

The application will be available at `http://localhost:3000`

## 🏗️ Project Structure

```
frontend/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── Navbar.js          # Navigation component
│   │   ├── Footer.js          # Footer component
│   │   └── ProductCard.js     # Product display card
│   ├── pages/
│   │   ├── Home.js            # Landing page
│   │   ├── Login.js           # Authentication page
│   │   ├── Signup.js          # Registration page
│   │   ├── Dashboard.js       # User dashboard
│   │   ├── SkinQuiz.js        # Interactive quiz
│   │   └── ProductDetail.js   # Product details page
│   ├── utils/
│   │   ├── AuthContext.js     # Authentication context
│   │   └── api.js            # API utilities
│   ├── App.js                 # Main application component
│   ├── index.js              # Application entry point
│   └── index.css             # Global styles
├── package.json
├── tailwind.config.js        # TailwindCSS configuration
└── postcss.config.js         # PostCSS configuration
```

## 🎯 Key Features Implementation

### Authentication System
- JWT-based authentication
- Protected routes
- Form validation with React Hook Form
- Password strength indicator
- Social login support (ready for implementation)

### Skin Quiz
- Multi-step questionnaire
- Progress tracking
- Multiple choice and multi-select questions
- Real-time validation
- Results page with personalized recommendations

### Product Management
- Product catalog with filtering
- Detailed product pages
- Wishlist functionality
- Shopping cart integration
- Product reviews and ratings

### Responsive Design
- Mobile-first approach
- Breakpoint-specific layouts
- Touch-friendly interactions
- Optimized for all screen sizes

## 🔧 Available Scripts

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm eject` - Eject from Create React App

## 🌐 API Integration

The frontend is designed to work with a RESTful API backend. Key endpoints:

- **Authentication**: `/api/auth/*`
- **Products**: `/api/products/*`
- **Quiz**: `/api/quiz/*`
- **User Preferences**: `/api/preferences/*`

## 🎨 Customization

### Styling
- All styles use TailwindCSS utility classes
- Custom color palette defined in `tailwind.config.js`
- Component-specific styles in `index.css`

### Components
- Modular component architecture
- Reusable components with props
- Consistent design patterns

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Netlify
1. Connect your repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `build`

### Deploy to Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

---

Built with ❤️ for Zerelle Skincare
