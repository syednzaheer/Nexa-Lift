"use client";
import { FormEvent, useState } from "react";
import { ArrowUpRight } from "lucide-react";

type Kind = "request" | "feedback" | "complaint";
const headings: Record<Kind, string> = { request: "Support details", feedback: "Your feedback", complaint: "Details of your concern" };
export function SupportForm({ kind }: { kind: Kind }) {
  const [state, setState] = useState<"idle"|"sending"|"success"|"error">("idle"); const [notice, setNotice] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setState("sending"); setNotice(""); const form = event.currentTarget;
    try { const response = await fetch("/api/support", { method: "POST", body: new FormData(form), headers: { "x-requested-with": "NexaLift-website" } }); const data = await response.json(); if (!response.ok) throw new Error(data.error || "We could not send this message."); setState("success"); setNotice("Your message has been sent securely."); form.reset(); }
    catch(error) { setState("error"); setNotice(error instanceof Error ? error.message : "We could not send this message. Please try again later."); }
  }
  return <form className="contact-form" onSubmit={submit}><input type="hidden" name="kind" value={kind}/><h2 className="field full" style={{fontSize:"1.5rem"}}>{headings[kind]}</h2>
    <div className="field"><label htmlFor="support-name">Your name *</label><input id="support-name" name="name" autoComplete="name" minLength={2} maxLength={120} required/></div>
    <div className="field"><label htmlFor="support-email">Registered email *</label><input id="support-email" name="email" type="email" autoComplete="email" maxLength={254} required/></div>
    <div className="field"><label htmlFor="support-company">Company</label><input id="support-company" name="company" autoComplete="organization" maxLength={120}/></div>
    {kind !== "feedback" && <div className="field"><label htmlFor="support-type">{kind === "request" ? "Type of issue *" : "Service or issue *"}</label><select id="support-type" name="type" required defaultValue=""><option value="">Choose one</option>{["Project or delivery","Website or technology","Marketing or branding","Finance or accounting","Communication","Other"].map(x=><option key={x}>{x}</option>)}</select></div>}
    {kind === "request" && <div className="field full"><label htmlFor="support-project">Related project or service</label><input id="support-project" name="project" maxLength={160}/></div>}
    <div className="field full"><label htmlFor="support-message">{kind === "feedback" ? "Your feedback *" : "Please describe the details *"}</label><textarea id="support-message" name="message" minLength={10} maxLength={3000} required/></div>
    <div className="field" style={{position:"absolute",left:"-10000px"}} aria-hidden="true"><label htmlFor="support-website">Leave this field empty</label><input id="support-website" name="website" tabIndex={-1} autoComplete="off"/></div>
    <p className="form-notice full">Please do not include passwords, payment details or other sensitive information.</p><div className="field full"><button className="btn" type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send securely"} <ArrowUpRight size={17}/></button></div><p className="form-notice full" role="status" aria-live="polite">{notice || "Support message delivery is not active until NexaLift configures its private support channel."}</p>
  </form>;
}
