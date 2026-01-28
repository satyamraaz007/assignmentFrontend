import { useEffect, useState } from "react";
import api from "../api/api";
import EmployeeForm from "../components/EmployeeForm";
import EmployeeList from "../components/EmployeeList";
import AttendanceForm from "../components/AttendanceForm";
import AttendanceList from "../components/AttendanceList";

export default function Dashboard() {
  const [employees, setEmployees] = useState([]);

  const loadEmployees = async () => {
    const res = await api.get("/employees");
    setEmployees(res.data);
  };

  useEffect(() => { loadEmployees(); }, []);

  return (
    <div className="container">
      <EmployeeForm onAdded={loadEmployees}/>
      <EmployeeList employees={employees} refresh={loadEmployees}/>
      <AttendanceForm employees={employees}/>
      <AttendanceList employees={employees}/>
    </div>
  );
}
