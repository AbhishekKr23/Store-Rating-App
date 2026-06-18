import { useEffect, useState } from "react";

const RatingModal = ({ open, onClose, onSubmit, initial = null }) => {
  const [rating, setRating] = useState(initial || 1);

  useEffect(() => {
    if (open) {
      setRating(initial || 1);
    }
  }, [open, initial]);

  if (!open) return null;

  return (
    <div style={{ position: "fixed", left: 0, top: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.5)" }}>
      <div style={{ background: "white", padding: 20, maxWidth: 400, margin: "60px auto", color: "#111" }}>
        <h3>Rate Store</h3>
        <select value={rating} onChange={(e) => setRating(Number(e.target.value))}>
          <option value={1}>1</option>
          <option value={2}>2</option>
          <option value={3}>3</option>
          <option value={4}>4</option>
          <option value={5}>5</option>
        </select>
        <div style={{ marginTop: 20 }}>
          <button onClick={() => onSubmit(rating)}>Submit</button>
          <button onClick={onClose} style={{ marginLeft: 8 }}>Cancel</button>
        </div>
      </div>
    </div>
  );
};

export default RatingModal;
