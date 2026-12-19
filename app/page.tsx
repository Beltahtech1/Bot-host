'use client';

import { useState } from 'react';
import {
  Activity, ArrowUpRight, Bot, Check, ChevronRight, CircleHelp,
  Cloud, Code2, Cpu, KeyRound, LockKeyhole, Plus, Rocket,
  Server, ShieldCheck, Smartphone, Terminal, Zap
} from 'lucide-react';

export default function Home() {
  const [botName, setBotName] = useState('My WhatsApp Bot');
  const [copied, setCopied] = useState(false);

  const steps = [
    { icon: Smartphone, title: 'Link your WhatsApp', desc: 'Use the Beltah session generator to link your device with a QR code or pairing code.' },
    { icon: KeyRound, title: 'Add your session', desc: 'Your session will be encrypted and securely transferred when the hosting service is connected.' },
    { icon: Rocket, title: 'Deploy to your VPS', desc: 'The hosting node will start an isolated BELTAH-MD process and report its live status here.' }
  ];

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#overview" aria-label="Beltah Tech Bot Hosting home">
          <span className="brand-mark"><Bot size={22} /></span>
          <span className="brand-copy">BELTAH <b>TECH</b><small>BOT HOSTING</small></span>
        </a>
        <div className="side-label">WORKSPACE</div>
        <a className="side-link active" href="#overview"><Activity size={17}/> Overview</a>
        <a className="side-link" href="#deploy"><Plus size={17}/> Deploy a bot</a>
        <a className="side-link" href="#guide"><CircleHelp size={17}/> Getting started</a>
        <div className="sidebar-bottom">
          <div className="node-card">
            <span className="node-icon"><Server size={17}/></span>
            <div><strong>Hosting node</strong><small>Awaiting connection</small></div>
            <span className="pending-dot"/>
          </div>
          <div className="side-foot">BELTAH-MD · Control panel</div>
        </div>
      </aside>

      <div className="main-area">
        <header className="topbar">
          <div className="breadcrumb">Workspace <ChevronRight size={14}/> <strong>Overview</strong></div>
          <div className="top-actions"><span className="preview-pill"><span/> Preview environment</span><span className="avatar">BT</span></div>
        </header>

        <div className="content" id="overview">
          <section className="welcome">
            <div>
              <div className="eyebrow"><span className="eyebrow-line"/> WHATSAPP BOT MANAGEMENT</div>
              <h1>Your bots.<br/><em>Your control.</em></h1>
              <p>Deploy, monitor and manage your BELTAH-MD WhatsApp bots from one clean workspace.</p>
              <a className="hero-cta" href="#deploy">Prepare a deployment <ArrowUpRight size={16}/></a>
            </div>
            <div className="hero-art" aria-hidden="true">
              <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
              <div className="hero-core"><Bot size={54}/></div>
              <span className="float-icon float-a"><Zap size={17}/></span>
              <span className="float-icon float-b"><ShieldCheck size={17}/></span>
              <span className="float-icon float-c"><Code2 size={17}/></span>
            </div>
          </section>

          <section className="stats-grid" aria-label="Workspace statistics">
            <div className="stat-card"><div className="stat-top"><span>ALL BOTS</span><Bot size={17}/></div><div className="stat-number">00</div><div className="stat-note">No instances created yet</div></div>
            <div className="stat-card"><div className="stat-top"><span>RUNNING</span><Activity size={17}/></div><div className="stat-number">00</div><div className="stat-note">Live processes</div></div>
            <div className="stat-card"><div className="stat-top"><span>HOSTING NODE</span><Server size={17}/></div><div className="stat-word">Not connected</div><div className="stat-note">VPS connection pending</div></div>
            <div className="stat-card"><div className="stat-top"><span>BOT ENGINE</span><Cpu size={17}/></div><div className="stat-word">BELTAH-MD</div><div className="stat-note">WhatsApp automation</div></div>
          </section>

          <section className="section-heading" id="deploy"><div><div className="eyebrow">GET STARTED</div><h2>Deploy a new bot</h2><p>Set up your bot details now. Secure session deployment will unlock after VPS setup.</p></div><span className="engine-tag"><span/> BELTAH-MD ENGINE</span></section>

          <section className="deploy-grid">
            <div className="panel deploy-panel">
              <div className="panel-title"><div className="panel-icon"><Rocket size={18}/></div><div><h3>New deployment</h3><p>Configure the basics for your instance.</p></div></div>
              <label htmlFor="bot-name">BOT DISPLAY NAME</label>
              <input id="bot-name" className="text-field" value={botName} onChange={e=>setBotName(e.target.value)} maxLength={40} placeholder="e.g. My WhatsApp Bot"/>
              <div className="locked-session">
                <div className="lock-symbol"><LockKeyhole size={19}/></div>
                <div className="locked-copy"><strong>WhatsApp session upload</strong><span>Secure session upload is locked until the VPS agent and encrypted storage are connected.</span></div>
                <span className="locked-tag">LOCKED</span>
              </div>
              <button className="deploy-button" disabled><Rocket size={16}/> Deployment unavailable <LockKeyhole size={14}/></button>
              <div className="security-note"><ShieldCheck size={15}/><span>Your session is a private account credential. Never share it in chat or an untrusted website.</span></div>
            </div>

            <div className="panel instance-panel">
              <div className="panel-title between"><div><div className="eyebrow">YOUR WORKSPACE</div><h3>Bot instances</h3></div><span className="count-tag">0 TOTAL</span></div>
              <div className="empty-state"><div className="empty-icon"><Bot size={27}/></div><strong>No bots here yet</strong><p>Your deployed instances will appear here with their connection and runtime status.</p><a href="#guide">See how deployment works <ChevronRight size={14}/></a></div>
              <div className="instance-footer"><span><span className="mini-dot"/> Runtime monitor</span><b>Waiting for VPS</b></div>
            </div>
          </section>

          <section className="guide-section" id="guide">
            <div className="section-heading compact"><div><div className="eyebrow">SIMPLE WORKFLOW</div><h2>From session to running bot</h2></div><span className="guide-caption">3 steps to get started</span></div>
            <div className="steps-grid">{steps.map((step,i)=>{const Icon=step.icon;return <div className="step-card" key={step.title}><div className="step-head"><span className="step-icon"><Icon size={18}/></span><span className="step-index">0{i+1}</span></div><h3>{step.title}</h3><p>{step.desc}</p></div>})}</div>
          </section>

          <section className="platform-strip">
            <div className="platform-icon"><Cloud size={19}/></div><div className="platform-copy"><strong>Hosting infrastructure</strong><span>Vercel dashboard is online. Persistent bot hosting will run on your VPS.</span></div><span className="platform-state"><span/> VPS setup pending</span>
          </section>

          <footer className="footer"><span>© {new Date().getFullYear()} BELTAH TECH. All rights reserved.</span><span>Built for reliable WhatsApp automation</span></footer>
        </div>
      </div>
    </main>
  );
}
