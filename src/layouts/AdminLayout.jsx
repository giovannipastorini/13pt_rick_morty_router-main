import { Outlet } from "react-router-dom";

export default function AdminLayout() {

  return (
    <>

      <div className="d-flex">

        <div className="sidebar">
          <h2>Admin Sidebar</h2>
          <ul>
            <li><a href="/admin">Admin Home</a></li>
            <li><a href="/admin/users">Manage Users</a></li>
            <li><a href="/admin/settings">Settings</a></li>
          </ul>
        </div>

        <main className="min-vh-100 pb-5">
          <Outlet />
        </main>
      </div>

    </>
  )
}