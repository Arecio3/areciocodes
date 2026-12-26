import React from 'react'
import { BsLinkedin, BsInstagram, BsGithub, BsTwitter } from 'react-icons/bs'
import { SiDogecoin } from "react-icons/si";
import './header.css'

const SocialHandles = () => {
  return (
    <div className='header__socials'>
        <a aria-label="LinkedIn" href="https://www.linkedin.com/in/arecio-canton-95026a208/" target="_blank" rel="noreferrer noopener" ><BsLinkedin /></a>
        <a aria-label="GitHub" href="https://www.instagram.com/areciocodes/" target="_blank" rel="noreferrer noopener" ><BsGithub /></a>
        <a aria-label="OpenSea" href="https://opensea.io/account" target="_blank" rel="noreferrer noopener" ><SiDogecoin /></a>
        <a aria-label="Instagram" href="https://www.instagram.com/areciocodes/" target="_blank" rel="noreferrer noopener" ><BsInstagram /></a>
        <a aria-label="Twitter" href="https://twitter.com/areciocodes" target="_blank" rel="noreferrer noopener"><BsTwitter /></a>
    </div>
  )
}

export default SocialHandles