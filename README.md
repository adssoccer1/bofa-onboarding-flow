# BofA Onboarding Flow

Account onboarding wizard for Bank of America. Multi-step form for new customer account creation with personal info collection, account type selection, and application review.

## Tech Stack

- Angular 14.2.x
- Angular Material 14.x (legacy/pre-MDC components)
- TypeScript 4.7
- SCSS
- Karma/Jasmine for unit tests

## Prerequisites

- Node.js 16.x (required for Angular 14)
- Angular CLI 14.2.x (`npm install -g @angular/cli@14.2`)

## Getting Started

```bash
npm install
```

## Development Server

```bash
ng serve
```

Navigate to `http://localhost:4200/`.

## Build

```bash
ng build
```

## Running Unit Tests

```bash
ng test              # watch mode
ng test --watch=false # single run
```

## Project Structure

```
src/app/
├── onboarding/         # Onboarding feature module (lazy-loaded)
│   └── components/
│       ├── personal-info-step/
│       ├── account-type-step/
│       └── review-step/
└── app.component        # Main stepper container
```
