import React, { useState } from "react";
import axios from "axios";

function Salary() {

  const [data, setData] = useState({
    grossSalary: "",
    totalDeduction: ""
  });

  const [netSalary, setNetSalary] = useState("");

  const handlechange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handlesubmit = async (e) => {
    e.preventDefault();

    
    const net = data.grossSalary - data.totalDeduction;

    setNetSalary(net);

    
    await axios.post("http://localhost:5000/salary", {
      grossSalary: data.grossSalary,
      totalDeduction: data.totalDeduction,
      netSalary: net
    });

    alert("Salary Inserted");
  };

  return (
    <div className="flex justify-center items-center mt-10">

      <form
        onSubmit={handlesubmit}
        className="bg-white p-8 rounded-xl shadow-lg w-96"
      >

        <h1 className="text-3xl font-bold text-center text-purple-600 mb-6">
          Salary Form
        </h1>

        <input
          type="number"
          name="grossSalary"
          placeholder="Gross Salary"
          onChange={handlechange}
          className="w-full border border-gray-300 p-3 rounded-lg mb-4"
        />

        <input
          type="number"
          name="totalDeduction"
          placeholder="Total Deduction"
          onChange={handlechange}
          className="w-full border border-gray-300 p-3 rounded-lg mb-4"
        />

        <button
          type="submit"
          className="w-full bg-purple-500 hover:bg-purple-700 text-white p-3 rounded-lg"
        >
          Calculate & Save
        </button>

        <h2 className="text-xl font-bold text-center mt-5">
          Net Salary: {netSalary}
        </h2>

      </form>
    </div>
  );
}

export default Salary;