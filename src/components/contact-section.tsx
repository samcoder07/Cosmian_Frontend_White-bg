import { MapPin } from "lucide-react";
import { contact } from "@/data/site";
import { ContactForm } from "./contact-form";
import styles from "@/styles/contact.module.css";

function Conversation() {
  return (
    <svg viewBox="0 0 450 245" className={styles.art} aria-hidden="true" fill="none">
      <defs>
        <linearGradient id="message-back" x2="1" y2="1">
          <stop stopColor="#51f2cd" />
          <stop offset="1" stopColor="#059aa8" />
        </linearGradient>
        <linearGradient id="message-front" x2=".85" y2="1">
          <stop stopColor="#198fd0" />
          <stop offset="1" stopColor="#103969" />
        </linearGradient>
      </defs>
      <g transform="rotate(-15 212 123)" stroke="#88c9d0">
        <ellipse cx="212" cy="123" rx="205" ry="87" strokeDasharray="3 6" />
        <ellipse cx="212" cy="123" rx="174" ry="70" opacity=".5" />
        <circle cx="7" cy="123" r="5" fill="#29dcb5" />
        <circle cx="386" cy="123" r="4" fill="#1787b9" />
      </g>
      <g className={styles.messages}>
        <g transform="rotate(-9 150 100)">
          <path d="M80 76Q80 44 112 44H210Q242 44 242 76V118Q242 150 210 150H145L99 177L104 149Q80 145 80 118Z" fill="url(#message-back)" />
          <path d="M111 82H205M111 104H168" stroke="white" strokeWidth="8" strokeLinecap="round" />
        </g>
        <g transform="translate(203 92) rotate(8 75 50)">
          <path d="M0 31Q0 0 31 0H120Q151 0 151 31V68Q151 96 129 99L134 125L93 100H31Q0 100 0 69Z" fill="url(#message-front)" stroke="#dbffff" strokeWidth="2" />
          <g className={styles.dots} fill="white">
            <circle cx="48" cy="50" r="7" />
            <circle cx="75" cy="50" r="7" />
            <circle cx="102" cy="50" r="7" />
          </g>
        </g>
      </g>
      <path d="M292 28Q294 46 309 47Q294 49 292 66Q290 49 275 47Q290 46 292 28Z" fill="#11bea1" />
    </svg>
  );
}

export function ContactSection({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section id="contact" className={styles.section} aria-labelledby="contact-title">
      <div className={`container ${styles.layout}`}>
        <div className={styles.intro}>
          <span className={styles.label}>{contact.label}</span>
          <Heading className={styles.heading} id="contact-title">
            {contact.title} <em>{contact.emphasis}</em>
          </Heading>
          <p>{contact.description}</p>
          <Conversation />
        </div>
        <div className={styles.offices} id="locations">
          <span className={styles.label}><MapPin size={17} aria-hidden="true" />{contact.locationsTitle}</span>
          <ul>{contact.locations.map(city => <li key={city}>{city}</li>)}</ul>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
