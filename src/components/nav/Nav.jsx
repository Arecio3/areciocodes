import React, { useState } from 'react'
import './nav.css'
import { AiFillHome } from 'react-icons/ai'
import { MdWork } from 'react-icons/md'
import { BiMessageRounded } from 'react-icons/bi'
import { FaUserAstronaut } from 'react-icons/fa'
import { BsUiChecks } from 'react-icons/bs'
import { HiCode } from 'react-icons/hi'
import { GoHeartFill } from 'react-icons/go'

const Nav = () => {
  const [activePage, setActivePage] = useState('#');

  return (
    <nav>
      <a href="#" aria-label="Home" onClick={() => setActivePage('#')} className={activePage === '#' ? 'active' : ''}><AiFillHome /></a>
      <a href="#about" aria-label="About" onClick={() => setActivePage('#about')} className={activePage === '#about' ? 'active' : ''}><FaUserAstronaut /></a>
      <a href="#portfolio" aria-label="Portfolio" onClick={() => setActivePage('#portfolio')} className={activePage === '#portfolio' ? 'active' : ''}><GoHeartFill /></a>
      <a href="#experience" aria-label="Experience" onClick={() => setActivePage('#experience')} className={activePage === '#experience' ? 'active' : ''}><MdWork /></a>
      <a href="#services" aria-label="Services" onClick={() => setActivePage('#services')} className={activePage === '#services' ? 'active' : ''}><HiCode /></a>
      <a href="#reviews" aria-label="Reviews" onClick={() => setActivePage('#reviews')} className={activePage === '#reviews' ? 'active' : ''}><BsUiChecks /></a>
      <a href="#contact" aria-label="Contact" onClick={() => setActivePage('#contact')} className={activePage === '#contact' ? 'active' : ''}><BiMessageRounded/></a>
    </nav>
  )
}

export default Nav