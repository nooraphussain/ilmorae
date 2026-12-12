import { Outlet } from "react-router";

function StudentLayout() {
  return (
    <div>
      <aside>
        <h3>Student Sidebar</h3>
      </aside>

      <main>
        <header>
          Student Topbar
        </header>

        <Outlet />
      </main>
    </div>
  );
}

export default StudentLayout;