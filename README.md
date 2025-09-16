# Meeting Cost Calculator

A mobile-optimized web application that tracks meeting costs by calculating attendee hourly rates, provides efficiency metrics, and suggests cost-saving alternatives with meeting planning capabilities.

## Tech Stack

- **Frontend**: Next.js 14 with TypeScript
- **Styling**: Tailwind CSS with shadcn/ui components
- **Database**: Convex.dev (reactive database)
- **Authentication**: Clerk
- **Deployment**: Vercel

## Features

### Phase 1 (Completed)
- ✅ Next.js project with TypeScript and Tailwind CSS
- ✅ Clerk authentication integration
- ✅ Convex database setup with schemas
- ✅ Basic layout and navigation structure
- ✅ shadcn/ui component library
- ✅ Meeting creation flow
- ✅ Dashboard with meeting overview
- ✅ Attendee selection with cost calculation

### Phase 2 (Next Steps)
- [ ] Live meeting cost tracking
- [ ] Real-time cost updates during meetings
- [ ] Meeting templates system
- [ ] Analytics dashboard with charts
- [ ] Team management functionality

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Convex account
- Clerk account

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd meeting-cost-calculator
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**

   Copy `.env.local.example` to `.env.local` and fill in your credentials:

   ```bash
   # Convex
   CONVEX_DEPLOYMENT=your-convex-deployment-url
   NEXT_PUBLIC_CONVEX_URL=your-convex-url

   # Clerk
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your-clerk-publishable-key
   CLERK_SECRET_KEY=your-clerk-secret-key
   NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
   NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
   NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
   NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard
   ```

4. **Set up Convex**
   ```bash
   npx convex dev
   ```
   Follow the prompts to connect to your Convex deployment.

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**

   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/                    # App Router pages
│   ├── (auth)/            # Authentication pages
│   ├── (dashboard)/       # Protected dashboard pages
│   └── globals.css        # Global styles
├── components/            # Reusable components
│   ├── ui/               # shadcn/ui components
│   ├── layout/           # Layout components
│   └── meeting/          # Meeting-specific components
├── lib/                  # Utility functions
└── middleware.ts         # Clerk authentication middleware

convex/                   # Convex backend
├── schema.ts            # Database schema
├── organizations.ts     # Organization queries/mutations
├── users.ts            # User queries/mutations
└── meetings.ts         # Meeting queries/mutations
```

## Key Components

### Meeting Creation Flow
- **MeetingForm**: Complete form for creating meetings
- **AttendeeSelector**: Multi-select component for choosing attendees
- Cost calculation based on hourly rates and duration

### Layout System
- **DashboardLayout**: Main layout with sidebar navigation
- **Navigation**: Desktop and mobile navigation components
- **Header**: Top header with user profile

### Database Schema
- **Organizations**: Company/team data
- **Users**: Team member profiles with hourly rates
- **Meetings**: Meeting data with cost tracking
- **Meeting Attendees**: Junction table for meeting participants

## Development Guidelines

### Adding New Features
1. Create components in appropriate directories
2. Use TypeScript for type safety
3. Follow existing patterns for styling with Tailwind CSS
4. Add Convex queries/mutations for data operations

### Code Style
- Use TypeScript strict mode
- Follow existing naming conventions
- Implement responsive design (mobile-first)
- Use shadcn/ui components when possible

## Deployment

### Vercel Deployment
1. Connect your repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Environment Variables for Production
- Set all variables from `.env.local` in your hosting platform
- Ensure Convex deployment is configured for production
- Update Clerk settings for production domain

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.
