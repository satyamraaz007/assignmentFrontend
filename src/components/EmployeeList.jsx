import api from "../api/api";

export default function EmployeeList({ employees, refresh }) {
  const remove = async (id) => {
    if (!window.confirm("Delete employee?")) return;
    await api.delete(`/employees/${id}`);
    refresh();
  };

  if (!employees.length) return <p>No employees found.</p>;

  return (
    <div className="card">
      <h2>Employees</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th><th>Name</th><th>Email</th><th>Dept</th><th></th>
          </tr>
        </thead>
        <tbody>
          {employees.map(e => (
            <tr key={e.id}>
              <td>{e.employee_id}</td>
              <td>{e.full_name}</td>
              <td>{e.email}</td>
              <td>{e.department}</td>
              <td>
                <button className="danger" onClick={()=>remove(e.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
