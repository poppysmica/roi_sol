# Solla.AI - Work ROI Calculator SaaS

A beautiful, modern SaaS application that helps professionals calculate and optimize their work ROI. Built with Next.js 14, TypeScript, and shadcn/ui.

## Features

- **ROI Calculation Engine**: Analyze tasks based on role, industry, and company context
- **Beautiful Dark Theme**: Modern purple-accented dark UI similar to shadcn.com
- **Interactive Visualizations**: Animated charts and graphs powered by Recharts
- **30-Day Roadmap**: AI-generated action plan to maximize your impact
- **Export Options**: Export results to CSV, Slack, or Email
- **Progress Tracking**: Track milestones and measure improvement
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **Charts**: Recharts
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Data Storage**: localStorage (MVP)

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## How It Works

1. **Input Form**: Enter your company, role, industry, and weekly tasks
2. **ROI Analysis**: The engine calculates financial impact for each task based on:
   - Role-specific multipliers (Sales, Marketing, Engineering, etc.)
   - Industry benchmarks (SaaS, Enterprise, E-commerce, etc.)
   - Task complexity and effort levels
3. **Results Dashboard**: View animated ROI totals, charts, and task prioritization
4. **Roadmap**: Get a personalized 30-day plan to maximize your impact

## ROI Calculation Logic

The app uses rule-based calculations with keyword matching:

- **Sales**: Demos ($25k), Calls ($15k), Proposals ($30k)
- **Marketing**: Campaigns ($10k), Blog posts ($5k), Webinars ($12k)
- **Engineering**: Features ($20k), Bug fixes ($8k), Refactoring ($12k)
- **Customer Success**: Onboarding ($12k), Renewals ($20k), Support ($5k)
- **Product**: Research ($8k), Design ($10k), Specs ($12k)

Industry multipliers adjust base values (SaaS: 1.2x, Enterprise: 1.5x, etc.)

## Project Structure

```
roi_sol/
├── app/
│   ├── page.tsx           # Landing page with input form
│   ├── results/           # ROI analysis results
│   └── roadmap/           # 30-day improvement plan
├── components/
│   ├── ui/                # shadcn/ui components
│   └── animated-number.tsx
├── lib/
│   ├── utils.ts           # Utility functions
│   └── roi-calculator.ts  # Core ROI logic
└── public/
```

## Key Features

### Landing Page
- Hero section with gradient effects
- Multi-field input form (Company, Role, Industry, Tasks)
- Feature cards showcasing benefits
- Mobile-responsive design

### Results Page
- Animated total ROI counter
- Interactive bar chart with color coding
- High-ROI vs Low-ROI task columns
- "Stop Doing" list for low-value tasks
- Export buttons (CSV, Slack, Email)
- Key insights and suggestions

### Roadmap Page
- 4-week improvement plan
- Interactive milestone checklists
- Progress tracking with localStorage
- Week-by-week focus areas
- Success tips and best practices

## Customization

### Colors
Edit `app/globals.css` to customize the purple accent colors:
```css
--primary: 263 70% 60%;  /* Purple hue */
--accent: 263 70% 60%;
```

### ROI Rules
Modify `lib/roi-calculator.ts` to adjust:
- Base ROI values per task type
- Industry multipliers
- Role-specific calculations
- Suggestion algorithms

## Future Enhancements

- [ ] OpenAI integration for smarter task analysis
- [ ] Supabase backend for data persistence
- [ ] User authentication and profiles
- [ ] Team analytics and benchmarking
- [ ] PDF export with beautiful templates
- [ ] Slack bot integration
- [ ] Historical tracking and trends

## License

MIT

## Author

Built with Claude Code
