import { Route, Routes } from "react-router-dom";
import "./App.css";
import Dashboard from "./Pages/Dashboard";
import StockDetails from "./Pages/StockDetails";
import Navbar from "./components/Navbar";
import About from "./pages/About";
function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />}></Route>
        <Route path="/about" element={<About />}></Route>
        <Route path="/stock/:symbol" element={<StockDetails />}></Route>
      </Routes>
    </>
  );
}

export default App;
