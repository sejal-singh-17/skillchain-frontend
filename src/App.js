import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import MySkills from "./pages/MySkills";
import MyExchanges from "./pages/MyExchanges";

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/my-skills" element={<MySkills />} />
          <Route path="/exchanges" element={<MyExchanges />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
