
import { Outlet } from "react-router-dom";

import Navbar from "./Navbar";
import Footer from "./Footer";

function MainLayout() {
  return (
    <>
      <Navbar />

      <main className="wn-main-content">
        <Outlet />
      </main>

      <Footer />

      <style>{`
        .wn-main-content {
          min-height: 60vh;
          width: 100%;
        }
      `}</style>
    </>
  );
}

export default MainLayout;
