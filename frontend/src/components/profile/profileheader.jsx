import React from 'react'
import { BiEdit } from 'react-icons/bi'

function profileheader() {
  return (
    <div className='profile--header'>
      <h2 className="header--title">Profile</h2>
        <BiEdit className='icon'/>
    </div>
  )
}

export default profileheader
