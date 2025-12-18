
import React, { useState, useEffect } from 'react';
import { Menu, X, BarChart3, UserPlus, Calendar, Settings, Home } from 'lucide-react';
import Register from './Register';
import AppointScheduling from './AppointScheduling';
import ManageAppointment from './ManageAppoinment';
import {
  fetchDashboardStats,
  fetchUpcomingAppointments,
} from "../api/dashboardApi";



const DashboardLayout = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [stats, setStats] = useState({
    todaysAppointments: 0,
    totalPatients: 0,
    completedAppointments: 0,
    cancellations: 0,
  });
  const [upcoming, setUpcoming] = useState([]);

  // Fetch all dashboard data
 // Fetch all dashboard data
const fetchDashboardData = async () => {
  try {
    const statsRes = await fetchDashboardStats();
    setStats(statsRes.data);

    const today = new Date().toISOString().split("T")[0];
    const upcomingRes = await fetchUpcomingAppointments(today);
    setUpcoming(upcomingRes.data);
  } catch (err) {
    console.error("Error fetching dashboard data", err);
  }
};
  // Initial + Auto refresh
  useEffect(() => {
    fetchDashboardData();
    const interval = setInterval(fetchDashboardData, 3000);
    return () => clearInterval(interval);
  }, []);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'register', label: 'User Registration', icon: UserPlus },
    { id: 'schedule', label: 'Appointment Scheduling', icon: Calendar },
    { id: 'manage', label: 'Manage Appointments', icon: Settings },
  ];

  const linkClasses = (tab) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 cursor-pointer ${
      activeTab === tab
        ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg'
        : 'text-gray-700 hover:bg-gray-100'
    }`;

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-6 sm:p-8 text-white shadow-xl">
              <h2 className="text-2xl sm:text-3xl font-bold mb-2">Dashboard Overview</h2>
              <p className="text-blue-100">Welcome back! Here's a summary of your appointment activity.</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              <div className="bg-white rounded-xl shadow-md p-5 sm:p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-gray-600">Today's Appointments</h3>
                  <Calendar className="w-8 h-8 text-blue-500" />
                </div>
                <p className="text-3xl sm:text-4xl font-bold text-blue-600">{stats.todaysAppointments}</p>
              </div>

              <div className="bg-white rounded-xl shadow-md p-5 sm:p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-gray-600">Total Patients</h3>
                  <UserPlus className="w-8 h-8 text-green-500" />
                </div>
                <p className="text-3xl sm:text-4xl font-bold text-green-600">{stats.totalPatients}</p>
              </div>

              <div className="bg-white rounded-xl shadow-md p-5 sm:p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-gray-600">Completed</h3>
                  <BarChart3 className="w-8 h-8 text-purple-500" />
                </div>
                <p className="text-3xl sm:text-4xl font-bold text-purple-600">{stats.completedAppointments}</p>
              </div>

              <div className="bg-white rounded-xl shadow-md p-5 sm:p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-gray-600">Cancellations</h3>
                  <X className="w-8 h-8 text-red-500" />
                </div>
                <p className="text-3xl sm:text-4xl font-bold text-red-600">{stats.cancellations}</p>
              </div>
            </div>

            {/* Upcoming Table */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              <div className="p-4 sm:p-6 border-b border-gray-200">
                <h3 className="text-lg sm:text-xl font-bold text-gray-800">Upcoming Appointments</h3>
              </div>
              
              {/* Desktop Table View */}
              <div className="hidden md:block overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Patient</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Slot</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {upcoming.map((appt, index) => (
                      <tr key={index} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 text-sm font-medium text-gray-900">{appt.userName}</td>
                        <td className="px-6 py-4 text-sm text-gray-700">{appt.date}</td>
                        <td className="px-6 py-4 text-sm text-gray-700">{appt.slot}</td>
                        <td className="px-6 py-4 text-sm">
                          <span
                            className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${
                              appt.status === "Confirmed"
                                ? "bg-green-100 text-green-800"
                                : appt.status === "Completed"
                                ? "bg-blue-100 text-blue-800"
                                : "bg-yellow-100 text-yellow-800"
                            }`}
                          >
                            {appt.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                    {upcoming.length === 0 && (
                      <tr>
                        <td colSpan="4" className="text-center text-gray-500 py-8">
                          No upcoming appointments
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Mobile Card View */}
              <div className="md:hidden p-4 space-y-4">
                {upcoming.map((appt, index) => (
                  <div key={index} className="bg-gray-50 rounded-lg p-4 space-y-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold text-gray-900">{appt.userName}</p>
                        <p className="text-sm text-gray-600">{appt.date}</p>
                      </div>
                      <span
                        className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${
                          appt.status === "Confirmed"
                            ? "bg-green-100 text-green-800"
                            : appt.status === "Completed"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {appt.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">Slot: {appt.slot}</p>
                  </div>
                ))}
                {upcoming.length === 0 && (
                  <p className="text-center text-gray-500 py-8">No upcoming appointments</p>
                )}
              </div>
            </div>
          </div>
        );

      case 'register':
        return <Register />;
      case 'schedule':
        return <AppointScheduling />;
      case 'manage':
        return <ManageAppointment />;
      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col w-64 bg-white shadow-xl">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-bold text-gray-800">MediSchedule</h1>
          </div>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={linkClasses(item.id)}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </div>
          ))}
        </nav>
      </aside>

      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-30 bg-white shadow-md">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-bold text-gray-800">MediSchedule</h1>
          </div>
          <button
            onClick={toggleSidebar}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {isSidebarOpen ? (
              <X className="w-6 h-6 text-gray-700" />
            ) : (
              <Menu className="w-6 h-6 text-gray-700" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-black bg-opacity-50"
          onClick={toggleSidebar}
        />
      )}

      {/* Mobile Sidebar */}
      <aside
        className={`lg:hidden fixed top-0 left-0 bottom-0 z-50 w-64 bg-white shadow-xl transform transition-transform duration-300 ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-bold text-gray-800">MediSchedule</h1>
          </div>
        </div>
        <nav className="p-4 space-y-2">
          {menuItems.map((item) => (
            <div
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                toggleSidebar();
              }}
              className={linkClasses(item.id)}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </div>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="p-4 sm:p-6 lg:p-8 mt-16 lg:mt-0">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;