import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getTicket, respondToTicket } from "../api/Api";

export default function Chat() {
  const { ticketId } = useParams();
  const navigate = useNavigate();
  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  
  const chatRef = useRef([]);

  const fetchTicket = async () => {
    if (!ticketId) return;

    try {
      const res = await getTicket(ticketId);
      const data = res.data.ticket || res.data.data || res.data;

      if (!data) throw new Error("Invalid response or ticket not found");

   
      const chatHistory = Array.isArray(data.chatHistory)
        ? data.chatHistory : Array.isArray(data.messages)
        ? data.messages
        : [];

      // Only update state if chat messages changed
      if (JSON.stringify(chatRef.current) !== JSON.stringify(chatHistory)) {
        chatRef.current = chatHistory;
        setTicket({ ...data, chatHistory });
      } else if (!ticket) {
        // Initial load if ticket is null
        setTicket({ ...data, chatHistory });
      }

      setError("");
    } catch (err) {
      console.error("Error fetching chat:", err);
      setError("❌ Failed to load chat");
    } finally {
      setLoading(false);
    }
  };

  // 🟢 Polling without unnecessary re-render
  useEffect(() => {
    fetchTicket(); // initial fetch

    const interval = setInterval(fetchTicket, 2000); // every 5 sec
    return () => clearInterval(interval);
  }, [ticketId]);

  // 🟢 Auto-scroll when new messages arrive
  useEffect(() => {
    const chatBox = document.querySelector(".chat-box");
    if (chatBox) chatBox.scrollTop = chatBox.scrollHeight;
  }, [ticket?.chatHistory]);

  const handleSend = async () => {
    if (!message.trim()) return alert("Please type a message");

    try {
      setSending(true);
      await respondToTicket(ticketId, message);
      setMessage("");
      await fetchTicket(); // reload chat
    } catch (err) {
      console.error("Failed to send message:", err);
      alert("❌ Failed to send message");
    } finally {
      setSending(false);
    }
  };

  if (loading) return <p>Loading chat...</p>;
  if (error) return <p>{error}</p>;
  if (!ticket)
    return <p>No ticket found. Please check the Ticket ID or try again later.</p>;

  return (
    <div className="chat-page">
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <h2>Chat with {ticket.userId?.username || "Unknown User"}</h2>
      <p>
        <strong>Subject:</strong> {ticket.subject || "No subject"}
      </p>

      <div className="chat-box">
        {ticket.chatHistory.length === 0 ? (
          <p className="no-messages">
            No messages yet. Start the conversation below 👇
          </p>
        ) : (
          ticket.chatHistory.map((msg, idx) => (
            <div
              key={idx}
              className={`chat-bubble ${
                msg.sender === "user" ? "user-msg" : "admin-msg"
              }`}
            >
              <div className="chat-meta">
                <strong>
                  {msg.sender === "user"
                    ? ticket.userId?.username || "User"
                    : "Admin"}
                </strong>
                <span className="chat-time">
                  {new Date(msg.createdAt || Date.now()).toLocaleTimeString(
                    [],
                    { hour: "2-digit", minute: "2-digit" }
                  )}
                </span>
              </div>
              <div className="chat-text">{msg.text || msg.message || ""}</div>
            </div>
          ))
        )}
      </div>

      <div className="chat-input">
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type your response..."
        />
        <button onClick={handleSend} disabled={sending}>
          {sending ? "Sending..." : "Send"}
        </button>
      </div>
    </div>
  );
}
