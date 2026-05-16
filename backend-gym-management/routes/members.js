const express = require('express');
const router = express.Router();
const Member = require('../models/Member');

// GET all members
router.get('/', async (req, res) => {
  const members = await Member.find();
  res.json(members);
});

// ADD member
router.post('/', async (req, res) => {
  const member = new Member(req.body);
  await member.save();
  res.json(member);
});

// DELETE member
router.delete('/:id', async (req, res) => {
  await Member.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

//  UPDATE ATTENDANCE (NEW)
router.put('/attendance/:id', async (req, res) => {
  const { attendance } = req.body;

  await Member.findByIdAndUpdate(req.params.id, {
    attendance: attendance
  });

  res.json({ success: true });
});

module.exports = router;
