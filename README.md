# IIIF Book Reader

This is a React-based IIIF book reader application using [Mirador 4](https://projectmirador.org/). It allows users to load and view books from the Bayerische Staatsbibliothek (BSB) by providing a book ID.

## Prerequisites

- Node.js (version 22 or higher recommended)
- npm

## Getting Started

### 1. Install Dependencies

To install the necessary dependencies, run:

```bash
npm install --legacy-peer-deps
```

**Note:** The `--legacy-peer-deps` flag is required to resolve version conflicts between `mirador@4.0.0` and `react-i18next`.

### 2. Run the Development Server

Start the Vite development server with:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

### 3. Run Tests

The project uses [Playwright](https://playwright.dev/) for end-to-end testing.

To run the tests:

1. Ensure the development server is running in another terminal.
2. Execute the tests with:

```bash
npx playwright test
```

Tests will verify that a book can be loaded by its ID and will generate a `docs/images/screenshot.png` upon completion.

## Features

- Load books using BSB IDs (e.g., `bsb00071107`).
- Integrated Mirador viewer for high-quality IIIF manifest rendering.
- Automated testing with Playwright.
