import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import SortableTable from "../components/SortableTable";
import {
  getDashboard,
  getUsers,
  getStores,
  getUserById,
  createUser,
  createStore,
  getStoreOwners,
} from "../services/adminService";
import { validateUserForm } from "../utils/validation";

const emptyUserForm = {
  name: "",
  email: "",
  address: "",
  password: "",
  role: "USER",
};

const emptyStoreForm = {
  name: "",
  email: "",
  address: "",
  ownerId: "",
};

function AdminDashboard() {
  const [stats, setStats] = useState({ totalUsers: 0, totalStores: 0, totalRatings: 0 });
  const [users, setUsers] = useState([]);
  const [stores, setStores] = useState([]);
  const [owners, setOwners] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [userForm, setUserForm] = useState(emptyUserForm);
  const [storeForm, setStoreForm] = useState(emptyStoreForm);
  const [userFilters, setUserFilters] = useState({ name: "", email: "", address: "", role: "" });
  const [storeFilters, setStoreFilters] = useState({ name: "", email: "", address: "" });
  const [userSort, setUserSort] = useState({ sortBy: "name", order: "asc" });
  const [storeSort, setStoreSort] = useState({ sortBy: "name", order: "asc" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const loadDashboard = async () => {
    setLoading(true);
    try {
      const [dashboardRes, usersRes, storesRes, ownersRes] = await Promise.all([
        getDashboard(),
        getUsers({
          ...userFilters,
          role: userFilters.role || undefined,
          sortBy: userSort.sortBy,
          order: userSort.order,
        }),
        getStores({
          ...storeFilters,
          sortBy: storeSort.sortBy,
          order: storeSort.order,
          limit: 100,
        }),
        getStoreOwners(),
      ]);

      setStats(dashboardRes.data);
      setUsers(usersRes.data);
      setStores(storesRes.data.data || storesRes.data);
      setOwners(ownersRes.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load admin dashboard");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const handleCreateUser = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");

    const validationError = validateUserForm(userForm);
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      await createUser(userForm);
      setUserForm(emptyUserForm);
      setMessage("User created successfully");
      loadDashboard();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create user");
    }
  };

  const handleCreateStore = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");

    if (!storeForm.ownerId) {
      setError("Please select a store owner");
      return;
    }

    try {
      await createStore({
        ...storeForm,
        ownerId: Number(storeForm.ownerId),
      });
      setStoreForm(emptyStoreForm);
      setMessage("Store created successfully");
      loadDashboard();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create store");
    }
  };

  const applyUserFilters = async () => {
    try {
      const res = await getUsers({
        ...userFilters,
        role: userFilters.role || undefined,
        sortBy: userSort.sortBy,
        order: userSort.order,
      });
      setUsers(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to filter users");
    }
  };

  const applyStoreFilters = async () => {
    try {
      const res = await getStores({
        ...storeFilters,
        sortBy: storeSort.sortBy,
        order: storeSort.order,
        limit: 100,
      });
      setStores(res.data.data || res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to filter stores");
    }
  };

  const viewUserDetails = async (id) => {
    try {
      const res = await getUserById(id);
      setSelectedUser(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load user details");
    }
  };

  return (
    <Layout>
      <h1 style={{ textAlign: "left" }}>Admin Dashboard</h1>

      {message && <p style={{ color: "green" }}>{message}</p>}
      {error && <p style={{ color: "crimson" }}>{error}</p>}
      {loading && <p>Loading dashboard...</p>}

      <section style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 32 }}>
        <div style={{ border: "1px solid var(--border)", borderRadius: 8, padding: 16 }}>
          <h3>Total Users</h3>
          <p style={{ fontSize: 28, margin: 0 }}>{stats.totalUsers}</p>
        </div>
        <div style={{ border: "1px solid var(--border)", borderRadius: 8, padding: 16 }}>
          <h3>Total Stores</h3>
          <p style={{ fontSize: 28, margin: 0 }}>{stats.totalStores}</p>
        </div>
        <div style={{ border: "1px solid var(--border)", borderRadius: 8, padding: 16 }}>
          <h3>Total Ratings</h3>
          <p style={{ fontSize: 28, margin: 0 }}>{stats.totalRatings}</p>
        </div>
      </section>

      <section style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginBottom: 32 }}>
        <form onSubmit={handleCreateUser} style={{ border: "1px solid var(--border)", borderRadius: 8, padding: 16 }}>
          <h3>Add User</h3>
          <input placeholder="Name (20-60 chars)" value={userForm.name} onChange={(e) => setUserForm({ ...userForm, name: e.target.value })} required style={{ width: "100%", marginBottom: 8 }} />
          <input type="email" placeholder="Email" value={userForm.email} onChange={(e) => setUserForm({ ...userForm, email: e.target.value })} required style={{ width: "100%", marginBottom: 8 }} />
          <input placeholder="Address" value={userForm.address} onChange={(e) => setUserForm({ ...userForm, address: e.target.value })} required style={{ width: "100%", marginBottom: 8 }} />
          <input type="password" placeholder="Password" value={userForm.password} onChange={(e) => setUserForm({ ...userForm, password: e.target.value })} required style={{ width: "100%", marginBottom: 8 }} />
          <select value={userForm.role} onChange={(e) => setUserForm({ ...userForm, role: e.target.value })} style={{ width: "100%", marginBottom: 12 }}>
            <option value="USER">Normal User</option>
            <option value="ADMIN">System Administrator</option>
            <option value="OWNER">Store Owner</option>
          </select>
          <button type="submit">Create User</button>
        </form>

        <form onSubmit={handleCreateStore} style={{ border: "1px solid var(--border)", borderRadius: 8, padding: 16 }}>
          <h3>Add Store</h3>
          <input placeholder="Store Name" value={storeForm.name} onChange={(e) => setStoreForm({ ...storeForm, name: e.target.value })} required style={{ width: "100%", marginBottom: 8 }} />
          <input type="email" placeholder="Store Email" value={storeForm.email} onChange={(e) => setStoreForm({ ...storeForm, email: e.target.value })} required style={{ width: "100%", marginBottom: 8 }} />
          <input placeholder="Store Address" value={storeForm.address} onChange={(e) => setStoreForm({ ...storeForm, address: e.target.value })} required style={{ width: "100%", marginBottom: 8 }} />
          <select value={storeForm.ownerId} onChange={(e) => setStoreForm({ ...storeForm, ownerId: e.target.value })} required style={{ width: "100%", marginBottom: 12 }}>
            <option value="">Select Store Owner</option>
            {owners.map((owner) => (
              <option key={owner.id} value={owner.id}>
                {owner.name} ({owner.email})
              </option>
            ))}
          </select>
          <button type="submit">Create Store</button>
        </form>
      </section>

      <section style={{ marginBottom: 32 }}>
        <h3>Users</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8, marginBottom: 12 }}>
          <input placeholder="Filter by name" value={userFilters.name} onChange={(e) => setUserFilters({ ...userFilters, name: e.target.value })} />
          <input placeholder="Filter by email" value={userFilters.email} onChange={(e) => setUserFilters({ ...userFilters, email: e.target.value })} />
          <input placeholder="Filter by address" value={userFilters.address} onChange={(e) => setUserFilters({ ...userFilters, address: e.target.value })} />
          <select value={userFilters.role} onChange={(e) => setUserFilters({ ...userFilters, role: e.target.value })}>
            <option value="">All Roles</option>
            <option value="USER">Normal User</option>
            <option value="ADMIN">Admin</option>
            <option value="OWNER">Store Owner</option>
          </select>
        </div>
        <button onClick={applyUserFilters} style={{ marginBottom: 12 }}>Apply Filters</button>

        <SortableTable
          columns={[
            { key: "name", label: "Name", sortable: true },
            { key: "email", label: "Email", sortable: true },
            { key: "address", label: "Address", sortable: true },
            { key: "role", label: "Role", sortable: true },
            {
              key: "actions",
              label: "Actions",
              render: (row) => (
                <button onClick={() => viewUserDetails(row.id)}>View Details</button>
              ),
            },
          ]}
          rows={users}
          sortBy={userSort.sortBy}
          sortOrder={userSort.order}
          onSort={(sortBy, order) => {
            setUserSort({ sortBy, order });
            getUsers({ ...userFilters, role: userFilters.role || undefined, sortBy, order })
              .then((res) => setUsers(res.data))
              .catch((err) => setError(err.response?.data?.message || "Failed to sort users"));
          }}
        />
      </section>

      <section style={{ marginBottom: 32 }}>
        <h3>Stores</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, marginBottom: 12 }}>
          <input placeholder="Filter by name" value={storeFilters.name} onChange={(e) => setStoreFilters({ ...storeFilters, name: e.target.value })} />
          <input placeholder="Filter by email" value={storeFilters.email} onChange={(e) => setStoreFilters({ ...storeFilters, email: e.target.value })} />
          <input placeholder="Filter by address" value={storeFilters.address} onChange={(e) => setStoreFilters({ ...storeFilters, address: e.target.value })} />
        </div>
        <button onClick={applyStoreFilters} style={{ marginBottom: 12 }}>Apply Filters</button>

        <SortableTable
          columns={[
            { key: "name", label: "Name", sortable: true },
            { key: "email", label: "Email", sortable: true },
            { key: "address", label: "Address", sortable: true },
            { key: "rating", label: "Rating", sortable: true },
          ]}
          rows={stores}
          sortBy={storeSort.sortBy}
          sortOrder={storeSort.order}
          onSort={(sortBy, order) => {
            setStoreSort({ sortBy, order });
            getStores({ ...storeFilters, sortBy, order, limit: 100 })
              .then((res) => setStores(res.data.data || res.data))
              .catch((err) => setError(err.response?.data?.message || "Failed to sort stores"));
          }}
        />
      </section>

      {selectedUser && (
        <section style={{ border: "1px solid var(--border)", borderRadius: 8, padding: 16 }}>
          <h3>User Details</h3>
          <p><strong>Name:</strong> {selectedUser.name}</p>
          <p><strong>Email:</strong> {selectedUser.email}</p>
          <p><strong>Address:</strong> {selectedUser.address}</p>
          <p><strong>Role:</strong> {selectedUser.role}</p>
          {selectedUser.role === "OWNER" && (
            <p><strong>Store Rating:</strong> {selectedUser.rating ?? "No ratings yet"}</p>
          )}
          {selectedUser.store && (
            <p><strong>Store:</strong> {selectedUser.store.name} ({selectedUser.store.address})</p>
          )}
          <button onClick={() => setSelectedUser(null)}>Close</button>
        </section>
      )}
    </Layout>
  );
}

export default AdminDashboard;
