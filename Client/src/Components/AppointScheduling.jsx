import React, { useState, useEffect } from "react";
import { Calendar, Clock, User, CheckCircle } from "lucide-react";
import {
  fetchUsers,
  fetchBookedSlots,
  bookAppointment,
} from "../api/appointmentApi";

const MOCK_SLOTS = [
  "09:00 AM",
  "09:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "01:00 PM",
  "01:30 PM",
];

const AppointScheduling = () => {
  const [users, setUsers] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [selectedDate, setSelectedDate] = useState("");
  const [bookedSlots, setBookedSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState("");
  const [selectedUser, setSelectedUser] = useState("");

/* ================= FETCH USERS ================= */

useEffect(() => {
  const loadUsers = async () => {
    try {
      setLoadingUsers(true);
      const res = await fetchUsers(); // axios call
      const data = res.data;

      if (data.status === 1) {
        setUsers(data.userRes);
      } else {
        alert("Users fetch nahi ho paaye");
      }
    } catch (err) {
      console.error("Users fetch error:", err);
      alert("Server error while fetching users");
    } finally {
      setLoadingUsers(false);
    }
  };

  loadUsers();
}, []);

/* ================= FETCH BOOKED SLOTS ================= */

useEffect(() => {
  if (!selectedDate) {
    setBookedSlots([]);
    return;
  }

  const loadBookedSlots = async () => {
    try {
      const res = await fetchBookedSlots(selectedDate); // axios call
      const data = res.data;

      if (data.status === 1) {
        setBookedSlots(data.bookedSlots || []);
      } else {
        alert("Slots fetch nahi ho paaye");
      }
    } catch (err) {
      console.error("Booked slots fetch error:", err);
      alert("Server error while fetching slots");
    }
  };

  loadBookedSlots();
}, [selectedDate]);

/* ================= BOOK APPOINTMENT ================= */

const handleBooking = async () => {
  if (!selectedDate) return alert("Please select a date");
  if (!selectedSlot) return alert("Please select a time slot");
  if (!selectedUser) return alert("Please select a user");

  const selectedUserObj = users.find(
    (user) => user._id === selectedUser
  );

  if (!selectedUserObj)
    return alert("Selected user not found!");

  try {
    const res = await bookAppointment({
      userId: selectedUser,
      userName: selectedUserObj.name,
      date: selectedDate,
      slot: selectedSlot,
    });

    const data = res.data;

    if (data.status === 1) {
      alert("✅ Booking Successfully");
      setBookedSlots((prev) => [...prev, selectedSlot]);
      setSelectedSlot("");
      setSelectedUser("");
    } else {
      alert("❌ " + data.msg);
    }
  } catch (err) {
    console.error("Booking failed:", err);
    alert("Server Error: Booking failed");
  }
};


  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full mb-4 shadow-lg">
            <Calendar className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-2">
            Appointment Scheduler
          </h1>
          <p className="text-gray-600">Book your slot in just a few clicks</p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 md:p-10">
          {/* Date Picker */}
          <div className="mb-6">
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-3">
              <Calendar className="w-5 h-5 text-indigo-600" />
              Select Date
            </label>
            <input
              type="date"
              className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none text-gray-700"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
            />
          </div>

          {/* User Select */}
          <div className="mb-6">
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-3">
              <User className="w-5 h-5 text-indigo-600" />
              Select User
            </label>
            <select
              className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none text-gray-700 bg-white"
              value={selectedUser}
              onChange={(e) => setSelectedUser(e.target.value)}
            >
              <option value="">Choose a user...</option>
              {loadingUsers ? (
                <option disabled>Loading users...</option>
              ) : (
                users.map((user) => (
                  <option key={user._id} value={user._id}>
                    {user.name} ({user.idProof})
                  </option>
                ))
              )}
            </select>
          </div>

          {/* Available Slots */}
          <div className="mb-8">
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-4">
              <Clock className="w-5 h-5 text-indigo-600" />
              Available Time Slots
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {MOCK_SLOTS.map((slot) => {
                const isBooked = bookedSlots.includes(slot);
                const isSelected = selectedSlot === slot;
                return (
                  <button
                    key={slot}
                    disabled={isBooked}
                    onClick={() => setSelectedSlot(slot)}
                    className={`py-3 px-2 rounded-xl text-sm font-medium transition-all duration-200 transform hover:scale-105 ${
                      isBooked
                        ? "bg-gray-200 text-gray-400 cursor-not-allowed line-through"
                        : isSelected
                        ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg scale-105"
                        : "bg-gradient-to-r from-green-400 to-emerald-500 text-white hover:shadow-md"
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
            {selectedDate && bookedSlots.length === MOCK_SLOTS.length && (
              <p className="text-center text-red-500 mt-4 font-medium">
                All slots are booked for this date
              </p>
            )}
          </div>

          {/* Summary Card */}
          {(selectedDate || selectedUser || selectedSlot) && (
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-5 mb-6 border border-indigo-100">
              <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-indigo-600" />
                Booking Summary
              </h3>
              <div className="space-y-2 text-sm text-gray-600">
                {selectedDate && (
                  <p>
                    <span className="font-medium">Date:</span> {selectedDate}
                  </p>
                )}
                {selectedUser && (
                  <p>
                    <span className="font-medium">User:</span>{" "}
                    {users.find((u) => u._id === selectedUser)?.name}
                  </p>
                )}
                {selectedSlot && (
                  <p>
                    <span className="font-medium">Time:</span> {selectedSlot}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Book Button */}
          <button
            onClick={handleBooking}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 rounded-xl font-semibold text-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98]"
          >
            Confirm Booking
          </button>
        </div>

        {/* Footer Info */}
        <div className="text-center mt-6 text-sm text-gray-500">
          <p>Need help? Contact support for assistance</p>
        </div>
      </div>
    </div>
  );
};

export default AppointScheduling;