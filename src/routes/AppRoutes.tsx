import { BrowserRouter, Routes, Route } from "react-router";

import PageLayout from "../components/layout/PageLayout";
import Home from "../pages/Home";
import Info from "../pages/Info";
import NotFound from "../pages/NotFound";
import Shop from "../pages/Shop";

const infoPages = ["about", "contact", "faq", "delivery", "terms", "privacy"] as const;

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PageLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          {infoPages.map((page) => (
            <Route key={page} path={`/${page}`} element={<Info key={page} page={page} />} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
