# My Portfolio — Assignment 2

## Table of Contents

1. [Project Description](#1-My Interactive Portfolio)
2. [Features](#2-features)
3. [Technologies Used](#3-technologies-used)
4. [Prerequisites](#4-prerequisites)
5. [Project Structure](#5-project-structure)
6. [How to Run Locally](#6-how-to-run-locally)
7. [Testing and Error Handling](#7-testing-and-error-handling)
8. [Technical Documentation](#8-technical-documentation)
9. [AI Usage](#9-ai-usage)

## 1. My Interactive Portfolio

This is an interactive portfolio website developed to showcase my
background as a Computer Science student and highlight my academic
work through interactive features that improve usability and user
experience.

## 2. Features

- **About Me:** Introduces the developer and includes a short personal tagline.
- **Section Navigation:** Allows users to switch between the About Me,
  Projects, and Contact sections.
- **Project Search:** Allows users to search for projects by keyword
  and displays a message when no matching projects are found.
- **Contact Form:** Collects the user's name, email address, and message.
- **Form Validation:** Checks required fields and prevents submission
  when the input is invalid.
- **User Feedback:** Displays error messages when required fields are
  missing and a confirmation message after successful form validation.
- **Interactive Greeting:** Displays a greeting based on the time of day.
- **Hover Effects and Transitions:** Provides visual feedback when
  users interact with buttons, project cards.
- **Responsive Layout:** Uses CSS to support different screen sizes.

## 3. Technologies Used

- **HTML5:** Defines the structure and content of the website.
- **CSS:** Controls layout, styling, responsive design, hover effects,
  and transitions.
- **JavaScript:** Implements section navigation, project search,
  greeting messages, form validation, and user feedback.

## 4. Prerequisites

- A modern web browser, such as Google Chrome, Microsoft Edge,
  Firefox, or Safari.
- Visual Studio Code (recommended).
- The project files downloaded or cloned from the GitHub repository.
- The Live Server extension for Visual Studio Code (optional).

## 5. Project Structure

| File or Folder | Description |
|---|---|
| `index.html` | Contains the website structure, portfolio sections, navigation buttons, project information, and contact form. |
| `style.css` | Contains the website styling, layout rules, responsive styles, hover effects, and transitions. |
| `script.js` | Handles interactive functionality, including the greeting, section navigation, project search, and contact form validation and feedback. |
| `assets/images/` | Stores the images used to represent the academic projects. |
| `assets/images/Daleel.jpg` | Contains the image associated with the Daleel KFUPM project. |
| `assets/images/FileSystem.jpg` | Contains the image associated with the File System Simulation project. |
| `docs/technical-documentation.md` | Explains the project structure, implementation, interactive features, and testing. |
| `docs/ai-usage-report.md` | Documents AI tool usage, benefits, challenges, learning outcomes, and responsible use. |
| `README.md` | Provides the project overview, features, file descriptions, and setup instructions. |

## 6. How to Run Locally

1. Download or clone the repository from GitHub.
2. Open the project folder in Visual Studio Code.
3. Make sure `index.html`, `style.css`, `script.js`, and the
   `assets` and `docs` folders are in their correct locations.
4. Open `index.html` directly in a web browser, or right-click it in Visual Studio Code
and select open with Live Server if the extension is installed.
5. Test the navigation buttons, project search, contact form, and hover effects.

No additional packages or installations are required because the website uses HTML, CSS, and JavaScript.

## 7. Testing and Error Handling

The following checks can be performed manually:

- **Section Navigation:** Click each navigation button and verify
  that the corresponding section appears.
- **Project Search:** Search for an existing project and verify
  that matching results remain visible.
- **Empty Search Results:** Search for a keyword that does not match
  any project and verify that the empty-state message appears.
- **Empty Form Fields:** Submit the contact form without filling
  in the required fields and verify that validation prevents submission.
- **Invalid Email:** Enter an invalid email address and verify
  that the browser or form validation identifies the error.
- **Successful Form Validation:** Enter valid form information
  and verify that the confirmation message appears.
- **Hover Effects:** Move the pointer over the styled buttons and
  cards to verify that the visual transitions work.

These checks help verify that the interactive features behave as
expected and provide feedback to users.

## 8. Technical Documentation

Detailed information about the website's implementation is available
in [docs/technical-documentation.md](docs/technical-documentation.md).

The document describes the project structure, HTML sections, CSS styling,
JavaScript functionality, interactive features, form validation, and testing.

## 9. AI Usage

AI tools were used to support code understanding, debugging, styling
improvements, and documentation. AI-generated suggestions were reviewed,
tested, and adapted to meet the project requirements.

For detailed information about the AI tools used and how they contributed
to the project, see [docs/ai-usage-report.md](docs/ai-usage-report.md).
