import { Outlet } from "react-router-dom";
import AppHeader from "../components/AppHeader";
import AppFooter from "../components/AppFooter";

export default function GuestsLayout() {

  return (
    <>
      <AppHeader />
      <main className="min-vh-100 pb-5">
        <Outlet />
      </main>
      <AppFooter />
    </>
  )
}