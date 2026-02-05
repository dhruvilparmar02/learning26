import React from "react";
import { Link } from "react-router-dom";
import "../assets/css/Navbar.css";


export const Navbar = () => {
  return (
    <div>
      <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
        <a class="navbar-brand" href="#">
          Navbar
        </a>
        <button
          class="navbar-toggler"
          type="button"
          data-toggle="collapse"
          data-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span class="navbar-toggler-icon"></span>
        </button>

        <div class="collapse navbar-collapse" id="navbarSupportedContent">
          <ul class="navbar-nav mr-auto">
            <li class="nav-item active">
              <Link class="nav-link" to="/NetHome">
                NetHome
              </Link>
            </li>
            <li class="nav-item">
              <Link class="nav-link" to="/NetShows">
                NetShows
              </Link>
            </li>
            <li class="nav-item">
              <Link class="nav-link" to="/NetMovie">
                NetMovie
              </Link>
            </li>
            <li class="nav-item">
              <Link class="nav-link" to="/NetSports">
                NetSports
              </Link>
            </li>
            <li class="nav-item">
              <Link class="nav-link" to="/NetWeb">
                Netweb
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </div>
  );
};
