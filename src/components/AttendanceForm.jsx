import { useState } from "react";
import api from "../api/api";

export default function AttendanceForm({ employees }) {
  const [data, setData] = useState({
    employeeId: "",
    date: "",
    status: "Present",
  });

  const submit = async (e) => {
    e.preventDefault();
    await api.post("/attendance", data);
    alert("Attendance marked");
  };

  return (
    <div className="card">
      <h2>Mark Attendance</h2>
      <form onSubmit={submit}>
        <select onChange={(e)=>setData({...data,employeeId:e.target.value})}>
          <option value="">Select Employee</option>
          {employees.map(e=>(
            <option key={e.id} value={e.id}>{e.full_name}</option>
          ))}
        </select>
        <input type="date" onChange={(e)=>setData({...data,date:e.target.value})}/>
        <select onChange={(e)=>setData({...data,status:e.target.value})}>
          <option>Present</option>
          <option>Absent</option>
        </select>
        <button>Submit</button>
      </form>
    </div>
  );
}
