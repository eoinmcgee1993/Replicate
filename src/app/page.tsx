import Link from "next/link";

const capabilities = [
  { name: "AI receptionist", detail: "Answer inbound calls, capture enquiries and route people to the right place.", status: "MVP priority" },
  { name: "Appointment setter", detail: "Check availability, book appointments and handle rescheduling.", status: "MVP priority" },
  { name: "Lead qualification", detail: "Collect structured details and identify the next best action.", status: "Next" },
  { name: "Customer support", detail: "Resolve predictable questions and escalate anything that needs a person.", status: "Next" },
  { name: "Sales follow-up", detail: "Handle requested callbacks and eligible follow-up workflows.", status: "Controlled rollout" },
  { name: "Executive assistant", detail: "Coordinate calls, tasks, reminders and business communications.", status: "Later" },
];

export default function Home() {
  return (
    <main className="shell">
      <nav className="topbar">
        <Link className="brand" href="/">MASTER AGENT <span>OS</span></Link>
        <span className="environment">FOUNDATION / NOT CONNECTED TO LIVE TELEPHONY</span>
      </nav>
      <section className="hero">
        <p className="eyebrow">YOUR BUSINESS COMMUNICATIONS, UNDER ONE ROOF</p>
        <h1>One team.<br /><em>More conversations handled.</em></h1>
        <p className="intro">A practical AI call-centre workspace for answering customers, booking appointments, qualifying enquiries and keeping follow-ups organised.</p>
        <div className="actions">
          <Link className="primary" href="#agents">Explore the agent team</Link>
          <Link className="secondary" href="#approach">How it works</Link>
          <Link className="secondary" href="/console">Open workspace demo</Link>
        </div>
      </section>
      <section className="metrics" aria-label="Product principles">
        <div><strong>01</strong><span>Simple setup</span></div>
        <div><strong>02</strong><span>One shared engine</span></div>
        <div><strong>03</strong><span>Human when it matters</span></div>
      </section>
      <section id="agents" className="section">
        <div className="section-heading">
          <div><p className="eyebrow">THE AGENT TEAM</p><h2>Start with one.<br />Add the rest when you need them.</h2></div>
          <p>Every role uses the same core runtime, business knowledge and safety controls.</p>
        </div>
        <div className="agent-grid">
          {capabilities.map((agent, index) => (
            <article className="agent-card" key={agent.name}>
              <span className="agent-number">0{index + 1}</span>
              <h3>{agent.name}</h3>
              <p>{agent.detail}</p>
              <span className="status">{agent.status}</span>
            </article>
          ))}
        </div>
      </section>
      <section id="approach" className="approach">
        <p className="eyebrow">BUILT FOR REAL OPERATIONS</p>
        <h2>Useful automation.<br /><em>Not another complicated tool.</em></h2>
        <div className="approach-grid">
          <p><b>Inbound first.</b><br />Launch a receptionist before adding campaign complexity.</p>
          <p><b>Permission before dialling.</b><br />Outbound calls pass eligibility and suppression checks before every attempt.</p>
          <p><b>People stay in control.</b><br />Test, approve, monitor and take over whenever a conversation needs a human.</p>
        </div>
      </section>
      <footer><span>MASTER AGENT OS</span><span>Product foundation · No live calls or billing configured</span></footer>
    </main>
  );
}
