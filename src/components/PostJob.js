import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function PostJob() {
  const [form, setForm] = useState({
    title: "",
    company: "",
    location: "",
    description: "",
  });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handlePost = async (e) => {
    e.preventDefault(); // Prevent default form submission
    if (!form.title) {
      setMessage("Title is required");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/jobs", form);
      setMessage(res.data.message);
      setTimeout(() => navigate("/jobs"), 1000); // Navigate after success
    } catch (err) {
      console.error("Error posting job:", err.response?.data || err.message);
      setMessage(err.response?.data?.message || "Failed to post job");
    }
  };

  return (
    <div className="card p-4 mx-auto" style={{ maxWidth: "500px" }}>
      <h2 className="mb-3 text-center">Post a Job</h2>
      <form onSubmit={handlePost}>
        <input
          className="form-control mb-2"
          placeholder="Title"
          name="title"
          value={form.title}
          onChange={handleChange}
          required
        />
        <input
          className="form-control mb-2"
          placeholder="Company"
          name="company"
          value={form.company}
          onChange={handleChange}
        />
        <input
          className="form-control mb-2"
          placeholder="Location"
          name="location"
          value={form.location}
          onChange={handleChange}
        />
        <textarea
          className="form-control mb-2"
          placeholder="Description"
          name="description"
          value={form.description}
          onChange={handleChange}
        />
        <button type="submit" className="btn btn-primary w-100">
          Post Job
        </button>
      </form>
      {message && (
        <p
          className="mt-2 text-center"
          style={{
            color: message.includes("success") ? "green" : "red",
          }}
        >
          {message}
        </p>
      )}
    </div>
  );
}

export default PostJob;
