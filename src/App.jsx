import React, { useContext } from 'react';
import { Routes, Route } from 'react-router-dom';
import {Login} from './pages/Login';
import Home from './pages/Home';
import RandomQuote from './pages/RandomQuote';
import Bookmarks from './pages/Bookmarks';
import About from './pages/About';
import Layout from './pages/Layout';
import ProtectedRoutes from './utils/ProtectedRoutes';
import { UserContext } from './context/UserContext';
import './styles.css'

function App() {
  const { user } = useContext(UserContext);

  return (
    <Routes>
      <Route path="/" element={<Login />} />

      <Route
        path="/"
        element={
          <ProtectedRoutes>
            <Layout />
          </ProtectedRoutes>
        }
      >
        <Route path="home" element={<Home />} />
        <Route path="random" element={<RandomQuote />} />
        <Route path="bookmarks" element={<Bookmarks />} />
        <Route path="about" element={<About />} />
        <Route path="*" element={<h2>Page not found</h2>} />
      </Route>
    </Routes>
  );
}

export default App;