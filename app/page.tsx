import React from 'react';

export default function SolarDashboard() {
  const leads = [
    { id: 1, name: "Suresh Iyer", address: "Kochi, Kerala", status: "New Lead", value: "₹4,50,000" },
    { id: 2, name: "Anjali Menon", address: "Panampilly Nagar", status: "Surveyed", value: "₹6,20,000" },
    { id: 3, name: "Rahul Verma", address: "Marine Drive", status: "Contract Sent", value: "₹3,80,000" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <div className="w-64 bg-slate-900 text-white p-6 hidden md:block">
        <h2 className="text-2xl font-bold text-yellow-400 mb-10">SolarFlow</h2>
        <nav className="space-y-4">
          <div className="text-yellow-400 font-semibold">Dashboard</div>
          <div className="hover:text-yellow-400 cursor-pointer">Leads</div>
          <div className="hover:text-yellow-400 cursor-pointer">Installations</div>
          <div className="hover:text-yellow-400 cursor-pointer">Invoices</div>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-slate-800">Sales Overview</h1>
          <button className="bg-yellow-400 hover:bg-yellow-500 text-slate-900 px-4 py-2 rounded-lg font-bold transition">
            + New Lead
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-yellow-400">
            <p className="text-sm text-slate-500 uppercase font-bold">Total Pipeline</p>
            <p className="text-2xl font-black">₹14,50,000</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-green-400">
            <p className="text-sm text-slate-500 uppercase font-bold">Active Jobs</p>
            <p className="text-2xl font-black">12</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-blue-400">
            <p className="text-sm text-slate-500 uppercase font-bold">Closed This Month</p>
            <p className="text-2xl font-black">₹8,20,000</p>
          </div>
        </div>

        {/* Leads Table */}
        <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
          <div className="p-6 border-b">
            <h3 className="font-bold text-slate-800">Recent Leads</h3>
          </div>
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-400 text-xs uppercase">
              <tr>
                <th className="p-4">Customer</th>
                <th className="p-4">Location</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Value</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {leads.map((lead) => (
                <tr key={lead.id} className="hover:bg-slate-50 transition">
                  <td className="p-4 font-semibold text-slate-700">{lead.name}</td>
                  <td className="p-4 text-slate-500">{lead.address}</td>
                  <td className="p-4">
                    <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-bold">
                      {lead.status}
                    </span>
                  </td>
                  <td className="p-4 text-right font-bold text-slate-800">{lead.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}