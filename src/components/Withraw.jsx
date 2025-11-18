import { useState, useEffect, useRef } from "react";
import { withrawapprove, withrawreject, withrawrequest } from "../api/Api";


export default function Withdrawal() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [approveModal, setApproveModal] = useState({ open: false, request: null });
  const [approving, setApproving] = useState(false);
  const [message, setMessage] = useState("");
  const fetched = useRef(false);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      const res = await withrawrequest();
      const data = res.data.requests || [];
      console.log(data);
      setRequests(data);
    } catch (err) {
      console.error("Error fetching withdrawal requests:", err);
      setRequests([]);
      alert("❌ Failed to fetch withdrawal requests");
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

  // Approve withdrawal
  const handleApprove = async () => {
  if (!approveModal.request) return;

  const { enteredAmount, _id } = approveModal.request;

  if (!enteredAmount) {
    alert("⚠️ Please enter the amount paid before approving.");
    return;
  }

  try {
    setApproving(true);
    const res = await withrawapprove(_id, enteredAmount);
    setMessage(`✅ ${res.data.message || "Withdrawal approved successfully!"}`);
    setRequests(requests.filter(r => r._id !== _id));
    setApproveModal({ open: false, request: null });
  } catch (err) {
    console.error("Approve Error:", err);
    setMessage(err.response?.data?.error || "❌ Failed to approve withdrawal");
  } finally {
    setApproving(false);
  }
};


  // Reject withdrawal
  const handleReject = async (request) => {
    if (!request) return;
  

    try {
      setApproving(true);
      const res = await withrawreject(request._id);
      setMessage(`🚫 ${res.data.message}`);
      setRequests(requests.filter((r) => r._id !== request._id));
    } catch (err) {
      console.error("Reject Error:", err);
      setMessage(err.response?.data?.error || "❌ Failed to reject withdrawal");
    } finally {
      setApproving(false);
    }
  };

  return (
    <div className="withdrawal-container">
      <h2 className="withdrawal-title">Pending Withdrawal Requests</h2>

      {loading ? (
        <p>Loading requests...</p>
      ) : (
        <table className="withdrawal-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Amount</th>
              <th>Method</th>
              <th>UPI</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {requests.length === 0 ? (
              <tr>
                <td colSpan={5} className="no-requests">
                  No pending withdrawal requests
                </td>
              </tr>
            ) : (
              requests.map((req) => (
                <tr key={req._id}>
                  <td>{req.userId?.username || "N/A"}</td>
                  <td>₹{req.amount}</td>
                  <td>{req.withdrawalMethod || "N/A"}</td>
                  <td>{req.accountDetails || "N/A"}</td>
                  <td className="action-cell">
                    <button
                      className="btn btn-approve"
                      onClick={() => setApproveModal({ open: true, request: req })}
                    >
                      Approve
                    </button>
                    <button
                      className="btn btn-reject"
                      onClick={() => handleReject(req)}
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

      {/* Approve Modal */}
      {approveModal.open && (
        <div className="modal modal-approve">
          <div className="modal-content">
            <h3>
              Approve Withdrawal for{" "}
              <span style={{ color: "#007bff" }}>
                {approveModal.request.userId?.username}
              </span>
            </h3>
            <p>Requested Amount: ₹{approveModal.request.amount}</p>

            {/* UPI Section */}
            <div className="upi-section">
              <label><strong>UPI ID:</strong></label>
              <div className="upi-copy-row">
                <input
                  type="text"
                  value={approveModal.request.accountDetails || "N/A"}
                  readOnly
                />
                <button
                  className="btn btn-copy"
                  onClick={() => {
                    navigator.clipboard.writeText(
                      approveModal.request.accountDetails
                    );
                    alert("✅ UPI ID copied!");
                  }}
                >
                  Copy
                </button>
              </div>
            </div>

            {/* Amount Paid Input */}
            <div className="input-group">
              <label><strong>Enter Amount Paid:</strong></label>
              <input
                type="number"
                placeholder="Enter amount sent"
                value={approveModal.request.enteredAmount || ""}
                onChange={(e) =>
                  setApproveModal({
                    ...approveModal,
                    request: {
                      ...approveModal.request,
                      enteredAmount: e.target.value,
                    },
                  })
                }
              />
            </div>

            {/* Modal Actions */}
            <div className="modal-actions">
              <button
                className="btn btn-approve"
                onClick={handleApprove}
                disabled={approving}
              >
                {approving ? "Processing..." : "Approve"}
              </button>
              <button
                className="btn btn-cancel"
                onClick={() => setApproveModal({ open: false, request: null })}
              >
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
