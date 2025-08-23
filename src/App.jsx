import { useState } from 'react';
import React from 'react';
import Searchbar from './Components/Searchbar';
import Homepage from './Components/Homepage';
import Toprated from './Components/Toprated';
import Trending from './Components/Trending';
import Upcoming from './Components/Upcoming';
import TrailerView from './Components/TrailerView';
import { Routes, Route, Link } from 'react-router-dom';

function App() {

  // capturing the user input from the search bar
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    console.log("Search Term:", e.target.value);
  }
  //navbar autoclick function in mobile review 
  const closeNavbar = () => {
    const navbar = document.getElementById("navbarSupportedContent"); // get navbar div

    if (navbar.classList.contains("show")) {
      navbar.classList.remove("show");
    }
  };



  return (
    <>
      {/* navbar in react app */}
      <nav class=" navbar navbar-expand-lg bg-primary fixed-top mb-5">
        <div class="container-fluid">
          <a class="navbar-brand text-light fs-2 fw-bold" >DUPFLIX</a>
          <button class="navbar-toggler btn-primary" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon textcolor"></span>
          </button>
          <form class="d-flex" role="search">
            <input class="form-control me-2" type="search" placeholder="Enter Movie Name" aria-label="moviename" onChange={(e) => handleSearch(e)} />

          </form>
          <div class="collapse navbar-collapse justify-content-end " id="navbarSupportedContent">
            <ul class="navbar-nav me-2 mb-2 pe-5 mb-lg-0 ">
              <li class="nav-item">
                <Link class="nav-link textcolor pe-4 fw-bold fs-3 " aria-current="page" to="/" onClick={closeNavbar}>Home</Link>
              </li>
              <li class="nav-item">
                <Link class="nav-link textcolor pe-4 fs-3 fw-bold" to="/trending" onClick={closeNavbar}>Trending</Link>
              </li>
              <li class="nav-item">
                <Link class="nav-link textcolor pe-4 fs-3 fw-bold" to="/toprated" onClick={closeNavbar}>Top Rated</Link>
              </li>
              <li class="nav-item">
                <Link class="nav-link textcolor pe-4 fs-3 fw-bold" to="/upcoming" onClick={closeNavbar}>Upcoming</Link>
              </li>
            </ul>

          </div>
        </div>
      </nav>

      {/* movie search component importing and sending onchange input to searchbar component */}
      <div className='container top'>
        <div className='row mb-5'>
          {/* sending the user search input to the searchbar.jsx component */}
          <Searchbar name={searchTerm} />
        </div>
      </div>

      {/* react router dom for navigation */}
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/trending" element={<Trending />} />
        <Route path="/toprated" element={<Toprated />} />
        <Route path="/upcoming" element={<Upcoming />} />
        <Route path='/trailer/:id/:title/:overview' element={<TrailerView />} />
      </Routes>


    </>
  )
}

export default App
