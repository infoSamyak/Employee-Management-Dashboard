import {useEffect, useState} from "react";
import {useDispatch, useSelector} from "react-redux";
import {getEmployees} from "../features/employees/employeeThunks";
import DataTable from "../components/DataTable/DataTable";
import SearchBar from "../components/SearchBar/SearchBar";
import Loader from "../components/Loader/Loader";
import {Link} from "react-router-dom";

function EmployeeList() {
	const dispatch = useDispatch();
	const {list, loading, error, lastRefreshed} = useSelector((state) => state.employees);
	const [search, setSearch] = useState("");

	useEffect(() => {
		dispatch(getEmployees());

		const interval = setInterval(() => {
			dispatch(getEmployees());
		}, 60000);

		return () => clearInterval(interval);
	}, [dispatch]);

	const filteredList = list.filter((emp) => {
		if (!search) return true;
		const s = search.toLowerCase();
		return (
			String(emp.id).includes(s) ||
			emp.firstName?.toLowerCase().includes(s) ||
			emp.lastName?.toLowerCase().includes(s) ||
			emp.email?.toLowerCase().includes(s) ||
			emp.gender?.toLowerCase().includes(s) ||
			String(emp.age).includes(s) ||
			emp.phone?.toLowerCase().includes(s) ||
			emp.company?.department?.toLowerCase().includes(s)
		);
	});

	return (
		<div style={{padding: "20px"}}>
			<div style={{display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px"}}>
				<h2>Employee List</h2>
				<Link to="/employees/add">
					<button style={{padding: "8px 16px", background: "#007bff", color: "#fff", border: "none", borderRadius: "4px", cursor: "pointer"}}>+ Add Employee</button>
				</Link>
			</div>

			{lastRefreshed && <p style={{fontSize: "13px", color: "#666", marginBottom: "8px"}}>Last refreshed: {new Date(lastRefreshed).toLocaleTimeString()}</p>}

			<SearchBar value={search} onChange={setSearch} onClear={() => setSearch("")} />

			{loading && list.length === 0 && <Loader />}

			{error && <div style={{color: "red", padding: "12px", background: "#fff0f0", borderRadius: "4px"}}>Error: {error}</div>}

			{!loading && !error && list.length > 0 && <DataTable data={filteredList} />}
		</div>
	);
}

export default EmployeeList;
