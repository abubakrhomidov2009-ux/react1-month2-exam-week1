import React from 'react'
import logo from "../../assets/icons/Logo.png"
import burger from "../../assets/icons/Button.png"

export const Header = () => {
  return (
    <>
      <header className='py-5'>
        <nav className='max-w-360 m-auto bg-[#1C1C1C] flex justify-between py-5 px-6 rounded-3xl'>
          <img src={logo} alt="" />

          <div className='lg:flex hidden items-center gap-5'>
            <p className='bg-[#262626] py-2 px-6 rounded-2xl'>Home</p>
            <p>Careers</p>
            <p>About</p>
            <p>Security</p>
          </div>

          <div className='lg:flex hidden items-center gap-4'>
            <p>Sign Up</p>
            <button className='bg-[#CAFF33] text-[black] py-1 px-5 rounded-2xl'>Login</button>
          </div>
          <img className='lg:hidden block' src={burger} alt="" />
        </nav>
      </header>
    </>
  )
}
