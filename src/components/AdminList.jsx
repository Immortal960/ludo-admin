import { useEffect, useState } from "react";
import API from "../api/Api";


export default function AdminList() {
  const [admins, setAdmins] = useState([]);

  const fetchAdmins = async () => {
    const res = await API.get("/admin/admins");
    setAdmins(res.data);
  };

  useEffect(() => {
    fetchAdmins();
  }, []);

  return (
    <div className="p-4 bg-gray-100 rounded shadow">
      <h2 className="text-lg font-bold mb-2">Admins</h2>
      <ul>
        {admins.map((a) => (
          <li key={a._id} className="p-2 border-b">
            {a.username} ({a.email})
          </li>
        ))}
      </ul>
    </div>
  );
}
