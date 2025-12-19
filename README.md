# Resume Builder

A modern, AI-powered resume builder that creates tailored resumes based on job descriptions. Built with Next.js, TypeScript, and Google Gemini AI for intelligent resume customization.

## ✨ Features

- **AI-Powered Resume Generation**: Upload job descriptions to generate customized resumes using Google Gemini AI
- **Professional Templates**: Clean, modern resume templates optimized for ATS systems
- **Comprehensive Profile Management**: Manage personal details, education, experience, and projects
- **Real-time Editing**: Edit generated resumes with drag-and-drop functionality
- **PDF Export**: Export resumes as professional PDF documents
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Data Persistence**: Secure storage with MongoDB Atlas

## 🛠️ Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes (Serverless)
- **Database**: MongoDB Atlas
- **AI**: Google Gemini API
- **Styling**: Tailwind CSS with custom design system
- **Testing**: Jest with comprehensive test coverage
- **Deployment**: Vercel

## 📋 Prerequisites

- Node.js 18+ and npm
- MongoDB Atlas account (free tier available)
- Google Gemini API key (free tier available)

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/resume-builder.git
cd resume-builder
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Create a `.env.local` file in the root directory:

```env
# MongoDB Atlas connection string
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/resume-builder

# Google Gemini API key
GEMINI_API_KEY=your_gemini_api_key_here
```

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

## 📜 Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the application for production
- `npm run start` - Start the production server
- `npm run lint` - Run ESLint for code quality checks
- `npm test` - Run the test suite
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Run tests with coverage report

## 🏗️ Project Structure

```
resume-builder/
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── lib/                    # Core utilities
│   ├── ai/                # AI integration (Gemini)
│   └── db/                # Database utilities
│       ├── models/        # Mongoose models
│       └── mongodb.ts     # Database connection
├── docs/                   # Documentation
│   ├── ARCHITECTURE.md    # System architecture
│   ├── DESIGN.md          # Design system
│   ├── PRD.md            # Product requirements
│   └── schema.md         # Database schema
├── tests/                  # Test suite
│   ├── setup.ts          # Test configuration
│   ├── TEST-PLAN.md      # Test strategy
│   └── [component]/      # Component-specific tests
├── public/                # Static assets
└── package.json          # Dependencies and scripts
```

## 🧪 Testing

The project uses Jest for comprehensive testing. Tests are organized by component and include:

- Database connection and model validation
- AI integration testing with mock responses
- API route testing
- Component testing (when implemented)

Run tests with:
```bash
npm test
```

## 📚 Documentation

Detailed documentation is available in the `docs/` directory:

- **[Product Requirements (PRD)](docs/PRD.md)** - Feature specifications and MVP scope
- **[Architecture](docs/ARCHITECTURE.md)** - System design and technical decisions
- **[Design System](docs/DESIGN.md)** - UI/UX guidelines and components
- **[Database Schema](docs/schema.md)** - Data models and relationships
- **[Test Plan](tests/TEST-PLAN.md)** - Testing strategy and coverage

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🚀 Deployment

The application is optimized for deployment on Vercel:

1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

## 📞 Support

For questions or support, please open an issue on GitHub.

---

Built with ❤️ using Next.js and AI-powered by Google Gemini
