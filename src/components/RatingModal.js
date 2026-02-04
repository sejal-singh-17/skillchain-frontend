const RatingModal = ({ onClose }) => {
  const stars = [1, 2, 3, 4, 5];

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: "rgba(0,0,0,0.6)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
      }}
    >
      <div
        style={{
          background: "#0f172a",
          padding: "24px",
          borderRadius: "16px",
          width: "320px",
          textAlign: "center"
        }}
      >
        <h3 style={{ marginBottom: "16px" }}>
          Rate your experience
        </h3>

        <div style={{ fontSize: "28px", marginBottom: "20px" }}>
          {stars.map(star => (
            <span
              key={star}
              style={{ cursor: "pointer", margin: "4px" }}
            >
              ⭐
            </span>
          ))}
        </div>

        <button
          style={{
            padding: "10px 16px",
            borderRadius: "10px",
            border: "none",
            background: "linear-gradient(90deg, #60a5fa, #2dd4bf)",
            cursor: "pointer",
            marginRight: "10px"
          }}
        >
          Submit
        </button>

        <button
          onClick={onClose}
          style={{
            padding: "10px 16px",
            borderRadius: "10px",
            border: "1px solid #1e293b",
            background: "#020617",
            color: "#94a3b8",
            cursor: "pointer"
          }}
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default RatingModal;
