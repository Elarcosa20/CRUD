// @ts-nocheck
const dotenv = require("dotenv");
const express = require("express");
const { connectDB } = require("./dbconnection.js");
const taskroutes = require("./routes/taskroutes.js");

dotenv.config();

const port = process.env.PORT || 5000;
const app = express();

// middleware
app.use(express.json());

// test route
app.get("/", (_req, res) => {
  res.send("Hell yeah");
});

// use routes
app.use("/api/tasks", taskroutes);

// start server only after db connection
const startServer = async () => {
  try {
    await connectDB(); //  wait for DB connection
    console.log("Connected to Database");

    app.listen(port, () => {
      console.log(`Server running at http://localhost:${port}`);
    });
  } catch (error) {
    console.error("Failed to connect to database", error.message);
    process.exit(1);
  }
};

startServer();
