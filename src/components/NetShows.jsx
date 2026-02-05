import React from 'react'
import { Link } from 'react-router-dom'

export const NetShows = () => {
  return (
    <div style={{textAlign:"center"}}>
        <h1>NetShows</h1>

        <ul>
          <li>
            <Link to="/WatchComponent/naruto">Naruto</Link>
          </li>
          <li>
            <Link to="/WatchComponent/deathnote">DeathNote</Link>
          </li>
          <li>
            <Link to="/WatchComponent/aot">AOT</Link>
          </li>
        </ul>
    </div>
  )
}
