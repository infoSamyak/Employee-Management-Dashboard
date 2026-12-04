# Employee Management Dashboard

## Setup

```bash
npm install
npm start
```

App runs at http://localhost:3000

## Routes

- `/employees` – Employee listing with search, filter, sort, pagination, and auto-refresh every 60s
- `/employees/add` – Add a new employee

## Project Structure

```
src/
├── app/
│   └── store.js                   # Redux store
├── features/employees/
│   ├── employeeSlice.js            # Reducers + state shape
│   └── employeeThunks.js          # Async thunks (GET, POST)
├── components/
│   ├── DataTable/DataTable.jsx    # Table with sort, column filter, pagination
│   ├── SearchBar/SearchBar.jsx    # Global search input
│   └── Loader/Loader.jsx         # Loading spinner
├── pages/
│   ├── EmployeeList.jsx           # Listing page with polling
│   └── AddEmployee.jsx            # Add employee form
├── services/
│   └── employeeService.js        # Axios API calls
├── App.jsx                        # Router + nav
└── index.js                       # Redux Provider + render
```

## Redux Store Structure

```js
{
  employees: {
    list: [],           // employee records from API
    loading: false,     // GET request in progress
    error: null,        // GET error message
    lastRefreshed: null,// ISO timestamp of last successful fetch
    addLoading: false,  // POST request in progress
    addError: null,     // POST error message
    addSuccess: false,  // POST success flag
  }
}
```

## Polling

Polling is implemented in `EmployeeList.jsx` using `useEffect` with `setInterval`. On mount, the component dispatches `getEmployees()` immediately and starts a 60-second interval. The interval is cleared in the cleanup function when the component unmounts, so polling stops when navigating away. Duplicate calls are avoided because only one interval is ever created per mount.

## API

- GET `https://dummyjson.com/users?limit=100`
- POST `https://dummyjson.com/users/add`

## Screenshots

![Employee List](screenshots/employee-list.png)
![Add Employee](screenshots/add-employee.png)
# Employee-Management-Dashboard
# Employee-Management-Dashboard
