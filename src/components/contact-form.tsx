"use client";
import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { contactOptions } from "@/data/site";

export function ContactForm() {
  const [state, setState] = useState<"idle"|"loading"|"unavailable">("idle");
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    setState("loading");
    // Integration point: replace with a POST to a verified inquiry API before launch.
    window.setTimeout(() => setState("unavailable"), 350);
  }
  return <form className="contact-form" onSubmit={submit} noValidate={false}><div className="form-grid"><label>Full Name <span>*</span><input name="name" autoComplete="name" required placeholder="Your full name"/></label><label>Work Email <span>*</span><input name="email" type="email" autoComplete="email" required placeholder="you@company.com"/></label><label>Phone Number <span>*</span><input name="phone" type="tel" autoComplete="tel" required placeholder="Your phone number"/></label><label>Company Name <span>*</span><input name="company" autoComplete="organization" required placeholder="Company or organization"/></label><label className="form-full">What Are You Looking For? <span>*</span><select name="service" required defaultValue=""><option value="" disabled>Select a service</option>{contactOptions.map(o => <option key={o}>{o}</option>)}</select></label><label className="form-full">Project Description <span>*</span><textarea name="description" required minLength={10} rows={5} placeholder="Tell us about your project, goals and requirements"/></label><label>Expected Timeline <small>(optional)</small><input name="timeline" placeholder="e.g. 3–6 months"/></label><label>Estimated Budget <small>(optional)</small><input name="budget" placeholder="Your estimated range"/></label></div><button className="button button-primary" disabled={state === "loading"} type="submit">{state === "loading" ? "Checking availability…" : "Send Project Inquiry"}<ArrowRight size={17}/></button>{state === "unavailable" && <p className="form-notice" role="alert">This form is not connected yet, so your inquiry has not been sent. Please try again after COSMIAN publishes its contact details.</p>}</form>;
}
