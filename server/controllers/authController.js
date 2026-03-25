const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const DataItem = require('../models/DataItem');

const createToken = (user) => {
  return jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, {
    expiresIn: '1d'
  });
};

const seedDemoUser = async () => {
  const demoEmail = 'demo@example.com';
  const existingUser = await User.findOne({ email: demoEmail });

  if (!existingUser) {
    const hashedPassword = await bcrypt.hash('password123', 10);
    const createdUser = await User.create({
      name: 'Demo User',
      email: demoEmail,
      password: hashedPassword
    });
    console.log('Demo user created: demo@example.com / password123');
    return createdUser;
  }

  return existingUser;
};

const seedDemoData = async (userId) => {
  const existingItems = await DataItem.countDocuments({ user: userId });

  if (existingItems > 0) {
    return;
  }

  await DataItem.insertMany([
    {
      title: 'Welcome Item',
      description: 'This is sample seeded data for the dashboard.',
      status: 'active',
      user: userId
    },
    {
      title: 'Try Editing Me',
      description: 'Use Toggle Status and Delete to test CRUD quickly.',
      status: 'inactive',
      user: userId
    }
  ]);

  console.log('Demo dashboard data seeded');
};

const ensureDemoDataOnLogin = async (user) => {
  if (user.email !== 'demo@example.com') {
    return;
  }

  await seedDemoData(user._id);
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400);
      throw new Error('Email and password are required');
    }

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      res.status(401);
      throw new Error('Invalid credentials');
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      res.status(401);
      throw new Error('Invalid credentials');
    }

    await ensureDemoDataOnLogin(user);

    res.json({
      token: createToken(user),
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  login,
  seedDemoUser,
  seedDemoData
};
