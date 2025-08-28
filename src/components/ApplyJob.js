import React, { useState } from "react";
import axios from "axios";

function ApplyJob({ jobId }) {
  const [form, setForm] = useState({ name: "", email: "", cover_letter: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleApply = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email) {
      setMessage("Name and email are required");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/apply", {
        job_id: jobId,
        ...form,
      });
      setMessage(res.data.message);
      setForm({ name: "", email: "", cover_letter: "" }); // Reset form
    } catch (err) {
      setMessage(err.response?.data?.message || "Failed to apply");
    }
  };

  return (
    <div className="card p-4 mx-auto" style={{ maxWidth: "500px" }}>
      <h3 className="mb-3 text-center">Apply for Job</h3>
      <form onSubmit={handleApply}>
        <input
          className="form-control mb-2"
          placeholder="Your Name"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          className="form-control mb-2"
          placeholder="Email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <textarea
          className="form-control mb-2"
          placeholder="Cover Letter (optional)"
          name="cover_letter"
          value={form.cover_letter}
          onChange={handleChange}
        />
        <button type="submit" className="btn btn-success w-100">
          Apply
        </button>
      </form>
      {message && (
        <p className="mt-2 text-center" style={{ color: message.includes("success") ? "green" : "red" }}>
          {message}
        </p>
      )}
    </div>
  );
}

export default ApplyJob;
