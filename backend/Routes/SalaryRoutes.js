const express = require("express");
const db = require("../db");

const route = express.Router();

route.post("/", (req, res) => {
    console.log('Called Salary Controller; ',req.body);
  const { grossSalary, totalDeduction } = req.body;

  if (!grossSalary || !totalDeduction) {
    return res.status(400).json({
      message: "grossSalary and totalDeduction are required"
    });
  }

  const sql =
    "INSERT INTO Salary (grossSalary, totalDeduction) VALUES (?, ?)";

  db.query(sql, [grossSalary, totalDeduction], (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Error inserting salary",
        err
      });
    }

    res.status(200).json({
      message: "Salary inserted successfully",
      result
    });
  });
});

module.exports = route;