const STATUSES = ["New", "Contacted", "Qualified", "Converted", "Lost"];

function LeadList({ leads, onStatusChange, onDelete }) {
  if (leads.length === 0) return <p>No leads found.</p>;

  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Phone</th>
          <th>Source</th>
          <th>Status</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {leads.map((lead) => (
          <tr key={lead._id}>
            <td>{lead.name}</td>
            <td>{lead.email}</td>
            <td>{lead.phone}</td>
            <td>{lead.source}</td>
            <td>
              <select
                value={lead.status}
                onChange={(e) => onStatusChange(lead._id, e.target.value)}
              >
                {STATUSES.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </td>
            <td>
              <button className="danger" onClick={() => onDelete(lead._id)}>
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default LeadList;