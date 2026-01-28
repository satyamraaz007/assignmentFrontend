import { useState } from "react";
import api from "../api/api";

export default function AttendanceList({ employees }) {
  const [records, setRecords] = useState([]);

  const load = async (id) => {
    const res = await api.get(`/attendance/${id}`);
    setRecords(res.data);
  };

  return (
    <div className="card">
      <h2>Attendance Records</h2>
      <select onChange={(e)=>load(e.target.value)}>
        <option>Select Employee</option>
        {employees.map(e=>(
          <option key={e.id} value={e.id}>{e.full_name}</option>
        ))}
      </select>

      {records.length === 0 ? <p>No records</p> :
        <table>
          <thead>
            <tr><th>Date</th><th>Status</th></tr>
          </thead>
          <tbody>
            {records.map(r=>(
              <tr key={r.id}>
                <td>{r.date}</td>
                <td>{r.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      }
    </div>
  );
}
