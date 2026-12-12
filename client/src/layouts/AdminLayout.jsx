import { Outlet } from "react-router";

function AdminLayout() {
  return (
    <div>
      <aside>
        <h3>Admin Sidebar</h3>
      </aside>

      <main>
        <header>
          Admin Topbar
        </header>

        <Outlet />
      </main>
    </div>
  );
}

export default AdminLayout;