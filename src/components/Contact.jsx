import arecio from '../assets/arecio.webp';
import { profiles } from '../data';

function Contact() {
  return (
    <footer className="contact">
      <div className="contact__inner">
        <div className="contact__text">
          <h2>Found what you need?</h2>
          <p>Have a role, a project or a question about my work? Send me a message on LinkedIn.</p>
          <a className="button" href={profiles.linkedin}>Message me on LinkedIn</a>
          <div className="contact__more">
            <a href={profiles.instagram}>Instagram</a>
            <a href={profiles.twitter}>Twitter</a>
          </div>
        </div>
        <img src={arecio} alt="Arecio Canton smiling in a dark suit" width="362" height="474" loading="lazy" />
      </div>
    </footer>
  );
}

export default Contact;
