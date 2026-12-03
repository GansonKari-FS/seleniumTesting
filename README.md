# Selenium Automated Testing

## Student Information

- Author: Kari Ganson
- University: Full Sail University
- Course: WDV4416 - Web Application Integration
- Assignment: 2.5 Selenium Testing Assignment

## Project Overview

This project demonstrates automated functional testing
using Selenium WebDriver and JavaScript. The purpose of
this assignment is to verify that the supplied Next.js
frontend functions correctly by automating browser
interactions and validating the expected results.

The original frontend was provided by the instructor
and has not been modified.

## Technologies Used

- JavaScript
- Node.js
- Next.js
- React
- Selenium WebDriver
- Google Chrome
- Node.js Test Runner
- Git and GitHub
- Visual Studio Code

## Automated Tests

### Test 1: Homepage Title

Opens the homepage and verifies that the browser
title is "Home".

### Test 2: Contact Page Title

Navigates to the Contact Us page by clicking the
Contact Us link and verifies that the browser title
is "Contact Us".

### Test 3: Email Signup Confirmation

Navigates to the contact page, enters an email
address, clicks the More Info Please button, and
retrieves the confirmation message using getText().

The expected confirmation message is:

More info coming to student@example.com

## Installation

Install the required project dependencies:

    npm install

## Running the Application

Start the Next.js development server on port 3001:

    npm run dev -- --port 3001

Open the application in a browser:

    http://localhost:3001

## Running the Automated Tests

Keep the development server running and open a
second terminal.

Execute the following command:

    npm test

Selenium will automatically launch Chrome, execute
all three functional tests, display the results,
and close the browser.

If using a different server port, specify the URL:

    BASE_URL=http://localhost:3000 npm test

## Test Results

| Test                      | Status |
| ------------------------- | ------ |
| Homepage Title            | Passed |
| Contact Page Title        | Passed |
| Email Signup Confirmation | Passed |

- Total Tests: 3
- Passed: 3
- Failed: 0
- Success Rate: 100%

## Original Frontend

The original frontend was provided by the instructor:

https://github.com/brandonbrown/wdvwai-seleniumOnNextJS

## Conclusion

All three automated Selenium tests were successfully
completed. This assignment demonstrates my ability
to automate browser interactions, locate HTML elements,
use explicit waits, validate expected results, and
perform functional testing on a web application.
