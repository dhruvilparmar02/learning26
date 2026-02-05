import React from 'react'
import { Link } from 'react-router-dom'

export const NetSports = () => {
  return (
    <div style={{textAlign:"center"}}>
        <h1>NetSports</h1>

        <ul>
          <li>
            <Link to="/Play/csk">CSK</Link>
          </li>
          <li>
            <Link to="/Play/rcb">RCB</Link>
          </li>
          <li>
            <Link to="/Play/mi">MI</Link>
          </li>
        </ul>
    </div>
  )
}
