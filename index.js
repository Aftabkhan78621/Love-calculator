const express = require('express');
const cors = require('cors');
const connectDb = require('./config/Db');
const loveRoutes = require('./routes/loveRoutes');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());

connectDb(); // Connect before listening

app.use("/api/love", loveRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
