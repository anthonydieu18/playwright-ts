import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright Global Configuration
 *
 * This file controls how all tests are executed.
 *
 * Responsibilities:
 * - Test execution behavior
 * - Browser configuration
 * - Reporting
 * - Parallel execution
 * - Retry strategy
 * - Global test settings
 */

export default defineConfig({

  /**
   * Location of all test specification files.
   *
   * Best Practice:
   * Keep test scripts separated from framework code (src/).
   */
  testDir: './tests',

  /**
   * Execute test files in parallel whenever possible.
   *
   * Benefits:
   * - Faster execution
   * - Better CPU utilization
   *
   * Requirement:
   * Tests must be independent (no shared state).
   */
  fullyParallel: true,

  /**
   * Prevent accidentally committing test.only().
   *
   * Example:
   * Developer leaves:
   *
   * test.only(...)
   *
   * Entire CI will fail immediately.
   */
  forbidOnly: !!process.env.CI,

  /**
   * Retry strategy.
   *
   * Local:
   *   retries = 0
   *   -> Fail immediately for faster debugging.
   *
   * CI:
   *   retries = 2
   *   -> Reduce flaky failures caused by infrastructure.
   */
  retries: process.env.CI ? 2 : 0,

  /**
   * Number of parallel workers.
   *
   * Local:
   *   Use all available CPU cores.
   *
   * CI:
   *   Run one worker for more stable execution.
   *   (Can be increased later depending on CI resources.)
   */
  workers: process.env.CI ? 1 : undefined,

  /**
   * Test report.
   *
   * HTML report is simple, readable,
   * and built into Playwright.
   */
  reporter: 'html',

  /**
   * Shared settings applied to every browser project.
   */
  use: {

    /**
     * Run browser with UI.
     *
     * During framework development,
     * visual execution is easier to debug.
     *
     * Recommendation:
     * Local  -> false
     * CI     -> true
     */
    headless: false,

    /**
     * Fixed browser resolution.
     *
     * Prevents inconsistent UI caused by
     * responsive layouts.
     */
    viewport: {
      width: 1440,
      height: 900,
    },

    /**
     * Maximum waiting time for user actions.
     *
     * Example:
     * page.click()
     * page.fill()
     */
    actionTimeout: 10000,

    /**
     * Maximum waiting time for page navigation.
     *
     * Example:
     * page.goto()
     * page.reload()
     */
    navigationTimeout: 30000,

    /**
     * Capture screenshots only when tests fail.
     *
     * Saves storage while keeping
     * useful debugging information.
     */
    screenshot: 'only-on-failure',

    /**
     * Keep video only for failed tests.
     *
     * Avoid generating unnecessary files.
     */
    video: 'retain-on-failure',

    /**
     * Generate Playwright Trace only
     * after the first failure retry.
     *
     * Trace includes:
     * - Timeline
     * - DOM snapshots
     * - Network
     * - Console logs
     * - Screenshots
     *
     * One of Playwright's strongest debugging features.
     */
    trace: 'on-first-retry',
  },

  /**
   * Browser Projects
   *
   * Each project represents one execution environment.
   *
   * Example:
   * Login.spec.ts
   *      ↓
   * Chromium
   * Firefox
   * WebKit
   *
   * During framework development,
   * we only enable WebKit because
   * Chromium is not supported on the current macOS.
   */
  projects: [

    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },

    // {
    //   name: 'webkit',
    //   use: {
    //     ...devices['Desktop Safari'],
    //   },
    // },
  ],

  /**
   * Used when testing local web applications.
   *
   * Playwright will automatically start
   * the application before executing tests.
   *
   * Not required for public websites
   * such as https://demoqa.com
   */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});