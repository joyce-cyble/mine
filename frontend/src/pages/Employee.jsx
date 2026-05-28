import React, { useState } from "react";
import axios from "axios";

function Employee() {

  const [data, setData] = useState({
    firstName: "",
    lastname: "",
    position: "",
    address: "",
    telephone: "",
    gender: "",
    hiredDate: ""
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/employee",
        data
      );

      console.log(res.data);
      alert("Employee Registered");

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="flex justify-center items-center mt-10">

      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-lg w-96"
      >

        <h1 className="text-3xl font-bold text-center text-green-600 mb-6">
          Employee Form
        </h1>

        <input
          name="firstName"
          placeholder="First Name"
          onChange={handleChange}
          className="w-full border border-gray-300 p-3 rounded-lg mb-4"
        />

        <input
          name="lastname"
          placeholder="Last Name"
          onChange={handleChange}
          className="w-full border border-gray-300 p-3 rounded-lg mb-4"
        />

        <input
          name="position"
          placeholder="Position"
          onChange={handleChange}
          className="w-full border border-gray-300 p-3 rounded-lg mb-4"
        />

        <input
          name="address"
          placeholder="Address"
          onChange={handleChange}
          className="w-full border border-gray-300 p-3 rounded-lg mb-4"
        />

        <input
          name="telephone"
          placeholder="Phone"
          onChange={handleChange}
          className="w-full border border-gray-300 p-3 rounded-lg mb-4"
        />

        <input
          name="gender"
          placeholder="Gender"
          onChange={handleChange}
          className="w-full border border-gray-300 p-3 rounded-lg mb-4"
        />

        <input
          type="date"
          name="hiredDate"
          onChange={handleChange}
          className="w-full border border-gray-300 p-3 rounded-lg mb-4"
        />

        <button
          type="submit"
          className="w-full bg-green-500 hover:bg-green-700 text-white p-3 rounded-lg"
        >
          Register
        </button>

      </form>
    </div>
  );
}

export default Employee;