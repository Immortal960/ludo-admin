import React, { useEffect, useState } from "react";
import { gethisttory } from "../api/Api";
import { RiBankLine } from "react-icons/ri";
import { BiMoneyWithdraw } from "react-icons/bi";
import { MdOutlinePending } from "react-icons/md";
import { FaCalendarCheck } from "react-icons/fa6";

const DashboardData = () => {
  const [data, setData] = useState({
    totals: { totalDeposits: 0, totalWithdrawals: 0, totalGames: 0 },
    deposits: [],
    withdrawals: [],
  });

  const fetchData = async () => {
    try {
      const res = await gethisttory();
      const d = res.data || {};
      setData({
        totals: d.totals || {},
        deposits: d.data?.deposits || [],
        withdrawals: d.data?.withdrawals || [],
      });
    } catch (err) {
      console.error("Error fetching daily report:", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const recentDeposits = data.deposits.slice(0, 5);
  const recentWithdrawals = data.withdrawals.slice(0, 5);

  return (
    <div className="dashboarddata-container">
      <h1 className="dashboarddata-title">Dashboard</h1>

      <div className="dashboarddata-stats-grid">

        <div className="dashboarddata-card">
          <div className="upper">
              <span><RiBankLine/></span>  <h2> Total Deposits</h2>
          </div>
          <p>{data.totals.totalDeposits?.toLocaleString() || 0}</p>
        </div>

       

        <div className="dashboarddata-card">
         <div className="upper">
              <span><RiBankLine/></span><h2>Deposit Amount</h2>
          </div>
          <p>₹{data.totals.totalDeposits?.toLocaleString() || 0}</p>
        </div>



         <div className="dashboarddata-card">
              <div className="upper">
              <span><BiMoneyWithdraw/></span>  <h2> Total Withdrawls</h2>
          </div>
        <p>{data.totals.totalDeposits?.toLocaleString() || 0}</p>
        </div>

        <div className="dashboarddata-card">
         <div className="upper">
              <span><BiMoneyWithdraw/></span><h2>Withdrawals Amount </h2>
          </div>
        
          <p>₹{data.totals.totalWithdrawals?.toLocaleString() || 0}</p>
        </div>


        <div className="dashboarddata-card">
         <div className="upper">
              <span><MdOutlinePending/></span>  <h2> Pending Deposits </h2>
          </div>
        
          <p>{data.totals.totalWithdrawals?.toLocaleString() || 0}</p>
        </div>


        <div className="dashboarddata-card">
           <div className="upper">
              <span><MdOutlinePending/></span>  <h2> Pending Withdrawals </h2>
          </div>
          <p>{data.totals.totalWithdrawals?.toLocaleString() || 0}</p>
        </div>


        <div className="dashboarddata-card">
           <div className="upper">
              <span><FaCalendarCheck/></span>  <h2> Approved Deposits </h2>
          </div>
          <p>{data.totals.totalWithdrawals?.toLocaleString() || 0}</p>
        </div>


        <div className="dashboarddata-card">
          <div className="upper">
              <span><FaCalendarCheck/></span>  <h2> Approved Withdrawals </h2>
          </div>
          <p>{data.totals.totalWithdrawals?.toLocaleString() || 0}</p>
        </div>

       
      </div>

      <div className="dashboarddata-lists">
        {/* Deposits */}
        <div className="dashboarddata-section">
          <div className="dashboarddata-header">
            <h3>Recent Deposits</h3>
     
            {data.deposits.length > 5 && (
              <button className="view-all-btn">View All</button>
            )}
          </div>
          <ul>
            {recentDeposits.map((d, index) => (
              <li key={index}>
                <span>{d.username}</span> — ₹{d.amount?.toLocaleString()}{" "}
                <small>{d.time}</small>
              </li>
            ))}
          </ul>
        </div>

        {/* Withdrawals */}
        <div className="dashboarddata-section">
          <div className="dashboarddata-header">
            <h3>Recent Withdrawals</h3>
            {/* ✅ अब button तभी दिखेगा जब withdrawals > 5 */}
            {data.withdrawals.length > 5 && (
              <button className="view-all-btn">View All</button>
            )}
          </div>
          <ul>
            {recentWithdrawals.map((w, index) => (
              <li key={index}>
                <span>{w.username}</span> — ₹{w.amount?.toLocaleString()}{" "}
                <small>{w.time}</small>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default DashboardData;
