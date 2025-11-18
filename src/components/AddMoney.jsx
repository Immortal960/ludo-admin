import { useState, useEffect, useRef } from "react";
import { getusers, addmoney, rejectDeposit } from "../api/Api";

export default function Deposit() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedScreenshot, setSelectedScreenshot] = useState(null);
  const [approveModal, setApproveModal] = useState({ open: false, request: null });
  const [amount, setAmount] = useState("");
  const [approving, setApproving] = useState(false);
  const [message, setMessage] = useState("");

  const fetched = useRef(false);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      const res = await getusers();
      const data = res.data.requests || [];
      setRequests(data);
    } catch (err) {
      console.error("Error fetching deposit requests:", err);
      setRequests([]);
      alert("❌ Failed to fetch deposit requests");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!fetched.current) {
      fetchRequests();
      fetched.current = true;
    }
  }, []);

  // Approve deposit
  const handleApprove = async () => {
    if (!approveModal.request) return;
    if (!amount || Number(amount) <= 0) {
      alert("⚠️ Please enter a valid amount");
      return;
    }

    try {
      setApproving(true);
      const res = await addmoney(
        approveModal.request._id,
        Number(amount),
        approveModal.request.utr
      );
      setMessage(`✅ ${res.data.message}. New wallet balance: ₹${res.data.wallet}`);
      setRequests(requests.filter(r => r._id !== approveModal.request._id));
      setApproveModal({ open: false, request: null });
      setAmount("");
    } catch (err) {
      console.error("Approve Error:", err);
      setMessage(err.response?.data?.error || "❌ Failed to approve deposit");
    } finally {
      setApproving(false);
    }
  };

  // Reject deposit
  const handleReject = async (request) => {
    if (!request) return;

    const reason = prompt("Enter reason for rejection:");
    if (!reason) return;

    try {
      setApproving(true);
      const res = await rejectDeposit(request._id, reason);
      setMessage(`🚫 ${res.data.message}`);
      setRequests(requests.filter(r => r._id !== request._id));
    } catch (err) {
      console.error("Reject Error:", err);
      setMessage(err.response?.data?.error || "❌ Failed to reject deposit");
    } finally {
      setApproving(false);
    }
  };

  return (
    <div className="deposit-container">
      <h2 className="deposit-title">Pending Deposit Requests</h2>

      {loading ? (
        <p>Loading requests...</p>
      ) : (
        <table className="deposit-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Amount</th>
              <th>UTR</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {requests.length === 0 ? (
              <tr>
                <td colSpan={4} className="no-requests">
                  No pending deposit requests
                </td>
              </tr>
            ) : (
              requests.map(req => (
                <tr key={req._id}>
                  <td>{req.userId?.username || "N/A"}</td>
                  <td>₹{req.amount}</td>
                  <td>{req.utr || "N/A"}</td>
                  <td className="action-cell">
                    {req.screenshot && (
                      <button
                        className="btn btn-view"
                        onClick={() => setSelectedScreenshot(req.screenshot)}
                      >
                        View Screenshot
                      </button>
                    )}
                    <button
                      className="btn btn-approve"
                      onClick={() => setApproveModal({ open: true, request: req })}
                    >
                      Approve
                    </button>
                    <button
                      className="btn btn-reject"
                      onClick={() => handleReject(req)}
                      style={{ marginLeft: "5px", background: "red", color: "white" }}
                    >
                      Reject
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}

      {/* Screenshot Modal */}
      {selectedScreenshot && (
        <div className="modal modal-screenshot">
          <div className="modal-content">
            <img
              src={selectedScreenshot.startsWith("http") ? selectedScreenshot : `http://192.168.1.8:4669/${selectedScreenshot}`}
              alt="Screenshot"
              className="screenshot-img"
            />
            <button className="btn btn-close" onClick={() => setSelectedScreenshot(null)}>Close</button>
          </div>
        </div>
      )}

      {/* Approve Modal */}
      {approveModal.open && (
        <div className="modal modal-approve">
          <div className="modal-content">
            <h3>Approve Deposit for {approveModal.request.userId?.username}</h3>
            <p>Original Amount: ₹{approveModal.request.amount}</p>
            <p>UTR: {approveModal.request.utr}</p>
            <input
              type="number"
              placeholder="Enter amount to approve"
              value={amount}
              onChange={e => setAmount(e.target.value)}
              className="input-amount"
            />
            <div className="modal-actions">
              <button className="btn btn-approve" onClick={handleApprove} disabled={approving}>
                {approving ? "Processing..." : "Approve"}
              </button>
              <button className="btn btn-cancel" onClick={() => setApproveModal({ open: false, request: null })}>
                Cancel
              </button>
            </div>
            {message && <p className="modal-message">{message}</p>}
          </div>
        </div>
      )}
    </div>
  );
}
