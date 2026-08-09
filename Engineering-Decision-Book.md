# Technical Decision Log

This document records important technical decisions, design rationale, and lessons learned while building the Playwright framework.

---

# 1. Selenium Mindset != Playwright Mindset

One of the biggest mistakes when learning Playwright is trying to recreate Selenium Framework.

Playwright is NOT Selenium with different syntax.

Playwright already solves many Selenium pain points internally.

Therefore, do NOT blindly port Selenium framework into Playwright.

---

# 2. Auto Waiting

## Selenium

Most actions require explicit waiting.

Example

driver.findElement()

↓

WebDriverWait

↓

click()

Without waiting, tests become flaky.

---



## Playwright

Playwright automatically waits before every action.

Before clicking an element, Playwright checks

- Attached
- Visible
- Stable
- Enabled

Therefore

DO NOT wrap every action with additional waiting.

Extra waits usually make tests slower without increasing stability.

Decision

✓ Trust Playwright Auto Waiting whenever possible.

---



# 3. Do NOT wrap Playwright APIs unnecessarily

Coming from Selenium, many engineers create helper methods such as

click()

fill()

type()

select()

inside BasePage.

Example

BasePage.click(locator)

↓

locator.click()

This wrapper adds almost no business value.

Decision

Use Playwright Locator API directly unless additional business logic is required.

---



# 4. BasePage Responsibility

BasePage should only contain behaviors common to ALL pages.

Examples

✓ goto()

✓ waitForPageLoaded()

✓ getTitle()

✓ getCurrentUrl()

✓ takeScreenshot()

BasePage SHOULD NOT contain

✗ login()

✗ click()

✗ fill()

✗ readExcel()

✗ createUser()

Reason

Follow Single Responsibility Principle.

---



# 5. Browser Architecture

Selenium

WebDriver

↓

Browser

Playwright

Browser

↓

BrowserContext

↓

Page

Key Difference

Playwright does NOT use WebDriver.

No DriverManager.

No ThreadLocal.

No DriverFactory.

Each test should receive its own Page from Playwright fixtures.

---



# 6. BrowserContext

Selenium

One browser session.

Playwright

Each test gets an isolated BrowserContext.

Benefits

- Better parallel execution
- No shared cookies
- No shared local storage
- No test dependency

Decision

Never share BrowserContext between unrelated tests.

---



# 7. Why NOT networkidle by default?

Playwright supports

load

domcontentloaded

networkidle

Many engineers assume

networkidle

=

page completely loaded

This is NOT always true.

Modern web applications often keep network requests alive.

Examples

Google Analytics

Hotjar

Application Insights

SignalR

WebSocket

Polling API

Background Sync

Because of these background requests,

Network may NEVER become idle.

Result

Tests become

- Slow
- Timeout
- Flaky

Decision

Default

✓ domcontentloaded

Use networkidle ONLY when the business scenario requires waiting for all network activity to finish.

---



# 8. Page Object

Page Object should describe business behavior.

Example

Good

login()

logout()

searchProduct()

Bad

clickLoginButton()

clickUsername()

clickPassword()

Reason

Tests should read like business flows.

---



# 9. Test Data

BasePage should never read

JSON

CSV

Excel

Database

Test Data belongs to

data/

fixtures/

builders/

Reason

Separate UI layer from data layer.

---



# 10. Framework Philosophy

Keep framework simple.

Trust Playwright.

Only build abstractions that create business value.

Avoid recreating Selenium architecture.

# Senior SDET Checklist

Whenever I add a new abstraction, I ask myself:

1. Does Playwright already provide this feature?
2. Am I reducing duplicate code?
3. Am I increasing readability?
4. Am I making maintenance easier?
5. If I remove this abstraction, what problem appears?

If I cannot answer these questions,

I should NOT create the abstraction.


| Method           | Selenium                    | Playwright             | Có nên ở BasePage? | Lý do            |
| ---------------- | --------------------------- | ---------------------- | ------------------ | ---------------- |
| goto()           | driver.get()                | page.goto()            | ✅                  | Navigation chung |
| refresh()        | driver.navigate().refresh() | page.reload()          | ✅                  | Navigation chung |
| goBack()         | navigate().back()           | page.goBack()          | ✅                  | Navigation chung |
| goForward()      | navigate().forward()        | page.goForward()       | ✅                  | Navigation chung |
| getTitle()       | getTitle()                  | page.title()           | ✅                  | Verify page      |
| getCurrentUrl()  | getCurrentUrl()             | page.url()             | ✅                  | Verify redirect  |
| verifyTitle()    | Assertion                   | expect().toHaveTitle() | ✅                  | Common assertion |
| verifyUrl()      | Assertion                   | expect().toHaveURL()   | ✅                  | Common assertion |
| takeScreenshot() | TakesScreenshot             | page.screenshot()      | ✅                  | Debug            |


