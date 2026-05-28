const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());


app.use("/employee", require("./Routes/ EmployeeRoutes"));
app.use("/department", require("./Routes/DepartmentRoutes"))
app.use("/salary", require("./Routes/SalaryRoutes"))
app.get("/", (req, res) => {
  res.send("EPMS API running...");
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});