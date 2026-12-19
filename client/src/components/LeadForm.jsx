import { useState } from "react";

const initialForm = { name: "", email: "", phone: "", source: "Website", notes: "" };
const SOURCES = ["Website", "Referral", "Social Media", "Cold Call", "Other"];

function LeadForm({ onSubmit }) {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    if (form.name.trim().length < 2) return "Name must be at least 2 characters";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return "Enter a valid email";
    if (!/^[6-9]\d{9}$/.test(form.phone)) return "Enter a valid 10-digit mobile number";
    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      await onSubmit(form);
      setForm(initialForm);
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>Add Lead</h2>
      {error && <p className="error">{error}</p>}
      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
      <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
      <input name="phone" placeholder="Phone (10 digits)" value={form.phone} onChange={handleChange} />
      <select name="source" value={form.source} onChange={handleChange}>
        {SOURCES.map((s) => (
          <option key={s}>{s}</option>
        ))}
      </select>
      <textarea name="notes" placeholder="Notes (optional)" value={form.notes} onChange={handleChange} />
      <button type="submit" disabled={submitting}>
        {submitting ? "Adding..." : "Add Lead"}
      </button>
    </form>
  );
}

export default LeadForm;