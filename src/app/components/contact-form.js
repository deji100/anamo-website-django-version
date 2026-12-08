"use client";

import { useState } from "react";
import styles from "./subpage.module.css";

const EMPTY = { first_name: "", last_name: "", company_name: "", email: "", phone_number: "", address: "" };

// Posts to the same "getting_started" endpoint as the Get Started form on the homepage.
const ContactForm = () => {
  const [values, setValues] = useState(EMPTY);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const resp = await fetch(`${process.env.NEXT_PUBLIC_DOMAIN_NAME}getting_started`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (resp.status === 200) {
        setValues(EMPTY);
        setStatus("sent");
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    }
  };

  return (
    <form className={styles.contact_form} onSubmit={handleSubmit}>
      <h2>Request a demo or a quote</h2>
      <label>
        First Name
        <input type="text" name="first_name" autoComplete="given-name" value={values.first_name} onChange={handleChange} required />
      </label>
      <label>
        Last Name
        <input type="text" name="last_name" autoComplete="family-name" value={values.last_name} onChange={handleChange} required />
      </label>
      <label>
        Company Name
        <input type="text" name="company_name" autoComplete="organization" value={values.company_name} onChange={handleChange} required />
      </label>
      <label>
        Email
        <input type="email" name="email" autoComplete="email" value={values.email} onChange={handleChange} required />
      </label>
      <label>
        Phone Number
        <input type="tel" name="phone_number" autoComplete="tel" value={values.phone_number} onChange={handleChange} required />
      </label>
      <label>
        City, State
        <input type="text" name="address" autoComplete="address-level2" value={values.address} onChange={handleChange} required />
      </label>
      <button type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Submit"}
      </button>
      <p role="status" aria-live="polite" className={status === "error" ? styles.status_error : styles.status_ok}>
        {status === "sent" && "Thank you. Your details were sent and we will be in touch."}
        {status === "error" && "Failed to submit the form. Please try again, or email us directly."}
      </p>
    </form>
  );
};

export default ContactForm;
