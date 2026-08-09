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


### Static vs Dynamic Locator

Use Static Locator when the page contains exactly one unique control.

Examples:
- firstNameInput
- emailInput
- submitButton

Use Dynamic Locator when the page contains multiple controls of the same type.

Examples:
- genderRadio(gender)
- hobbyCheckbox(hobby)
- menuItem(name)
- tableRow(index)

Reason:
Dynamic locators reduce duplicated code, improve scalability, and better represent business intent.

### Page Object Responsibilities

A Page Object should contain three sections:

1. Locators
   - Static locators
   - Dynamic locators

2. Business Actions
   - User interactions
   - Business workflows

3. Verification
   - Page-specific assertions
   - Validation messages
   - Success messages

Tests should orchestrate the flow.

Page Objects should encapsulate UI implementation details.


# Framework Design Decisions - Practice Form

## 1. Separate responsibilities

A well-designed Page Object should not only contain locators.

Recommended structure:

```text
Page Object
│
├── Static Locators
├── Dynamic Locators
├── Business Actions
└── Verification
```

Example:

```ts
// Locators
private readonly firstNameInput = ...
private genderRadio = (gender: Gender) => ...

// Business
enterFirstName()
submit()
fillStudentInformation()

// Verification
verifySubmissionSuccessful()
verifyValidationError()
```

Reason

- Easy to navigate.
- Every page follows the same convention.
- New engineers can understand the project quickly.

---

## 2. Static Locator vs Dynamic Locator

### Static Locator

Use when the page contains only ONE control.

Example

```ts
private readonly firstNameInput
private readonly submitButton
private readonly emailInput
```

Suitable for

- Textbox
- Button
- Upload
- TextArea
- Date Picker

---

### Dynamic Locator

Use when there are MULTIPLE controls of the same type.

Example

```ts
private genderRadio = (gender: Gender) =>
    this.page.getByLabel(gender);

private hobbyCheckbox = (hobby: string) =>
    this.page.getByLabel(hobby);
```

Advantages

- No duplicated locator.
- Easier maintenance.
- Better scalability.

---

## 3. Page Object Responsibility

Tests should never know HTML implementation.

❌ Bad

```ts
await page.locator("#firstName").fill("David");
```

❌ Bad

```ts
await practiceFormPage.firstNameInput.fill("David");
```

✅ Good

```ts
await practiceFormPage.enterFirstName("David");
```

Reason

Tests should express business behavior instead of UI implementation.

---

## 4. Business Actions

Every user action should become a method.

Examples

```ts
enterFirstName()

enterLastName()

enterEmail()

submit()
```

Business methods hide UI implementation.

---

## 5. Composite Business Action

Sometimes several small actions can be grouped.

Example

```ts
fillStudentInformation(student)
```

Internally

```ts
enterFirstName()

enterLastName()

enterEmail()

selectGender()

enterMobile()
```

Reason

- Reusable.
- Cleaner test.
- Still debuggable because every action is isolated.

---

## 6. Verification belongs to Page Object

Instead of

```ts
expect(page.getByText(...))
```

prefer

```ts
verifySubmissionSuccessful()
```

Reason

Tests know business.

Pages know UI.

---

## 7. Model Layer

Create a model representing business data.

Example

```text
models/

Student.ts

Gender.ts
```

Example

```ts
export interface Student {

    firstName: string;

    lastName: string;

    email: string;

    gender: Gender;

    ...
}
```

Reason

- Type Safety
- Reuse
- Strong IntelliSense
- Better API design

---

## 8. Enum vs Interface

Enum

Represents a finite list of values.

Example

```ts
enum Gender {

    MALE,

    FEMALE,

    OTHER

}
```

Interface

Represents a business object.

Example

```ts
interface Student {

    firstName

    email

    mobile

}
```

Rule

Never use enum to represent an object.

---

## 9. Builder Pattern

Builder exists to create VALID business objects.

Example

```ts
StudentBuilder
    .default()
    .withEmail("abc")
    .build();
```

Advantages

- Less duplicated data.
- Easy to override one field.
- Tests focus only on changed data.

---

## 10. Fluent Interface

Builder methods always return

```ts
return this;
```

Example

```ts
StudentBuilder
    .default()
    .withFirstName("Anna")
    .withEmail("abc@gmail.com")
    .build();
```

Instead of

```ts
builder.withFirstName(...);

builder.withEmail(...);

builder.build();
```

Reason

More readable.

---

## 11. Why build() returns a copy?

Bad

```ts
build() {

    return this.student;

}
```

Problem

```
student1

↓

builder changes student

↓

student1 changes unexpectedly
```

Good

```ts
build() {

    return { ...this.student };

}
```

Reason

The spread operator creates a NEW object.

Each build() returns an independent Student instance.

Avoids shared mutable state.

---

## 12. Framework Layer

Recommended architecture

```text
src/
│
├── pages/
│
├── models/
│
├── builders/
│
├── components/
│
├── fixtures/
│
├── utils/
│
└── config/
```

Responsibilities

pages
    UI interaction

models
    Business objects

builders
    Create test data

components
    Reusable UI blocks

fixtures
    Playwright dependency injection

utils
    Generic helper functions

config
    Environment configuration

---

## 13. Senior SDET Design Principle

Business Layer

↓

Page Object

↓

Locator

↓

Playwright

Tests should only understand BUSINESS.

Pages should understand UI.

Locators should understand HTML.

Never mix these responsibilities.

## Design Automation Around Business Objects, Not UI Widgets

UI:

React Select
↓

State Dropdown
↓

City Dropdown

Business:

Location

Framework:

selectLocation(location)

instead of

selectState()
selectCity()

Reason

Tests should express business intent.

Pages should translate business objects into UI interactions.