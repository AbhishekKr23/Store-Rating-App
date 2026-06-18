import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import SortableTable from "../components/SortableTable";
import ChangePasswordForm from "../components/ChangePasswordForm";
import { getOwnerDashboard } from "../services/ownerService";

function OwnerDashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [sort, setSort] = useState({ sortBy: "name", order: "asc" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const sortUsers = (users, sortBy, order) => {
    return [...users].sort((a, b) => {
      const fieldA = (a[sortBy] ?? "").toString().toLowerCase();
      const fieldB = (b[sortBy] ?? "").toString().toLowerCase();

      if (fieldA < fieldB) return order === "desc" ? 1 : -1;
      if (fieldA > fieldB) return order === "desc" ? -1 : 1;
      return 0;
    });
  };

  useEffect(() => {
    const loadDashboard = async () => {
      setLoading(true);
      try {
        const res = await getOwnerDashboard();
        setDashboard(res.data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load owner dashboard");
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  const users = dashboard ? sortUsers(dashboard.users, sort.sortBy, sort.order) : [];

  return (
    <Layout>
      <h1 style={{ textAlign: "left" }}>Store Owner Dashboard</h1>
      {error && <p style={{ color: "crimson" }}>{error}</p>}
      {loading && <p>Loading dashboard...</p>}

      {dashboard && (
        <>
          <section style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
            <div style={{ border: "1px solid var(--border)", borderRadius: 8, padding: 16 }}>
              <h3>Store</h3>
              <p style={{ margin: 0 }}>{dashboard.storeName}</p>
            </div>
            <div style={{ border: "1px solid var(--border)", borderRadius: 8, padding: 16 }}>
              <h3>Average Rating</h3>
              <p style={{ fontSize: 28, margin: 0 }}>{dashboard.averageRating}</p>
            </div>
          </section>

          <section style={{ marginBottom: 32 }}>
            <h3>Users Who Rated Your Store</h3>
            <SortableTable
              columns={[
                { key: "name", label: "Name", sortable: true },
                { key: "email", label: "Email", sortable: true },
                { key: "rating", label: "Rating", sortable: true },
              ]}
              rows={users}
              sortBy={sort.sortBy}
              sortOrder={sort.order}
              onSort={(sortBy, order) => setSort({ sortBy, order })}
            />
          </section>
        </>
      )}

      <ChangePasswordForm />
    </Layout>
  );
}

export default OwnerDashboard;
