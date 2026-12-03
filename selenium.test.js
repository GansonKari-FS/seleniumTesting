/*
 * Author: Kari Ganson
 * Course: WDV4416
 * Assignment: 2.5 Selenium Automated Testing
 * Description: Automated functional testing of a Next.js website
 */

// Import required modules
const { Builder, By, until } = require("selenium-webdriver");
const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");

// Website URL
const baseURL = process.env.BASE_URL || "http://localhost:3001";

let driver;

// Launch Chrome before running the tests
before(async () => {
  driver = await new Builder().forBrowser("chrome").build();

  await driver.manage().window().maximize();
});

// ========================================
// TEST 1: Verify the homepage title
// ========================================

test("Test 1: Homepage title should be Home", async () => {
  // Open the homepage
  await driver.get(baseURL);

  // Wait for the correct page title
  await driver.wait(until.titleIs("Home"), 10000);

  // Retrieve the page title
  const title = await driver.getTitle();

  // Verify the title
  assert.equal(title, "Home");

  console.log("Homepage title verified: " + title);
});

// ========================================
// TEST 2: Verify the contact page title
// ========================================

test("Test 2: Contact page title should be Contact Us", async () => {
  // Open the homepage
  await driver.get(baseURL);

  // Locate the Contact Us link
  const contactLink = await driver.wait(
    until.elementLocated(By.linkText("Contact Us")),
    10000,
  );

  // Wait until the link is visible
  await driver.wait(until.elementIsVisible(contactLink), 10000);

  // Navigate to the contact page
  await contactLink.click();

  // Wait for the correct page title
  await driver.wait(until.titleIs("Contact Us"), 10000);

  // Retrieve the page title
  const title = await driver.getTitle();

  // Verify the title
  assert.equal(title, "Contact Us");

  console.log("Contact page title verified: " + title);
});

// ========================================
// TEST 3: Verify email signup confirmation
// ========================================

test("Test 3: Email signup should display confirmation message", async () => {
  // Open the contact page
  await driver.get(baseURL + "/contact");

  // Email address used for testing
  const email = "student@example.com";

  // Wait for the contact page to load
  await driver.wait(until.titleIs("Contact Us"), 10000);

  // Locate the email input field
  const emailInput = await driver.wait(
    until.elementLocated(By.id("formInput")),
    10000,
  );

  // Wait until the input field is visible
  await driver.wait(until.elementIsVisible(emailInput), 10000);

  // Wait until the input field is enabled
  await driver.wait(until.elementIsEnabled(emailInput), 10000);

  // Click the input field and enter the email
  await emailInput.click();
  await emailInput.sendKeys(email);

  console.log("Email entered: " + email);

  // Locate the More Info Please button
  const submitButton = await driver.wait(
    until.elementLocated(By.id("formSubmit")),
    10000,
  );

  // Wait until the button is visible
  await driver.wait(until.elementIsVisible(submitButton), 10000);

  // Wait until the button is enabled
  await driver.wait(until.elementIsEnabled(submitButton), 10000);

  // Submit the email address
  await submitButton.click();

  // Locate the confirmation message
  const confirmation = await driver.wait(
    until.elementLocated(By.id("formMessage")),
    10000,
  );

  // Wait until the correct message appears
  await driver.wait(
    until.elementTextIs(confirmation, "More info coming to " + email),
    10000,
  );

  // Retrieve the confirmation message
  const message = await confirmation.getText();

  // Verify the confirmation message
  assert.equal(message, "More info coming to " + email);

  console.log("Confirmation message verified: " + message);
});

// ========================================
// CLEANUP: Close Chrome after testing
// ========================================

after(async () => {
  if (driver) {
    await driver.quit();
  }
});
