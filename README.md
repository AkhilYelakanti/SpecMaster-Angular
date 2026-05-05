# SpecMaster: Technical Specification Builder (Angular Version)

A professional-grade web application designed to help software architects and developers build high-quality Technical Specification Documents. Built with modern Angular.

## Tech Stack

This application has been migrated from React to **Angular 19**:

- **Framework**: [Angular 19](https://angular.dev/) (Standalone Components)
- **State Management**: Angular Signals
- **Build Tool**: [Vite 6](https://vitejs.dev/) via [AnalogJS](https://analogjs.org/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Icons**: [Lucide Angular](https://lucide.dev/guide/angular)
- **Rich Text**: [ngx-markdown](https://github.com/jirikrepl/ngx-markdown)

## Features

- **Document Templates**: Choose between "New Project" or "Fix/Enhancement" templates.
- **Signal-Based Data Binding**: Real-time updates using modern Angular state management.
- **Image Integration**: Direct support for pasting images into Markdown fields.
- **Professional Export**: Live print-preview and PDF-ready output.

## Prerequisites

- **Node.js**: Version 18.20.0 or later
- **Package Manager**: npm

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start development server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```

## Note on Architecture
This app uses **Standalone Components**, meaning no traditional `AppModule`. Configuration is managed in `main.ts` using `bootstrapApplication`. Icons are centrally managed in `src/app/lucide-icons.module.ts`.
