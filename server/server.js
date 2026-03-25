const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const dataRoutes = require('./routes/dataRoutes');
const { errorHandler } = require('./middleware/errorMiddleware');
const { seedDemoUser, seedDemoData } = require('./controllers/authController');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

connectDB();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('API is running');
});

app.use('/api/auth', authRoutes);
app.use('/api/data', dataRoutes);

app.use(errorHandler);

app.listen(PORT, async () => {
  const demoUser = await seedDemoUser();
  await seedDemoData(demoUser._id);
  console.log(`Server running on port ${PORT}`);
});
