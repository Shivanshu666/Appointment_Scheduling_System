import React, { useState, useEffect } from "react";
import { format, parseISO } from "date-fns";
import axios from "axios";
import {
  fetchAllAppointments,
  updateAppointment,
  deleteAppointment,
} from "../api/manageApi";

const ManageAppointment = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({
    date: "",
    slot: "",
    status: "Pending",
  });
  const [searchTerm, setSearchTerm] = useState("");
  const [sortKey, setSortKey] = useState("date");
  const [sortDirection, setSortDirection] = useState("asc");

 useEffect(() => {
  const loadAppointments = async () => {
    try {
      setLoading(true);
      const res = await fetchAllAppointments();
      setAppointments(res.data.userRes || []);
    } catch (err) {
      setError(err.message || "Error fetching appointments");
    } finally {
      setLoading(false);
    }
  };

  loadAppointments();
}, []);


  const sortAppointments = (list) => {
    return [...list].sort((a, b) => {
      if (a[sortKey] < b[sortKey]) return sortDirection === "asc" ? -1 : 1;
      if (a[sortKey] > b[sortKey]) return sortDirection === "asc" ? 1 : -1;
      return 0;
    });
  };

  const displayedAppointments = sortAppointments(
    appointments.filter((appt) => {
      const username = appt.userName ? appt.userName.toLowerCase() : "";
      const email = appt.userId ? appt.userId.toLowerCase() : "";
      const slot = appt.slot ? appt.slot.toLowerCase() : "";
      const date = appt.date || "";

      return (
        username.includes(searchTerm.toLowerCase()) ||
        email.includes(searchTerm.toLowerCase()) ||
        date.includes(searchTerm) ||
        slot.includes(searchTerm.toLowerCase())
      );
    })
  );

  const toggleSort = (key) => {
    if (sortKey === key) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortDirection("asc");
    }
  };

  const startEdit = (appt) => {
    setEditingId(appt._id);
    setEditForm({ date: appt.date, slot: appt.slot, status: appt.status });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditForm({ date: "", slot: "", status: "Pending" });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditForm((prev) => ({ ...prev, [name]: value }));
  };

const saveEdit = async (id) => {
  const confirm = window.confirm(
    "Are you sure you want to update the appointment?"
  );
  if (!confirm) return;

  try {
    const res = await updateAppointment(id, {
      date: editForm.date,
      slot: editForm.slot,
      status: editForm.status,
    });

    if (res.data.status === 1) {
      alert("Appointment updated successfully ✅");

      setAppointments((prev) =>
        prev.map((appt) =>
          appt._id === id ? { ...appt, ...editForm } : appt
        )
      );

      cancelEdit();
    } else {
      alert("Update failed from API");
    }
  } catch (err) {
    alert("❌ Client error while updating appointment");
  }
};


  const cancelAppointment = async (id) => {
  const confirm = window.confirm(
    "Are You Sure You Want To Cancel The Appointment?"
  );
  if (!confirm) return;

  try {
    const res = await deleteAppointment(id);

    if (res.data.status === 1) {
      alert("Appointment cancelled successfully ✅");
      setAppointments((prev) =>
        prev.filter((appt) => appt._id !== id)
      );
    } else {
      alert("Failed To Cancel Appointment: " + res.data.msg);
    }
  } catch (err) {
    alert("❌ Server error while cancelling appointment");
  }
};


  const formatDate = (dateStr) => format(parseISO(dateStr), "PPP");

  return (
    <div className="max-w-7xl mx-auto p-6 bg-white rounded-lg shadow-xl">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Appointment Management
          </h1>
          <p className="text-gray-600">
            Manage and update patient appointments
          </p>
        </div>
        <div className="relative w-full md:w-64">
          <input
            type="text"
            placeholder="Search appointments..."
            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <svg
            className="absolute left-3 top-2.5 h-5 w-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
      </div>

      {displayedAppointments.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          No appointments found.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                {["userName", "date", "slot", "status"].map((key) => (
                  <th
                    key={key}
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                    onClick={() => toggleSort(key)}
                  >
                    <div className="flex items-center">
                      {key === "userName"
                        ? "Patient"
                        : key.charAt(0).toUpperCase() + key.slice(1)}
                      {sortKey === key && (
                        <span className="ml-1">
                          {sortDirection === "asc" ? "↑" : "↓"}
                        </span>
                      )}
                    </div>
                  </th>
                ))}
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {displayedAppointments.map((appt) => (
                <tr key={appt._id} className="hover:bg-gray-50">
                  {/* User Info */}
                  <td className="px-6 py-4 whitespace-nowrap flex items-center">
                    <div className="flex-shrink-0 h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                      <span className="text-blue-600 font-medium">
                        {appt.userName.charAt(0)}
                      </span>
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">
                        {appt.userName}
                      </div>
                      <div className="text-sm text-gray-500">{appt.userId}</div>
                    </div>
                  </td>

                  {/* Date */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    {editingId === appt._id ? (
                      <input
                        type="date"
                        name="date"
                        value={editForm.date}
                        onChange={handleChange}
                        className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                      />
                    ) : (
                      <div className="text-sm text-gray-900">
                        {formatDate(appt.date)}
                      </div>
                    )}
                  </td>

                  {/* Slot */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    {editingId === appt._id ? (
                      <select
                        name="slot"
                        value={editForm.slot}
                        onChange={handleChange}
                        className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                      >
                        {[
                          "09:00 AM",
                          "10:00 AM",
                          "11:00 AM",
                          "12:00 PM",
                          "01:00 PM",
                          "02:00 PM",
                          "03:00 PM",
                          "04:00 PM",
                        ].map((time) => (
                          <option key={time} value={time}>
                            {time}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <div className="text-sm text-gray-900">{appt.slot}</div>
                    )}
                  </td>

                  {/* Status */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    {editingId === appt._id ? (
                      <select
                        name="status"
                        value={editForm.status}
                        onChange={handleChange}
                        className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Cancelled">Cancelled</option>
                        <option value="Completed">Completed</option>{" "}
                        {/* ✅ Added */}
                      </select>
                    ) : (
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          appt.status === "Confirmed"
                            ? "bg-green-100 text-green-800"
                            : appt.status === "Cancelled"
                            ? "bg-red-100 text-red-800"
                            : appt.status === "Completed"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {appt.status}
                      </span>
                    )}
                  </td>

                  {/* Actions */}
                {/* Actions */}
<td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
  {editingId === appt._id ? (
    // Edit mode - Save & Cancel buttons
    <div className="flex space-x-2">
      <button
        onClick={() => saveEdit(appt._id)}
        className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded shadow-sm text-white bg-blue-600 hover:bg-blue-700"
      >
        Save
      </button>
      <button
        onClick={cancelEdit}
        className="inline-flex items-center px-3 py-1.5 border border-gray-300 text-xs font-medium rounded text-gray-700 bg-white hover:bg-gray-50"
      >
        Cancel
      </button>
    </div>
  ) : editingId === null ? (
    // Normal mode - Only Edit button
    <div className="flex space-x-2">
      <button
        onClick={() => startEdit(appt)}
        className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded shadow-sm text-white bg-blue-600 hover:bg-blue-700"
      >
        Edit
      </button>
    </div>
  ) : null}
</td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ManageAppointment;
