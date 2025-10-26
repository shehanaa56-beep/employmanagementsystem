import React, { useEffect, useState } from 'react';
import api from '../services/api';

export default function EmployeeList({ onEdit }) {
  const [employees, setEmployees] = useState([]);
  const [q, setQ] = useState('');

  const fetchEmployees = async () => {
    const res = await api.get('/employees', { params: { q } });
    setEmployees(res.data.data);
  };

  useEffect(() => { fetchEmployees(); }, []); // initial load

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this employee?')) return;
    await api.delete(`/employees/${id}`);
    setEmployees(prev => prev.filter(e => e._id !== id));
  };

  return (
    <div>
      <div className="toolbar">
        <input placeholder="Search by name" value={q} onChange={e => setQ(e.target.value)} />
        <button onClick={fetchEmployees}>Search</button>
      </div>
      <table className="employee-table">
        <thead><tr><th>Name</th><th>Department</th><th>Salary</th><th>Actions</th></tr></thead>
        <tbody>
          {employees.map(emp => (
            <tr key={emp._id}>
              <td>{emp.name}</td>
              <td>{emp.department}</td>
              <td>{emp.salary}</td>
              <td>
                <button onClick={() => onEdit(emp)}>Edit</button>
                <button onClick={() => handleDelete(emp._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
