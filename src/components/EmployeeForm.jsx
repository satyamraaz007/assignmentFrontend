import { useState } from "react";
import api from "../api/api";

export default function EmployeeForm({ onAdded }) {
  const [form, setForm] = useState({
    employeeId: "",
    fullName: "",
    email: "",
    department: "",
  });

  const submit = async (e) => {
    e.preventDefault();
    await api.post("/employees", form);
    setForm({ employeeId: "", fullName: "", email: "", department: "" });
    onAdded();
  };

  return (
    <div className="card">
      <h2>Add Employee</h2>
      <form onSubmit={submit}>
        <input placeholder="Employee ID" value={form.employeeId}
          onChange={(e)=>setForm({...form,employeeId:e.target.value})}/>
        <input placeholder="Full Name" value={form.fullName}
          onChange={(e)=>setForm({...form,fullName:e.target.value})}/>
        <input placeholder="Email" value={form.email}
          onChange={(e)=>setForm({...form,email:e.target.value})}/>
        <input placeholder="Department" value={form.department}
          onChange={(e)=>setForm({...form,department:e.target.value})}/>
        <button>Add</button>
      </form>
    </div>
  );
}
