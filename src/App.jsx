import {BrowserRouter, Routes, Route, Navigate, Link} from "react-router-dom";
import EmployeeList from "./pages/EmployeeList";
import AddEmployee from "./pages/AddEmployee";

function App() {
	return (
		<BrowserRouter>
			<Routes>
				<Route path="/" element={<Navigate to="/employees" />} />
				<Route path="/employees" element={<EmployeeList />} />
				<Route path="/employees/add" element={<AddEmployee />} />
			</Routes>
		</BrowserRouter>
	);
}

export default App;
