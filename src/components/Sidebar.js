import { Link } from "react-router-dom";
import { connectWallet } from "../utils/wallet";
import { useWallet } from "../context/WalletContext";

const Sidebar = () => {
  const { walletAddress, setWalletAddress } = useWallet();

  const handleConnectWallet = async () => {
    const address = await connectWallet();
    if (address) setWalletAddress(address);
  };

  return (
    <div
      style={{
        width: "240px",
        minHeight: "100vh",
        background: "#020617",
        color: "white",
        padding: "24px"
      }}
    >
      {/* TITLE */}
      <h2 style={{ marginBottom: "12px" }}>SkillChain</h2>

      {/* WALLET SECTION (TOP) */}
      {walletAddress ? (
        <div
          style={{
            marginBottom: "24px",
            fontSize: "13px",
            color: "#94a3b8"
          }}
        >
          Connected
          <br />
          {walletAddress.slice(0, 6)}...
          {walletAddress.slice(-4)}
        </div>
      ) : (
        <button
          onClick={handleConnectWallet}
          style={{
            marginBottom: "24px",
            width: "100%",
            padding: "10px",
            borderRadius: "10px",
            border: "none",
            background: "linear-gradient(90deg, #60a5fa, #2dd4bf)",
            cursor: "pointer"
          }}
        >
          Connect Wallet
        </button>
      )}

      {/* NAVIGATION */}
      <nav style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <Link to="/" style={{ color: "#94a3b8", textDecoration: "none" }}>
          Home / Skills
        </Link>

        <Link to="/my-skills" style={{ color: "#94a3b8", textDecoration: "none" }}>
          My Skills
        </Link>

        <Link to="/exchanges" style={{ color: "#94a3b8", textDecoration: "none" }}>
          My Exchanges
        </Link>
      </nav>
    </div>
  );
};

export default Sidebar;
