## Design Goals

This framework is designed with the following principles:

- Clean Architecture
- SOLID
- DRY
- Reusability
- Scalability
- Maintainability
- Parallel Execution
- Enterprise-ready Structure

# Playwright Automation Framework

A production-ready Playwright + TypeScript automation framework built with clean architecture and scalable design principles.

---

## Tech Stack

- Playwright
- TypeScript
- Node.js
- HTML Report
- GitHub Actions (coming soon)

---

## Project Structure

```text
playwright-framework/

├── src/
│   ├── pages/
│   ├── components/
│   ├── fixtures/
│   ├── config/
│   ├── utils/
│   ├── models/
│   └── data/
│
├── tests/
│
├── playwright.config.ts
├── package.json
└── README.md
```

---

## Installation

Clone repository

```bash
git clone <repository-url>
```

Move to project

```bash
cd playwright-framework
```

Install dependencies

```bash
npm install
```

Install Playwright browsers

```bash
npx playwright install
```

---

## Run Tests

Run all tests

```bash
npx playwright test
```

Run specific test

```bash
npx playwright test tests/practice-form.spec.ts
```

Run using WebKit only

```bash
npx playwright test --project=webkit
```

Run in headed mode

```bash
npx playwright test --headed
```

Run in debug mode

```bash
npx playwright test --debug
```

---

## Reports

Generate HTML Report

```bash
npx playwright show-report
```

---

## Current Browser

Current development environment

- WebKit (Safari)

> Chromium and Firefox are temporarily disabled because the current local macOS environment does not support the latest Playwright browser binaries.

---

## Configuration

Main configuration file

```text
playwright.config.ts
```

Contains

- Browser configuration
- Parallel execution
- Retry strategy
- Reporter
- Screenshot
- Video
- Trace

---

## Development Status

Current Progress

- [x] Project initialization
- [x] Playwright configuration
- [x] WebKit configuration
- [ ] BasePage
- [ ] BaseComponent
- [ ] ConfigManager
- [ ] Logger
- [ ] PracticeFormPage
- [ ] Test Data Builder
- [ ] GitHub Actions
- [ ] Docker