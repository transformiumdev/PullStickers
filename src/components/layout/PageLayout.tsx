import { useEffect } from "react";
import { Outlet, useLocation } from "react-router";

import Footer from "./Footer";
import Navbar from "./Navbar";

export default function PageLayout() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView({ behavior: "smooth" });
    else window.scrollTo(0, 0);
  }, [pathname, hash, key]);

  return (
    <div className="flex min-h-dvh flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
