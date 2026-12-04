# Employee Management Dashboard

A React dashboard for viewing and managing employee records. It retrieves users from DummyJSON, provides search and table controls, refreshes the list every 60 seconds while the listing page is open, and includes a form for adding an employee.

## Requirements

- Node.js and npm
- Git
- A Git hosting account, such as GitHub

## Setup and Run Locally

1. Clone the public repository, replacing the URL with your repository URL:

   ```bash
   git clone https://github.com/<your-username>/<your-repository>.git
   cd <your-repository>
   ```

   If you already have the project folder, open a terminal in that folder instead.

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm start
   ```

   The app runs at [http://localhost:3000](http://localhost:3000).

4. To create a production build:

   ```bash
   npm run build
   ```

## Routes

- `/employees` — Employee listing with global search, column filters, sorting, pagination, and the last refreshed time.
- `/employees/add` — Form for adding an employee.
- `/` — Redirects to `/employees`.

## API

- `GET https://dummyjson.com/users?limit=100` — Retrieves employee records.
- `POST https://dummyjson.com/users/add` — Simulates creating an employee.

DummyJSON does not permanently save submitted employees. The app adds a successful response to the local Redux state so the new employee appears in the current session.

## Project Structure

```text
src/
├── app/store.js                    # Redux store configuration
├── features/employees/
│   ├── employeeSlice.js            # Employee state and reducers
│   └── employeeThunks.js           # Async GET and POST actions
├── components/
│   ├── DataTable/DataTable.jsx     # Employee table controls
│   ├── Loader/Loader.jsx           # Loading indicator
│   └── SearchBar/SearchBar.jsx     # Global search input
├── pages/
│   ├── EmployeeList.jsx            # Listing page and polling
│   └── AddEmployee.jsx             # Add employee form
├── services/employeeService.js     # HTTP requests
├── App.jsx                         # Routes
└── index.js                        # React entry point and Redux Provider
```

## Redux Store Structure

The `employees` slice stores the employee list, GET request status, last successful refresh timestamp, and POST request status:

```js
{
  employees: {
    list: [],
    loading: false,
    error: null,
    lastRefreshed: null,
    addLoading: false,
    addError: null,
    addSuccess: false
  }
}
```

`getEmployees` and `createEmployee` are Redux Toolkit async thunks. Search, filtering, sorting, and pagination are managed in the listing UI.

## Polling

When `/employees` loads, it dispatches an initial GET request and starts a 60-second interval. The interval is cleared when the listing page unmounts, so polling stops when navigating away. Redux stores the timestamp of each successful refresh.

## Submission Deliverables

Include the following in the submission:

- Complete React application source code, without `node_modules`.
- This README with setup and execution instructions.
- Screenshots of the Employee Listing and Add Employee pages.

Push the code to a **public Git repository** and share the repository link with the reviewer. Do not commit `node_modules`.

Suggested screenshot paths:

```text
screenshots/
├── employee-list.png
└── add-employee.png
```

To capture the screenshots, run the app with `npm start`, open each route in a browser, and save a clear screenshot of each page. Add the screenshot files to the repository.
