import SkillCard from "../components/SkillCard";
import { useWallet } from "../context/WalletContext";

const Home = () => {
  // 👇 REAL wallet from global state
  const { walletAddress } = useWallet();

  const skills = [
    { id: 1, title: "React Mentoring", owner: "0xAAA111" },
    { id: 2, title: "UI/UX Review", owner: "0x123" },
    { id: 3, title: "Solidity Basics", owner: "0xBBB222" }
  ];

  return (
    <>
      {/* INTRO SECTION */}
      <div style={{ marginBottom: "40px", maxWidth: "700px" }}>
        <h1 style={{ fontSize: "36px", marginBottom: "12px" }}>
          SkillChain
        </h1>

        <p style={{ color: "#94a3b8", lineHeight: "1.6" }}>
          SkillChain is a decentralized skill exchange platform where users
          connect using their crypto wallet, exchange real skills, and build
          on-chain reputation through transparent ratings.
        </p>
      </div>

      {/* SEARCH & ACTION BAR */}
      <div
        style={{
          display: "flex",
          gap: "12px",
          alignItems: "center",
          marginBottom: "32px",
          flexWrap: "wrap"
        }}
      >
        <input
          placeholder="Search skills (e.g. React, Design, Solidity)"
          style={{
            flex: 1,
            minWidth: "260px",
            padding: "12px",
            borderRadius: "10px",
            background: "#020617",
            border: "1px solid #1e293b",
            color: "white"
          }}
        />

        <button
          style={{
            padding: "12px 16px",
            borderRadius: "10px",
            border: "1px solid #1e293b",
            background: "#020617",
            color: "#94a3b8"
          }}
        >
          Filter
        </button>

        <button
          style={{
            padding: "12px 16px",
            borderRadius: "10px",
            border: "none",
            background: "linear-gradient(90deg, #60a5fa, #2dd4bf)",
            color: "#020617"
          }}
        >
          Post a Skill
        </button>
      </div>

      {/* SKILLS GRID */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: "24px"
        }}
      >
        {skills.map(skill => (
          <SkillCard
            key={skill.id}
            skill={skill}
            disabled={skill.owner === walletAddress}
          />
        ))}
      </div>
    </>
  );
};

export default Home;
