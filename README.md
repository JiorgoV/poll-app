# Poll App

A survey app built with Angular and Supabase. Users can create surveys, vote on them and watch the results update live.

**Live demo:** https://georgios-vavitsas.developerakademie.net/angular-projects/poll-app/survey/24

## Features

- **Ending soon:** Surveys that end soon are shown on top, sorted by end date
- **Survey list:** Switch between active and past surveys and filter both by category
- **Create surveys:** Dialog with required and optional fields, dynamic questions (with single or multiple choice) and up to six answers per question, including validation
- **Vote:** Select answers and submit your vote
- **Live results:** Results update in real time for all visitors via Supabase Realtime
- **Closed surveys:** Past surveys can be viewed, but voting is disabled
- **Responsive:** Optimized for desktop, tablet and mobile (down to 320px)

## Extras

- Votes are counted by a Postgres function (`increment_votes`) – no update rights for visitors and no lost votes when people vote at the same time
- Protection against double submissions when publishing a survey
- Confirmation toast after publishing and voting
- Hover animation on the hero visual (desktop only)
- Collapsible results on mobile
- Keyboard and screen reader friendly (labels, `aria-label`, `aria-expanded`, buttons instead of clickable divs)
- The toast position is not defined in Figma, so I placed it at the top right (desktop) and full width at the top (mobile)

## Tech Stack

- Angular Version: "0.0.0"
- TypeScript
- SCSS (BEM naming)
- Supabase (Postgres database, Realtime)
- Reactive Forms

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Add your Supabase URL and publishable key in `src/environments/environment.ts`
4. Start the development server:
   ```bash
   npm start
   ```
5. Open `http://localhost:4200`

## Author

[Georgios Vavitsas] – [(https://github.com/JiorgoV)]