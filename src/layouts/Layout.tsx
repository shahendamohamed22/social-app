import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar/desktopNavbar/Navbar";
import BottomNavbar from "../components/Navbar/mobileNavbar/mobileNavbar";



export default function Layout() {
  return (
    <>
      <Navbar />
      <main className="px-6 pt-5 pb-23 md:py-5 xl:px-11 ">
        <Outlet />
      </main>
      <BottomNavbar />
    </>

  )
}
