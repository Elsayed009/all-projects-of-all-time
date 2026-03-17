require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const app = express();
app.use(express.json());

const dbconnection = require("./config/db");
dbconnection();

const PORT = process.env.PORT;

// //Routes

// // aut linking
// const authRoutes = require("./routes/authRoutes");
// app.use("/auth", authRoutes);
// // company router linking
// const companyRoutes = require("./routes/companyProfileRoutes")
// app.use("/company", companyRoutes)
// // hunter router linking
// const hunterRoutes = require("./routes/hunterRoutes");
// app.use("/hunter", hunterRoutes);



// run port app
app.listen(PORT, () => {
  console.log(`Server running at port ${PORT}`);
});