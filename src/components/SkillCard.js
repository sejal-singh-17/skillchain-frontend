const SkillCard = ({ skill, disabled }) => {
  return (
    <div
      style={{
        background: "#0f172a",
        border: "1px solid #1e293b",
        borderRadius: "16px",
        padding: "24px"
      }}
    >
      <h3 style={{ fontSize: "16px", marginBottom: "6px" }}>
        {skill.title}
      </h3>

      <p style={{ fontSize: "13px", color: "#94a3b8", marginBottom: "16px" }}>
        Wallet: {skill.owner.slice(0, 6)}...
      </p>

      <div style={{ display: "flex", gap: "10px" }}>
        <button
          disabled={disabled}
          style={{
            flex: 1,
            padding: "10px",
            borderRadius: "10px",
            border: "none",
            background: disabled
              ? "#334155"
              : "linear-gradient(90deg, #60a5fa, #2dd4bf)",
            color: "#020617",
            cursor: disabled ? "not-allowed" : "pointer"
          }}
        >
          Request
        </button>

        <button
          style={{
            padding: "10px 14px",
            borderRadius: "10px",
            border: "1px solid #1e293b",
            background: "#020617",
            color: "#94a3b8"
          }}
        >
          Details
        </button>
      </div>
    </div>
  );
};

export default SkillCard;
