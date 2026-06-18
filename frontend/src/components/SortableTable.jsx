const SortableTable = ({ columns, rows, sortBy, sortOrder, onSort }) => {
  const handleSort = (key) => {
    if (!key || !onSort) return;

    if (sortBy === key) {
      onSort(key, sortOrder === "asc" ? "desc" : "asc");
      return;
    }

    onSort(key, "asc");
  };

  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                onClick={() => column.sortable && handleSort(column.key)}
                style={{
                  textAlign: "left",
                  padding: "10px 12px",
                  borderBottom: "2px solid var(--border)",
                  cursor: column.sortable ? "pointer" : "default",
                  whiteSpace: "nowrap",
                }}
              >
                {column.label}
                {column.sortable && sortBy === column.key
                  ? sortOrder === "asc"
                    ? " ▲"
                    : " ▼"
                  : ""}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length} style={{ padding: "16px" }}>
                No records found.
              </td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr key={row.id || row.storeId}>
                {columns.map((column) => (
                  <td
                    key={column.key}
                    style={{
                      padding: "10px 12px",
                      borderBottom: "1px solid var(--border)",
                      verticalAlign: "top",
                    }}
                  >
                    {column.render ? column.render(row) : row[column.key]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default SortableTable;
