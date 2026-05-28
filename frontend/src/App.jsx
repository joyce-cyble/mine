import React, { useState } from "react";
import Department from "./pages/Department ";
import Employee from "./pages/Employee";
import Salary from "./pages/Salary";
import "./index.css";
import axios from "axios";

function App() {
  const [page, setPage] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);

  const [data, setData] = useState({
    email: "",
    password: "",
  });

  const [msg, setMsg] = useState("");

  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };

  const submit = async (e) => {
    e.preventDefault();

    
    
    if (
      data.email === "joyce@gmail.com" &&
      data.password === "12345"
    ) {
      setLoggedIn(true);
      setMsg("Login successful");
    } else {
      setMsg("Wrong email or password");
    }
  };

  
  if (!loggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">

        <div className="bg-green-100 p-8 rounded-3xl shadow-xl w-96">

          <h1 className="text-3xl text-center text-purple-700 font-bold mb-6">
            Admin Login
          </h1>

          <form onSubmit={submit}>

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={data.email}
              onChange={handleChange}
              className="w-full p-3 mb-4 border border-purple-600 rounded-lg"
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={data.password}
              onChange={handleChange}
              className="w-full p-3 mb-4 border border-purple-600 rounded-lg"
            />

            <button
              className="w-full bg-purple-700 text-white p-3 rounded-lg hover:bg-green-600"
            >
              Login
            </button>

          </form>

          <p className="text-center mt-4 text-green-700">
            {msg}
          </p>

        </div>

      </div>
    );
  }

  
  return (
    <div className="min-h-screen bg-white p-6">

      <h1 className="text-4xl font-bold text-center text-purple-700 mb-8">
        ADMIN DASHBOARD
      </h1>

      <div className="flex justify-center gap-4">

        <button
          onClick={() => setPage("department")}
          className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-purple-600"
        >
          Department
        </button>

        <button
          onClick={() => setPage("employee")}
          className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-green-600"
        >
          Employee
        </button>

        <button
          onClick={() => setPage("salary")}
          className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-purple-600"
        >
          Salary
        </button>

      </div>

      <div className="bg-green-50 p-6 mt-8 rounded-xl shadow">

        {page === "department" && <Department />}

        {page === "employee" && <Employee />}

        {page === "salary" && <Salary />}

      </div>

    </div>
  );
}

export default App;