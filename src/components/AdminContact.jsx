import React, { useEffect, useState } from "react";
import API from "../api/Api"; // same API file tu already use kar raha hai

const AdminContact = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchMessages = async () => {
    try {
      const res = await API.get("/admin/contact-messages");
      console.log("📨 Contact API Response:", res.data);

      if (res.data?.success && Array.isArray(res.data.messages)) {
        setMessages(res.data.messages);
      } else {
        setError("Invalid response format.");
      }
    } catch (err) {
      console.error("Error fetching messages:", err);
      setError("Failed to fetch contact messages.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  return (
    <div className="contact-admin-container">
      <h1 className="contact-admin-title">📬 User Queries</h1>

      {loading ? (
        <p className="status-msg">Loading messages...</p>
      ) : error ? (
        <p className="status-msg error">{error}</p>
      ) : messages.length === 0 ? (
        <p className="status-msg">No messages received yet.</p>
      ) : (
        <div className="table-wrapper">
          <table className="contact-admin-table">
            <thead>
              <tr>
                <th>#</th>
                <th>User Name</th>
                <th>Email</th>
                <th>Number</th>
                <th>Message</th>
                <th>Received At</th>
              </tr>
            </thead>
            <tbody>
              {messages.map((msg, index) => (
                <tr key={msg._id || index}>
                  <td>{index + 1}</td>
                  <td>{msg.name || "N/A"}</td>
                  <td>{msg.email || "N/A"}</td>
                  <td>{msg.number || "—"}</td>
                  <td className="message-cell">{msg.description || "—"}</td>
                  <td>{new Date(msg.createdAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminContact;
