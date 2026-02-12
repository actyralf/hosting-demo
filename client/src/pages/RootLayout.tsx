import { NavLink, Outlet } from "react-router";

export function RootLayout() {
  return (
    <>
      <nav>
        <ul>
          <li>
            <NavLink to="/">Home</NavLink>
          </li>
          <li>
            <NavLink to="/smurfs">Smurfs</NavLink>
          </li>
        </ul>
      </nav>
      <Outlet />
    </>
  );
}
