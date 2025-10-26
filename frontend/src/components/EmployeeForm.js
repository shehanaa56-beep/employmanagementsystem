import React, { useState } from 'react';
import api from '../services/api';

export default function EmployeeForm({ initial = null, onSaved }) {
  const [form, setForm] = useState(initial || { name: '', department: '', salary: '' });
  const [err, setErr] = useState('');

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr('');
    try {
      if (initial) {
        const res = await api.put(`/employees/${initial._id}`, form);
        onSaved(res.data);
      } else {
        const res = await api.post('/employees', form);
        onSaved(res.data);
      }
      setForm({ name: '', department: '', salary: '' });
    } catch (error) {
      setErr(error.response?.data?.msg || 'Save failed');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="employee-form">
      <input name="name" value={form.name} onChange={handleChange} placeholder="Name" required />
      <input name="department" value={form.department} onChange={handleChange} placeholder="Department" required />
      <input name="salary" type="number" value={form.salary} onChange={handleChange} placeholder="Salary" required />
      <button type="submit">{initial ? 'Update' : 'Add'}</button>
      {err && <p className="error">{err}</p>}
    </form>
  );
}
