import React from "react";
import axios from "axios";
import { useState } from "react";

function Department() {

  const [data, setData] = useState({
    departmentCode: "",
    departmentName: ""
  });

  const handlechange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handlesubmit = async (e) => {
    e.preventDefault();

    await axios.post("http://localhost:5000/department", data)
      .then((res) => {
        alert("user inserted");
      })
      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <div className="flex justify-center items-center mt-10">
      
      <form
        onSubmit={handlesubmit}
        className="bg-white p-8 rounded-xl shadow-lg w-96"
      >

        <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
          Department Form
        </h1>

        <input
          type="text"
          name="departmentCode"
          onChange={handlechange}
          placeholder="Department Code"
          className="w-full border border-gray-300 p-3 rounded-lg mb-4"
        />

        <input
          type="text"
          name="departmentName"
          onChange={handlechange}
          placeholder="Department Name"
          className="w-full border border-gray-300 p-3 rounded-lg mb-4"
        />

        <button
          type="submit"
          className="w-full bg-blue-500 hover:bg-blue-700 text-white p-3 rounded-lg"
        >
          Send
        </button>

      </form>
    </div>
  );
}

export default Department;