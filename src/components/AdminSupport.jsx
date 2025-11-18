import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/Api";

export default function AdminSupport() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState({});
  const navigate = useNavigate();

  const fetchTickets = async () => {
    try {
      setLoading(true);
      const res = await API.get("/admin/support/tickets");
      setTickets(res.data.tickets || []);
    } catch (err) {
      console.error("Error fetching tickets:", err);
      alert("❌ Failed to fetch support tickets");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const handleRemoveTicket = async (ticketId) => {
    if (!window.confirm("Are you sure you want to delete this ticket?")) return;

    try {
      // setDeleting((prev) => ({ ...prev, [ticketId]: true }));
      await API.delete(`/admin/support/tickets/${ticketId}`);
      setTickets((prev) => prev.filter((t) => t._id !== ticketId));
      alert("✅ Ticket removed successfully");
    } catch (err) {
      console.error("Failed to delete ticket:", err);
      alert(err.response?.data?.error || "❌ Failed to delete ticket");
    }
    // } finally {
    // //   setDeleting((prev) => ({ ...prev, [ticketId]: false }));
    // }
  };

  if (loading) return <p className="loading-text">Loading support tickets...</p>;

  return (
    <div className="support-card">
      <h2>User Support Tickets</h2>

      {tickets.length === 0 ? (
        <p className="support-empty">No tickets found</p>
      ) : (
        <table className="support-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>User</th>
              <th>Email</th>
              <th>Subject</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {tickets.map((ticket) => (
              <tr key={ticket._id}>
                <td>{ticket._id}</td>
                <td>{ticket.userId?.username}</td>
                <td>{ticket.userId?.email}</td>
                <td>{ticket.subject}</td>
                <td>{ticket.status}</td>
                <td>
                  <button
                    className="respond-btn"
                    onClick={() => navigate(`/admin/support/chat/${ticket._id}`)}>
                    Chat
                  </button>
                  <button
                    className="respond-btn"
                    onClick={() => handleRemoveTicket(ticket._id)}
                    disabled={deleting[ticket._id]}>
                    {deleting[ticket._id] ? "Removing..." : "Remove"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
