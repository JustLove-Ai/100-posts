# 100 Posts - Find Your Voice

A web application that helps content creators track their journey to publishing 100 posts and discover their unique voice and niche through AI-powered insights.

## Features

- **Progress Tracking**: Monitor your journey from idea to published post across 100 pieces of content
- **AI-Powered Title Generation**: Get creative title suggestions using OpenAI
- **AI Script Writing**: Generate and improve scripts with AI assistance
- **Content Analysis**: Discover your niche, topics, and writing style through AI analysis
- **Status Management**: Track posts through different stages (Idea, Scripting, Scripted, Published)
- **Future Stats Tracking**: Infrastructure ready for tracking video metrics and audience insights

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Database**: MongoDB with Prisma ORM
- **AI**: OpenAI GPT-4
- **Server Actions**: Next.js Server Actions for all CRUD operations

## Getting Started

### Prerequisites

- Node.js 18+ installed
- MongoDB instance (local or cloud)
- OpenAI API key

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd 100-posts
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:

Create a `.env.local` file in the root directory:

```env
DATABASE_URL="mongodb://localhost:27017/100posts"
OPENAI_API_KEY="your-openai-api-key-here"
```

4. Generate Prisma Client:
```bash
npx prisma generate
```

5. (Optional) Push the schema to your database:
```bash
npx prisma db push
```

### Running the Application

Development mode:
```bash
npm run dev
```

Build for production:
```bash
npm run build
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. **Sign In**: Enter your email on the home page to get started
2. **Create Posts**: Use the "New Post" button or AI title generator to create posts
3. **Write Scripts**: Edit posts and use AI to generate or improve scripts
4. **Track Progress**: View your progress toward 100 published posts
5. **Analyze Content**: Once you have posts with scripts, use the analysis feature to discover your niche

## Database Schema

### User
- Tracks user information
- One-to-many relationship with Posts and Analyses

### Post
- Stores post details (title, script, status, platform, etc.)
- Status: IDEA, SCRIPTING, SCRIPTED, PUBLISHED
- Optional one-to-one relationship with Stats

### Analysis
- AI-generated insights about user's content
- Topics, themes, niche, writing style, strengths, and suggestions

### Stats
- Future feature for tracking engagement metrics
- Views, likes, comments, shares, demographic data

## Project Structure

```
100-posts/
├── app/
│   ├── actions/          # Server actions for CRUD operations
│   ├── dashboard/        # Dashboard page
│   ├── layout.tsx        # Root layout
│   ├── page.tsx          # Home page
│   └── globals.css       # Global styles
├── components/
│   ├── dashboard/        # Dashboard-specific components
│   └── ui/              # shadcn/ui components
├── lib/
│   ├── prisma.ts        # Prisma client
│   ├── openai.ts        # OpenAI client
│   └── utils.ts         # Utility functions
├── prisma/
│   └── schema.prisma    # Database schema
└── public/              # Static assets
```

## Future Enhancements

- Full authentication system (OAuth, etc.)
- Stats tracking for published posts
- Analytics dashboard for audience insights
- Content calendar and scheduling
- Collaboration features
- Export functionality (PDF, CSV)
- Mobile app

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for your own purposes.
