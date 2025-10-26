const express = require('express');
const Employee = require('../models/Employee');
const { auth, requireRole } = require('../middleware/auth');

const router = express.Router();

// GET all (with search and filter query params)
router.get('/', auth, async (req, res) => {
  try {
    const { q, department, minSalary, maxSalary, page = 1, limit = 20 } = req.query;
    const filter = {};
    if (q) filter.name = { $regex: q, $options: 'i' };
    if (department) filter.department = department;
    if (minSalary) filter.salary = { ...(filter.salary || {}), $gte: Number(minSalary) };
    if (maxSalary) filter.salary = { ...(filter.salary || {}), $lte: Number(maxSalary) };

    const skip = (Number(page) - 1) * Number(limit);
    const employees = await Employee.find(filter).skip(skip).limit(Number(limit)).sort({ name: 1 });
    const total = await Employee.countDocuments(filter);
    res.json({ data: employees, total });
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// GET by id
router.get('/:id', auth, async (req, res) => {
  try {
    const emp = await Employee.findById(req.params.id);
    if (!emp) return res.status(404).json({ msg: 'Employee not found' });
    res.json(emp);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// CREATE (admin only)
router.post('/', auth, requireRole('admin'), async (req, res) => {
  try {
    const { name, department, salary } = req.body;
    if (!name || !department || salary == null) return res.status(400).json({ msg: 'Missing fields' });
    const emp = new Employee({ name, department, salary });
    await emp.save();
    res.status(201).json(emp);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// UPDATE (admin only)
router.put('/:id', auth, requireRole('admin'), async (req, res) => {
  try {
    const emp = await Employee.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!emp) return res.status(404).json({ msg: 'Employee not found' });
    res.json(emp);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// DELETE (admin only)
router.delete('/:id', auth, requireRole('admin'), async (req, res) => {
  try {
    const emp = await Employee.findByIdAndDelete(req.params.id);
    if (!emp) return res.status(404).json({ msg: 'Employee not found' });
    res.json({ msg: 'Deleted' });
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;
