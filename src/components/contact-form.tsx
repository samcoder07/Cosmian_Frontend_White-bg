"use client";

import type { FormEvent } from "react";
import { Download, Info } from "lucide-react";
import { contact, contactOptions } from "@/data/site";
import styles from "@/styles/contact.module.css";

function downloadDraft(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const lines = contact.fields
    .filter(field => data.get(field.name))
    .map(field => field.label + ": " + data.get(field.name));
  const file = new Blob([[contact.formTitle, ...lines].join("\n\n")], { type: "text/plain;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(file);
  link.download = contact.filename;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

export function ContactForm() {
  return (
    <form className={styles.form} method="dialog" onSubmit={downloadDraft} aria-labelledby="inquiry-title" aria-describedby="inquiry-notice">
      <h3 id="inquiry-title">{contact.formTitle}</h3>
      <p id="inquiry-notice"><Info size={16} aria-hidden="true" />{contact.notice}</p>
      <div className={styles.fields}>
        {contact.fields.map(field => {
          const props = { name: field.name, required: !field.optional };
          return (
            <label key={field.name}>
              <span>
                {field.label}
                {field.optional ? <small> ({contact.optional})</small> : <b aria-hidden="true"> *</b>}
              </span>
              {field.type === "select" ? (
                <select {...props} defaultValue="">
                  <option value="" disabled>{field.placeholder}</option>
                  {contactOptions.map(option => <option key={option}>{option}</option>)}
                </select>
              ) : field.type === "textarea" ? (
                <textarea {...props} rows={3} minLength={field.minLength} placeholder={field.placeholder} />
              ) : (
                <input {...props} type={field.type} autoComplete={field.autoComplete} placeholder={field.placeholder} />
              )}
            </label>
          );
        })}
      </div>
      <button type="submit"><Download size={18} aria-hidden="true" />{contact.download}</button>
    </form>
  );
}
