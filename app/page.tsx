"use client";

import type { FormEvent } from "react";

const framework = [
  {
    number: "01",
    group: "Unchangeables",
    title: "Awareness of need",
    text: "State the need in terms a donor can trace: who is affected, what the campaign will fund and what happens if the gap remains.",
    prompt: "Decision · Continue support, sustain operations or respond to an emergency",
    output: "Output · A one-sentence funding purpose tied to a defined beneficiary or operating need.",
    visual: "need",
  },
  {
    number: "02",
    group: "Unchangeables",
    title: "Campaign transparency",
    text: "Show the shortfall behind the appeal. Separate current resources, grants and operating limits from the amount the campaign must raise.",
    prompt: "Decision · Resource gap, delivery constraint, annual outreach or uncovered activity",
    output: "Output · A funding-gap statement and a clear account of where contributions will go.",
    visual: "transparency",
  },
  {
    number: "03",
    group: "Strategy",
    title: "Organisation reputation",
    text: "Use the organisation’s record to reduce uncertainty. Pair campaign claims with past delivery, credible coverage and beneficiary evidence.",
    prompt: "Evidence · Track record, beneficiary account, third-party coverage and owned channels",
    output: "Output · A compact trust case that donors can check.",
    visual: "reputation",
  },
  {
    number: "04",
    group: "Strategy",
    title: "Donor profile",
    text: "Define the primary donor before selecting a channel. Age, income context and media habits should determine the format, timing and platform.",
    prompt: "Profile · Primary segment, secondary segment and channel fit",
    output: "Output · An audience profile connected to a specific outreach route.",
    visual: "profile",
  },
  {
    number: "05",
    group: "Strategy",
    title: "Donor motivation",
    text: "Choose the reason the appeal gives a donor to act. Keep personal benefit, such as tax treatment, separate from the benefit delivered to recipients.",
    prompt: "Frame · Personal utility or beneficiary utility",
    output: "Output · One dominant value proposition instead of several competing appeals.",
    visual: "motivation",
  },
  {
    number: "06",
    group: "Outreach",
    title: "Solicitation",
    text: "Assign each channel a job. Executives and volunteers, physical outreach and digital platforms should work as a sequence instead of repeating the same message.",
    prompt: "Mix · People, place, platform and personal network",
    output: "Output · A channel plan with an owner and purpose for each touchpoint.",
    visual: "solicitation",
  },
  {
    number: "07",
    group: "Outreach",
    title: "Efficient budgeting",
    text: "Compare manpower and non-manpower costs against the donations or participation each produces. Spending is useful only when the return can be traced.",
    prompt: "Measure · Cost per unit, return per unit and donation-success ratio",
    output: "Output · A budget that retains effective channels and exposes waste.",
    visual: "budget",
  },
  {
    number: "08",
    group: "Outreach",
    title: "Sponsorship",
    text: "Ask what supporters can contribute besides cash. Logistics, specialist time and access to networks can remove costs before the campaign begins.",
    prompt: "Assets · Logistics, manpower, network and other in-kind capital",
    output: "Output · A sponsorship inventory matched to campaign bottlenecks.",
    visual: "sponsorship",
  },
] as const;

type NoteVisualKind = (typeof framework)[number]["visual"];

function NoteVisual({ kind, label }: { kind: NoteVisualKind; label: string }) {
  if (kind === "need") {
    return (
      <div className="note-visual note-visual--need" role="img" aria-label={label}>
        <span>Secured</span><i /><i /><b>Gap</b>
      </div>
    );
  }

  if (kind === "transparency") {
    return (
      <div className="note-visual note-visual--transparency" role="img" aria-label={label}>
        <span>Resources</span><i /><span>Shortfall</span><i /><span>Use</span>
      </div>
    );
  }

  if (kind === "reputation") {
    return (
      <div className="note-visual note-visual--reputation" role="img" aria-label={label}>
        <i /><i /><i /><strong>Trust</strong>
      </div>
    );
  }

  if (kind === "profile") {
    return (
      <div className="note-visual note-visual--profile" role="img" aria-label={label}>
        <i /><i /><i /><i /><b>Primary</b><span>Secondary</span>
      </div>
    );
  }

  if (kind === "motivation") {
    return (
      <div className="note-visual note-visual--motivation" role="img" aria-label={label}>
        <span>Personal value</span><i /><b>Action</b><i /><span>Recipient value</span>
      </div>
    );
  }

  if (kind === "solicitation") {
    return (
      <div className="note-visual note-visual--solicitation" role="img" aria-label={label}>
        <i /><i /><i /><i /><span>People</span><span>Place</span><span>Platform</span><span>Network</span>
      </div>
    );
  }

  if (kind === "budget") {
    return (
      <div className="note-visual note-visual--budget" role="img" aria-label={label}>
        <span>Cost</span><i /><i /><span>Return</span><i /><i />
      </div>
    );
  }

  return (
    <div className="note-visual note-visual--sponsorship" role="img" aria-label={label}>
      <strong>Campaign</strong><i /><i /><i /><i /><span>Logistics</span><span>Time</span><span>Network</span><span>Capital</span>
    </div>
  );
}

const pilot = [
  ["01", "Convene", "January 2022 · SMU Lien Centre for Social Innovation"],
  ["02", "Exchange", "Cross-organisational dialogue between sector veterans and emerging practitioners"],
  ["03", "Translate", "Convert campaign experience into donor, budget and outreach decisions"],
  ["04", "Continue", "Develop market-aware advisory tools that strengthen financial autonomy"],
] as const;

const STYLES = `
  :root {
    --paper: #f0eee7;
    --paper-deep: #e7e2d8;
    --ink: #262a27;
    --muted: #6b6b63;
    --line: rgba(38, 42, 39, 0.24);
    --peach: #d9967d;
    --peach-deep: #c77f68;
    --peach-soft: #e5b29d;
    --peach-pale: #efd0c2;
    --olive: #586158;
    --coffee: #3b2619;
    --white: #fffdf8;
    --serif: "Iowan Old Style", "Palatino Linotype", Palatino, Baskerville, Georgia, serif;
    --sans: Inter, ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  }

  * { box-sizing: border-box; }
  html { scroll-behavior: smooth; scroll-padding-top: 74px; }
  body {
    margin: 0;
    background:
      radial-gradient(circle at 15% 10%, rgba(255,255,255,.34), transparent 31%),
      radial-gradient(circle at 83% 22%, rgba(93,56,33,.25), transparent 42%),
      #c98b73;
    color: var(--ink);
    font-family: var(--sans);
    overflow-x: hidden;
  }
  body, button, input, textarea { font-family: var(--sans); }
  a { color: inherit; text-decoration: none; }
  button, input, textarea { color: inherit; }
  p {
    font-size: 12.5px !important;
    hyphens: auto;
    line-height: 1.55;
    text-align: justify;
    text-justify: inter-word;
  }
  ::selection { background: var(--peach); color: var(--ink); }

  .site-shell {
    background: var(--paper);
    margin: 0 auto;
    max-width: 1500px;
    min-height: 100vh;
    overflow: clip;
    box-shadow: 0 0 90px rgba(33, 20, 12, .24);
  }

  .site-header {
    align-items: center;
    background: rgba(240, 238, 231, .9);
    border-bottom: 1px solid rgba(38, 42, 39, .12);
    display: grid;
    grid-template-columns: 1fr auto auto;
    min-height: 72px;
    padding: 0 clamp(20px, 4vw, 64px);
    position: sticky;
    top: 0;
    z-index: 50;
    backdrop-filter: blur(16px);
  }
  .wordmark {
    align-items: center;
    display: inline-flex;
    font-family: var(--serif);
    font-size: 18px;
    gap: 12px;
    width: fit-content;
  }
  .wordmark-mark {
    align-items: center;
    border: 1px solid currentColor;
    border-radius: 50%;
    display: inline-flex;
    height: 27px;
    justify-content: center;
    position: relative;
    width: 27px;
  }
  .wordmark-mark::before,
  .wordmark-mark::after {
    border: 1px solid currentColor;
    border-radius: 50%;
    content: "";
    position: absolute;
  }
  .wordmark-mark::before { inset: 6px; }
  .wordmark-mark::after { inset: 10px; background: currentColor; }
  .desktop-nav { align-items: center; display: flex; gap: 28px; }
  .desktop-nav > a:not(.header-cta) {
    font-size: 10px;
    letter-spacing: .11em;
    position: relative;
    text-transform: uppercase;
  }
  .desktop-nav > a:not(.header-cta)::after {
    background: currentColor;
    bottom: -6px;
    content: "";
    height: 1px;
    left: 0;
    position: absolute;
    transform: scaleX(0);
    transform-origin: right;
    transition: transform .25s ease;
    width: 100%;
  }
  .desktop-nav > a:hover::after { transform: scaleX(1); transform-origin: left; }
  .header-cta,
  .button {
    align-items: center;
    background: var(--peach);
    border: 1px solid var(--peach);
    border-radius: 999px;
    display: inline-flex;
    font-size: 10px;
    justify-content: center;
    letter-spacing: .09em;
    min-height: 40px;
    padding: 0 22px;
    text-transform: uppercase;
    transition: background .25s ease, border-color .25s ease, color .25s ease, transform .25s ease;
  }
  .header-cta { margin-left: 30px; }
  .header-cta:hover,
  .button:hover { background: var(--ink); border-color: var(--ink); color: var(--paper); transform: translateY(-2px); }
  .mobile-nav { display: none; }

  .hero {
    background: var(--peach-pale);
    display: grid;
    grid-template-columns: 1.05fr .95fr;
    isolation: isolate;
    min-height: min(850px, calc(100vh - 72px));
    overflow: hidden;
    padding: clamp(52px, 7vw, 104px) clamp(20px, 4vw, 64px) clamp(52px, 6vw, 88px);
    position: relative;
  }
  .hero::before,
  .services::before,
  .framework::before,
  .research::before,
  .contact::before {
    background-image:
      linear-gradient(30deg, transparent 0 34%, rgba(255,248,240,.52) 34.5% 37%, transparent 37.5% 100%),
      linear-gradient(150deg, transparent 0 42%, rgba(180,109,82,.19) 42.5% 67%, transparent 67.5% 100%),
      linear-gradient(30deg, transparent 0 54%, rgba(255,255,255,.25) 54.5% 78%, transparent 78.5% 100%);
    background-position: 0 0, 120px 44px, -170px 150px;
    background-size: 520px 300px, 620px 360px, 720px 420px;
    content: "";
    inset: -12%;
    pointer-events: none;
    position: absolute;
    transform: rotate(-2deg);
    z-index: -1;
  }
  .hero::after,
  .contact::after {
    background:
      linear-gradient(150deg, rgba(197,117,87,.28), rgba(255,255,255,.12)),
      linear-gradient(30deg, transparent 48%, rgba(255,249,242,.5) 48.5% 51%, transparent 51.5%);
    content: "";
    height: 42%;
    pointer-events: none;
    position: absolute;
    right: -7%;
    top: 12%;
    transform: skewY(-5deg);
    width: 62%;
    z-index: -1;
  }
  .hero-copy { display: flex; flex-direction: column; min-width: 0; padding-right: 4vw; position: relative; z-index: 1; }
  .eyebrow,
  .section-label,
  .study-meta,
  .visual-caption {
    font-size: 9.5px;
    letter-spacing: .16em;
    text-transform: uppercase;
  }
  .hero h1 {
    font-family: var(--serif);
    font-size: clamp(62px, 7.4vw, 116px);
    font-weight: 400;
    letter-spacing: -.055em;
    line-height: .86;
    margin: clamp(42px, 8vh, 90px) 0 0;
    max-width: 840px;
  }
  .hero h1 em { color: var(--peach-deep); font-style: normal; }
  .hero-intro {
    margin: auto 0 0;
    max-width: 390px;
  }
  .hero-actions { align-items: center; display: flex; gap: 23px; margin-top: 26px; }
  .text-link {
    border-bottom: 1px solid currentColor;
    font-size: 10px;
    letter-spacing: .08em;
    padding-bottom: 4px;
    text-transform: uppercase;
  }

  .hero-visual,
  .about-visual {
    background: #b8ad9f;
    min-height: 610px;
    overflow: hidden;
    position: relative;
  }
  .editorial-image {
    display: block;
    height: 100%;
    inset: 0;
    object-fit: cover;
    position: absolute;
    transform: scale(1.015);
    transition: transform .7s cubic-bezier(.2,.7,.2,1);
    width: 100%;
  }
  .landing-image { object-position: 50% 44%; }
  .infer-image { object-position: 50% 50%; }
  .hero-visual:hover .editorial-image,
  .about-visual:hover .editorial-image { transform: scale(1.045); }
  .hero-visual::before,
  .about-visual::before {
    background: linear-gradient(180deg, rgba(38,42,39,.02) 45%, rgba(38,42,39,.54) 100%);
    content: "";
    inset: 0;
    position: absolute;
    z-index: 1;
  }
  .visual-caption { bottom: 24px; color: var(--white); left: 28px; position: absolute; z-index: 2; }
  .hero-visual { animation: visual-enter .9s cubic-bezier(.2,.7,.2,1) both; }
  .hero-copy > * { animation: copy-enter .7s cubic-bezier(.2,.7,.2,1) both; }
  .hero-copy > *:nth-child(2) { animation-delay: .08s; }
  .hero-copy > *:nth-child(3) { animation-delay: .16s; }
  .hero-copy > *:nth-child(4) { animation-delay: .22s; }
  @keyframes visual-enter { from { opacity: 0; transform: translateX(26px); } }
  @keyframes copy-enter { from { opacity: 0; transform: translateY(18px); } }

  .services {
    background: rgba(240,238,231,.95);
    border-top: 1px solid var(--line);
    isolation: isolate;
    overflow: hidden;
    padding: clamp(72px, 9vw, 130px) clamp(20px, 4vw, 64px);
    position: relative;
  }
  .services::before { opacity: .38; }
  .section-heading { display: grid; gap: 40px; grid-template-columns: 1fr 2fr; margin-bottom: clamp(55px, 7vw, 95px); }
  .section-heading h2,
  .about-copy h2,
  .framework-intro h2,
  .pilot-copy h2,
  .contact-copy h2 {
    font-family: var(--serif);
    font-size: clamp(44px, 5.4vw, 82px);
    font-weight: 400;
    letter-spacing: -.045em;
    line-height: .92;
    margin: 0;
  }
  .section-heading > div { align-items: end; display: grid; gap: 30px; grid-template-columns: minmax(0, 1.4fr) minmax(240px, .6fr); }
  .section-heading p { margin: 0; max-width: 490px; }
  .service-grid { display: grid; grid-template-columns: repeat(3, 1fr); }
  .service-card { border-top: 1px solid var(--ink); min-height: 250px; padding: 24px 36px 24px 0; }
  .service-card + .service-card { border-left: 1px solid var(--line); padding-left: 36px; }
  .service-card span { font-size: 9.5px; letter-spacing: .14em; text-transform: uppercase; }
  .service-card h3 { font-family: var(--serif); font-size: 30px; font-weight: 400; line-height: 1; margin: 58px 0 14px; }
  .service-card p { margin: 0; max-width: 330px; }

  .about { display: grid; grid-template-columns: 1fr 1fr; min-height: 720px; }
  .about-copy { display: flex; flex-direction: column; padding: clamp(62px, 8vw, 120px) clamp(20px, 5vw, 76px); }
  .about-copy h2 { margin: 38px 0 34px; }
  .about-copy p { margin: 0 0 18px; max-width: 520px; }
  .about-note { border-top: 1px solid var(--line); margin-top: auto; padding-top: 24px; }
  .about-note span { display: block; font-family: var(--serif); font-size: 25px; margin-top: 10px; }
  .about-visual { min-height: 720px; }

  .framework {
    background: var(--paper);
    isolation: isolate;
    overflow: hidden;
    padding: clamp(80px, 10vw, 145px) clamp(20px, 4vw, 64px);
    position: relative;
  }
  .framework::before { opacity: .3; transform: rotate(4deg); }
  .framework-layout { display: grid; gap: 8vw; grid-template-columns: minmax(280px, .72fr) minmax(0, 1.28fr); }
  .framework-intro { align-self: start; position: sticky; top: 112px; }
  .framework-intro h2 { margin: 42px 0 26px; }
  .framework-intro p { max-width: 420px; }
  .notes-list { border-top: 1px solid var(--ink); }
  .note { border-bottom: 1px solid var(--line); }
  .note summary {
    align-items: center;
    cursor: pointer;
    display: grid;
    gap: 15px;
    grid-template-columns: 52px 1fr 130px 24px;
    list-style: none;
    min-height: 88px;
    transition: background .25s ease, padding .25s ease;
  }
  .note summary::-webkit-details-marker { display: none; }
  .note summary:hover { background: rgba(217,150,125,.16); padding: 0 12px; }
  .note-number,
  .note-group { font-size: 9.5px; letter-spacing: .13em; text-transform: uppercase; }
  .note-title { font-family: var(--serif); font-size: clamp(22px, 2.2vw, 34px); }
  .note-toggle { font-size: 25px; font-weight: 200; justify-self: end; transition: transform .25s ease; }
  .note[open] .note-toggle { transform: rotate(45deg); }
  .note-body { animation: note-open .3s ease both; display: grid; gap: 34px; grid-template-columns: minmax(210px, .78fr) minmax(0, 1.22fr); padding: 8px 38px 38px 67px; }
  .note-copy { align-content: start; display: grid; gap: 20px; }
  .note-body p { margin: 0; max-width: 570px; }
  .note-prompt,
  .note-output { border-left: 1px solid var(--ink); font-size: 10.5px; line-height: 1.55; padding-left: 18px; }
  .note-output { border-color: var(--peach-deep); color: var(--muted); }
  .note-visual {
    background: rgba(217,150,125,.13);
    border: 1px solid rgba(38,42,39,.34);
    min-height: 190px;
    overflow: hidden;
    position: relative;
  }
  .note-visual span,
  .note-visual b,
  .note-visual strong { font-size: 8.5px; font-weight: 400; letter-spacing: .1em; position: absolute; text-transform: uppercase; }

  .note-visual--need span { bottom: 20px; left: 22px; }
  .note-visual--need b { bottom: 20px; right: 22px; }
  .note-visual--need i { bottom: 48px; display: block; position: absolute; }
  .note-visual--need i:nth-of-type(1) { background: var(--ink); height: 84px; left: 22px; width: calc(68% - 22px); }
  .note-visual--need i:nth-of-type(2) { background: var(--peach-deep); height: 42px; right: 22px; width: calc(32% - 10px); }

  .note-visual--transparency { align-items: center; display: grid; gap: 8px; grid-template-columns: auto 1fr auto 1fr auto; padding: 24px; }
  .note-visual--transparency span,
  .note-visual--transparency i { position: static; }
  .note-visual--transparency span { align-items: center; background: var(--paper); border: 1px solid var(--ink); display: flex; height: 62px; justify-content: center; padding: 8px; text-align: center; }
  .note-visual--transparency i { background: var(--ink); display: block; height: 1px; }

  .note-visual--reputation i { border: 1px solid var(--ink); border-radius: 50%; display: block; left: 50%; position: absolute; top: 50%; transform: translate(-50%,-50%); }
  .note-visual--reputation i:nth-of-type(1) { height: 146px; width: 146px; }
  .note-visual--reputation i:nth-of-type(2) { height: 102px; width: 102px; }
  .note-visual--reputation i:nth-of-type(3) { background: var(--peach); height: 56px; width: 56px; }
  .note-visual--reputation strong { left: 50%; top: 50%; transform: translate(-50%,-50%); z-index: 1; }

  .note-visual--profile i { background: var(--ink); border-radius: 50%; display: block; position: absolute; }
  .note-visual--profile i:nth-of-type(1) { height: 58px; left: 28%; top: 45px; width: 58px; }
  .note-visual--profile i:nth-of-type(2) { height: 28px; left: 17%; opacity: .42; top: 80px; width: 28px; }
  .note-visual--profile i:nth-of-type(3) { height: 34px; opacity: .42; right: 24%; top: 62px; width: 34px; }
  .note-visual--profile i:nth-of-type(4) { height: 20px; opacity: .42; right: 12%; top: 105px; width: 20px; }
  .note-visual--profile b { bottom: 22px; left: 22px; }
  .note-visual--profile span { bottom: 22px; right: 22px; }

  .note-visual--motivation span:first-child { left: 18px; top: 32px; }
  .note-visual--motivation span:last-child { bottom: 30px; right: 18px; }
  .note-visual--motivation b { background: var(--peach); border-radius: 50%; left: 50%; padding: 24px 14px; top: 50%; transform: translate(-50%,-50%); }
  .note-visual--motivation i { background: var(--ink); height: 1px; position: absolute; width: 31%; }
  .note-visual--motivation i:nth-of-type(1) { left: 18%; top: 42%; transform: rotate(20deg); }
  .note-visual--motivation i:nth-of-type(2) { bottom: 39%; right: 18%; transform: rotate(20deg); }

  .note-visual--solicitation { display: grid; gap: 12px 7px; grid-template-columns: repeat(4,1fr); padding: 42px 16px 24px; }
  .note-visual--solicitation i { align-self: end; background: var(--ink); border-radius: 50%; display: block; height: 30px; justify-self: center; position: relative; width: 30px; }
  .note-visual--solicitation i::after { background: rgba(38,42,39,.28); content: ""; height: 1px; left: 30px; position: absolute; top: 15px; width: calc((100vw - 240px) / 18); }
  .note-visual--solicitation i:nth-of-type(4)::after { display: none; }
  .note-visual--solicitation span { align-self: start; justify-self: center; position: static; text-align: center; }

  .note-visual--budget { align-items: end; display: grid; gap: 7px; grid-template-columns: auto 1fr 1fr auto 1fr 1fr; padding: 28px 18px; }
  .note-visual--budget span { align-self: end; padding-bottom: 4px; position: static; writing-mode: vertical-rl; }
  .note-visual--budget i { background: var(--ink); display: block; }
  .note-visual--budget i:nth-of-type(1) { height: 48px; }
  .note-visual--budget i:nth-of-type(2) { height: 77px; opacity: .62; }
  .note-visual--budget i:nth-of-type(3) { background: var(--peach-deep); height: 102px; }
  .note-visual--budget i:nth-of-type(4) { background: var(--peach-deep); height: 132px; opacity: .68; }

  .note-visual--sponsorship strong { background: var(--peach); border-radius: 50%; left: 50%; padding: 25px 12px; top: 50%; transform: translate(-50%,-50%); z-index: 2; }
  .note-visual--sponsorship i { background: var(--ink); border-radius: 50%; height: 14px; position: absolute; width: 14px; }
  .note-visual--sponsorship i:nth-of-type(1) { left: 17%; top: 25%; }
  .note-visual--sponsorship i:nth-of-type(2) { right: 17%; top: 25%; }
  .note-visual--sponsorship i:nth-of-type(3) { bottom: 25%; left: 17%; }
  .note-visual--sponsorship i:nth-of-type(4) { bottom: 25%; right: 17%; }
  .note-visual--sponsorship span:nth-of-type(1) { left: 7%; top: 12%; }
  .note-visual--sponsorship span:nth-of-type(2) { right: 11%; top: 12%; }
  .note-visual--sponsorship span:nth-of-type(3) { bottom: 11%; left: 7%; }
  .note-visual--sponsorship span:nth-of-type(4) { bottom: 11%; right: 8%; }
  .note-visual--sponsorship::before,
  .note-visual--sponsorship::after { background: rgba(38,42,39,.35); content: ""; height: 1px; left: 15%; position: absolute; top: 50%; width: 70%; }
  .note-visual--sponsorship::after { transform: rotate(90deg); }
  @keyframes note-open { from { opacity: 0; transform: translateY(-7px); } }

  .research {
    background: var(--peach-pale);
    isolation: isolate;
    overflow: hidden;
    padding: clamp(80px, 10vw, 145px) clamp(20px, 4vw, 64px);
    position: relative;
  }
  .research::before { opacity: .72; transform: rotate(-5deg); }
  .research .section-heading { margin-bottom: 65px; }
  .research-studies { border-top: 1px solid var(--ink); position: relative; z-index: 1; }
  .research-study { border-bottom: 1px solid var(--ink); }
  .research-study > summary {
    align-items: center;
    cursor: pointer;
    display: grid;
    gap: 24px;
    grid-template-columns: 84px minmax(0, 1fr) 150px 32px;
    list-style: none;
    min-height: 126px;
    padding: 20px 8px;
    transition: background .25s ease, padding .25s ease;
  }
  .research-study > summary::-webkit-details-marker { display: none; }
  .research-study > summary:hover { background: rgba(255,253,248,.38); padding-left: 18px; padding-right: 18px; }
  .research-study[open] > summary { background: rgba(240,238,231,.54); }
  .study-number,
  .study-period,
  .study-kicker,
  .panel-label,
  .study-source {
    font-size: 9.5px;
    letter-spacing: .13em;
    text-transform: uppercase;
  }
  .study-period { text-align: right; }
  .study-summary h3 {
    font-family: var(--serif);
    font-size: clamp(28px, 3.4vw, 52px);
    font-weight: 400;
    letter-spacing: -.04em;
    line-height: .96;
    margin: 9px 0 0;
  }
  .research-toggle { font-size: 26px; font-weight: 200; justify-self: end; transition: transform .25s ease; }
  .research-study[open] .research-toggle { transform: rotate(45deg); }
  .study-panel {
    animation: study-open .36s ease both;
    background: rgba(240,238,231,.9);
    display: grid;
    grid-template-columns: minmax(250px, .72fr) minmax(410px, 1.28fr);
  }
  .research-study:nth-child(2) .study-panel { background: rgba(226,181,163,.91); }
  .research-study:nth-child(3) .study-panel { background: rgba(235,209,195,.94); }
  @keyframes study-open { from { opacity: 0; transform: translateY(-8px); } }
  .result-overview { display: flex; flex-direction: column; min-height: 470px; padding: clamp(30px, 4vw, 58px); }
  .metric-primary { align-items: baseline; display: flex; gap: 10px; margin: 50px 0 42px; }
  .metric-primary span { font-family: var(--serif); font-size: 30px; }
  .metric-primary strong { font-family: var(--serif); font-size: clamp(66px, 7vw, 108px); font-weight: 400; letter-spacing: -.07em; line-height: .7; }
  .metric-primary small { font-size: 9.5px; letter-spacing: .11em; line-height: 1.45; max-width: 110px; text-transform: uppercase; }
  .metric-grid { border-top: 1px solid var(--line); display: grid; grid-template-columns: repeat(2, 1fr); }
  .metric-item { border-bottom: 1px solid var(--line); min-height: 92px; padding: 17px 16px 17px 0; }
  .metric-item:nth-child(even) { border-left: 1px solid var(--line); padding-left: 16px; }
  .metric-item span { display: block; font-size: 9px; letter-spacing: .11em; margin-bottom: 9px; text-transform: uppercase; }
  .metric-item strong { font-family: var(--serif); font-size: 22px; font-weight: 400; }
  .test-column { border-left: 1px solid var(--ink); display: grid; grid-template-rows: auto auto; }
  .test-visual { min-height: 360px; padding: clamp(26px, 3vw, 44px); }
  .chart-heading { align-items: end; display: flex; justify-content: space-between; margin-bottom: 26px; }
  .chart-heading span:last-child { font-size: 9.5px; letter-spacing: .08em; text-align: right; text-transform: uppercase; }
  .research-chart { display: block; height: auto; overflow: visible; width: 100%; }
  .research-chart text { fill: var(--ink); font-family: var(--sans); font-size: 10px; }
  .research-chart .axis { stroke: rgba(38,42,39,.58); stroke-width: 1; }
  .research-chart .gridline { stroke: rgba(38,42,39,.13); stroke-width: 1; }
  .research-chart .point { fill: var(--ink); }
  .research-chart .trend { fill: none; stroke: var(--peach-deep); stroke-width: 3; }
  .research-chart .critical { stroke: var(--coffee); stroke-dasharray: 5 5; stroke-width: 2; }
  .research-chart .observed { fill: var(--peach-deep); }
  .research-chart .bar-primary { fill: var(--ink); }
  .research-chart .bar-secondary { fill: var(--peach-deep); }
  .research-chart .bar-accent { fill: #b7a553; }
  .research-chart .delta-negative { fill: var(--ink); }
  .research-chart .delta-positive { fill: var(--peach-deep); }
  .research-chart .confidence { stroke: var(--peach-deep); stroke-width: 4; }
  .research-chart .confidence-cap { stroke: var(--peach-deep); stroke-width: 2; }
  .test-note { font-size: 9.5px; letter-spacing: .08em; margin-top: 14px; text-transform: uppercase; }
  .supporting-test {
    border-top: 1px solid var(--ink);
    display: grid;
    gap: 24px;
    grid-template-columns: minmax(150px, .38fr) minmax(0, .62fr);
    padding: clamp(26px, 3vw, 44px);
  }
  .supporting-copy { align-content: start; display: grid; gap: 13px; }
  .supporting-copy h4 { font-family: var(--serif); font-size: 25px; font-weight: 400; line-height: 1; margin: 0; }
  .supporting-copy p { margin: 0; }
  .supporting-stat { align-items: baseline; display: flex; gap: 8px; }
  .supporting-stat strong { font-family: var(--serif); font-size: 37px; font-weight: 400; letter-spacing: -.04em; }
  .supporting-stat span { font-size: 9px; letter-spacing: .1em; text-transform: uppercase; }
  .supporting-visual { align-self: center; }
  .study-conclusion { border-top: 1px solid var(--ink); display: grid; gap: 35px; grid-column: 1 / -1; grid-template-columns: 180px minmax(0, 760px) 1fr; padding: 30px clamp(30px, 4vw, 58px); }
  .study-conclusion p { margin: 0; }
  .study-source { align-self: end; justify-self: end; text-align: right; }

  .pilot { display: grid; grid-template-columns: .9fr 1.1fr; }
  .pilot-copy {
    background-color: var(--peach);
    background-image:
      linear-gradient(30deg, transparent 35%, rgba(255,245,237,.3) 35.5% 38%, transparent 38.5%),
      linear-gradient(150deg, transparent 43%, rgba(178,103,76,.2) 43.5% 71%, transparent 71.5%);
    background-size: 420px 270px, 540px 320px;
    padding: clamp(70px, 9vw, 130px) clamp(20px, 5vw, 76px);
  }
  .pilot-copy h2 { margin: 52px 0 30px; }
  .pilot-copy > p:not(.section-label) { max-width: 500px; }
  .outcomes { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 70px; }
  .outcomes span { border: 1px solid var(--ink); border-radius: 999px; font-size: 9.5px; letter-spacing: .1em; padding: 10px 14px; text-transform: uppercase; }
  .pilot-list { list-style: none; margin: 0; padding: 0; }
  .pilot-list li {
    align-items: center;
    border-bottom: 1px solid var(--line);
    display: grid;
    gap: 18px;
    grid-template-columns: 72px 1fr auto;
    min-height: 138px;
    padding: 0 clamp(24px, 4vw, 62px);
    transition: background .25s ease, padding .25s ease;
  }
  .pilot-list li:last-child { border-bottom: 0; }
  .pilot-list li:hover { background: #e9d48a; padding-left: calc(clamp(24px, 4vw, 62px) + 12px); }
  .pilot-list strong { font-size: 10px; font-weight: 400; }
  .pilot-list span { display: block; font-family: var(--serif); font-size: clamp(21px, 2vw, 30px); }
  .pilot-list p { margin: 8px 0 0; max-width: 510px; }
  .pilot-list b { font-size: 18px; font-weight: 400; }

  .contact {
    background: var(--peach-soft);
    display: grid;
    grid-template-columns: .8fr 1.2fr;
    isolation: isolate;
    min-height: 690px;
    overflow: hidden;
    position: relative;
  }
  .contact::before { opacity: .94; transform: rotate(2deg); }
  .contact::after { height: 65%; left: -9%; right: auto; top: 44%; width: 78%; }
  .contact > * { position: relative; z-index: 1; }
  .contact-copy { display: flex; flex-direction: column; padding: clamp(70px, 9vw, 130px) clamp(20px, 5vw, 76px); }
  .contact-copy h2 { margin: 52px 0 24px; }
  .contact-copy p { margin: 0; max-width: 440px; }
  .contact-form-wrap { background: rgba(217,150,125,.32); display: flex; align-items: center; padding: clamp(48px, 7vw, 100px); }
  .contact-form { display: grid; gap: 24px; width: 100%; }
  .field-row { display: grid; gap: 18px; grid-template-columns: 1fr 1fr; }
  .contact-form label { display: grid; font-size: 9.5px; gap: 8px; letter-spacing: .1em; text-transform: uppercase; }
  .contact-form input,
  .contact-form textarea {
    background: transparent;
    border: 0;
    border-bottom: 1px solid var(--ink);
    border-radius: 0;
    font-size: 12.5px;
    min-height: 40px;
    outline: 0;
    padding: 8px 2px;
    resize: vertical;
    width: 100%;
  }
  .contact-form textarea { min-height: 100px; }
  .contact-form input:focus,
  .contact-form textarea:focus { border-bottom-width: 2px; }
  .contact-form .button { background: var(--paper); cursor: pointer; justify-self: start; min-width: 120px; }
  .contact-form .button:hover { background: var(--ink); }

  .site-footer {
    align-items: end;
    border-top: 1px solid var(--line);
    display: grid;
    font-size: 9.5px;
    gap: 30px;
    grid-template-columns: 1fr 1fr auto;
    letter-spacing: .1em;
    padding: 42px clamp(20px, 4vw, 64px);
    text-transform: uppercase;
  }
  .footer-title { font-family: var(--serif); font-size: 23px; letter-spacing: 0; text-transform: none; }
  .site-footer a { border-bottom: 1px solid currentColor; justify-self: start; padding-bottom: 3px; }

  @media (max-width: 1040px) {
    .desktop-nav { gap: 18px; }
    .header-cta { margin-left: 18px; }
    .hero { grid-template-columns: 1fr 1fr; }
    .hero h1 { font-size: clamp(58px, 8.5vw, 88px); }
    .framework-layout { grid-template-columns: 1fr; }
    .framework-intro { position: static; }
  }

  @media (max-width: 780px) {
    html { scroll-padding-top: 64px; }
    .site-shell { box-shadow: none; }
    .site-header { grid-template-columns: 1fr auto; min-height: 64px; }
    .desktop-nav, .site-header > .header-cta { display: none; }
    .mobile-nav { display: block; position: relative; }
    .mobile-nav summary { cursor: pointer; font-size: 10px; letter-spacing: .12em; list-style: none; text-transform: uppercase; }
    .mobile-nav summary::-webkit-details-marker { display: none; }
    .mobile-nav nav {
      background: var(--paper);
      border: 1px solid var(--line);
      box-shadow: 0 16px 30px rgba(39,25,16,.12);
      display: grid;
      min-width: 190px;
      padding: 12px;
      position: absolute;
      right: 0;
      top: 28px;
    }
    .mobile-nav a { border-bottom: 1px solid var(--line); font-size: 10px; padding: 12px 8px; text-transform: uppercase; }
    .mobile-nav a:last-child { border-bottom: 0; }
    .hero { grid-template-columns: 1fr; min-height: auto; padding-bottom: 0; }
    .hero-copy { min-height: 620px; padding-right: 0; padding-bottom: 55px; }
    .hero h1 { font-size: clamp(60px, 16vw, 96px); margin-top: 55px; }
    .hero-visual { min-height: 560px; margin: 0 calc(clamp(20px, 4vw, 64px) * -1); }
    .section-heading, .section-heading > div { grid-template-columns: 1fr; }
    .service-grid { grid-template-columns: 1fr; }
    .service-card { min-height: 210px; padding-right: 0; }
    .service-card + .service-card { border-left: 0; padding-left: 0; }
    .about { grid-template-columns: 1fr; }
    .about-visual { min-height: 560px; order: -1; }
    .research-study > summary { grid-template-columns: 58px minmax(0, 1fr) 30px; }
    .study-period { display: none; }
    .study-panel { grid-template-columns: 1fr; }
    .result-overview { min-height: auto; }
    .test-column { border-left: 0; border-top: 1px solid var(--ink); }
    .study-conclusion { grid-template-columns: 130px 1fr; }
    .study-source { grid-column: 2; justify-self: start; text-align: left; }
    .pilot, .contact { grid-template-columns: 1fr; }
    .contact-form-wrap { min-height: 590px; }
    .site-footer { grid-template-columns: 1fr; }
  }

  @media (max-width: 520px) {
    .wordmark { font-size: 16px; }
    .hero { padding-top: 42px; }
    .hero-copy { min-height: 560px; }
    .hero h1 { font-size: 60px; }
    .hero-actions { align-items: flex-start; flex-direction: column; }
    .hero-visual { min-height: 430px; }
    .landing-image { object-position: 50% 42%; }
    .section-heading h2, .about-copy h2, .framework-intro h2, .pilot-copy h2, .contact-copy h2 { font-size: 45px; }
    .about-visual { min-height: 430px; }
    .note summary { grid-template-columns: 38px 1fr 24px; min-height: 78px; }
    .note-group { display: none; }
    .note-body { grid-template-columns: 1fr; padding: 0 18px 28px 52px; }
    .note-visual { min-height: 175px; }
    .research .section-heading { margin-bottom: 42px; }
    .research-study > summary { gap: 12px; grid-template-columns: 45px minmax(0, 1fr) 24px; min-height: 104px; padding: 16px 0; }
    .study-summary h3 { font-size: 28px; }
    .result-overview, .test-visual { padding: 30px 20px; }
    .metric-primary { margin: 42px 0 34px; }
    .metric-primary strong { font-size: 69px; }
    .metric-primary small { max-width: 90px; }
    .test-visual { min-height: 0; }
    .supporting-test { grid-template-columns: 1fr; }
    .study-conclusion { gap: 16px; grid-template-columns: 1fr; padding: 26px 20px; }
    .study-source { grid-column: 1; }
    .pilot-list li { grid-template-columns: 48px 1fr auto; min-height: 128px; padding: 0 20px; }
    .field-row { grid-template-columns: 1fr; }
    .contact-form-wrap { padding: 60px 22px; }
  }

  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
    *, *::before, *::after { animation: none !important; transition: none !important; }
  }
`;

export default function Home() {
  function composeEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);
    const firstName = String(form.get("first-name") ?? "").trim();
    const lastName = String(form.get("last-name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const organisation = String(form.get("organisation") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();
    const name = [firstName, lastName].filter(Boolean).join(" ");
    const subject = organisation
      ? `Raga enquiry — ${organisation}`
      : `Raga enquiry — ${name || email}`;
    const body = [
      "Raga Project enquiry",
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      `Organisation: ${organisation || "Not provided"}`,
      "",
      "Enquiry:",
      message,
    ].join("\n");

    window.location.href = `mailto:contact@christopherleeaung.info?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <>
      <style>{STYLES}</style>
      <main className="site-shell" id="top">
        <header className="site-header">
          <a className="wordmark" href="#top" aria-label="The Raga Project home">
            <span className="wordmark-mark" aria-hidden="true" />
            <span>The Raga Project</span>
          </a>

          <nav className="desktop-nav" aria-label="Primary navigation">
            <a href="#about">About</a>
            <a href="#framework">Framework</a>
            <a href="#research">Research</a>
            <a href="#pilot">Pilot</a>
          </nav>
          <a className="header-cta" href="#contact">Enquire</a>

          <details className="mobile-nav">
            <summary>Menu</summary>
            <nav aria-label="Mobile navigation">
              <a href="#about">About</a>
              <a href="#framework">Framework</a>
              <a href="#research">Research</a>
              <a href="#pilot">Pilot</a>
              <a href="#contact">Enquire</a>
            </nav>
          </details>
        </header>

        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <span className="eyebrow">Economic consultancy for NPOs in Singapore</span>
            <h1 id="hero-title">Strategic insight,<br /><em>artfully delivered.</em></h1>
            <p className="hero-intro">
              The Raga Project gives non-profit teams a framework for constructing campaigns with community evidence and sector data.
            </p>
            <div className="hero-actions">
              <a className="button" href="#framework">Explore the framework</a>
              <a className="text-link" href="#about">Read the premise</a>
            </div>
          </div>

          <div className="hero-visual">
            <img className="editorial-image landing-image" src="/images/landing.png" alt="" />
            <span className="visual-caption">Evidence → strategy → action</span>
          </div>
        </section>

        <section className="services" aria-labelledby="services-title">
          <div className="section-heading">
            <span className="section-label">01 / Working method</span>
            <div>
              <h2 id="services-title">A campaign is a composition.</h2>
              <p>
                Strong fundraising does not depend on one appeal. It emerges when need, credibility, audience and execution are designed as one system.
              </p>
            </div>
          </div>
          <div className="service-grid">
            <article className="service-card">
              <span>Need</span>
              <h3>Clarify the reason to give</h3>
              <p>Define what must be protected, sustained or made possible, and show where existing resources stop short.</p>
            </article>
            <article className="service-card">
              <span>Trust</span>
              <h3>Make credibility visible</h3>
              <p>Connect the organisation’s record, campaign transparency and beneficiary outcomes into a coherent account.</p>
            </article>
            <article className="service-card">
              <span>Reach</span>
              <h3>Design for participation</h3>
              <p>Align donor profiles, motivations, channels, budgets and sponsorships with the people most likely to respond.</p>
            </article>
          </div>
        </section>

        <section className="about" id="about" aria-labelledby="about-title">
          <div className="about-copy">
            <span className="section-label">02 / Origin</span>
            <h2 id="about-title">Cultivating strategic clarity.</h2>
            <p>
              Raga began with a simple observation: Singapore’s non-profit sector is not a conventional competitive market. More charities need not mean less funding for each organisation.
            </p>
            <p>
              Overall giving can still fall as online participation grows. The practical question is therefore not merely how to compete, but how to communicate need better and design participation more deliberately.
            </p>
            <div className="about-note">
              <span className="section-label">The premise</span>
              <span>Fundraising works better as a system than as a single appeal.</span>
            </div>
          </div>
          <div className="about-visual">
            <img className="editorial-image infer-image" src="/images/infer.png" alt="" />
            <span className="visual-caption">Observe · frame · test · refine</span>
          </div>
        </section>

        <section className="framework" id="framework" aria-labelledby="framework-title">
          <div className="framework-layout">
            <div className="framework-intro">
              <span className="section-label">03 / Framework</span>
              <h2 id="framework-title">The eight notes</h2>
              <p>Like a melody, a campaign becomes coherent when distinct decisions work together. Open a note to inspect its practical question.</p>
            </div>
            <div className="notes-list">
              {framework.map((note, index) => (
                <details className="note" key={note.number} open={index === 0}>
                  <summary>
                    <span className="note-number">{note.number}</span>
                    <span className="note-title">{note.title}</span>
                    <span className="note-group">{note.group}</span>
                    <span className="note-toggle" aria-hidden="true">+</span>
                  </summary>
                  <div className="note-body">
                    <NoteVisual kind={note.visual} label={`${note.title} decision visual`} />
                    <div className="note-copy">
                      <p>{note.text}</p>
                      <span className="note-prompt">{note.prompt}</span>
                      <span className="note-output">{note.output}</span>
                    </div>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="research" id="research" aria-labelledby="research-title">
          <div className="section-heading">
            <span className="section-label">04 / Research</span>
            <div>
              <h2 id="research-title">Evidence before prescription.</h2>
              <p>The project began by testing three assumptions about competition, donation movement and the shift towards online participation in Singapore.</p>
            </div>
          </div>
          <div className="research-studies">
            <details className="research-study" open>
              <summary>
                <span className="study-number">Study 01</span>
                <div className="study-summary">
                  <span className="study-kicker">Sector capacity</span>
                  <h3>Do more charities reduce the funding available to each organisation?</h3>
                </div>
                <span className="study-period">2006–2020 observations</span>
                <span className="research-toggle" aria-hidden="true">+</span>
              </summary>
              <div className="study-panel">
                <div className="result-overview">
                  <span className="panel-label">Result overview</span>
                  <div className="metric-primary">
                    <span>r</span><strong>0.768</strong><small>Positive correlation</small>
                  </div>
                  <div className="metric-grid" aria-label="Correlation test summary">
                    <div className="metric-item"><span>Method</span><strong>Pearson correlation</strong></div>
                    <div className="metric-item"><span>Direction</span><strong>Positive</strong></div>
                    <div className="metric-item"><span>Variables</span><strong>Donations × charities</strong></div>
                    <div className="metric-item"><span>p-value</span><strong>0.0008</strong></div>
                  </div>
                </div>
                <div className="test-column">
                  <div className="test-visual">
                    <div className="chart-heading"><span className="panel-label">Statistical test visual</span><span>Pearson correlation with fitted trend</span></div>
                    <svg className="research-chart" viewBox="0 0 640 300" role="img" aria-labelledby="correlation-title correlation-desc">
                      <title id="correlation-title">Donations and registered charities move together</title>
                      <desc id="correlation-desc">A scatter plot with a rising fitted line and Pearson correlation of 0.768.</desc>
                      <line className="gridline" x1="62" y1="55" x2="610" y2="55" />
                      <line className="gridline" x1="62" y1="105" x2="610" y2="105" />
                      <line className="gridline" x1="62" y1="155" x2="610" y2="155" />
                      <line className="gridline" x1="62" y1="205" x2="610" y2="205" />
                      <line className="axis" x1="62" y1="25" x2="62" y2="245" />
                      <line className="axis" x1="62" y1="245" x2="610" y2="245" />
                      <path className="trend" d="M82 211 L585 62" />
                      <circle className="point" cx="86" cy="220" r="5" />
                      <circle className="point" cx="103" cy="180" r="5" />
                      <circle className="point" cx="138" cy="172" r="5" />
                      <circle className="point" cx="171" cy="178" r="5" />
                      <circle className="point" cx="228" cy="151" r="5" />
                      <circle className="point" cx="292" cy="126" r="5" />
                      <circle className="point" cx="330" cy="97" r="5" />
                      <circle className="point" cx="348" cy="113" r="5" />
                      <circle className="point" cx="395" cy="91" r="5" />
                      <circle className="point" cx="438" cy="50" r="5" />
                      <circle className="point" cx="470" cy="143" r="5" />
                      <circle className="point" cx="498" cy="36" r="5" />
                      <circle className="point" cx="520" cy="97" r="5" />
                      <circle className="point" cx="536" cy="101" r="5" />
                      <circle className="point" cx="585" cy="110" r="5" />
                      <text x="62" y="267">Fewer registered charities</text>
                      <text x="610" y="267" textAnchor="end">More registered charities</text>
                      <text x="15" y="38">Higher</text>
                      <text x="15" y="239">Lower</text>
                    </svg>
                    <div className="test-note">Observed years · fitted relationship · r = 0.768</div>
                  </div>
                  <div className="supporting-test">
                    <div className="supporting-copy">
                      <span className="panel-label">Supporting test</span>
                      <h4>Spearman rank correlation</h4>
                      <div className="supporting-stat"><strong>ρ = 0.721</strong><span>p = 0.0024</span></div>
                      <p>The rank-based result remains positive and significant, so the finding does not depend only on Pearson’s linearity assumption or the scale of the donation totals.</p>
                    </div>
                    <div className="supporting-visual">
                      <svg className="research-chart" viewBox="0 0 640 180" role="img" aria-labelledby="spearman-title spearman-desc">
                        <title id="spearman-title">Spearman rank correlation estimate</title>
                        <desc id="spearman-desc">A coefficient scale from negative one to positive one with the Spearman estimate marked at positive 0.721.</desc>
                        <line className="axis" x1="70" y1="93" x2="590" y2="93" />
                        <line className="gridline" x1="70" y1="74" x2="70" y2="112" />
                        <line className="gridline" x1="200" y1="80" x2="200" y2="106" />
                        <line className="gridline" x1="330" y1="70" x2="330" y2="116" />
                        <line className="gridline" x1="460" y1="80" x2="460" y2="106" />
                        <line className="gridline" x1="590" y1="74" x2="590" y2="112" />
                        <circle className="observed" cx="517" cy="93" r="10" />
                        <line className="critical" x1="517" y1="38" x2="517" y2="93" />
                        <text x="517" y="27" textAnchor="middle">ρ = 0.721</text>
                        <text x="70" y="136" textAnchor="middle">−1</text>
                        <text x="200" y="136" textAnchor="middle">−0.5</text>
                        <text x="330" y="136" textAnchor="middle">0</text>
                        <text x="460" y="136" textAnchor="middle">0.5</text>
                        <text x="590" y="136" textAnchor="middle">1</text>
                      </svg>
                      <div className="test-note">n = 15 annual observations · two-sided test</div>
                    </div>
                  </div>
                </div>
                <div className="study-conclusion">
                  <span className="panel-label">Conclusion</span>
                  <p>Pearson and Spearman estimates point in the same direction: years with more registered charities also tended to rank higher in tax-deductible donations. The sample therefore rejects the simplest crowding-out claim at the aggregate level. Neither test establishes that additional charities caused giving to rise, and annual totals cannot show how individual donors reallocated funds.</p>
                  <span className="study-source">Source · Commissioner of Charities annual reports 2016–2020</span>
                </div>
              </div>
            </details>

            <details className="research-study">
              <summary>
                <span className="study-number">Study 02</span>
                <div className="study-summary">
                  <span className="study-kicker">Intra-sector substitution</span>
                  <h3>Did reported donation shares shift materially between causes?</h3>
                </div>
                <span className="study-period">Annual report 2021</span>
                <span className="research-toggle" aria-hidden="true">+</span>
              </summary>
              <div className="study-panel">
                <div className="result-overview">
                  <span className="panel-label">Result overview</span>
                  <div className="metric-primary">
                    <span>χ²</span><strong>0.0094</strong><small>Test statistic</small>
                  </div>
                  <div className="metric-grid" aria-label="Chi-square test summary">
                    <div className="metric-item"><span>Critical value</span><strong>14.067</strong></div>
                    <div className="metric-item"><span>p-value</span><strong>≈ 1.000</strong></div>
                    <div className="metric-item"><span>Decision</span><strong>Do not reject</strong></div>
                    <div className="metric-item"><span>Reading</span><strong>Stable proportions</strong></div>
                  </div>
                </div>
                <div className="test-column">
                  <div className="test-visual">
                    <div className="chart-heading"><span className="panel-label">Statistical test visual</span><span>χ² statistic against critical value</span></div>
                    <svg className="research-chart" viewBox="0 0 640 250" role="img" aria-labelledby="chi-title chi-desc">
                      <title id="chi-title">Chi-square statistic relative to the critical value</title>
                      <desc id="chi-desc">The observed statistic of 0.0094 is far below the critical value of 14.067.</desc>
                      <rect x="70" y="70" width="457" height="78" fill="rgba(240,238,231,.55)" />
                      <rect x="527" y="70" width="63" height="78" fill="rgba(59,38,25,.13)" />
                      <line className="axis" x1="70" y1="165" x2="590" y2="165" />
                      <line className="critical" x1="527" y1="46" x2="527" y2="176" />
                      <line className="observed" x1="74" y1="58" x2="74" y2="165" strokeWidth="5" />
                      <circle className="observed" cx="74" cy="58" r="7" />
                      <text x="74" y="37">Observed χ² = 0.0094</text>
                      <text x="527" y="31" textAnchor="middle">Critical = 14.067</text>
                      <text x="298" y="112" textAnchor="middle">Do not reject stable proportions</text>
                      <text x="558" y="112" textAnchor="middle">Reject</text>
                      <text x="70" y="187">0</text>
                      <text x="200" y="187" textAnchor="middle">4</text>
                      <text x="330" y="187" textAnchor="middle">8</text>
                      <text x="460" y="187" textAnchor="middle">12</text>
                      <text x="590" y="187" textAnchor="end">16</text>
                    </svg>
                    <div className="test-note">p ≈ 1.000 · the observed statistic remains inside the non-rejection region</div>
                  </div>
                  <div className="supporting-test">
                    <div className="supporting-copy">
                      <span className="panel-label">Supporting test</span>
                      <h4>Paired Wilcoxon signed-rank</h4>
                      <div className="supporting-stat"><strong>W = 15</strong><span>p = 0.742</span></div>
                      <p>The paired test compares each sector with its own prior-year value. Four sectors rose and four fell; their ranked changes do not indicate a common upward or downward shift.</p>
                    </div>
                    <div className="supporting-visual">
                      <svg className="research-chart" viewBox="0 0 640 255" role="img" aria-labelledby="wilcoxon-title wilcoxon-desc">
                        <title id="wilcoxon-title">Paired sector changes used in the Wilcoxon test</title>
                        <desc id="wilcoxon-desc">Four sector changes are negative and four are positive, with religious giving showing the largest fall and social and welfare the largest rise.</desc>
                        <line className="axis" x1="330" y1="25" x2="330" y2="220" />
                        <text x="312" y="18" textAnchor="end">Decrease</text>
                        <text x="348" y="18">Increase</text>
                        <text x="55" y="48">Arts</text><rect className="delta-negative" x="322" y="37" width="8" height="13" /><text x="316" y="48" textAnchor="end">−8.2</text>
                        <text x="55" y="72">Community</text><rect className="delta-positive" x="330" y="61" width="15" height="13" /><text x="351" y="72">+14.7</text>
                        <text x="55" y="96">Education</text><rect className="delta-negative" x="265" y="85" width="65" height="13" /><text x="259" y="96" textAnchor="end">−65.2</text>
                        <text x="55" y="120">Health</text><rect className="delta-positive" x="330" y="109" width="15" height="13" /><text x="351" y="120">+14.9</text>
                        <text x="55" y="144">Religious</text><rect className="delta-negative" x="153" y="133" width="177" height="13" /><text x="147" y="144" textAnchor="end">−177.4</text>
                        <text x="55" y="168">Social</text><rect className="delta-positive" x="330" y="157" width="114" height="13" /><text x="450" y="168">+114.2</text>
                        <text x="55" y="192">Sports</text><rect className="delta-positive" x="330" y="181" width="2" height="13" /><text x="338" y="192">+0.4</text>
                        <text x="55" y="216">Other</text><rect className="delta-negative" x="311" y="205" width="19" height="13" /><text x="305" y="216" textAnchor="end">−18.9</text>
                      </svg>
                      <div className="test-note">Eight paired sector totals · exact two-sided test</div>
                    </div>
                  </div>
                </div>
                <div className="study-conclusion">
                  <span className="panel-label">Conclusion</span>
                  <p>The chi-square result detects no material change in the reported composition, while the paired Wilcoxon test finds no common shift across sector totals. Together they support aggregate stability, not donor-level immobility. Individual donors may still switch causes even when sector shares and the median paired change remain stable.</p>
                  <span className="study-source">Source · Commissioner of Charities annual report 2021</span>
                </div>
              </div>
            </details>

            <details className="research-study">
              <summary>
                <span className="study-number">Study 03</span>
                <div className="study-summary">
                  <span className="study-kicker">Digital participation</span>
                  <h3>Did online adoption rise while overall participation weakened?</h3>
                </div>
                <span className="study-period">2018–2021 comparison</span>
                <span className="research-toggle" aria-hidden="true">+</span>
              </summary>
              <div className="study-panel">
                <div className="result-overview">
                  <span className="panel-label">Result overview</span>
                  <div className="metric-primary">
                    <span>2021</span><strong>22%</strong><small>Donors using online-only methods</small>
                  </div>
                  <div className="metric-grid" aria-label="Digital giving comparison summary">
                    <div className="metric-item"><span>Online-only donors · 2018</span><strong>7%</strong></div>
                    <div className="metric-item"><span>Online-only volunteers · 2021</span><strong>35%</strong></div>
                    <div className="metric-item"><span>Online-only volunteers · 2018</span><strong>8%</strong></div>
                    <div className="metric-item"><span>Donated in 2021</span><strong>60%</strong></div>
                  </div>
                </div>
                <div className="test-column">
                  <div className="test-visual">
                    <div className="chart-heading"><span className="panel-label">Comparison visual</span><span>Participation rates · 2018 versus 2021</span></div>
                    <svg className="research-chart" viewBox="0 0 640 300" role="img" aria-labelledby="digital-title digital-desc">
                      <title id="digital-title">Donation and volunteering participation in 2018 and 2021</title>
                      <desc id="digital-desc">Donation participation fell from 79 percent to 60 percent, while volunteering participation fell from 29 percent to 22 percent.</desc>
                      <line className="gridline" x1="70" y1="48" x2="600" y2="48" />
                      <line className="gridline" x1="70" y1="96" x2="600" y2="96" />
                      <line className="gridline" x1="70" y1="144" x2="600" y2="144" />
                      <line className="gridline" x1="70" y1="192" x2="600" y2="192" />
                      <line className="axis" x1="70" y1="24" x2="70" y2="240" />
                      <line className="axis" x1="70" y1="240" x2="600" y2="240" />
                      <rect className="bar-primary" x="145" y="50" width="70" height="190" rx="2" />
                      <rect className="bar-secondary" x="225" y="96" width="70" height="144" rx="2" />
                      <rect className="bar-primary" x="390" y="170" width="70" height="70" rx="2" />
                      <rect className="bar-secondary" x="470" y="187" width="70" height="53" rx="2" />
                      <text x="180" y="40" textAnchor="middle">79%</text>
                      <text x="260" y="86" textAnchor="middle">60%</text>
                      <text x="425" y="160" textAnchor="middle">29%</text>
                      <text x="505" y="177" textAnchor="middle">22%</text>
                      <text x="220" y="269" textAnchor="middle">Donated</text>
                      <text x="465" y="269" textAnchor="middle">Volunteered</text>
                      <rect className="bar-primary" x="168" y="282" width="14" height="4" />
                      <text x="189" y="289">2018</text>
                      <rect className="bar-secondary" x="246" y="282" width="14" height="4" />
                      <text x="267" y="289">2021</text>
                    </svg>
                    <div className="test-note">Reported participation rates · inferential check shown below</div>
                  </div>
                  <div className="supporting-test">
                    <div className="supporting-copy">
                      <span className="panel-label">Supporting test</span>
                      <h4>Two-proportion z-test</h4>
                      <div className="supporting-stat"><strong>z = −13.25</strong><span>p &lt; 0.001</span></div>
                      <p>Under a simple independent-binomial approximation, the donation rate fell by about 19.0 percentage points. The 95% interval runs from −21.8 to −16.3 points. The calculation uses rounded rates and does not adjust for survey weights or design effects.</p>
                    </div>
                    <div className="supporting-visual">
                      <svg className="research-chart" viewBox="0 0 640 190" role="img" aria-labelledby="proportion-title proportion-desc">
                        <title id="proportion-title">Confidence interval for the change in donation participation</title>
                        <desc id="proportion-desc">The estimated decline is 19 percentage points with an approximate 95 percent confidence interval from 21.8 to 16.3 percentage points below zero.</desc>
                        <line className="axis" x1="80" y1="100" x2="570" y2="100" />
                        <line className="gridline" x1="80" y1="82" x2="80" y2="118" />
                        <line className="gridline" x1="178" y1="86" x2="178" y2="114" />
                        <line className="gridline" x1="276" y1="86" x2="276" y2="114" />
                        <line className="gridline" x1="374" y1="86" x2="374" y2="114" />
                        <line className="gridline" x1="472" y1="86" x2="472" y2="114" />
                        <line className="critical" x1="570" y1="55" x2="570" y2="120" />
                        <line className="confidence" x1="143" y1="100" x2="251" y2="100" />
                        <line className="confidence-cap" x1="143" y1="88" x2="143" y2="112" />
                        <line className="confidence-cap" x1="251" y1="88" x2="251" y2="112" />
                        <circle className="observed" cx="198" cy="100" r="9" />
                        <text x="198" y="64" textAnchor="middle">−19.0 pp</text>
                        <text x="80" y="140" textAnchor="middle">−25</text>
                        <text x="178" y="140" textAnchor="middle">−20</text>
                        <text x="276" y="140" textAnchor="middle">−15</text>
                        <text x="374" y="140" textAnchor="middle">−10</text>
                        <text x="472" y="140" textAnchor="middle">−5</text>
                        <text x="570" y="140" textAnchor="middle">0</text>
                      </svg>
                      <div className="test-note">2018 n = 2,100 · 2021 n = 2,004 · unweighted approximation</div>
                    </div>
                  </div>
                </div>
                <div className="study-conclusion">
                  <span className="panel-label">Conclusion</span>
                  <p>Online-only giving expanded while donation and volunteering participation fell. The two-proportion test shows that the decline in donation participation is too large to attribute to sampling variation under the usual independent-sample approximation. It does not test the digital subgroup directly, so the channel shift and the participation decline should still be treated as separate findings.</p>
                  <span className="study-source">Source · NVPC Individual Giving Studies 2018 and 2021</span>
                </div>
              </div>
            </details>
          </div>
        </section>

        <section className="pilot" id="pilot" aria-labelledby="pilot-title">
          <div className="pilot-copy">
            <span className="section-label">05 / Pilot</span>
            <h2 id="pilot-title">Where the advisory model took shape.</h2>
            <p>In January 2022, a pilot organised by SMU’s Lien Centre for Social Innovation brought together AWARE, WWF-Singapore, Daughters of Tomorrow, Tasek Jurong and other non-profit organisations. Their exchange turned a workshop prototype into a market-aware advisory approach centred on financial autonomy.</p>
            <div className="outcomes"><span>Campaign design</span><span>Donor research</span><span>Financial autonomy</span><span>Sector exchange</span></div>
          </div>
          <ol className="pilot-list">
            {pilot.map(([number, title, detail]) => (
              <li key={number}>
                <strong>{number}</strong>
                <div><span>{title}</span><p>{detail}</p></div>
                <b aria-hidden="true">↗</b>
              </li>
            ))}
          </ol>
        </section>

        <section className="contact" id="contact" aria-labelledby="contact-title">
          <div className="contact-copy">
            <span className="section-label">06 / Enquiry</span>
            <h2 id="contact-title">Construct your Raga.</h2>
            <p>Share the organisation, audience and campaign question. Submitting the form will open a composed email addressed to the project.</p>
          </div>
          <div className="contact-form-wrap">
            <form className="contact-form" action="mailto:contact@christopherleeaung.info" method="post" encType="text/plain" onSubmit={composeEnquiry}>
              <div className="field-row">
                <label>First name<input name="first-name" autoComplete="given-name" required /></label>
                <label>Last name<input name="last-name" autoComplete="family-name" required /></label>
              </div>
              <label>Email<input name="email" type="email" autoComplete="email" required /></label>
              <label>Organisation<input name="organisation" autoComplete="organization" /></label>
              <label>Enquiry<textarea name="message" required /></label>
              <button className="button" type="submit">Compose email</button>
            </form>
          </div>
        </section>

        <footer className="site-footer">
          <span className="footer-title">The Raga Project</span>
          <a href="#top">Return to the beginning ↑</a>
          <span>© {new Date().getFullYear()} · Singapore</span>
        </footer>
      </main>
    </>
  );
}
