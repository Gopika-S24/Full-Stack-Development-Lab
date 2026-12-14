# Full Stack Development – Installation Journal

## Software Requirements
- Operating System: Windows
- Code Editor: Visual Studio Code
- Terminal: VS Code Terminal / Command Prompt
- Web Browser
- Internet Connection

---

# 1. Node.js Installation

Node.js is a JavaScript runtime environment that allows JavaScript to execute outside the browser. It is mainly used for backend development and running development tools.

## Installation Procedure

**Step 1: Download Node.js**

1. Visit https://nodejs.org/en/download
2. Select the LTS version.
3. Download the Windows Installer (.msi).

**Step 2: Install Node.js**

1. Open the downloaded installer.
2. Accept the license agreement.
3. Select the installation location.
4. Keep the default features, including npm.
5. Complete the installation.

**Step 3: Verify Installation**

Open VS Code Terminal and execute:

```bash
node --version
npm --version
```

These commands display the installed Node.js and npm versions.

**Result:** Node.js and npm were installed and verified successfully.

---

# 2. Express.js Installation

Express.js is a lightweight web framework for Node.js. It is used to create web servers, handle HTTP requests, define routes and develop APIs.

**Step 1: Create a Project Folder**

```bash
mkdir express-demo
cd express-demo
```

- `mkdir` creates a directory.
- `cd` changes the current directory.

**Step 2: Initialize the Project**

```bash
npm init -y
```

Creates a `package.json` file containing project information and dependencies.

**Step 3: Install Express.js**

```bash
npm install express
```

Installs Express.js as a dependency of the current project.

**Step 4: Create the Application**

Create a file named `app.js` and add:

```javascript
const express = require('express');

const app = express();

app.get('/', (req, res) => {
    res.send('Welcome to Express.js!');
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});
```

**Step 5: Run the Application**

```bash
node app.js
```

Open the browser and visit:

http://localhost:3000

**Important Notes:**
- Node.js is installed once on the computer.
- Express.js is installed separately for each project.
- For an existing project, run `npm install` to install its dependencies.
- Global installation of Express.js is generally unnecessary.

**Result:** Express.js was installed and a basic web server was successfully executed.

---

# 3. Angular Installation

## Introduction
Angular is a frontend web application framework developed by Google. It is used to create dynamic web applications using TypeScript.

Angular CLI (Command Line Interface) provides commands to create and manage Angular applications.

## Prerequisites
- Node.js
- npm
- Visual Studio Code

**Step 1: Verify Node.js and npm**

```bash
node -v
npm -v
```

**Step 2: Install Angular CLI**

```bash
npm install -g @angular/cli
```

- `npm install` installs a package.
- `-g` installs it globally.
- `@angular/cli` is the Angular command-line tool.

**Step 3: Verify Angular CLI**

```bash
ng version
```

Displays the installed Angular CLI version.

**Step 4: Create a New Angular Project**

```bash
ng new my-angular-app
```

Follow the configuration prompts displayed in the terminal.

**Step 5: Navigate into the Project**

```bash
cd my-angular-app
```

**Step 6: Run the Application**

```bash
ng serve --open
```

Starts the Angular development server and opens the application in the browser.

Default address:

http://localhost:4200

**Important Notes:**
- Angular CLI is installed globally.
- Angular project dependencies are installed locally.
- Each Angular project has its own `package.json`.

**Result:** Angular CLI was installed and a new Angular application was created and executed.

---

# 4. React.js Installation

## Introduction
React.js is a JavaScript library used to build interactive user interfaces. It supports component-based development and is commonly used to develop Single Page Applications (SPAs).

Vite is a frontend build tool used to create and run React projects.

## Prerequisites
- Node.js
- npm
- Visual Studio Code

## Installation Procedure

**Step 1: Verify Node.js and npm**

```bash
node -v
npm -v
```

**Step 2: Create a React Project Using Vite**

```bash
npm create vite@latest my-react-app -- --template react
```

Creates a new React application using Vite.

**Step 3: Navigate into the Project**

```bash
cd my-react-app
```

**Step 4: Install Dependencies**

```bash
npm install
```

Installs the packages listed in `package.json`.

**Step 5: Start the Development Server**

```bash
npm run dev
```

Vite displays a local URL in the terminal, usually:

http://localhost:5173

**Step 6: Modify the Application**

Open `src/App.jsx` and add:

```jsx
function App() {
    return (
        <div>
            <h1>Welcome to React.js</h1>
            <p>My first React application.</p>
        </div>
    );
}

export default App;
```

Save the file and view the changes in the browser.

**Important Notes:**
- React does not require a separate global installation.
- Vite creates the React project structure.
- Dependencies are installed separately for each project.
- `npm run dev` starts the development server.

**Result:** A React application was created using Vite and successfully executed.

---

# 5. MongoDB Installation

## Introduction
MongoDB is a NoSQL document-oriented database. It stores data in BSON documents organized into collections.

## MongoDB Components

1. **MongoDB Community Server:** Stores and manages database information.
2. **MongoDB Compass:** Graphical interface used to view and manage databases.
3. **MongoDB Shell (mongosh):** Command-line interface used to execute MongoDB commands.

## Installation Procedure

**Step 1: Download MongoDB Community Server**

1. Visit https://www.mongodb.com/try/download/community
2. Select Windows as the platform.
3. Select the MSI package.
4. Download the installer.

**Step 2: Install MongoDB Server**

1. Open the downloaded MSI file.
2. Accept the license agreement.
3. Select Complete installation.
4. Keep the option to install MongoDB as a Windows Service selected.
5. Select the option to install MongoDB Compass.
6. Complete the installation.

**Step 3: Install MongoDB Shell Separately**

MongoDB Shell is a separate component.

1. Visit https://www.mongodb.com/try/download/shell
2. Select Windows.
3. Download and install MongoDB Shell.

**Step 4: Environment Variable Configuration**

To execute MongoDB commands from any terminal directory, add the MongoDB Server `bin` folder to the Windows PATH variable.

```text
C:\Program Files\MongoDB\Server\<version>\bin
```
MongoDB Compass does not require a PATH entry. MongoDB Shell also needs its executable directory in PATH if you want to run `mongosh` from any terminal.

**Steps to configure PATH:**

1. Search for Edit the system environment variables.
2. Open Environment Variables.
3. Select Path and click Edit.
4. Click New.
5. Add the MongoDB `bin` folder path.
6. Save the changes and reopen the terminal.
   
**Step 5: Verify MongoDB Server**

```bash
mongod --version
```

**Step 6: Verify MongoDB Shell**

```bash
mongosh --version
```

**Step 7: Connect Shell to Server**

```bash
mongosh "mongodb://localhost:27017"
```

Here:
- `localhost` refers to the local computer.
- `27017` is the default MongoDB port.

If the connection succeeds, the MongoDB Shell prompt appears.

**Step 8: Connect Using MongoDB Compass**

1. Open MongoDB Compass.
2. Enter the connection string:

```text
mongodb://localhost:27017
```

3. Click Connect.
4. View the available databases and collections.

## Troubleshooting

| Problem | Solution |
|---|---|
| `mongod is not recognized` | Add MongoDB Server's `bin` folder to PATH. |
| `mongosh is not recognized` | Install MongoDB Shell separately or add its folder to PATH. |

**Important Notes:**
- MongoDB Server and Compass are different components.
- Compass is a graphical client; it does not replace MongoDB Server.
- MongoDB Shell can be installed separately.
- MongoDB Server can run as a Windows service.
- Both Compass and Shell can connect to the same MongoDB Server.

**Result:** MongoDB Server, Compass and MongoDB Shell were installed and configured. The Shell was connected to the local Server, and basic database operations were performed.

---
