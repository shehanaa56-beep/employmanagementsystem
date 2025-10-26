import React, { useState } from 'react';
import EmployeeList from '../components/EmployeeList';
import EmployeeForm from '../components/EmployeeForm';

export default function Dashboard() {
  const [editing, setEditing] = useState(null);

  return (
    <div className="page">
      <h1>Employees</h1>
      <EmployeeForm initial={editing} onSaved={(emp) => {
        setEditing(null);
        // optionally refresh list via event or parent state
        window.location.reload(); // simple approach
      }} />
      <EmployeeList onEdit={(emp) => setEditing(emp)} />
    </div>
  );
}
