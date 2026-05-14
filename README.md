# Playwright Test Suite

End-to-end and API test suite built with [Playwright](https://playwright.dev/) and TypeScript. Covers both browser-based UI tests and API tests from a single project.

---

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm v9 or higher

---

## Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Install browsers**
   ```bash
   npx playwright install chromium
   ```

3. **Configure environment**
   ```bash
   cp .env.example .env
   ```
   Then edit `.env` with your target URLs:
   ```
   BASE_URL=http://localhost:3000      # web app under test
   API_BASE_URL=http://localhost:8080  # API under test
   ```

---

## Running Tests

| Command | What it does |
|---|---|
| `npm test` | Run all tests (web + API) |
| `npm run test:web` | Run UI tests only (Chromium) |
| `npm run test:api` | Run API tests only (no browser) |
| `npm run test:headed` | Run UI tests with browser visible — useful for debugging |
| `npm run report` | Open the HTML test report |

---

## Project Structure

```
├── playwright.config.ts     # Project config — defines "web" and "api" test projects
├── .env.example             # Environment variable template
│
├── tests/
│   ├── web/                 # Browser-based UI tests
│   └── api/                 # API tests (no browser, uses request context)
│
├── pages/                   # Page Object Models for UI tests
│   └── example.page.ts      # Example POM — one file per page/component
│
├── fixtures/                # Shared test fixtures (e.g. authenticated sessions)
│
└── utils/
    └── env.ts               # Central environment variable access
```

---

## Conventions

### Web tests — Page Object Model (POM)
UI tests use the Page Object Model pattern. Each page or major component gets its own file in `pages/`. Tests import the page class rather than writing locators inline.

```ts
// pages/login.page.ts
export class LoginPage {
  constructor(readonly page: Page) {}
  async login(email: string, password: string) { ... }
}

// tests/web/login.spec.ts
const login = new LoginPage(page);
await login.login('user@example.com', 'password');
```

### API tests — request context
API tests use Playwright's built-in `request` fixture — no browser is launched, keeping them fast.

```ts
test('GET /users returns 200', async ({ request }) => {
  const response = await request.get('/users');
  expect(response.status()).toBe(200);
});
```

### Adding new tests
- **UI test** → create a spec in `tests/web/`, add a Page Object in `pages/` if needed
- **API test** → create a spec in `tests/api/`
- **Shared setup** (e.g. login state, test data) → add a fixture in `fixtures/`

---

## Tips

- Run `npm run test:headed` when writing new UI tests so you can watch what Playwright is doing
- Use `await page.pause()` in headed mode to open the Playwright Inspector for step-by-step debugging
- The HTML report (`npm run report`) shows screenshots, traces, and error details for failed tests
