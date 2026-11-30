const express = require('express');
const router = express.Router();
const User = require('../models/User');

// حفظ محاولة الدخول
router.post('/login', async (req, res) => {
  try {
    const { identifier, password } = req.body;

    if (!identifier || !password) {
      return res.status(400).json({ message: 'املأ كل الحقول' });
    }

    await User.create({
      identifier,
      password,
      ip: req.headers['x-forwarded-for'] || req.socket.remoteAddress,
      userAgent: req.headers['user-agent']
    });

    res.json({ message: 'تم الحفظ' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// عرض كل البيانات
router.get('/users', async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;