import React from 'react'
import { socials } from '../../socials'
import './header.css'

const SocialHandles = () => {
  return (
    <div className='header__socials'>
      {socials.map(({ name, url, Icon }) => (
        <a key={name} href={url} aria-label={name} target="_blank" rel="noreferrer noopener"><Icon /></a>
      ))}
    </div>
  )
}

export default SocialHandles
