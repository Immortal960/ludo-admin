import { useState, useEffect } from "react";
import API from "../api/Api";
import { useNavigate } from "react-router-dom";


export default function KycManagement() {
  const [kycList, setKycList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState({});
  const [refreshing, setRefreshing] = useState(false);

  const navigate = useNavigate();

  // Fetch KYC list
  const fetchKyc = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      // If token missing, redirect to login
      navigate("/LoginForm");
      return;
    }

    try {
      setLoading(true);
      const res = await API.get("/kyc/pending");
      setKycList(res.data.users || []);
    } catch (err) {
      console.error("Error fetching KYC:", err);
      alert("❌ Failed to fetch pending KYC requests");
    } finally {
      setLoading(false);
    }
  };

  // Handle Verify / Reject
  const handleAction = async (userId, action) => {
    try {
      setActionLoading((prev) => ({ ...prev, [userId]: true }));
      const endpoint = action === "verify" ? "/kyc/verify" : "/kyc/reject";
      await API.post(endpoint, { userId });
      setKycList((prev) => prev.filter((user) => user._id !== userId));
    } catch (err) {
      console.error(`Error ${action}ing KYC:`, err);
      alert(`❌ Failed to ${action} user`);
    } finally {
      setActionLoading((prev) => ({ ...prev, [userId]: false }));
    }
  };

  // Refresh manually
  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchKyc();
    setRefreshing(false);
  };

  // Load KYC only after token check
  useEffect(() => {
    fetchKyc();
  }, []);

  if (loading) return <p className="loading-text">Loading pending KYC requests...</p>;

  return (
    <div className="kyc-card">
      <div className="kyc-card-header">
        <h2>Pending KYC Applications</h2>
        <button onClick={handleRefresh} disabled={refreshing} className="refresh-btn">
          {refreshing ? "Refreshing..." : "Refresh List"}
        </button>
      </div>

      {kycList.length === 0 ? (
        <p className="kyc-empty">No pending KYC applications</p>
      ) : (
        <table className="kyc-table">
          <thead>
            <tr>
              <th>User ID</th>
              <th>Username</th>
              <th>Email</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {kycList.map((user) => (
              <tr key={user._id}>
                <td>{user._id}</td>
                <td>{user.username}</td>
                <td>{user.email}</td>
                <td className="flex gap-2">
                  <button
                    onClick={() => handleAction(user._id, "verify")}
                    disabled={actionLoading[user._id]}
                    className="kyc-action-btn verify"
                  >
                    {actionLoading[user._id] ? "Processing..." : "Verify"}
                  </button>
                  <button
                    onClick={() => handleAction(user._id, "reject")}
                    disabled={actionLoading[user._id]}
                    className="kyc-action-btn reject"
                  >
                    {actionLoading[user._id] ? "Processing..." : "Reject"}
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
