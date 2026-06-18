import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import SortableTable from "../components/SortableTable";
import RatingModal from "../components/RatingModal";
import ChangePasswordForm from "../components/ChangePasswordForm";
import { getStores, submitRating, updateRating } from "../services/userService";

function UserDashboard() {
  const [stores, setStores] = useState([]);
  const [filters, setFilters] = useState({ name: "", address: "" });
  const [sort, setSort] = useState({ sortBy: "storeName", order: "asc" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [ratingStore, setRatingStore] = useState(null);

  const fetchStores = async (params = {}) => {
    setLoading(true);
    setError("");
    try {
      const res = await getStores({
        ...filters,
        sortBy: sort.sortBy,
        order: sort.order,
        limit: 100,
        ...params,
      });
      setStores(res.data.data || []);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load stores");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStores();
  }, []);

  const handleRatingSubmit = async (rating) => {
    if (!ratingStore) return;

    try {
      if (ratingStore.myRating) {
        await updateRating({ storeId: ratingStore.storeId, rating });
      } else {
        await submitRating({ storeId: ratingStore.storeId, rating });
      }
      setRatingStore(null);
      fetchStores();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save rating");
    }
  };

  return (
    <Layout>
      <h1 style={{ textAlign: "left" }}>Store Ratings</h1>
      {error && <p style={{ color: "crimson" }}>{error}</p>}

      <section style={{ marginBottom: 24 }}>
        <h3>Search Stores</h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr auto", gap: 8 }}>
          <input
            placeholder="Search by store name"
            value={filters.name}
            onChange={(e) => setFilters({ ...filters, name: e.target.value })}
          />
          <input
            placeholder="Search by address"
            value={filters.address}
            onChange={(e) => setFilters({ ...filters, address: e.target.value })}
          />
          <button onClick={() => fetchStores()}>Search</button>
        </div>
      </section>

      {loading ? (
        <p>Loading stores...</p>
      ) : (
        <SortableTable
          columns={[
            { key: "storeName", label: "Store Name", sortable: true },
            { key: "address", label: "Address", sortable: true },
            { key: "overallRating", label: "Overall Rating", sortable: true },
            {
              key: "myRating",
              label: "Your Rating",
              render: (row) => row.myRating ?? "Not rated",
            },
            {
              key: "actions",
              label: "Actions",
              render: (row) => (
                <button onClick={() => setRatingStore(row)}>
                  {row.myRating ? "Modify Rating" : "Submit Rating"}
                </button>
              ),
            },
          ]}
          rows={stores}
          sortBy={sort.sortBy}
          sortOrder={sort.order}
          onSort={(sortBy, order) => {
            setSort({ sortBy, order });
            getStores({ ...filters, sortBy, order, limit: 100 })
              .then((res) => setStores(res.data.data || []))
              .catch((err) => setError(err.response?.data?.message || "Failed to sort stores"));
          }}
        />
      )}

      <section style={{ marginTop: 32 }}>
        <ChangePasswordForm />
      </section>

      <RatingModal
        open={Boolean(ratingStore)}
        initial={ratingStore?.myRating || 1}
        onClose={() => setRatingStore(null)}
        onSubmit={handleRatingSubmit}
      />
    </Layout>
  );
}

export default UserDashboard;
