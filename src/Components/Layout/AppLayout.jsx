import { Outlet } from "react-router-dom";
import Footer from "../Footer/Footer";
import { Navbar } from "../Navbar/Navbar";

export const AppLayout = () => {
  return (
    <>
      <Navbar />
      <main className="pt-[80px]">
        <Outlet />
      </main>
      <Footer />
    </>
  );
};

export default AppLayout;
