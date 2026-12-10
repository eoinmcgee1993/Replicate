"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

const roles = [
  { value: "receptionist", label: "AI receptionist", purpose: "Answer incoming calls, capture enquiries and route callers." },
  { value: "appointment_setter", label: "Appointment setter", purpose: "Book, move and confirm appointments." },
  { value: "lead_qualifier", label: "Lead qualifier", purpose: "Ask useful questions and qualify incoming enquiries." },
  { value: "customer_support", label: "Customer support", purpose: "Handle common questions and hand off complex cases." },
  { value: "sales_assistant", label: "Sales assistant", purpose: "Handle approved follow-ups and product enquiries." },
  { value: "executive_assistant", label: "Executive assistant", purpose: "Coordinate calls, reminders and business communications." },
];

export default function ConsolePage() {
  const [business, setBusiness] = useState("Your business");
  const [agentName, setAgentName] = useState("Front Desk");
  const [role, setRole] = useState("receptionist");
  const [tone, setTone] = useState("Warm, clear and professional");
  const [objective, setObjective] = useState("Answer enquiries and offer to book an appointment");
  const [scriptReady, setScriptReady] = useState(false);
  const selectedRole = roles.find((item) => item.value === role) ?? roles[0];
  const preview = useMemo(
    () => `Hello, you've reached ${business}. I'm ${agentName}, the AI assistant. ${objective}. How can I help you today?`,
    [business, agentName, objective],
  );

  return (
    <main className="console-shell">
      <aside className="console-sidebar">
        <Link className="brand" href="/">MASTER AGENT <span>OS</span></Link>
        <p className="sidebar-label">WORKSPACE</p>
        <a className="side-link selected" href="#overview">Overview</a>
        <a className="side-link" href="#agents">AI agents</a>
        <a className="side-link" href="#calls">Call activity</a>
        <a className="side-link" href="#contacts">Contacts</a>
        <a className="side-link" href="#controls">Safety controls</a>
        <div className="sidebar-bottom"><span className="demo-dot" /> DEMO WORKSPACE<br /><small>No phone provider connected</small></div>
      </aside>
      <section className="console-main">
        <header className="console-header"><div><p className="eyebrow">WORKSPACE / OVERVIEW</p><h1>Good work starts<br />with a clear desk.</h1></div><span className="demo-pill">INTERACTIVE DEMO</span></header>
        <section className="console-stats" id="overview">
          <article><span>Calls today</span><strong>0</strong><small>Waiting for connection</small></article>
          <article><span>Active agents</span><strong>0</strong><small>Drafts don&apos;t take calls</small></article>
          <article><span>Appointments</span><strong>0</strong><small>No calendar connected</small></article>
          <article><span>Outbound status</span><strong className="safe-state">OFF</strong><small>Permission checks required</small></article>
        </section>
        <section className="builder" id="agents">
          <div className="builder-heading"><div><p className="eyebrow">AGENT BUILDER</p><h2>Build your first assistant.</h2><p>Set the basics. Hear how the opening line will sound before connecting a phone system.</p></div><span className="draft-label">DRAFT / LOCAL PREVIEW</span></div>
          <div className="builder-grid">
            <div className="builder-form">
              <label>Business name<input value={business} onChange={(event) => setBusiness(event.target.value)} placeholder="Your business name" /></label>
              <label>Agent name<input value={agentName} onChange={(event) => setAgentName(event.target.value)} placeholder="Name your assistant" /></label>
              <label>What should it handle?<select value={role} onChange={(event) => setRole(event.target.value)}>{roles.map((item) => <option value={item.value} key={item.value}>{item.label}</option>)}</select></label>
              <label>Voice and tone<select value={tone} onChange={(event) => setTone(event.target.value)}><option>Warm, clear and professional</option><option>Friendly and relaxed</option><option>Concise and direct</option><option>Calm and reassuring</option></select></label>
              <label>Primary objective<textarea rows={3} value={objective} onChange={(event) => setObjective(event.target.value)} /></label>
              <button className="primary" type="button" onClick={() => setScriptReady(true)}>Generate opening script</button>
            </div>
            <div className="agent-preview">
              <div className="preview-top"><span className="preview-icon">MA</span><div><strong>{agentName || "Your assistant"}</strong><small>{selectedRole.label}</small></div><span className="draft-label">NOT LIVE</span></div>
              <p className="preview-purpose">{selectedRole.purpose}</p>
              <div className="script-box"><span>OPENING SCRIPT</span><p>{scriptReady ? preview : "Your opening line will appear here when you generate a script."}</p></div>
              <div className="preview-meta"><span>Voice style</span><strong>{tone}</strong></div>
              <div className="preview-meta"><span>Phone connection</span><strong>Not configured</strong></div>
              <div className="preview-meta"><span>Call recording</span><strong>Off by default</strong></div>
            </div>
          </div>
        </section>
        <section className="console-lower">
          <article id="calls"><p className="eyebrow">CALL ACTIVITY</p><h3>Nothing ringing. Yet.</h3><p>Once a voice provider is connected, inbound and approved outbound calls will appear here with outcomes, transcripts and handoff history.</p></article>
          <article id="controls"><p className="eyebrow">SAFETY CONTROLS</p><h3>Human control stays in the loop.</h3><p>Outbound is disabled. Permission evidence, suppression checks, calling windows, frequency limits and AI disclosure must pass before a campaign can run.</p></article>
          <article id="contacts"><p className="eyebrow">CONTACTS</p><h3>Your customer list, not a scraped dial list.</h3><p>Contacts will be imported with source, purpose and permission history. A public phone number alone won&apos;t count as consent.</p></article>
        </section>
        <footer><Link href="/">← Back to product overview</Link><span>Prototype only · No calls, billing or data are sent</span></footer>
      </section>
    </main>
  );
}
