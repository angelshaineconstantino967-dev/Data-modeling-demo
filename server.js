const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const sampleRoutes = require('./routes/sample');

dotenv.config();
connectDB();

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.send({ message: 'Data Modeling Demo API is running' });
});

app.use('/api', sampleRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
