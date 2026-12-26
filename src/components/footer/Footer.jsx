import React from 'react'
import { socials } from '../../socials'
import './footer.css'

const links = ['About', 'Portfolio', 'Experience', 'Services', 'Contact']

const Footer = () => {
  return (
    <footer>
      <p className="footer__name">Arecio Canton</p>

      <ul className="footer__links">
        {links.map((link) => (
          <li key={link}><a href={`#${link.toLowerCase()}`}>{link}</a></li>
        ))}
      </ul>

      <div className="footer__socials">
        {socials.map(({ name, url, Icon }) => (
          <a key={name} href={url} aria-label={name} target="_blank" rel="noreferrer noopener"><Icon /></a>
        ))}
      </div>

      <small>&copy; {new Date().getFullYear()} Arecio Canton</small>
    </footer>
  )
}

export default Footer
