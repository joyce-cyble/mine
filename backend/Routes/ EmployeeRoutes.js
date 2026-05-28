const express = require("express");
const route = express.Router();
const db = require("../db");

route.post("/", (req, res) => {
  const {
    firstName,
    lastname,
    position,
    address,
    telephone,
    gender,
    hiredDate
  } = req.body;

  const sql =
    "INSERT INTO Employee(firstName, lastname, position, address, telephone, gender, hiredDate) VALUES (?,?,?,?,?,?,?)";

  db.query(
    sql,
    [firstName, lastname, position, address, telephone, gender, hiredDate],
    (err, result) => {
      if (err) {
        return res.status(500).json({ message: "Insert failed", err });
      }

      res.status(200).json({ message: "Employee inserted successfully",result });
    }
  );
});

module.exports = route;