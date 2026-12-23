// Static markup for the homepage, ported from the approved prototype. Dynamic parts are filled in from content.js.
export const NOTE = String.raw`<div class="note">New: a free Salesforce org health check, powered by FieldLens. <a href="/#contact">Request yours</a></div>`;

export const HEADER = String.raw`<header id="hdr">
  <div class="sprog" id="sprog" aria-hidden="true"></div>
  <nav class="nav wrap" id="nav" aria-label="Main">
    <a class="logo" href="/" aria-label="TechFi Labs home">
      <svg width="40" height="30" viewBox="0 0 64 46" aria-hidden="true"><defs><linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B9EE72"/><stop offset=".55" stop-color="#6CB536"/><stop offset="1" stop-color="#2E7A1C"/></linearGradient></defs><path d="M14 44C6.3 44 1 38.6 1 31.5 1 25 5.6 19.9 11.7 19.1 13.6 9.8 21.4 3 31 3c8.4 0 15.5 5.1 18.2 12.6C57.3 16.3 63 22.6 63 30.4 63 38.2 57 44 49.4 44z" fill="url(#lg)"/><path d="M19 18h15v5h-5v15h-5V23h-5zM35 18h12v5h-7v3h6v5h-6v7h-5z" fill="#fff"/></svg>TechFi Labs</a>
    <ul>
      <li><a href="/#what">Services</a></li>
      <li><a href="/#clouds">Salesforce</a></li>
      <li><a href="/#agents">AI agents</a></li>
      <li><a href="/#ways">How we work</a></li>
      <li><a href="/#built">Products</a></li>
      <li><a href="/#insights">Insights</a></li>
      <li><a href="/#about">About</a></li>
    </ul>
    <a class="btn pri" href="/#contact">Discuss your project</a>
    <button class="menu" id="menu" aria-label="Open menu" aria-expanded="false"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
  </nav>
</header>`;

export const HOME = String.raw`
<section class="hero" id="top">
  <canvas id="net" aria-hidden="true"></canvas>
  <div class="aur a"></div><div class="aur b"></div><div class="aur c"></div><div class="aur d"></div>
  <div class="wrap hgrid">
    <div>
      <span class="pill rv"><b>New</b>Custom AI agents, live in 2 to 4 weeks</span>
      <h1 id="h1"><span class="ln"><span>AI agents that</span></span><span class="ln"><span class="rot" id="rot" aria-live="off"><b class="on g1">answer customers.</b><b class="g2">read documents.</b><b class="g3">book meetings.</b><b class="g4">qualify leads.</b></span></span><span class="ln"><span>Salesforce and apps, built right.</span></span></h1>
      <p class="sub rv">Custom AI agents in Python and n8n, live in weeks. Salesforce for healthcare, life sciences and lending teams. And web and mobile apps, including our own products.</p>
      <div class="ctas rv"><a class="btn pri mag" href="/#contact">Book a free call</a><a class="btn ghost mag" href="/#what">See what we do</a></div>
      <p class="shipped rv">Shipped by us: <a href="/#built">FieldLens</a><a href="/#built">RangManch AI</a><a href="/#built">Desi POS</a><a href="/#built">Sentinel</a></p>
    </div>
    <div class="stage rv">
      <div class="toasts" aria-hidden="true">
        <div class="toast" style="--tc:#F28FA5"><i><svg viewBox="0 0 24 24"><path d="M4 5h16v11H8l-4 4z"/></svg></i><span><b>New WhatsApp lead</b>Is the 2BHK still available?</span></div>
        <div class="toast" style="--tc:#A6E25A"><i><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></i><span><b>Lead saved</b>Added to your Google Sheet</span></div>
        <div class="toast" style="--tc:#4CC3B5"><i><svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/></svg></i><span><b>Call booked</b>Tue, 11:00 IST</span></div>
        <div class="toast" style="--tc:#F3B848"><i><svg viewBox="0 0 24 24"><path d="M7 3h10v18l-2.5-1.5L12 21l-2.5-1.5L7 21z"/><path d="M10 8h4M10 12h4"/></svg></i><span><b>Invoice checked</b>Posted to your accounts</span></div>
      </div>
      <div class="fi" aria-hidden="true">
        <div class="orbit"><span>Python agents</span><span>Salesforce</span><span>n8n workflows</span></div>
        <svg viewBox="0 0 400 400" id="fiSvg" shape-rendering="crispEdges">
          <defs><radialGradient id="fglow" cx="50%" cy="46%" r="50%"><stop offset="0" stop-color="#A6E25A" stop-opacity=".42"/><stop offset="1" stop-color="#A6E25A" stop-opacity="0"/></radialGradient></defs>
          <circle cx="200" cy="190" r="195" fill="url(#fglow)" shape-rendering="auto"/>
          <circle cx="200" cy="200" r="168" fill="none" stroke="#A6E25A" stroke-opacity=".3" stroke-dasharray="2 9" stroke-width="2" shape-rendering="auto"/>
          <rect class="spk" style="animation-delay:0s" x="46" y="70" width="10" height="10" fill="#A6E25A"/><rect class="spk" style="animation-delay:1.2s" x="338" y="96" width="10" height="10" fill="#A6E25A"/><rect class="spk" style="animation-delay:2.1s" x="352" y="262" width="10" height="10" fill="#A6E25A"/><rect class="spk" style="animation-delay:0.6s" x="30" y="236" width="10" height="10" fill="#A6E25A"/><rect class="spk" style="animation-delay:1.7s" x="300" y="40" width="10" height="10" fill="#A6E25A"/>
          <rect x="150" y="372" width="100" height="10" fill="#000" opacity=".35"/>
          <g class="bob"><rect x="160" y="36" width="40" height="20" fill="#A6E25A"/><rect x="140" y="56" width="80" height="20" fill="#A6E25A"/><rect x="120" y="76" width="120" height="20" fill="#A6E25A"/><rect x="180" y="96" width="20" height="20" fill="#5DAA2E"/><rect x="100" y="116" width="200" height="20" fill="#2E7A1C"/><rect x="80" y="136" width="20" height="20" fill="#2E7A1C"/><rect x="100" y="136" width="200" height="20" fill="#FFFFFF"/><rect x="300" y="136" width="20" height="20" fill="#2E7A1C"/><rect x="60" y="156" width="20" height="20" fill="#2E7A1C"/><rect x="80" y="156" width="40" height="20" fill="#FFFFFF"/><rect x="120" y="156" width="160" height="20" fill="#061A12"/><rect x="280" y="156" width="40" height="20" fill="#FFFFFF"/><rect x="320" y="156" width="20" height="20" fill="#2E7A1C"/><rect x="60" y="176" width="20" height="20" fill="#2E7A1C"/><rect x="80" y="176" width="20" height="20" fill="#FFFFFF"/><rect x="100" y="176" width="200" height="20" fill="#061A12"/><rect x="300" y="176" width="20" height="20" fill="#FFFFFF"/><rect x="320" y="176" width="20" height="20" fill="#2E7A1C"/><rect x="40" y="196" width="20" height="20" fill="#A6E25A"/><rect x="60" y="196" width="20" height="20" fill="#2E7A1C"/><rect x="80" y="196" width="20" height="20" fill="#FFFFFF"/><rect x="100" y="196" width="200" height="20" fill="#061A12"/><rect x="300" y="196" width="20" height="20" fill="#FFFFFF"/><rect x="320" y="196" width="20" height="20" fill="#2E7A1C"/><rect x="340" y="196" width="20" height="20" fill="#A6E25A"/><rect x="40" y="216" width="20" height="20" fill="#A6E25A"/><rect x="60" y="216" width="20" height="20" fill="#2E7A1C"/><rect x="80" y="216" width="20" height="20" fill="#FFFFFF"/><rect x="100" y="216" width="200" height="20" fill="#061A12"/><rect x="300" y="216" width="20" height="20" fill="#FFFFFF"/><rect x="320" y="216" width="20" height="20" fill="#2E7A1C"/><rect x="340" y="216" width="20" height="20" fill="#A6E25A"/><rect x="60" y="236" width="20" height="20" fill="#2E7A1C"/><rect x="80" y="236" width="20" height="20" fill="#FFFFFF"/><rect x="100" y="236" width="200" height="20" fill="#061A12"/><rect x="300" y="236" width="20" height="20" fill="#FFFFFF"/><rect x="320" y="236" width="20" height="20" fill="#2E7A1C"/><rect x="60" y="256" width="20" height="20" fill="#2E7A1C"/><rect x="80" y="256" width="40" height="20" fill="#FFFFFF"/><rect x="120" y="256" width="160" height="20" fill="#061A12"/><rect x="280" y="256" width="40" height="20" fill="#FFFFFF"/><rect x="320" y="256" width="20" height="20" fill="#2E7A1C"/><rect x="60" y="276" width="20" height="20" fill="#2E7A1C"/><rect x="80" y="276" width="40" height="20" fill="#CFEBC0"/><rect x="120" y="276" width="160" height="20" fill="#FFFFFF"/><rect x="280" y="276" width="40" height="20" fill="#CFEBC0"/><rect x="320" y="276" width="20" height="20" fill="#2E7A1C"/><rect x="80" y="296" width="20" height="20" fill="#2E7A1C"/><rect x="100" y="296" width="200" height="20" fill="#CFEBC0"/><rect x="300" y="296" width="20" height="20" fill="#2E7A1C"/><rect x="100" y="316" width="200" height="20" fill="#2E7A1C"/><g fill="#A6E25A"><rect x="140" y="216" width="20" height="20"/><rect x="240" y="216" width="20" height="20"/><rect x="160" y="236" width="20" height="20"/><rect x="180" y="236" width="20" height="20"/><rect x="200" y="236" width="20" height="20"/><rect x="220" y="236" width="20" height="20"/></g><g id="eyes"><g class="blink" fill="#A6E25A"><rect x="140" y="176" width="20" height="40"/><rect x="240" y="176" width="20" height="40"/></g></g>
            <g class="jet"><rect x="160" y="336" width="80" height="20" fill="#A6E25A"/><rect x="180" y="352" width="40" height="10" fill="#5DAA2E"/></g>
          </g>
        </svg>
      </div>
      <div class="chat" aria-live="polite">
        <div class="who"><span class="dot"></span><span>Fi, our AI agent. Ask anything.</span></div>
        <div class="log" data-log></div>
        <div class="chips" data-chips></div>
        <form class="ask" data-ask><input aria-label="Message Fi" placeholder="Ask about AI agents or Salesforce" autocomplete="off" maxlength="600"><button type="submit" aria-label="Send"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#062010" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></form>
        <p class="disclose" data-mode>Fi is an AI agent. It can answer questions, note what you need and book a call.</p>
      </div>
    </div>
  </div>
  <span class="scrollcue" aria-hidden="true"></span>
</section>

<section class="band t-paper curtain" id="what">
  <div class="wrap">
    <ul class="proofs rv" aria-label="Why you can trust us">
      <li><a href="https://appexchange.salesforce.com/appxListingDetail?listingId=cdf49ccb-937d-4679-82df-45b0cc803fae" target="_blank" rel="noopener"><b>Salesforce Consultant</b><span>Listed on AppExchange</span></a></li>
      <li><b>2 Salesforce-certified</b><span>people, as shown on AppExchange</span></li>
      <li><a href="/#built"><b>6 products</b><span>built by our own team</span></a></li>
      <li><a href="https://chromewebstore.google.com/detail/nllmdajkbbgnkpokfcjoabhakebfoljk" target="_blank" rel="noopener"><b>FieldLens</b><span>live on the Chrome Web Store</span></a></li>
      <li><b>Udyam-registered</b><span>MSME, Rajasthan, India</span></li>
    </ul>
    <div class="whead"><h2 class="rh">What we do</h2><p class="lead rv">Salesforce, software and AI automation. Hire us for a project, or add our engineers to your team.</p></div>
    <div class="pillars">
      <a class="pil" href="/#clouds" style="--pc:#A6E25A;--pt:#14210B"><span class="pi"><svg viewBox="0 0 24 24"><path d="M7 18a4 4 0 0 1-.6-8A5.5 5.5 0 0 1 17 9a4.5 4.5 0 0 1 0 9z"/></svg></span><div><h3>Salesforce consulting</h3><p>Set up, fix, connect and support Salesforce: Sales, Service, Experience and Health Cloud, Agentforce and integrations.</p></div><div class="ptags"><span>Implementation</span><span>Integrations</span><span>Support</span></div><span class="arr"><svg viewBox="0 0 24 24"><path d="M7 17L17 7M9 7h8v8"/></svg></span></a>
      <a class="pil" href="/#built" style="--pc:#4CC3B5;--pt:#06231F"><span class="pi"><svg viewBox="0 0 24 24"><rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 18h2"/></svg></span><div><h3>Websites, apps and software</h3><p>Business websites, web apps, iOS and Android apps, dashboards and SaaS products, from idea to launch and support.</p></div><div class="ptags"><span>Web</span><span>Android</span><span>iOS</span></div><span class="arr"><svg viewBox="0 0 24 24"><path d="M7 17L17 7M9 7h8v8"/></svg></span></a>
      <a class="pil" href="/#agents" style="--pc:#F3B848;--pt:#2A1D05"><span class="pi"><svg viewBox="0 0 24 24"><rect x="5" y="7" width="14" height="11" rx="3"/><path d="M12 3v4M9 12h.01M15 12h.01"/></svg></span><div><h3>AI and automation</h3><p>AI assistants on your website and WhatsApp that answer customers, follow up leads and handle documents. Live in 2 to 4 weeks.</p></div><div class="ptags"><span>WhatsApp</span><span>Lead follow-up</span><span>Documents</span></div><span class="arr"><svg viewBox="0 0 24 24"><path d="M7 17L17 7M9 7h8v8"/></svg></span></a>
      <a class="pil" href="/#ways" style="--pc:#F28FA5;--pt:#3A0F1A"><span class="pi"><svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c.8-3.5 3.2-5 6-5s5.2 1.5 6 5M15 15c2.6 0 4.4 1.3 5 4"/></svg></span><div><h3>Engineers on contract</h3><p>Salesforce and full-stack developers who join your team for a sprint or longer, with one lead who answers for delivery.</p></div><div class="ptags"><span>Staff augmentation</span><span>Dedicated developers</span></div><span class="arr"><svg viewBox="0 0 24 24"><path d="M7 17L17 7M9 7h8v8"/></svg></span></a>
    </div>
  </div>
</section>

<section class="band t-mist" id="ways">
  <div class="wrap">
    <div class="whead"><h2 class="rh">How you can work with us</h2><p class="lead rv">Pick what fits. Every engagement starts with a free call and a written scope.</p></div>
    <div class="ways">
      <div class="way rv"><h3>A project</h3><p>A new website, app, integration or automation, built to a fixed scope and quote.</p></div>
      <div class="way rv"><h3>Engineers on contract</h3><p>Developers who join your team and work in your tools, for a sprint or longer.</p></div>
      <div class="way rv"><h3>Ongoing support</h3><p>A monthly plan for fixes, small changes and monitoring, with one named lead.</p></div>
      <div class="way rv"><h3>Delivery partner for agencies</h3><p>For IT companies, software agencies and Salesforce partners who need extra hands, under your brand.</p></div>
    </div>
    <p class="ways-cta rv"><a class="btn pri" href="/#contact">Discuss your project</a></p>
  </div>
</section>

<div class="mq" aria-hidden="true"><div id="mq"><!--@mq--></div></div>


<section class="band ai" id="agents">
  <div class="wrap">
    <div class="aihead">
      <div><h2 class="rh">Custom AI agents, live in weeks</h2>
      <p class="lead rv">We design and build agents in Python and n8n that answer customers, read documents, update your systems and hand off to a person when it matters. Most go live in 2 to 4 weeks.</p></div>
      <div class="badge3 rv"><span>2 to 4 weeks</span><span>One dedicated engineer</span><span>Fixed price</span></div>
    </div>
    <div class="pipe rv" aria-label="How an AI agent works">
      <span class="flow" aria-hidden="true"></span><span class="flow b" aria-hidden="true"></span>
      <div class="node"><i><svg viewBox="0 0 24 24"><path d="M4 5h16v11H8l-4 4z"/></svg></i><b>Trigger</b><span>A WhatsApp message, email, form or phone call arrives</span></div>
      <div class="node"><i><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/></svg></i><b>Understand</b><span>The model reads it and searches your documents (RAG)</span></div>
      <div class="node"><i><svg viewBox="0 0 24 24"><path d="M14 7l3-3 3 3-3 3M4 20l9-9M7 4v3H4M17 17v3h3"/></svg></i><b>Act</b><span>Tools update your CRM, calendar, sheets or APIs</span></div>
      <div class="node"><i><svg viewBox="0 0 24 24"><path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/></svg></i><b>Check</b><span>Guardrails, logging, and a person approves when needed</span></div>
      <div class="node"><i><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></i><b>Done</b><span>The customer gets an answer and your records are up to date</span></div>
    </div>
    <div class="aigrid one">
      <div><p class="sub-h rv">How an agent project runs</p>
        <div class="weeks rv"><ol>
          <li><b>Week 1</b><span>Pick one workflow, map the data and agree how success is measured.</span></li>
          <li><b>Weeks 2–3</b><span>Build the agent, connect your tools and test on real examples.</span></li>
          <li><b>Week 4</b><span>Go live with monitoring, a fallback to people, and a handover.</span></li>
        </ol><p class="fine">Small team, fast start. Your data stays in your accounts.</p></div>
        <div class="ctas rv"><button class="btn pri mag" type="button" data-open>Talk to Fi, our agent</button><a class="btn ghost mag" href="/#contact">Scope my agent</a></div>
      </div>
    </div>
    <div class="stack rv" aria-label="Tools we use"><span>Python</span><span>n8n</span><span>LangGraph</span><span>FastAPI</span><span>Claude</span><span>OpenAI</span><span>pgvector</span><span>WhatsApp Cloud API</span><span>Twilio</span><span>Agentforce</span></div>
  </div>
</section>


<section class="band t-teal clipr" id="usecases">
  <div class="wrap">
    <h2 class="rh">Real problems. Outcomes you can measure.</h2>
    <p class="lead rv">Every agent we build starts with one business problem and one number you want to move. Pick a use case to see how it works.</p>
    <div class="explore">
      <ul class="cl rv" role="tablist" id="ucl" aria-label="AI agent use cases"><li aria-hidden="true" class="ind" id="uind"></li><!--@uctabs--></ul>
      <div class="pane uc" id="upane"><!--@ucpanes--></div>
    </div>
  </div>
</section>

<section class="band t-mist" id="clouds">
  <div class="wrap">
    <h2 class="rh">Pick your Salesforce cloud. We'll show you where we fit.</h2>
    <p class="lead rv">Salesforce has a cloud for almost everything. We go deep on the ones regulated and service-led teams run on, and connect the rest.</p>
    <div class="explore">
      <ul class="cl rv" role="tablist" id="cl" aria-label="Salesforce clouds"><li aria-hidden="true" class="ind" id="ind"></li><!--@cltabs--></ul>
      <div class="pane rv" id="pane"><!--@clpanes--></div>
    </div>
  </div>
</section>

<section class="band journey" id="how">
  <div class="wrap">
    <div class="jhead"><h2 class="rh">From first call to an org your team loves</h2><p class="lead rv" style="max-width:40ch">Five steps, every engagement. You always know what happens next and who owns it.</p></div>
    <div class="jbar"><i id="jbar"></i></div>
  </div>
  <div class="tw">
    <div class="track" id="track">
      <div class="step"><span class="n">1</span><b>Week 1</b><h3>Assess</h3><p>We scan your org with FieldLens, map your processes and agree what success looks like.</p></div>
      <div class="step"><span class="n">2</span><b>Weeks 2–3</b><h3>Design</h3><p>A clear solution design, data model and phased plan, signed off before we build.</p></div>
      <div class="step"><span class="n">3</span><b>Sprints</b><h3>Build</h3><p>Flows, Apex, integrations and AI agents, demoed to your team every two weeks.</p></div>
      <div class="step"><span class="n">4</span><b>Go-live</b><h3>Launch</h3><p>Tested data migration, user training and a release plan with rollback ready.</p></div>
      <div class="step"><span class="n">5</span><b>Ongoing</b><h3>Support</h3><p>Releases, fixes and improvements under a monthly plan, with one named lead.</p></div>
    </div>
  </div>
</section>

<div class="bigmq t-paper" aria-hidden="true"><div id="bigmq"><span>AI agents</span><i></i><span class="o">Salesforce</span><i></i><span>Web and mobile apps</span><i></i><span class="o">Automation</span><i></i><span>AI agents</span><i></i><span class="o">Salesforce</span><i></i></div></div>
<section class="band t-paper" id="built" style="padding-top:clamp(40px,6vw,80px)">
  <div class="wrap">
    <div class="whead"><h2 class="rh">Products we've built</h2><p class="lead rv">These are our own products, not client work. We build and run them ourselves, so we know what it takes to ship yours.</p></div>
    <div class="stackc" id="stackc"><!--@stackc--></div>
  </div>
</section>

<section class="band ai" id="products">
  <div class="wrap fl">
    <div>
      <h2 class="rh">Start with a free Salesforce org health check</h2>
      <p class="lead rv">We run FieldLens, our own Chrome extension, on your org. You see which fields are used, what depends on them and what's safe to clean up, before any project starts.</p>
      <div class="facts rv">
        <div><strong>Field usage</strong><span>across layouts, Flows and Apex</span></div>
        <div><strong>Dependencies</strong><span>before you change or delete</span></div>
        <div><strong>Live</strong><span>on the Chrome Web Store</span></div>
      </div>
      <div class="ctas rv"><a class="btn pri mag" href="/#contact">Get a free org health check</a></div>
    </div>
    <div class="shot rv"><div class="tilt" id="tilt">
      <svg viewBox="0 0 560 380" role="img" aria-label="Illustration of the FieldLens panel showing field usage">
        <rect width="560" height="380" fill="#fff"/>
        <rect width="560" height="50" fill="#061A12"/>
        <circle cx="26" cy="25" r="9" fill="#A6E25A"/><text x="44" y="30" fill="#fff" font-family="Inter" font-size="15" font-weight="600">FieldLens</text>
        <text x="470" y="30" fill="#A9C2B1" font-family="Inter" font-size="13">Account</text>
        <g font-family="Inter" font-size="14" fill="#061A12">
          <text x="24" y="88" font-weight="600">Field</text><text x="250" y="88" font-weight="600">Used in</text><text x="450" y="88" font-weight="600">Status</text>
          <line x1="24" x2="536" y1="100" y2="100" stroke="#DCE9D3"/>
          <text x="24" y="134">Region__c</text><rect x="250" y="122" width="150" height="14" rx="7" fill="#E5F2DB"/><rect class="bar" data-w="128" x="250" y="122" width="0" height="14" rx="7" fill="#5DAA2E"/><text x="450" y="134" fill="#2E7A1C">In use</text>
          <text x="24" y="178">Legacy_Code__c</text><rect x="250" y="166" width="150" height="14" rx="7" fill="#E5F2DB"/><rect class="bar" data-w="10" x="250" y="166" width="0" height="14" rx="7" fill="#5DAA2E"/><text x="450" y="178" fill="#C2410C">Unused</text>
          <text x="24" y="222">Therapy_Area__c</text><rect x="250" y="210" width="150" height="14" rx="7" fill="#E5F2DB"/><rect class="bar" data-w="96" x="250" y="210" width="0" height="14" rx="7" fill="#5DAA2E"/><text x="450" y="222" fill="#2E7A1C">In use</text>
          <text x="24" y="266">Old_Owner__c</text><rect x="250" y="254" width="150" height="14" rx="7" fill="#E5F2DB"/><rect class="bar" data-w="34" x="250" y="254" width="0" height="14" rx="7" fill="#5DAA2E"/><text x="450" y="266" fill="#A16207">Review</text>
        </g>
        <rect x="24" y="300" width="512" height="56" rx="14" fill="#EEF7E6"/>
        <text x="44" y="333" font-family="Inter" font-size="14" fill="#3F5A48">Legacy_Code__c has no references. Safe to remove after backup.</text>
      </svg>
    </div></div>
  </div>
</section>

<section class="band" id="work" style="padding-top:0">
  <div class="wrap">
    <h2 class="rh">Enterprise experience</h2>
    <p class="lead rv">Work our team has delivered in enterprise roles. Client names stay private. The scope is real.</p>
    <div class="rows" id="rows"><!--@rows--></div>
  </div>
</section>


<section class="band trust t-mist clipr" id="trust">
  <div class="wrap">
    <h2 class="rh">Why teams trust a focused studio with serious work</h2>
    <p class="lead rv">Healthcare, clinical trials and lending teams can't take chances with their data or their customers. Here is what you can hold us to.</p>
    <ul class="promise rv">
      <li><i><svg viewBox="0 0 24 24"><rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg></i><b>NDA before the first deep dive</b><p>Your processes, data and client names stay private. We sign yours or ours.</p></li>
      <li><i><svg viewBox="0 0 24 24"><path d="M4 7h16v12H4zM8 7V5h8v2"/><path d="M4 12h16"/></svg></i><b>Built in your accounts</b><p>Agents and code live in your cloud and your Salesforce org. You own every key and every line.</p></li>
      <li><i><svg viewBox="0 0 24 24"><path d="M4 19V5M4 19h16M8 15l3-4 3 2 5-6"/></svg></i><b>Fixed price, weekly demos</b><p>You know the cost before we start and see working software every week.</p></li>
      <li><i><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.5"/><path d="M5 20c1-4 4-6 7-6s6 2 7 6"/></svg></i><b>People stay in control</b><p>Every agent logs what it did and hands over to a person when it should.</p></li>
    </ul>
    <div class="proof rv">
      <div><h3>Industries we work in</h3><p class="inds"><span>Healthcare</span><span>Clinical trials</span><span>Banking and lending</span><span>Field service</span><span>Retail and services</span></p></div>
      <div><h3>Proof you can check today</h3><p class="live"><a href="https://chromewebstore.google.com/detail/nllmdajkbbgnkpokfcjoabhakebfoljk" target="_blank" rel="noopener">FieldLens for Salesforce</a> is our own tool, live on the Chrome Web Store. TechFi Labs is a <a href="https://appexchange.salesforce.com/appxListingDetail?listingId=cdf49ccb-937d-4679-82df-45b0cc803fae" target="_blank" rel="noopener">listed Salesforce Consultant on AppExchange</a>. And Fi, the agent on this page, is built the same way we build yours.</p></div>
    </div>
    
  </div>
</section>
<!--@testimonials-->

<section class="band t-paper" id="insights">
  <div class="wrap">
    <div class="bhead"><div><h2 class="rh">Insights for Salesforce teams</h2><p class="lead rv">Practical guides on Salesforce clouds, Agentforce and clean orgs. Written by the people who build them.</p></div><a class="btn ghost mag rv" href="/blog">All articles</a></div>
    <div class="posts rv" id="feat"><!--@feat--></div>
  </div>
</section>

<section class="band" id="about">
  <div class="wrap fd">
    <div class="ph rv"><img src="/founder-veer-singh.webp" width="360" height="360" loading="lazy" decoding="async" alt="Veer Singh, founder of TechFi Labs" width="220" height="220"></div>
    <div>
      <blockquote class="rv">“We started TechFi Labs to give growing teams senior Salesforce and AI engineering, without the layers of a big consultancy.”</blockquote>
      <p class="by rv">Veer Singh, Founder, TechFi Labs. Jaipur, India.</p>
    </div>
  </div>
</section>

<section class="band" style="padding-top:0">
  <div class="wrap two">
    <div><h2 class="rh">Questions teams ask before we start</h2><p class="lead rv">Something else on your mind? Ask Fi at the top, or book a call.</p></div>
    <div id="faq" class="rv"><!--@faq--></div>
  </div>
</section>
`;

export const CONTACT = String.raw`<section class="band end" id="contact">
  <div class="wrap two">
    <div>
      <h2 class="rh">Discuss your project</h2>
      <p class="lead rv">Tell us what you want to build or fix. A 20-minute call, and you leave with a clear next step, whether or not we work together.</p>
      <div class="contact-lines rv"><span>contact.team@techfilabs.com</span><span>+91 79761 11087</span><span>Jaipur, Rajasthan, working with teams worldwide</span></div>
    </div>
    <form id="form" novalidate class="rv">
      <div class="frow"><label>Full name<input name="n" required autocomplete="name" maxlength="80"></label><label>Company<input name="c" autocomplete="organization" maxlength="120"></label></div>
      <div class="frow"><label>Work email<input name="e" type="email" autocomplete="email" maxlength="120"></label><label>Phone or WhatsApp<input name="p" type="tel" autocomplete="tel" maxlength="20" placeholder="Optional"></label></div>
      <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
      <label>What do you need?<select name="s"><option>Salesforce project or support</option><option>Website or web app</option><option>Mobile app (iOS or Android)</option><option>AI agent or automation</option><option>Engineers on contract</option><option>Delivery partner for my agency</option><option>Free Salesforce org health check</option><option>Something else</option></select></label>
      <label>Anything we should know?<textarea name="m" maxlength="2000"></textarea></label>
      <p class="fine2">Email or phone, whichever you prefer. We only use it to reply to you.</p>
      <button class="btn pri" type="submit">Book my call</button>
      <p class="ok" id="ok">Thanks. On the live site this sends your request, and we reply within one working day.</p>
    </form>
  </div>
</section>`;

export const FOOTER = String.raw`<footer><div class="wrap"><span>© 2026 TechFi Labs, a unit of <a href="https://thetechnologyfiction.com/" style="color:var(--lime);text-decoration:underline">The Technology Fiction</a>, a Udyam-registered MSME</span><nav><a href="/#what">Services</a><a href="/#ways">How we work</a><a href="/blog">Insights</a><a href="/#about">About</a><a href="/privacy-policy">Privacy policy</a><a href="https://www.linkedin.com/company/144650955/" target="_blank" rel="noopener" aria-label="TechFi Labs on LinkedIn" class="soc"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.7-2 4 0 4.7 2.6 4.7 6V21h-4v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V21H9z"/></svg>LinkedIn</a><a href="https://appexchange.salesforce.com/appxListingDetail?listingId=cdf49ccb-937d-4679-82df-45b0cc803fae" target="_blank" rel="noopener">AppExchange</a></nav></div></footer>`;

export const WIDGETS = String.raw`<div class="teaser" id="teaser" role="dialog" aria-label="Message from Fi"><button class="x" type="button" aria-label="Dismiss" id="tx">×</button><span>Hi, I'm Fi, TechFi's AI agent. Planning an AI agent or a Salesforce project? Ask me anything.</span><div class="tq"><button type="button" data-q="I want to build an AI agent">Build an AI agent</button><button type="button" data-q="I'd like to book a call">Book a call</button></div></div>
<div class="dock" id="dock" role="dialog" aria-label="Chat with Fi"><div class="dhead"><div class="av"><svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="6" y="0" width="2" height="1" fill="#A6E25A"/><rect x="5" y="1" width="4" height="1" fill="#A6E25A"/><rect x="4" y="2" width="6" height="1" fill="#A6E25A"/><rect x="7" y="3" width="1" height="1" fill="#5DAA2E"/><rect x="3" y="4" width="10" height="1" fill="#2E7A1C"/><rect x="2" y="5" width="1" height="1" fill="#2E7A1C"/><rect x="3" y="5" width="10" height="1" fill="#FFFFFF"/><rect x="13" y="5" width="1" height="1" fill="#2E7A1C"/><rect x="1" y="6" width="1" height="1" fill="#2E7A1C"/><rect x="2" y="6" width="2" height="1" fill="#FFFFFF"/><rect x="4" y="6" width="8" height="1" fill="#061A12"/><rect x="12" y="6" width="2" height="1" fill="#FFFFFF"/><rect x="14" y="6" width="1" height="1" fill="#2E7A1C"/><rect x="1" y="7" width="1" height="1" fill="#2E7A1C"/><rect x="2" y="7" width="1" height="1" fill="#FFFFFF"/><rect x="3" y="7" width="10" height="1" fill="#061A12"/><rect x="13" y="7" width="1" height="1" fill="#FFFFFF"/><rect x="14" y="7" width="1" height="1" fill="#2E7A1C"/><rect x="0" y="8" width="1" height="1" fill="#A6E25A"/><rect x="1" y="8" width="1" height="1" fill="#2E7A1C"/><rect x="2" y="8" width="1" height="1" fill="#FFFFFF"/><rect x="3" y="8" width="10" height="1" fill="#061A12"/><rect x="13" y="8" width="1" height="1" fill="#FFFFFF"/><rect x="14" y="8" width="1" height="1" fill="#2E7A1C"/><rect x="15" y="8" width="1" height="1" fill="#A6E25A"/><rect x="0" y="9" width="1" height="1" fill="#A6E25A"/><rect x="1" y="9" width="1" height="1" fill="#2E7A1C"/><rect x="2" y="9" width="1" height="1" fill="#FFFFFF"/><rect x="3" y="9" width="10" height="1" fill="#061A12"/><rect x="13" y="9" width="1" height="1" fill="#FFFFFF"/><rect x="14" y="9" width="1" height="1" fill="#2E7A1C"/><rect x="15" y="9" width="1" height="1" fill="#A6E25A"/><rect x="1" y="10" width="1" height="1" fill="#2E7A1C"/><rect x="2" y="10" width="1" height="1" fill="#FFFFFF"/><rect x="3" y="10" width="10" height="1" fill="#061A12"/><rect x="13" y="10" width="1" height="1" fill="#FFFFFF"/><rect x="14" y="10" width="1" height="1" fill="#2E7A1C"/><rect x="1" y="11" width="1" height="1" fill="#2E7A1C"/><rect x="2" y="11" width="2" height="1" fill="#FFFFFF"/><rect x="4" y="11" width="8" height="1" fill="#061A12"/><rect x="12" y="11" width="2" height="1" fill="#FFFFFF"/><rect x="14" y="11" width="1" height="1" fill="#2E7A1C"/><rect x="1" y="12" width="1" height="1" fill="#2E7A1C"/><rect x="2" y="12" width="2" height="1" fill="#CFEBC0"/><rect x="4" y="12" width="8" height="1" fill="#FFFFFF"/><rect x="12" y="12" width="2" height="1" fill="#CFEBC0"/><rect x="14" y="12" width="1" height="1" fill="#2E7A1C"/><rect x="2" y="13" width="1" height="1" fill="#2E7A1C"/><rect x="3" y="13" width="10" height="1" fill="#CFEBC0"/><rect x="13" y="13" width="1" height="1" fill="#2E7A1C"/><rect x="3" y="14" width="10" height="1" fill="#2E7A1C"/><g fill="#A6E25A"><rect x="5" y="9" width="1" height="1"/><rect x="10" y="9" width="1" height="1"/><rect x="6" y="10" width="1" height="1"/><rect x="7" y="10" width="1" height="1"/><rect x="8" y="10" width="1" height="1"/><rect x="9" y="10" width="1" height="1"/></g><g><g class="blink" fill="#A6E25A"><rect x="5" y="7" width="1" height="2"/><rect x="10" y="7" width="1" height="2"/></g></g></svg></div><div><b>Fi</b><small>TechFi Labs AI agent</small></div><button type="button" id="dclose" aria-label="Close chat">×</button></div><div class="dbody"><div class="log" data-log></div><div class="chips" data-chips></div><form class="ask" data-ask><input aria-label="Message Fi" placeholder="Type your message" autocomplete="off" maxlength="600"><button type="submit" aria-label="Send"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#062010" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></form></div><p class="dfoot">Fi is an AI agent and can make mistakes. Chats are saved so a person can follow up.</p></div>
<button class="launch" id="launch" type="button" aria-label="Chat with Fi" aria-expanded="false"><span class="vis"><svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="6" y="0" width="2" height="1" fill="#A6E25A"/><rect x="5" y="1" width="4" height="1" fill="#A6E25A"/><rect x="4" y="2" width="6" height="1" fill="#A6E25A"/><rect x="7" y="3" width="1" height="1" fill="#5DAA2E"/><rect x="3" y="4" width="10" height="1" fill="#2E7A1C"/><rect x="2" y="5" width="1" height="1" fill="#2E7A1C"/><rect x="3" y="5" width="10" height="1" fill="#FFFFFF"/><rect x="13" y="5" width="1" height="1" fill="#2E7A1C"/><rect x="1" y="6" width="1" height="1" fill="#2E7A1C"/><rect x="2" y="6" width="2" height="1" fill="#FFFFFF"/><rect x="4" y="6" width="8" height="1" fill="#061A12"/><rect x="12" y="6" width="2" height="1" fill="#FFFFFF"/><rect x="14" y="6" width="1" height="1" fill="#2E7A1C"/><rect x="1" y="7" width="1" height="1" fill="#2E7A1C"/><rect x="2" y="7" width="1" height="1" fill="#FFFFFF"/><rect x="3" y="7" width="10" height="1" fill="#061A12"/><rect x="13" y="7" width="1" height="1" fill="#FFFFFF"/><rect x="14" y="7" width="1" height="1" fill="#2E7A1C"/><rect x="0" y="8" width="1" height="1" fill="#A6E25A"/><rect x="1" y="8" width="1" height="1" fill="#2E7A1C"/><rect x="2" y="8" width="1" height="1" fill="#FFFFFF"/><rect x="3" y="8" width="10" height="1" fill="#061A12"/><rect x="13" y="8" width="1" height="1" fill="#FFFFFF"/><rect x="14" y="8" width="1" height="1" fill="#2E7A1C"/><rect x="15" y="8" width="1" height="1" fill="#A6E25A"/><rect x="0" y="9" width="1" height="1" fill="#A6E25A"/><rect x="1" y="9" width="1" height="1" fill="#2E7A1C"/><rect x="2" y="9" width="1" height="1" fill="#FFFFFF"/><rect x="3" y="9" width="10" height="1" fill="#061A12"/><rect x="13" y="9" width="1" height="1" fill="#FFFFFF"/><rect x="14" y="9" width="1" height="1" fill="#2E7A1C"/><rect x="15" y="9" width="1" height="1" fill="#A6E25A"/><rect x="1" y="10" width="1" height="1" fill="#2E7A1C"/><rect x="2" y="10" width="1" height="1" fill="#FFFFFF"/><rect x="3" y="10" width="10" height="1" fill="#061A12"/><rect x="13" y="10" width="1" height="1" fill="#FFFFFF"/><rect x="14" y="10" width="1" height="1" fill="#2E7A1C"/><rect x="1" y="11" width="1" height="1" fill="#2E7A1C"/><rect x="2" y="11" width="2" height="1" fill="#FFFFFF"/><rect x="4" y="11" width="8" height="1" fill="#061A12"/><rect x="12" y="11" width="2" height="1" fill="#FFFFFF"/><rect x="14" y="11" width="1" height="1" fill="#2E7A1C"/><rect x="1" y="12" width="1" height="1" fill="#2E7A1C"/><rect x="2" y="12" width="2" height="1" fill="#CFEBC0"/><rect x="4" y="12" width="8" height="1" fill="#FFFFFF"/><rect x="12" y="12" width="2" height="1" fill="#CFEBC0"/><rect x="14" y="12" width="1" height="1" fill="#2E7A1C"/><rect x="2" y="13" width="1" height="1" fill="#2E7A1C"/><rect x="3" y="13" width="10" height="1" fill="#CFEBC0"/><rect x="13" y="13" width="1" height="1" fill="#2E7A1C"/><rect x="3" y="14" width="10" height="1" fill="#2E7A1C"/><g fill="#A6E25A"><rect x="5" y="9" width="1" height="1"/><rect x="10" y="9" width="1" height="1"/><rect x="6" y="10" width="1" height="1"/><rect x="7" y="10" width="1" height="1"/><rect x="8" y="10" width="1" height="1"/><rect x="9" y="10" width="1" height="1"/></g><g><g class="blink" fill="#A6E25A"><rect x="5" y="7" width="1" height="2"/><rect x="10" y="7" width="1" height="2"/></g></g></svg></span></button>
<a class="wa" href="https://wa.me/917976111087" aria-label="Chat on WhatsApp"><svg width="28" height="28" viewBox="0 0 24 24" fill="#fff"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3z"/></svg></a>`;

export const GLOW = `<div class="glow" id="glow" aria-hidden="true"></div>`;
