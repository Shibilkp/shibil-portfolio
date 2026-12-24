"use client";
import { useEffect, useState } from "react";
import { me } from "@/data/site";

const clock = () => new Intl.DateTimeFormat("en-IN", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" }).format(new Date());

export default function Contact() {
  const [note, setNote] = useState("");
  const [time, setTime] = useState("");

  useEffect(() => {
    setTime(clock());
    const id = setInterval(() => setTime(clock()), 20000);
    return () => clearInterval(id);
  }, []);

  async function copy() {
    try { await navigator.clipboard.writeText(me.email); setNote("Email copied"); }
    catch { setNote("Select the address to copy it"); }
    setTimeout(() => setNote(""), 2500);
  }

  // No server needed: the form writes the email, and the visitor's own mail app sends it.
  function send(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`Message from ${f.get("name")}`);
    const body = encodeURIComponent(`${f.get("message")}\n\n${f.get("name")}`);
    location.href = `mailto:${me.email}?subject=${subject}&body=${body}`;
  }

  return (
    <>
      <section className="wrap contact-wrap" id="contact">
        <div className="contact" data-reveal="pop">
          <div>
            <h2>Have an app in mind? <em>Let&apos;s talk.</em></h2>
            <p className="mail"><a href={`mailto:${me.email}`}>{me.email}</a></p>
            <div className="actions">
              <button type="button" className="button" onClick={copy}><span aria-live="polite">{note || "Copy email"}</span></button>
              <a className="button" href={me.phoneHref}>{me.phone}</a>
              <a className="button" href={me.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a className="button" href={me.github} target="_blank" rel="noreferrer">GitHub</a>
            </div>
          </div>
          <form onSubmit={send}>
            <label htmlFor="name">Your name</label>
            <input id="name" name="name" autoComplete="name" required />
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows={5} required />
            <button className="button solid">Write the email</button>
            <p>Opens your email app with the message filled in.</p>
          </form>
        </div>
      </section>
      <footer className="wrap foot">
        <p>{me.name}, {me.place}</p>
        <p suppressHydrationWarning>{time && `It is ${time} here now.`}</p>
        <a href="#top">Back to top</a>
      </footer>
    </>
  );
}
