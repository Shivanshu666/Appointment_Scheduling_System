import React, { useState } from "react";
import { registerUser } from "../api/registerApi";
const Register = () => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [contact, setContact] = useState("");
  const [idProof, setIdProof] = useState("");

const handleSubmit = async (e) => {
  e.preventDefault();

  if (contact.length < 10) {
    alert("Contact number should be at least 10 digits.");
    return;
  }

  const userData = {
    name,
    age,
    gender,
    contact,
    idProof,
  };

  try {
    const res = await registerUser(userData);
    const data = res.data;

    if (data.status === 1) {
      alert("User registered successfully ✅");
      setName("");
      setAge("");
      setGender("");
      setContact("");
      setIdProof("");
    } else {
      alert(data.msg);
    }
  } catch (error) {
    console.error("Register error:", error);
    alert("❌ Something went wrong!");
  }
};


  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-xl bg-white rounded-lg shadow-md p-8">

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label
              htmlFor="fullName"
              className="block mb-1 text-sm font-medium text-gray-700"
            >
              Full Name
            </label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label
              htmlFor="age"
              className="block mb-1 text-sm font-medium text-gray-700"
            >
              Age
            </label>
            <input
              type="number"
              id="age"
              name="age"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
              min={0}
            />
          </div>

          <div>
            <label
              htmlFor="gender"
              className="block mb-1 text-sm font-medium text-gray-700"
            >
              Gender
            </label>
            <select
              id="gender"
              name="gender"
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="contactInfo"
              className="block mb-1 text-sm font-medium text-gray-700"
            >
              Contact Info
            </label>
            <input
              type="tel"
              id="contactInfo"
              name="contactInfo"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label
              htmlFor="idProof"
              className="block mb-1 text-sm font-medium text-gray-700"
            >
              ID Proof
            </label>
            <input
              type="text"
              id="idProof"
              name="idProof"
              value={idProof}
              onChange={(e) => setIdProof(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div className="pt-4">
            <button
              type="submit"
              className="w-full bg-blue-600 text-white font-semibold py-2 px-4 rounded hover:bg-blue-700 transition"
            >
              Register User
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;
