import Sidebar from "./Sidebar";

const Layout = ({ children }) => {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        background: "radial-gradient(circle at top, #111827, #020617)",
        color: "white",
        fontFamily: "Inter, system-ui, sans-serif"
      }}
    >
      <Sidebar />
      <main style={{ flex: 1, padding: "40px" }}>
        {children}
      </main>
    </div>
  );
};

export default Layout;
