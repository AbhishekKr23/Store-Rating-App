import React, { useEffect, useState } from "react";
import { getStores as adminGetStores } from "../services/adminService";
import { getStores as userGetStores } from "../services/userService";

const StoresTable = ({ forUser = false }) => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("");

  const fetch = async () => {
    setLoading(true);
    try {
      const res = forUser ? await userGetStores({ name: query }) : await adminGetStores({ name: query });
      const data = forUser ? res.data.data : res.data.data || res.data;
      setStores(data);
    } catch (err) {
      console.error(err);
      alert("Failed to load stores");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetch(); }, []);

  return (
    <div>
      <h3>Stores</h3>
      <input placeholder="Search stores" value={query} onChange={(e) => setQuery(e.target.value)} />
      <button onClick={fetch}>Search</button>

      {loading ? <p>Loading...</p> : (
        <table>
          <thead>
            <tr><th>ID</th><th>Name</th><th>Address</th><th>Rating</th></tr>
          </thead>
          <tbody>
            {stores.map(s => (
              <tr key={s.id}>
                <td>{s.id}</td>
                <td>{s.name || s.storeName}</td>
                <td>{s.address}</td>
                <td>{s.rating || s.overallRating || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default StoresTable;
