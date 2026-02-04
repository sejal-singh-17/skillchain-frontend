import { useState } from "react";
import { useWallet } from "../context/WalletContext";
import RatingModal from "./RatingModal";

const ExchangeCard = ({ exchange }) => {
  const { walletAddress } = useWallet();

  const [showRating, setShowRating] = useState(false);

  const isRequester = walletAddress === exchange.requester;
  const isProvider = walletAddress === exchange.provider;

  const isRequested = exchange.status === "REQUESTED";
  const isCompleted = exchange.status === "COMPLETED";
  const isRated = exchange.status === "RATED";

  return (
    <>
      <div
        style={{
          background: "#0f172a",
          border: "1px solid #1e293b",
          borderRadius: "16px",
          padding: "24px"
        }}
      >
        {/* SKILL INFO */}
        <h3>{exchange.skillTitle}</h3>

        <p style={{ fontSize: "13px", color: "#94a3b8" }}>
          Requester: {exchange.requester.slice(0, 6)}...
          <br />
          Provider: {exchange.provider.slice(0, 6)}...
        </p>

        {/* STATUS */}
        <div style={{ margin: "14px 0" }}>
          <span
            style={{
              padding: "6px 12px",
              borderRadius: "999px",
              fontSize: "12px",
              background:
                isRequested
                  ? "#eab30822"
                  : isCompleted
                  ? "#60a5fa22"
                  : "#22c55e22",
              color:
                isRequested
                  ? "#eab308"
                  : isCompleted
                  ? "#60a5fa"
                  : "#22c55e"
            }}
          >
            {exchange.status}
          </span>
        </div>

        {/* ACTION BUTTONS */}
        {isRequested && (isRequester || isProvider) && (
          <button
            style={{
              padding: "10px 16px",
              borderRadius: "10px",
              border: "none",
              background: "linear-gradient(90deg, #60a5fa, #2dd4bf)",
              cursor: "pointer"
            }}
          >
            Mark Completed
          </button>
        )}

        {isCompleted && isRequester && (
          <button
            onClick={() => setShowRating(true)}
            style={{
              padding: "10px 16px",
              borderRadius: "10px",
              border: "1px solid #1e293b",
              background: "#020617",
              color: "#facc15",
              cursor: "pointer"
            }}
          >
            Rate User
          </button>
        )}

        {isRated && (
          <p style={{ color: "#22c55e", fontSize: "14px" }}>
            ✔ Exchange rated
          </p>
        )}
      </div>

      {/* RATING MODAL */}
      {showRating && (
        <RatingModal onClose={() => setShowRating(false)} />
      )}
    </>
  );
};

export default ExchangeCard;
