import { BrowserRouter, Routes, Route } from "react-router";

import Home from "../pages/Home";



export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={""} />
      </Routes>
    </BrowserRouter>
  );
}