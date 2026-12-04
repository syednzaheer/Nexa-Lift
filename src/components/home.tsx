import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Lightbulb, Workflow, TrendingUp } from "lucide-react";
import { BusinessEngine } from "@/components/business-engine";
import { CompanyShowcase } from "@/components/company-showcase";
import { services } from "@/content/services";
const stages = [
  { no: "01", title: "I Have an Idea", copy: "Find the foundations, decisions and first steps that turn an idea into a business.", href: "/start", className: "journey--start", cue: "From 0 to 1", icon: Lightbulb },
  { no: "02", title: "Something Is Missing", copy: "Bring in the capability your team needs, without adding a permanent department for every gap.", href: "/business-support", className: "journey--support", cue: "Strengthen the Core", icon: Workflow },
  { no: "03", title: "We’re Ready for More", copy: "Improve the systems and strategy behind your next stage of growth.", href: "/scale", className: "journey--scale", cue: "Prepare to Scale", icon: TrendingUp },
];
const FAQs = [
  ["What if I don't know which service I need?", "Start with the challenge, not a service label. Tell us what you are trying to change, and we can help map the right capability and next step."],
  ["Can I work with NexaLift on just one thing?", "Yes. You can ask about one focused piece of work or connected support. We agree the scope around your need."],
  ["Do I need to hire a full-time team?", "No. NexaLift can help you explore flexible access to expertise and operational support, depending on what the work requires."],
  ["How do I get started?", "Send a short description of your business and what you want to move forward. The first step is a conversation about fit and scope."],
];

export function HomePage() {
  return <main id="main">
    <section className="hero"><div className="wrap hero-grid"><div className="hero-copy" data-reveal><div className="eyebrow">Business Building · Business Support · Business Growth</div><h1>Build What Your Business <span className="display-word">Needs Next.</span></h1><p>Strategy, technology and execution, connected around the people building the business. Start with the idea, the challenge or the next move.</p><div className="hero-actions"><Link href="/contact" className="btn">Tell Us Where You&apos;re Stuck</Link><Link href="#capabilities" className="btn btn--outline">Explore What We Do <ArrowDown size={15}/></Link></div><div className="hero-tagline">We Build. We Promote. You Grow.</div></div><BusinessEngine /></div></section>

    <div className="wrap"><div className="proof-rail"><strong>One Business, A Lot of Moving Parts</strong><p>Bring the problem. We&apos;ll help you find the right people, plan and practical next step.</p></div></div>

    <section className="section capabilities" id="capabilities"><div className="wrap capability-layout"><div className="capability-aside" data-reveal><div className="eyebrow eyebrow--coral">What We Do</div><h2 style={{marginTop:17}}>The Right Capability, at the Right Moment</h2><p>Most business challenges cross more than one discipline. We help connect the work so ideas become decisions, and decisions become progress.</p><Link className="text-link" href="/services">See How We Work <ArrowRight size={16}/></Link></div><div data-reveal data-reveal-delay="1"><div className="service-list">{services.map(service=><Link className="service-row" href={`/services/${service.slug}`} key={service.no}><span className="service-no">{service.no}</span><h3>{service.name}</h3><p>{service.desc}</p><span className="service-open" aria-hidden="true"><ArrowUpRight size={18}/></span></Link>)}</div><p className="service-note">Scope and delivery arrangements are confirmed around each business&apos;s needs.</p></div></div></section>

    <section className="section journeys" id="who-we-help"><div className="wrap"><div className="section-head"><div><div className="eyebrow eyebrow--coral">Find Your Starting Point</div><h2>Where Are You Trying to Go?</h2></div><p>You don&apos;t need a perfect brief. Pick the situation that sounds closest and we&apos;ll help you find a way forward.</p></div><div className="journey-grid">{stages.map(stage=>{ const StageIcon = stage.icon; return <article className={`journey ${stage.className}`} key={stage.no}><span className="journey-index">{stage.no} / {stage.cue.toUpperCase()}</span><span className="journey-icon" aria-hidden="true"><StageIcon size={32} strokeWidth={1.4}/></span><div><h3>{stage.title}</h3><p>{stage.copy}</p><Link className="text-link" href={stage.href}>Explore This Path <ArrowUpRight size={16}/></Link></div></article>; })}</div></div></section>

    <section className="section process" id="how-we-work"><div className="wrap"><div className="section-head"><div><div className="eyebrow eyebrow--coral">A Clear Path</div><h2>From “I’m Not Sure” to “It’s Moving.”</h2></div><p>A useful process should make the next step clearer at every stage.</p></div><div className="process-grid">{[["01","Listen","Tell us what you're building, fixing or figuring out."],["02","Map It","We identify the missing pieces and a practical way to tackle them."],["03","Make It","Bring the right people and capabilities together to do the work."],["04","Keep Moving","Review what changed, what worked and what the business needs now."]].map(([no,title,copy])=><article className="step" key={no}><span>{no} / THE NEXT MOVE</span><h3>{title}</h3><p>{copy}</p></article>)}</div></div></section>

    <CompanyShowcase />

    <section className="section why-section"><div className="wrap why-grid"><div><div className="eyebrow eyebrow--light">Why NexaLift</div><h2>Good Advice Is a Start. Progress Takes Doing.</h2></div><div><p>We help you make sense of a business need, line up the right disciplines and carry the work into execution. That means one clear conversation can open a practical path through strategy, people and technology.</p><Link className="text-link" href="/about">Get to Know NexaLift <ArrowRight size={16}/></Link></div></div></section>

    <section className="section faq" id="faqs"><div className="wrap faq-layout"><div className="faq-intro"><div className="eyebrow eyebrow--coral">Good Questions</div><h2 style={{marginTop:17}}>Start With What You Need to Know</h2><p>If your question isn&apos;t here, bring it to the first conversation.</p><Link className="text-link" href="/faq">All Questions <ArrowRight size={16}/></Link></div><div className="faq-list">{FAQs.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></div></section>

    <section className="cta-section"><div className="wrap cta-inner" data-reveal><div><div className="eyebrow eyebrow--light">Your Next Move Starts Here</div><h2>Tell Us What You&apos;re Building. We&apos;ll Help You Work Out What Comes Next.</h2><p>Bring the idea, the ambition or the challenge. You don&apos;t need to know which specialist to ask for.</p></div><Link className="btn btn--light" href="/contact">Start a Conversation</Link></div></section>
  </main>;
}
