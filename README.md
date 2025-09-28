# Protected Next.js App

A comprehensive Next.js application demonstrating advanced authentication, route protection, and user profile management with automatic redirects and modern UI components.

## ✨ Features

### 🔐 **Authentication System**
- **JWT-based authentication** with HTTP-only cookies for security
- **Mock user credentials** for easy testing and demonstration
- **Automatic token validation** and expiration handling
- **Secure login/logout** with proper session management

### 🛡️ **Route Protection**
- **Middleware-based protection** for sensitive routes
- **Automatic redirects** to login for unauthenticated users
- **Profile requirement checks** with automatic profile creation flow
- **Role-based access control** (admin/user roles)

### 👤 **User Profile Management**
- **Complete profile creation** with form validation
- **Automatic profile redirects** for new users
- **Profile editing and updates** with real-time validation
- **Persistent profile data** across sessions

### 🎮 **Interactive Features**
- **Click-the-target game** in the protected game section
- **Real-time scoring** and timer functionality
- **Admin dashboard** with user management interface
- **Responsive design** with dark/light mode support

### 🔄 **Smart Navigation**
- **Next.js Router integration** for smooth client-side navigation
- **Automatic redirects** based on authentication and profile status
- **URL parameter support** for pre-filling login forms
- **Breadcrumb navigation** and intuitive user flows

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd protected-next-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
src/
├── app/
│   ├── api/                    # API routes
│   │   ├── auth/              # Authentication endpoints
│   │   ├── login/route.ts     # Login API
│   │   ├── logout/route.ts    # Logout API
│   │   └── profile/route.ts   # Profile management API
│   ├── admin/page.tsx         # Admin dashboard (protected)
│   ├── game/page.tsx          # Interactive game (protected)
│   ├── profile/page.tsx       # Profile creation/editing
│   ├── login/page.tsx         # Login page with eye button
│   ├── unauthorized/page.tsx  # Access denied page
│   ├── about/page.tsx         # Public about page
│   ├── layout.tsx             # Root layout with navigation
│   └── page.tsx               # Home page
├── components/
│   ├── Navigation.tsx         # Main navigation component
│   └── Providers.tsx          # Context providers wrapper
├── contexts/
│   └── AuthContext.tsx        # Authentication context
├── types/
│   └── auth.ts               # TypeScript type definitions
└── middleware.ts             # Route protection middleware
```

## 🔑 Authentication

### Mock Credentials

The application includes pre-configured test accounts:

| Role  | Email                | Password  |
|-------|---------------------|-----------|
| Admin | admin@example.com   | admin123  |
| User  | user@example.com    | user123   |
| Test  | test@example.com    | test123   |

### Authentication Flow

1. **Login** → User enters credentials on `/login`
2. **Token Generation** → Server creates JWT and sets HTTP-only cookie
3. **Profile Check** → System checks if user has a profile
4. **Automatic Redirect** → User is redirected to create profile if needed
5. **Access Granted** → User can access protected routes

### URL Parameter Support

You can pre-fill the login form using URL parameters:

```
http://localhost:3000/login?email=admin@example.com&password=admin123
```

## 🛡️ Route Protection

### Public Routes
- `/` - Home page (requires profile if authenticated)
- `/about` - About page
- `/login` - Login page
- `/unauthorized` - Access denied page

### Protected Routes
- `/admin` - Admin dashboard (requires authentication + profile)
- `/game` - Interactive game (requires authentication + profile)
- `/profile` - Profile management (requires authentication)

### Protection Levels

1. **Authentication Required** - User must be logged in
2. **Profile Required** - User must have completed profile
3. **Role-based** - Some features require specific roles

## 👤 Profile Management

### Profile Creation
- **Automatic redirect** for new users without profiles
- **Required fields**: First name, Last name
- **Optional fields**: Bio, Phone, Date of birth, Address
- **Preferences**: Theme, Notifications, Language

### Profile Features
- **Real-time validation** with error messages
- **Form persistence** to prevent data loss
- **Responsive design** for all screen sizes
- **Dark/light mode** support

## 🎮 Interactive Game

### Game Features
- **30-second timer** with countdown display
- **Moving target** that changes position randomly
- **Score tracking** with real-time updates
- **Game over screen** with performance feedback
- **High score display** for motivation

### Game Rules
- Click the red target to score 10 points
- Target moves to random positions
- Game ends after 30 seconds
- Try to beat the high scores!

## 🔧 Technology Stack

### Core Framework
- **Next.js 15** - React framework with App Router
- **TypeScript** - Type safety and better development experience
- **React 18** - Modern React with hooks and context

### Styling & UI
- **Tailwind CSS** - Utility-first CSS framework
- **Responsive Design** - Mobile-first approach
- **Dark Mode** - System preference detection
- **Custom Components** - Reusable UI elements

### Authentication & Security
- **JWT Tokens** - Secure authentication
- **HTTP-only Cookies** - XSS protection
- **Middleware Protection** - Server-side route guards
- **CSRF Protection** - SameSite cookie attributes

### State Management
- **React Context** - Global state management
- **Local Storage** - Client-side persistence
- **Server State** - API integration with error handling

## 🚀 Development

### Available Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server

# Code Quality
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript checks
```

### Environment Variables

Create a `.env.local` file for environment-specific configuration:

```env
NODE_ENV=development
NEXTAUTH_SECRET=your-secret-key
NEXTAUTH_URL=http://localhost:3000
```

### Extending the Application

#### Adding New Protected Routes
1. Add route to `protectedRoutes` array in `middleware.ts`
2. Create page component in `src/app/your-route/page.tsx`
3. Add navigation link in `Navigation.tsx`

#### Custom Authentication Provider
1. Replace mock users in `src/app/api/login/route.ts`
2. Update token generation logic
3. Modify middleware token verification

#### Adding New Profile Fields
1. Update `UserProfile` type in `src/types/auth.ts`
2. Add form fields in `src/app/profile/page.tsx`
3. Update API validation in `src/app/api/profile/route.ts`

## 🐛 Troubleshooting

### Common Issues

**Login not working?**
- Check browser console for errors
- Verify development server is running
- Ensure correct credentials are used

**Profile redirect loops?**
- Clear browser cookies and localStorage
- Check middleware configuration
- Verify profile API responses

**Styling issues?**
- Ensure Tailwind CSS is properly configured
- Check for conflicting CSS classes
- Verify responsive breakpoints

## 📚 Learn More

### Documentation
- [Next.js Documentation](https://nextjs.org/docs)
- [Next.js Middleware](https://nextjs.org/docs/app/building-your-application/routing/middleware)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [React Context](https://react.dev/reference/react/createContext)

### Authentication Resources
- [JWT.io](https://jwt.io/) - JWT token debugging
- [OWASP Security](https://owasp.org/) - Web security best practices
- [NextAuth.js](https://next-auth.js.org/) - Authentication library

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Tailwind CSS for the utility-first approach
- React team for the powerful hooks and context API
- All contributors and testers

---

**Happy Coding! 🚀**