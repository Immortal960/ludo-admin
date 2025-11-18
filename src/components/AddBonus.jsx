// import React, { useEffect, useState } from "react";
// import { getAllUsers, addBonusToUser, addBonusToAll } from "../api/Api";


// const AddBonus = () => {
//   const [users, setUsers] = useState([]);
//   const [search, setSearch] = useState("");
//   const [bonusAmount, setBonusAmount] = useState("");
//   const [loading, setLoading] = useState(false);

//   const fetchUsers = async () => {
//     try {
//       const res = await getAllUsers();
//       if (res.data.success) setUsers(res.data.users);
//     } catch (err) {
//       console.error("Error fetching users:", err);
//     }
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   const filteredUsers = users.filter(
//     (user) =>
//       user.username?.toLowerCase().includes(search.toLowerCase()) ||
//       user._id?.toLowerCase().includes(search.toLowerCase())
//   );

//   const handleAddBonusSingle = async (userId) => {
//     if (!bonusAmount) return alert("Enter bonus amount!");
//     try {
//       setLoading(true);
//       const res = await addBonusToUser(userId, Number(bonusAmount));
//       alert(res.data.message || "Bonus added successfully!");
//     } catch (err) {
//       console.error(err);
//       alert("Error adding bonus to user!");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleAddBonusAll = async () => {
//     if (!bonusAmount) return alert("Enter bonus amount!");
//     if (!window.confirm("Are you sure you want to add bonus to ALL users?")) return;
//     try {
//       setLoading(true);
//       const res = await addBonusToAll(Number(bonusAmount));
//       alert(res.data.message || "Bonus added to all users!");
//     } catch (err) {
//       console.error(err);
//       alert("Error adding bonus to all users!");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="add-bonus-container">
//       <h1 className="title">Add Bonus</h1>

//       <div className="controls">
//         <input
//           type="number"
//           placeholder="Enter Bonus Amount"
//           value={bonusAmount}
//           onChange={(e) => setBonusAmount(e.target.value)}
//         />
//         <button onClick={handleAddBonusAll} disabled={loading}>
//           {loading ? "Processing..." : "Add Bonus to All"}
//         </button>
//       </div>

//       <input
//         className="search-bar"
//         type="text"
//         placeholder="Search by username or user ID"
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//       />

//       <table className="bonus-table">
//         <thead>
//           <tr>
//             <th>User ID</th>
//             <th>Username</th>
//             <th>Email</th>
//             <th>Balance</th>
//             <th>Action</th>
//           </tr>
//         </thead>
//         <tbody>
//           {filteredUsers.map((user) => (
//             <tr key={user._id}>
//               <td>{user._id}</td>
//               <td>{user.username}</td>
//               <td>{user.email}</td>
//               <td>₹{user.balance}</td>
//               <td>
//                 <button
//                   onClick={() => handleAddBonusSingle(user._id)}
//                   disabled={loading}
//                 >
//                   Add Bonus
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default AddBonus;
