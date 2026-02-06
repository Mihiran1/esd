import React from 'react';

const AdminDashboard = () => {
  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg">
        <div className="p-4">
          <h2 className="text-2xl font-bold text-gray-800">Partiez Admin</h2>
        </div>
        <nav className="mt-4">
          <a href="#" className="block px-4 py-2 text-gray-600 hover:bg-gray-100">Dashboard</a>
          <a href="#" className="block px-4 py-2 text-gray-600 hover:bg-gray-100">Users</a>
          <a href="#" className="block px-4 py-2 text-gray-600 hover:bg-gray-100">Events</a>
          <a href="#" className="block px-4 py-2 text-gray-600 hover:bg-gray-100">Settings</a>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        {/* Header */}
        <header className="bg-white shadow-sm">
          <div className="px-4 py-4">
            <div className="flex justify-between items-center">
              <h1 className="text-xl font-semibold text-gray-800">Dashboard</h1>
              <div className="flex items-center">
                <span className="mr-2">Admin User</span>
                <button className="px-4 py-2 bg-red-500 text-white rounded-md">Logout</button>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Stats Cards */}
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-gray-500 text-sm">Total Users</h3>
              <p className="text-2xl font-bold">1,234</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-gray-500 text-sm">Active Events</h3>
              <p className="text-2xl font-bold">56</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-gray-500 text-sm">Total Revenue</h3>
              <p className="text-2xl font-bold">$12,345</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-gray-500 text-sm">New Bookings</h3>
              <p className="text-2xl font-bold">89</p>
            </div>

            {/* Recent Activity */}
            <div className="bg-white p-6 rounded-lg shadow col-span-full">
              <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-medium">New Event Created</p>
                    <p className="text-sm text-gray-500">Summer Beach Party</p>
                  </div>
                  <span className="text-sm text-gray-500">2 hours ago</span>
                </div>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-medium">New User Registration</p>
                    <p className="text-sm text-gray-500">John Doe</p>
                  </div>
                  <span className="text-sm text-gray-500">5 hours ago</span>
                </div>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-medium">Booking Confirmed</p>
                    <p className="text-sm text-gray-500">Birthday Party Event</p>
                  </div>
                  <span className="text-sm text-gray-500">1 day ago</span>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;