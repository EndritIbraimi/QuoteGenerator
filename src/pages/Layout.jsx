import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { Outlet } from 'react-router-dom';
import { UserContext } from '../context/UserContext';

const Layout = () => {
  const { setUser } = useContext(UserContext);

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <div>
      <nav>
        <Link to="/home">Home</Link> |{" "}
        <Link to="/random">Random Quote</Link> |{" "}
        <Link to="/bookmarks">Bookmarks</Link> |{" "}
        <Link to="/about">About</Link> |{" "}
        <button onClick={handleLogout}>Logout</button>
      </nav>
      <hr />
      <Outlet />
    </div>
  );
};

export default Layout;