import React from 'react'
import { Link } from 'react-router-dom'

export const NetMovie = () => {
  var movies = [
    {movieId: 1, movieName:"Intestaller"},
    {movieId: 2, movieName:"Inception"},
    {movieId: 3, movieName:"galaxy"}
  ]
  return (
    <div style={{textAlign:"center"}}>
        <h1>NetMovie</h1>

        {
          movies.map((movie)=>{

            return <li>
              <Link to={`/WatchComponent/${movie.movieName}`}>{movie.movieName}</Link>
            </li>
          })
        }

    </div>
  )
}
