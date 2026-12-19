import { useCallback, useEffect, useState } from "react";
import { getLeads, createLead, updateLead, deleteLead } from "./api/leadApi";
import LeadForm from "./components/LeadForm";
import LeadList from "./components/LeadList";
const STATUSES = ["New", "Contacted", "Qualified", "Converted", "Lost"];

function App() {
  const [leads, setLeads] = useState([]);
  const [statusFilter, setStatusFilter] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchLeads = useCallback(async () => {
    try {
      setLoading(true);
      const params = {};
      if (statusFilter) params.status = statusFilter;
      if (search.trim()) params.search = search.trim();
      const res = await getLeads(params);
      setLeads(res.data.data);
      setError("");
    } catch {
      setError("Could not load leads. Is the server running?");
    } finally {
      setLoading(false);
    }
  }, [statusFilter, search]);

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);

  const handleCreate = async (data) => {
    await createLead(data); // errors are handled inside LeadForm
    fetchLeads();
  };

  const handleStatusChange = async (id, status) => {
    try {
      await updateLead(id, { status });
      fetchLeads();
    } catch (err) {
      setError(err.response?.data?.message || "Could not update lead");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this lead?")) return;
    try {
      await deleteLead(id);
      fetchLeads();
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete lead");
    }
  };

  return (
    <div className="container">
      <h1>Lead Management</h1>

      <LeadForm onSubmit={handleCreate} />

      <div className="card">
        <h2>Leads ({leads.length})</h2>
        <div className="filters">
          <input
            placeholder="Search name or email"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="">All statuses</option>
            {STATUSES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
        {error && <p className="error">{error}</p>}
        {loading ? (
          <p>Loading...</p>
        ) : (
          <LeadList leads={leads} onStatusChange={handleStatusChange} onDelete={handleDelete} />
        )}
      </div>
    </div>
  );
}

export default App;