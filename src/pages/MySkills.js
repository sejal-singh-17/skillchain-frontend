const MySkills = () => {
  const mySkills = [
    { id: 1, title: "React Mentoring", tags: "react,frontend" },
    { id: 2, title: "UI Review", tags: "design,ux" }
  ];

  const inputStyle = {
    width: "100%",
    padding: "12px",
    borderRadius: "10px",
    background: "#020617",
    border: "1px solid #1e293b",
    color: "white",
    marginBottom: "14px"
  };

  return (
    <>
      {/* PAGE HEADER */}
      <div style={{ marginBottom: "32px" }}>
        <h2 style={{ fontSize: "28px", marginBottom: "6px" }}>
          My Skills
        </h2>
        <p style={{ color: "#94a3b8" }}>
          Manage the skills you offer to other users on SkillChain.
        </p>
      </div>

      {/* TWO COLUMN LAYOUT */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "32px"
        }}
      >
        {/* ADD SKILL FORM */}
        <div
          style={{
            background: "#0f172a",
            border: "1px solid #1e293b",
            borderRadius: "16px",
            padding: "28px"
          }}
        >
          <h3 style={{ marginBottom: "20px" }}>
            Add New Skill
          </h3>

          <input
            style={inputStyle}
            placeholder="Skill title (e.g. React Mentoring)"
          />

          <textarea
            style={inputStyle}
            placeholder="Brief description of your skill"
          />

          <input
            style={inputStyle}
            placeholder="Tags (comma separated)"
          />

          <button
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "10px",
              border: "none",
              background: "linear-gradient(90deg, #60a5fa, #2dd4bf)",
              color: "#020617",
              fontWeight: "500"
            }}
          >
            Publish Skill
          </button>
        </div>

        {/* MY SKILLS LIST */}
        <div>
          <h3 style={{ marginBottom: "16px" }}>
            Your Posted Skills
          </h3>

          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {mySkills.map(skill => (
              <div
                key={skill.id}
                style={{
                  background: "#0f172a",
                  border: "1px solid #1e293b",
                  borderRadius: "14px",
                  padding: "20px"
                }}
              >
                <h4 style={{ marginBottom: "6px" }}>
                  {skill.title}
                </h4>

                <p style={{ fontSize: "13px", color: "#94a3b8" }}>
                  Tags: {skill.tags}
                </p>

                <div style={{ marginTop: "14px", display: "flex", gap: "10px" }}>
                  <button
                    style={{
                      padding: "8px 14px",
                      borderRadius: "8px",
                      border: "1px solid #1e293b",
                      background: "#020617",
                      color: "#94a3b8"
                    }}
                  >
                    Edit
                  </button>

                  <button
                    style={{
                      padding: "8px 14px",
                      borderRadius: "8px",
                      border: "1px solid #7f1d1d",
                      background: "#020617",
                      color: "#fca5a5"
                    }}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default MySkills;
