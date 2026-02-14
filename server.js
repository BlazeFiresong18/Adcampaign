require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const campaignRoutes = require("./routes/campaignRoutes");
const analyticsRoutes = require("./routes/analyticsRoutes");
const trackRoutes = require("./routes/trackRoutes");

const app = express();

app.use(express.json());
app.use(cors());

// Health endpoint
app.get('/health', (req, res) => res.json({ status: 'ok' }));

// Register routes
app.use("/api/campaigns", campaignRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/track", trackRoutes);

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected");

    app.listen(process.env.PORT, () => {
      console.log(`Server running on port ${process.env.PORT}`);
    });
  })
  .catch((err) => console.error(err));
