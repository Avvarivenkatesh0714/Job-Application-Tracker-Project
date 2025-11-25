import { useState, useEffect } from "react";
import axios from "axios";
import UpdateCompany from "./UpdateCompany";

function App() {
  const [companies, setCompanies] = useState([]);
  const [editingId, setEditingId] = useState(null);

  // Form state for adding new company
  const [newCompany, setNewCompany] = useState({
    companyName: "",
    role: "",
    appliedDate: "",
    status: "APPLIED",
  });

  // Fetch companies
  const fetchCompanies = async () => {
    try {
      const res = await axios.get("http://localhost:8080/getAllCompanies");
      setCompanies(res.data);
    } catch (error) {
      console.error("Error fetching companies:", error);
    }
  };

  useEffect(() => {
    fetchCompanies();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewCompany({ ...newCompany, [name]: value });
  };

  // Add new company
  const handleAddCompany = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8080/addcompany", newCompany);
      alert("✅ Company added successfully!");
      setNewCompany({ companyName: "", role: "", appliedDate: "", status: "APPLIED" });
      fetchCompanies();
    } catch (error) {
      console.error("Error adding company:", error);
      alert("❌ Failed to add company!");
    }
  };

  // Delete company
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/deletecompany/${id}`);
      alert("✅ Company deleted!");
      fetchCompanies();
    } catch (error) {
      console.error("Error deleting company:", error);
      alert("❌ Failed to delete company!");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-50 to-indigo-100 p-6">
      <h1 className="text-4xl font-extrabold mb-10 text-center text-indigo-800">
        🎯 Job Application Tracker
      </h1>

      {/* ➕ Add Company Form */}
      <form
        onSubmit={handleAddCompany}
        className="mb-10 p-6 border rounded-lg bg-white shadow-lg max-w-3xl mx-auto"
      >
        <h2 className="text-2xl font-semibold mb-6 text-indigo-700">
          ➕ Add New Company
        </h2>
        <div className="grid grid-cols-2 gap-4">
          <input
            type="text"
            name="companyName"
            placeholder="Company Name"
            value={newCompany.companyName}
            onChange={handleChange}
            className="border p-3 rounded shadow-sm focus:ring-2 focus:ring-indigo-400"
            required
          />
          <input
            type="text"
            name="role"
            placeholder="Role"
            value={newCompany.role}
            onChange={handleChange}
            className="border p-3 rounded shadow-sm focus:ring-2 focus:ring-indigo-400"
            required
          />
          <input
            type="date"
            name="appliedDate"
            value={newCompany.appliedDate}
            onChange={handleChange}
            className="border p-3 rounded shadow-sm focus:ring-2 focus:ring-indigo-400"
            required
          />
          <select
            name="status"
            value={newCompany.status}
            onChange={handleChange}
            className="border p-3 rounded shadow-sm focus:ring-2 focus:ring-indigo-400"
          >
            <option value="APPLIED">Applied</option>
            <option value="SHORTLISTED">Shortlisted</option>
            <option value="REJECTED">Rejected</option>
            <option value="OFFERED">Offered</option>
            <option value="NO_RESPONSE">No Response Yet</option>
          </select>
        </div>
        <button
          type="submit"
          className="mt-6 bg-green-600 text-white px-6 py-2 rounded-lg shadow hover:bg-green-700 transition"
        >
          ✅ Add Company
        </button>
      </form>

      {/* 📋 Company Table */}
      <div className="overflow-x-auto shadow-lg rounded-lg">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-indigo-600 text-white text-lg">
              <th className="p-3">ID</th>
              <th className="p-3">Company</th>
              <th className="p-3">Role</th>
              <th className="p-3">Applied Date</th>
              <th className="p-3">Status</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white">
            {companies.map((c, index) => (
              <tr
                key={c.id}
                className={`text-center hover:bg-indigo-50 ${
                  index % 2 === 0 ? "bg-gray-50" : "bg-white"
                }`}
              >
                <td className="p-3 font-semibold">{c.id}</td>
                <td className="p-3">{c.companyName}</td>
                <td className="p-3">{c.role}</td>
                <td className="p-3">{c.appliedDate}</td>
                <td className="p-3">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      c.status === "APPLIED"
                        ? "bg-blue-100 text-blue-700"
                        : c.status === "SHORTLISTED"
                        ? "bg-yellow-100 text-yellow-700"
                        : c.status === "REJECTED"
                        ? "bg-red-100 text-red-700"
                        : c.status === "OFFERED"
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-200 text-gray-700"
                    }`}
                  >
                    {c.status}
                  </span>
                </td>
                <td className="p-3 space-x-2">
                  <button
                    onClick={() => setEditingId(c.id)}
                    className="bg-yellow-500 text-white px-4 py-1 rounded hover:bg-yellow-600 transition"
                  >
                    ✏️ Edit
                  </button>
                  <button
                    onClick={() => handleDelete(c.id)}
                    className="bg-red-600 text-white px-4 py-1 rounded hover:bg-red-700 transition"
                  >
                    🗑️ Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ✏️ Update form when editing */}
      {editingId && (
        <div className="mt-10 max-w-2xl mx-auto">
          <UpdateCompany companyId={editingId} />
          <button
            onClick={() => setEditingId(null)}
            className="mt-4 bg-gray-500 text-white px-6 py-2 rounded hover:bg-gray-600 transition"
          >
            Cancel Edit
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
