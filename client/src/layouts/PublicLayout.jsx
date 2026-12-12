import { Outlet } from "react-router";

function PublicLayout() {
  return (
    <div>
      <header>
        <h2>Website Header</h2>
      </header>

      <main>
        <Outlet />
      </main>

      <footer>
        <p>Website Footer</p>
      </footer>
    </div>
  );
}

export default PublicLayout;