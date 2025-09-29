import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/sidebar";
import Home from "./pages/Home";
import User from "./pages/User";

export default function App() {
  return (
    <Router>
      <div className="flex h-screen">
        <Sidebar />

       
        <div className="flex-1 p-6 bg-white overflow-auto">
          <Routes>
            <Route path="/" element={<Home />} />
             <Route path="/user" element={<User />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}
