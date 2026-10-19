# Technical Documentation

## 1. Project Structure

The website consists of HTML, CSS, JavaScript, images, and documentation files.

- `index.html`: Defines the website structure and content.
- `style.css`: Controls the website's styling, layout, hover effects, and responsive design.
- `script.js`: Implements the greeting, section navigation, project search, and contact form validation.
- `assets/images/`: Stores the images used for the academic projects.
- `docs/technical-documentation.md`: Documents the website's implementation and testing.
- `docs/ai-usage-report.md`: Documents AI tool usage.
- `README.md`: Provides an overview of the website, its features, and setup instructions.

## 2. HTML Structure

The `index.html` file defines the website's structure and connects the styling and JavaScript files.

The CSS file is connected using a `<link>` element, while the JavaScript file is connected using a `<script>` element. CSS controls the website's appearance, and JavaScript handles interactive features.

- **Header:** Contains the portfolio title and greeting element.
- **Navigation:** Uses buttons with `data-section` attributes to identify the target sections.
- **Portfolio Sections:** The About Me, Projects, and Contact sections use IDs and CSS classes to control visibility.
- **Projects:** Contains project information, images, and the search interface.
- **Contact Form:** Contains Name, Email, and Message fields, along with a submit button and a feedback element.
- **Footer:** Displays the copyright notice.

## 3. CSS Implementation

The `style.css` file controls the presentation and interaction effects.

- **Layout and Styling:** Defines the spacing, alignment, typography, colors, and appearance of page elements.
- **Section Visibility:** Uses CSS classes to show the active portfolio section and hide inactive sections.
- **Hover Effects:** Changes the appearance of interactive buttons and project cards when hovered over.
- **Transitions:** Makes supported visual changes smoother.
- **Responsive Design:** Uses responsive styling rules to help the page adapt to different screen sizes.

## 4. JavaScript Implementation

The `script.js` file implements the website's interactive behavior.

### 4.1 Interactive Greeting

The script uses the current hour from JavaScript's `Date` object to display a morning, afternoon, or evening greeting.

### 4.2 Section Navigation

Event listeners detect clicks on navigation buttons. The `data-section` attribute identifies the target section. JavaScript removes the `active` class from the other sections and adds it to the selected section. CSS uses the `active` class to display the selected section and hide inactive sections.

### 4.3 Project Search

The search functionality reads the search input and checks project content for matching keywords. Projects that do not match are hidden. If no projects match, the page displays an empty-state message.

The search behavior should be described according to the actual JavaScript implementation, including whether it searches project titles, descriptions, or both, and whether it is case-insensitive.

### 4.4 Contact Form Validation

The contact form uses JavaScript to prevent the default submission behavior and check whether the form is valid.

- Invalid or incomplete input produces an error message.
- Valid input produces a confirmation message.
- The form is reset after successful validation.

The form demonstrates client-side validation and confirmation. It does not send messages to a server unless a backend service is added.

## 5. Error Handling and Feedback

The website provides feedback for common situations:

- **Empty Required Fields:** Informs users that they must complete the required information.
- **Invalid Email:** Uses form validation to identify an incorrectly formatted email address.
- **No Matching Projects:** Asks users to try another search term.
- **Successful Form Validation:** Confirms that the form was accepted by the client-side code.

## 6. Testing

The following manual tests are used to evaluate the website's functionality.

| Test | Expected Result | Status |
|---|---|---|
| Click a navigation button | The selected section appears. | Passed |
| Search for an existing project | Matching project content remains visible. | Passed |
| Search for a nonexistent project | The empty-state message appears. | Passed |
| Submit an empty form | Validation prevents successful submission. | Passed |
| Enter an invalid email | The invalid input is identified. | Passed |
| Submit valid form data | A confirmation message appears. | Passed |
| Hover over interactive elements | The configured hover effect appears. | Passed |
| Resize the browser window | The layout adapts according to the responsive CSS rules. | Passed |


These tests help verify the website's functionality, error handling, and user experience.
