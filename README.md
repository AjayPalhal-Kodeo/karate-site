# Karate Academy - Next.js Web Application

A modern, responsive web application for a karate academy built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- 🥋 **Professional Landing Page** - Modern design showcasing karate training programs
- 📅 **Booking System** - Comprehensive form for class reservations
- 📱 **Responsive Design** - Mobile-first approach with Tailwind CSS
- ⚡ **Fast Performance** - Built with Next.js 14 for optimal speed
- 🎨 **Custom Styling** - Beautiful UI with custom color schemes and components

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Fonts**: Inter (Google Fonts)
- **Icons**: Emoji-based icons for simplicity

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd karate-booking-app
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── app/
│   ├── globals.css      # Global styles and Tailwind imports
│   ├── layout.tsx       # Root layout component
│   └── page.tsx         # Home page with karate landing
├── components/           # Reusable components (to be added)
└── lib/                 # Utility functions (to be added)
```

## Customization

### Colors
The application uses a custom color scheme defined in `tailwind.config.js`:
- **Primary**: Red-based colors for karate theme
- **Secondary**: Gray-based colors for text and backgrounds

### Components
Custom button components are available in `globals.css`:
- `.btn-primary` - Primary action buttons
- `.btn-secondary` - Secondary action buttons  
- `.btn-outline` - Outline style buttons

## Features to Add

- [ ] Form submission handling
- [ ] Database integration
- [ ] User authentication
- [ ] Admin dashboard
- [ ] Payment processing
- [ ] Class scheduling system
- [ ] Student management
- [ ] Progress tracking

## Deployment

The application can be deployed to:
- Vercel (recommended for Next.js)
- Netlify
- AWS Amplify
- Any Node.js hosting platform

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions, please contact:
- Email: info@karateacademy.com
- Phone: (555) 123-4567

---

Built with ❤️ for the martial arts community
