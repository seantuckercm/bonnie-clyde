
# Bonnie & Clyde - Fashion Rental Platform

A premium peer-to-peer fashion rental marketplace built with Next.js 14+, TypeScript, Tailwind CSS, Supabase, and Clerk Auth.

## Tech Stack

- **Framework:** Next.js 14+ (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Database:** Supabase
- **Authentication:** Clerk

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   - Copy `.env.local.example` to `.env.local`
   - Fill in your Clerk and Supabase credentials

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
bc/
├── app/              # Next.js App Router pages
├── components/       # Reusable React components
├── lib/             # Utility functions and configurations
├── public/          # Static assets
└── ...config files
```

## Environment Variables

See `.env.local.example` for required environment variables:
- Clerk authentication keys
- Supabase database credentials

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## License

ISC
