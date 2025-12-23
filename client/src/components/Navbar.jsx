import React, { useContext } from 'react'
import {assets} from '../assets/assets'
import { Link, useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const Navbar = () => {

    const {user, setShowLogin, logout, credits} = useContext(AppContext)
    const navigate = useNavigate()

  return (
    <div className=' flex items-center justify-between py-4 '>
        <Link to='/'>
            <img src={assets.logo} alt=""  className=' w-28 sm:w-32 lg:w-40 ' />
        </Link>

        <div>
            {
                user ? // if user logged in
                    <div className=' flex items-center gap-2 sm:gap-3 '>
                        <button
                        onClick={()=>navigate('/buy')} 
                        className=' flex items-center gap-2 bg-blue-100 px-4 sm:px-6 py-1.5 sm:py-3 rounded-full hover:scale-105 transition-all duration-500 pointer-cursor'>
                            <img className='w-5' src={assets.credit_star} alt="" />
                            <p className='text-xs sm:text-sm font-medium'>Credits left : {credits}</p>
                        </button>
                        <p className=' max-sm:hidden pl-4'>Hi, {user.name}</p>
                        <div className=' relative group'>
                            <img src={assets.profile_icon} className='w-10 drop-shadow' alt="" />
                            <div className=' absolute hidden group-hover:block top-0 r-0 z-10 rounded pt-12'>
                                <ul className='list-none m-0 p-2 bg-white rounded-md border text-sm'>
                                    <li onClick={logout} className='py-1 px-2 cursor-pointer'>Logout</li>
                                </ul>
                            </div>
                        </div>
                    </div> 
                    : //if user not logged in
                    <div className=' flex items-center gap-2 sm:gap-5 font-medium'>
                       <p onClick={()=>navigate('/buy')} className=' cursor-pointer '>Pricing</p>
                       <button
                       onClick={()=>setShowLogin(true)} 
                       className=' cursor-pointer bg-zinc-800 text-indigo-300  px-7 py-2 sm:px-10 rounded-full '>Login</button> 
                    </div>
            }
            
        </div>
    </div>
  )
}

export default Navbar