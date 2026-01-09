import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
      <div className=' flex flex-col sm:flex-row gap-4 sm:gap-0
                justify-between items-center py-4 px-4 sm:px-10 bg-(--c1)'>
        <Link to='/' className='font-medium text-2xl'>Media Search</Link>
        <div className='flex gap-3 sm:gap-5 items-center'>
          <Link className='text-sm sm:text-base font-medium active:scale-95 bg-(--c4) text-(--c1) rounded px-3 sm:px-4 py-1.5 sm:py-2' to='/'>Search</Link>
          <Link className='text-sm sm:text-base font-medium active:scale-95 bg-(--c4) text-(--c1) rounded px-3 sm:px-4 py-1.5 sm:py-2' to='/collection'>Collection</Link>
        </div>
      </div>
    </div>
  )
}

export default Navbar