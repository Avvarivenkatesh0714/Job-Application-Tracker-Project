import { useState, useEffect } from "react";
import axios from "axios";

function UpdateCompany({ companyId }) {
  const [formData, setFormData] = useState({
    companyName: "",
    role: "",
    appliedDate: "",
    status: "APPLIED",
  });

  // Fetch existing company data when editing
  useEffect(() => {
    axios
      .get(`http://localhost:8080/getcompanybyid/${companyId}`)
      .then((res) => {
        setFormData({
          companyName: res.data.companyName,
          role: res.data.role,
          appliedDate: res.data.appliedDate,
          status: res.data.status,
        });
      })
      .catch((err) => console.error("Error fetching company:", err));
  }, [companyId]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // PUT request
  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.put(
        `http://localhost:8080/updatecompany/${companyId}`,
        formData
      );
      alert("✅ Company updated successfully!");
    } catch (error) {
      console.error("Error updating company:", error);
      alert("❌ Failed to update company!");
    }
  };

  return (
    <div className="bg-white p-8 shadow-lg rounded-xl border">
      <h2 className="text-2xl font-bold mb-6 text-indigo-700">
        ✏️ Update Company
      </h2>
      <form onSubmit={handleUpdate} className="space-y-5">
        <input
          type="text"
          name="companyName"
          placeholder="Company Name"
          value={formData.companyName}
          onChange={handleChange}
          className="w-full border p-3 rounded focus:ring-2 focus:ring-indigo-400"
          required
        />
        <input
          type="text"
          name="role"
          placeholder="Role"
          value={formData.role}
          onChange={handleChange}
          className="w-full border p-3 rounded focus:ring-2 focus:ring-indigo-400"
          required
        />
        <input
          type="date"
          name="appliedDate"
          value={formData.appliedDate}
          onChange={handleChange}
          className="w-full border p-3 rounded focus:ring-2 focus:ring-indigo-400"
          required
        />
        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="w-full border p-3 rounded focus:ring-2 focus:ring-indigo-400"
        >
          <option value="APPLIED">APPLIED</option>
          <option value="SHORTLISTED">SHORTLISTED</option>
          <option value="REJECTED">REJECTED</option>
          <option value="NO_RESPONSE">NO RESPONSE</option>
          <option value="OFFERED">OFFERED</option>
        </select>
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
        >
          ✅ Save Changes
        </button>
      </form>
    </div>
  );
}

export default UpdateCompany;
