"use client";
import { FormEvent, useState } from "react";
import { ArrowUpRight } from "lucide-react";

export function EnquiryForm({ initialArea = "" }: { initialArea?: string }) {
  const [state, setState] = useState<"idle"|"sending"|"success"|"error">("idle");
  const [message, setMessage] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setState("sending"); setMessage("");
    const form = event.currentTarget;
    try {
      const response = await fetch("/api/enquiries", { method: "POST", body: new FormData(form), headers: { "x-requested-with": "NexaLift-website" } });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "We could not send your enquiry.");
      setState("success"); setMessage("Your enquiry has been sent. Thank you."); form.reset();
    } catch (error) { setState("error"); setMessage(error instanceof Error ? error.message : "We could not send your enquiry. Please try again later."); }
  }
  return <form className="contact-form" onSubmit={submit}>
    <div className="field"><label htmlFor="name">Full name *</label><input id="name" name="name" autoComplete="name" required minLength={2} maxLength={120}/></div>
    <div className="field"><label htmlFor="email">Business email *</label><input id="email" name="email" type="email" autoComplete="email" required maxLength={254}/></div>
    <div className="field"><label htmlFor="company">Company (optional)</label><input id="company" name="company" autoComplete="organization" maxLength={120}/></div>
    <div className="field"><label htmlFor="stage">Business stage</label><select id="stage" name="stage"><option value="">Choose one</option><option>Starting from an idea</option><option>Operating business</option><option>Preparing to scale</option></select></div>
    <div className="field full"><label htmlFor="area">Area of assistance</label><select id="area" name="area" defaultValue={initialArea}><option value="">Choose an area</option>{["Business Foundation and Strategy","Technology and Digital Infrastructure","Branding and Marketing","Finance and Accounting","Sales and Communication","People and Operations","Growth and Transformation","Not sure yet"].map(x=><option key={x}>{x}</option>)}</select></div>
    <div className="field full"><label htmlFor="message">What are you working through? *</label><textarea id="message" name="message" required minLength={10} maxLength={3000}/></div>
    <div className="field" style={{position:"absolute",left:"-10000px"}} aria-hidden="true"><label htmlFor="website">Leave this field empty</label><input id="website" name="website" tabIndex={-1} autoComplete="off"/></div>
    <div className="field full"><button className="btn" type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send enquiry"} <ArrowUpRight size={17}/></button></div>
    <p className="form-notice" role="status" aria-live="polite">{message || "Enquiry delivery is being prepared. No information will be accepted until NexaLift connects a verified private delivery destination. Do not include sensitive information."}</p>
  </form>;
}
