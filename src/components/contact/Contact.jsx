import React from 'react'
import { BsArrowUpRight } from 'react-icons/bs'
import { socials } from '../../socials'
import './contact.css'

const [linkedin, ...others] = socials

const Contact = () => {
  return (
    <section id='contact'>
      <h5>Get In Touch</h5>
      <h2>Contact Me</h2>

      <div className="container contact__container">
        <div className="contact__main">
          <h3>Let's talk</h3>
          <p>Have a role, a project or a question about my work? Send me a message on LinkedIn.</p>
          <a href={linkedin.url} target="_blank" rel="noreferrer noopener" className="btn btn-primary contact__button">
            <linkedin.Icon aria-hidden="true" /> Message me on LinkedIn
          </a>
        </div>

        <ul className="contact__options">
          {others.map(({ name, handle, url, Icon }) => (
            <li key={name}>
              <a href={url} target="_blank" rel="noreferrer noopener" className="contact__option">
                <Icon className="contact__icon" aria-hidden="true" />
                <span>
                  <strong>{name}</strong>
                  <small>{handle}</small>
                </span>
                <BsArrowUpRight className="contact__arrow" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Contact
