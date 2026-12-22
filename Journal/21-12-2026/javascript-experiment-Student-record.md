# JAVASCRIPT EXPERIMENT LAB
## Project Journal – Student Record Explorer

### 1. Aim

To design and develop a browser-based Student Record Explorer application to demonstrate JavaScript functions, arrays, strings, objects, and file handling.

### 2. Objectives

- To understand and implement reusable JavaScript functions.
- To store and manipulate student records using arrays.
- To perform searching and text processing using string methods.
- To represent student details using JavaScript objects.
- To implement JSON file import and export.
- To calculate student statistics such as average and highest marks.
- To validate user inputs and imported records.
- To develop and deploy a web application using GitHub Pages.

### 3. Project Description

The Student Record Explorer provides a dashboard for managing student academic records. Each record contains the student ID, name, subject, and mark.

The application consists of three main sections:

**Summary Dashboard:** Displays the total number of students, average mark, and highest mark.

**Add Student:** Allows users to enter student name, subject, and mark. The entered details are added to the student records.

**Student Records:** Displays the records in a table and provides options to search, delete, import, and export student data.

The application also calculates grades automatically based on the marks obtained by students.

### 4. Technologies Used

- HTML5 – To create the structure of the web application.
- CSS3 – To design the interface and make it responsive.
- JavaScript – To implement application logic and interactivity.
- JSON – To store, import, and export student records.
- GitHub Pages – To deploy the application online.

### 5. JavaScript Concepts Learned

#### 5.1 Functions

A function is a reusable block of code that performs a specific task.

In this project, functions are used to calculate grades, display student records, update the dashboard, add students, delete students, and process imported files.

Examples:
- `getGrade()`
- `displayStudents()`
- `updateSummary()`
- `deleteStudent()`
- `refresh()`

I learned how functions reduce code repetition and make the program easier to understand and maintain.

#### 5.2 Arrays

An array is used to store multiple values in a single variable. In this project, an array stores all student records.

I learned the following array methods:

- `push()` – Adds a new student record to the array.
- `forEach()` – Iterates through student records to display them.
- `filter()` – Searches records and removes selected records from the displayed list.
- `reduce()` – Calculates the total marks for finding the average.
- `map()` – Extracts student marks and transforms imported records.

These methods helped me manipulate and process student data efficiently.

#### 5.3 Strings

Strings are used to represent textual data such as student names and subjects.

I learned the following string methods:

- `trim()` – Removes unnecessary spaces from the beginning and end of text.
- `toLowerCase()` – Converts text to lowercase for case-insensitive searching.
- `includes()` – Checks whether a student name or subject contains the search text.

These methods helped implement an effective search functionality.

#### 5.4 Objects

An object stores related information using key-value pairs.

Each student is represented as a JavaScript object containing:

- ID
- Name
- Subject
- Mark

Example:

```javascript
const student = {
    id: 1,
    name: "Asha",
    subject: "Computer Science",
    mark: 92
};
```

I learned how objects are used to organize related data and access individual properties.

#### 5.5 File Handling

I learned how to handle files in the browser using JavaScript File APIs.

The project implements JSON import and export functionality.

The following concepts were learned:

- `JSON.stringify()` – Converts JavaScript data into JSON text.
- `JSON.parse()` – Converts JSON text into JavaScript data.
- `Blob` – Creates downloadable file content.
- `FileReader` – Reads the contents of a selected JSON file.
- `URL.createObjectURL()` – Creates a temporary URL for downloading the JSON file.

I also learned how to validate imported JSON data before adding it to the application.

#### 5.6 DOM Manipulation

I learned how to interact with HTML elements using the Document Object Model (DOM).

The project uses:

- `document.getElementById()` to access HTML elements.
- `createElement()` to create table rows and cells dynamically.
- `appendChild()` to add elements to the table.
- `textContent` to display student information.
- `addEventListener()` to handle user actions.

DOM manipulation helped me create a dynamic interface that updates whenever student records change.

#### 5.7 Event Handling

I learned how JavaScript responds to user actions through events.

The application uses:
- `submit` event to add student records.
- `input` event to search student records.
- `click` event to delete records and trigger import/export.
- `change` event to process selected JSON files.

#### 5.8 Conditional Statements and Validation

I learned how to use `if`, `else if`, and `else` statements to make decisions in JavaScript.

The project validates:
- Student name and subject should not be empty.
- Marks must be between 0 and 100.
- Imported data must be in a valid JSON format.
- Imported records must contain valid student details.

This helped me understand how to handle invalid inputs and prevent incorrect data from being processed.

#### 5.9 Calculations Using JavaScript

I learned how to calculate academic statistics using JavaScript.

The application calculates:

- Total number of students.
- Average mark of all students.
- Highest mark obtained.
- Grade based on the student's mark.

These calculations are automatically updated whenever a record is added or deleted.

### 6. Project Implementation

The project was developed in the following stages:

**Stage 1 – HTML Structure**

Created the dashboard, student input form, summary cards, search bar, and student records table.

**Stage 2 – CSS Design**

Designed the interface using rounded cards, colors, icons, spacing, and responsive layouts.

**Stage 3 – JavaScript Functionality**

Implemented adding, displaying, searching, deleting, and calculating student records.

**Stage 4 – JSON File Handling**

Implemented JSON import and export functionality using browser file APIs.

**Stage 5 – Validation and Testing**

Tested the application with valid and invalid inputs, verified calculations, and checked the import/export functionality.

**Stage 6 – Deployment**

Published the project using GitHub Pages so that the application can be accessed through a web browser.

### 7. Deployment

**Enable GitHub Pages**
1. Open your repository.
2. Click Settings.
3. On the left side, click Pages.
4. Under Build and deployment, set Source to Deploy from a branch.
5. Select:
   - Branch: main
   - Folder: / (root)
6. Click Save.
This works if the three project files are directly at the repository root. GitHub Pages supports publishing from the repository root or /docs folder when deploying from a branch. 

**Open your website**
After deployment completes:
- Open the repository's Settings → Pages.
- Click Visit site.
Your URL will look like:
https://YOUR-USERNAME.github.io/Student-Record-Explorer/

### 8. Challenges Faced

During the development of the project, I faced difficulties in implementing dynamic table updates, calculating average marks, handling JSON files, and validating user inputs.

I overcame these challenges by understanding JavaScript array methods, DOM manipulation, event handling, and file APIs.

I also learned how to improve the user interface using CSS and make the application more responsive.

### 9. Things I Learned

Through this JavaScript experiment, I learned:

- How to write and use JavaScript functions.
- How to store and manipulate data using arrays.
- How to process text using string methods.
- How to organize student information using objects.
- How to perform calculations using array methods.
- How to dynamically update HTML elements using DOM manipulation.
- How to handle user events.
- How to import and export JSON files.
- How to validate user inputs and imported data.
- How to design a responsive web interface using CSS.
- How to test a web application.
- How to deploy a frontend application using GitHub Pages.
