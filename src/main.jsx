import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import { useState } from 'react';

function Icon({ name, size = 20, strokeWidth = 1.8 }) {
  const paths = {
    arrow: <><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></>,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    check: <><path d="m5 12 4 4L19 6"/></>,
    chat: <><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z"/></>,
    spark: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z"/><path d="m19 14 1.1 2.9L23 18l-2.9 1.1L19 22l-1.1-2.9L15 18l2.9-1.1L19 14Z"/></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
    close: <><path d="m18 6-12 12"/><path d="m6 6 12 12"/></>,
    car: <><path d="m5 11 1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11"/><path d="M3 11h18v8H3z"/><path d="M6 19v2m12-2v2M6 14h.01M18 14h.01"/></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

function Brand({ light = false }) {
  return <a className={`brand ${light ? 'brand-light' : ''}`} href="#top" aria-label="Taxi Messages home"><span>Taxi Messages</span></a>;
}

function ChatPreview() {
  return <div className="chat-card">
    <div className="chat-head">
      <div className="chat-avatar"><Icon name="car" size={20}/></div>
      <div className="chat-person"><strong>Taxi Messages</strong><span><i className="online-dot"/> Local rides, made easy</span></div>
      <span className="secure-tag"><span/> ONLINE</span>
    </div>
    <div className="chat-body">
      <div className="chat-date">TODAY · 9:41 AM</div>
      <div className="bubble bubble-in">Hey there! Where can I pick you up today? <small>9:41</small></div>
      <div className="bubble bubble-out">Hi! 24 Oak Street, please <small>9:42 <span className="read-check">✓✓</span></small></div>
      <div className="bubble bubble-in">Got it! Where are you headed? <small>9:42</small></div>
      <div className="bubble bubble-out">The train station <small>9:42 <span className="read-check">✓✓</span></small></div>
      <div className="ride-confirm">
        <div className="ride-title"><span className="ride-icon"><Icon name="car" size={19}/></span><div><strong>Your ride is booked!</strong><small>Driver confirmed · arriving soon</small></div><span className="confirmed-check"><Icon name="check" size={14}/></span></div>
        <div className="ride-route"><div className="route-points"><b/><i/><b/></div><div><span>24 Oak Street</span><span>Hometown train station</span></div></div>
        <div className="ride-meta"><span><Icon name="clock" size={14}/> 4 min away</span><span><Icon name="pin" size={14}/> 1.8 miles</span><strong>$12.50</strong></div>
      </div>
      <div className="bubble bubble-in last-message">Your driver Alex is on the way. See you soon! <small>9:43</small></div>
    </div>
    <div className="chat-input"><span>Message Taxi Messages…</span><button aria-label="Send message"><Icon name="arrow" size={17}/></button></div>
    <div className="chat-sheen"/>
  </div>;
}

function FeatureChat({ type }) {
  const messages = {
    booking: [['in', 'Hi! I can help book your ride. Where should we pick you up?'], ['out', '24 Oak Street'], ['in', 'And where are you headed?'], ['out', 'The train station'], ['card', 'Ride confirmed · Alex is 4 minutes away']],
    tracking: [['in', 'Your driver Alex is on the way.'], ['card', 'Alex · Silver sedan · 4 min away'], ['out', 'Can I see where they are?'], ['in', 'Of course! Your ride is moving toward Oak Street. I’ll keep you updated.']],
    feedback: [['in', 'How was your ride with Alex today?'], ['out', 'Great! Alex was so helpful.'], ['in', 'Thanks for sharing that. I’ve passed your kind words along to the team. Anything else we can help with?']],
    channels: [['in', 'You can reach Taxi Messages right here, wherever you like to chat.'], ['channels', 'WhatsApp   Telegram   Website'], ['out', 'Can I switch channels and keep chatting?'], ['in', 'Absolutely. Your ride details and conversation stay together.']],
  }[type];
  return <div className={`feature-chat feature-chat-${type}`} aria-label="Chatbot conversation preview">
    <div className="feature-chat-head"><span className="feature-chat-avatar"><Icon name="car" size={17}/></span><span><strong>Taxi Messages assistant</strong><small><i/> Usually replies instantly</small></span><b>•••</b></div>
    <div className="feature-chat-body"><div className="chat-date">TODAY · 9:41 AM</div>{messages.map(([kind, message], index) => kind === 'card' ? <div className="feature-chat-card" key={index}><span className="feature-card-icon"><Icon name={type === 'tracking' ? 'pin' : 'check'} size={16}/></span><strong>{message}</strong><small>{type === 'tracking' ? 'Live ride status' : 'You’re all set'}</small></div> : kind === 'channels' ? <div className="channel-chips" key={index}>{message.split('   ').map((channel) => <span key={channel}>{channel}</span>)}</div> : <div className={`bubble bubble-${kind}`} key={index}>{message}<small>9:4{index}</small></div>)}</div>
    <div className="feature-chat-input"><span>Write a message…</span><b>↑</b></div>
  </div>;
}

const chatbotFeatures = [
  { id: 'book', label: 'BOOK A RIDE', title: <>Book a ride<br/><span>in a few messages.</span></>, description: 'Tell the bot where you are and where you’re going. It collects the details, confirms your ride, and keeps the whole booking simple.', points: ['Pickup and destination', 'Ride details confirmed in chat'], chat: 'booking' },
  { id: 'track', label: 'HELP WHEN YOU NEED IT', title: <>From booking<br/><span>to arrival.</span></>, description: 'Need to check your ride or change a detail? The assistant helps with booking questions, shares driver updates, and keeps you informed along the way.', points: ['Check your booking status', 'Get clear driver and arrival updates'], chat: 'tracking' },
  { id: 'feedback', label: 'HERE TO LISTEN', title: <>Feedback gets<br/><span>heard and handled.</span></>, description: 'The bot can collect feedback, answer common service questions, and pass an issue to the right person when you need extra help.', points: ['Share a compliment or concern', 'Get follow-up from the team'], chat: 'feedback' },
  { id: 'channels', label: 'MEET CUSTOMERS WHERE THEY ARE', title: <>One helpful bot.<br/><span>Many ways to chat.</span></>, description: 'Let customers contact you through WhatsApp, Telegram, your website, and other supported social channels, all with a consistent experience.', points: ['WhatsApp, Telegram, and web chat', 'Consistent help across supported channels'], chat: 'channels' },
];

function ChatbotFeatures() {
  return <section className="features-section" id="chatbot-features"><div className="container"><div className="features-heading"><span className="tiny-label">A HELPFUL BOT, EVERY STEP OF THE WAY</span><h2>More than a booking.<br/><span>Help from hello to home.</span></h2><p>Make every ride easier with a chatbot that can book, guide, and listen.</p></div><div className="feature-list">{chatbotFeatures.map((feature, index) => <article className={`feature-row ${index % 2 ? 'feature-row-reverse' : ''}`} id={`feature-${feature.id}`} key={feature.id}><div className="feature-copy"><span className="tiny-label"><b>{String(index + 1).padStart(2, '0')}</b>{feature.label}</span><h3>{feature.title}</h3><p>{feature.description}</p><ul>{feature.points.map((point) => <li key={point}><Icon name="check" size={14}/>{point}</li>)}</ul></div><div className="feature-visual"><div className="feature-orbit"/><FeatureChat type={feature.chat}/></div></article>)}</div></div></section>;
}

const faqItems = [
  ['How do I book a ride?', 'Send us a message with your pickup location and destination. We’ll confirm the trip details with you before the ride is booked.'],
  ['What information should I include?', 'Share where you’d like to be picked up, where you’re going, and when you need the ride. You can send the details in your own words.'],
  ['Can I book for a later time?', 'Yes. Tell us your preferred pickup time when you message, and we’ll let you know what is available.'],
  ['How much will my ride cost?', 'Your fare depends on the trip. We’ll share an estimate or confirmed fare with you before you decide to ride.'],
  ['How will I know my ride is confirmed?', 'We’ll send a confirmation with the ride details once a driver has accepted your request. A request is not confirmed until you receive that message.'],
  ['Can I track my driver?', 'When driver updates are available, we’ll share the latest status and estimated arrival time in your conversation.'],
  ['Can I change or cancel a booking?', 'Message us as soon as possible with your change or cancellation request. We’ll confirm whether it can be updated and share any applicable terms.'],
  ['Which messaging channels can I use?', 'You can reach us through supported channels such as WhatsApp, Telegram, or the website chat. Availability may vary by location.'],
  ['What if I need help during my ride?', 'Message us with your concern and ride details. Our team can help with service questions and pass issues to the right person.'],
  ['Can I share feedback after my trip?', 'Absolutely. Send us a message with your feedback, and we’ll make sure it reaches our team.'],
];

function FAQSection() {
  return <section className="faq-section" id="faqs"><div className="container faq-inner"><div className="faq-heading"><span className="tiny-label">QUICK ANSWERS, FRIENDLY HELP</span><h2>Good to know<br/><span>before you go.</span></h2><p>Here are answers to a few common questions about getting a ride with Taxi Messages.</p></div><div className="faq-list">{faqItems.map(([question, answer], index) => <details className="faq-item" key={question}><summary><span className="faq-number">{String(index + 1).padStart(2, '0')}</span><span>{question}</span><b aria-hidden="true"/></summary><p>{answer}</p></details>)}</div></div></section>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const path = window.location.pathname.replace(/\/$/, '');
  if (path === '/terms-of-use' || path === '/privacy-policy') return <PolicyPage type={path === '/terms-of-use' ? 'terms' : 'privacy'} />;
  return <div id="top" className="page-shell">
    <header className="site-header"><div className="container nav-wrap"><Brand/><nav id="primary-navigation" className={`desktop-nav ${menuOpen ? 'mobile-nav-open' : ''}`} aria-label="Main navigation"><a href="#about-us" onClick={() => setMenuOpen(false)}>About us</a><a href="#how-it-works" onClick={() => setMenuOpen(false)}>How it works</a><a href="#faqs" onClick={() => setMenuOpen(false)}>FAQs</a><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></nav><a href="#how-it-works" className="nav-cta">Get a Quote <Icon name="arrow" size={16}/></a><button className="menu-button" type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen((open) => !open)}><Icon name={menuOpen ? 'close' : 'menu'}/></button></div></header>
    <main>
      <section className="hero container">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-icon"><Icon name="spark" size={15}/></span> YOUR TOWN, ONE MESSAGE AWAY</div>
          <h1>Your ride home<br/>starts with <span>a hello.</span></h1>
          <p className="hero-description">Meet the friendliest way to book a local taxi. Just send a message, tell us where you’re going, and we’ll take it from there.</p>
          <div className="hero-actions"><a className="button-primary" href="#how-it-works">Get a Quote <Icon name="arrow" size={17}/></a><a className="button-secondary" href="#how-it-works"><span className="play-icon">▶</span> See how it works</a></div>
          <div className="social-proof"><div className="avatar-stack"><span className="person person-one">J</span><span className="person person-two">M</span><span className="person person-three">A</span><span className="person person-four">S</span></div><div><div className="stars">★★★★★ <b>4.9/5</b></div><span className="proof-copy">Loved by your neighbors</span></div></div>
          <div className="hero-trust"><span><i><Icon name="check" size={12}/></i> Local drivers</span><span><i><Icon name="check" size={12}/></i> No app needed</span><span><i><Icon name="check" size={12}/></i> Here when you need us</span></div>
        </div>
        <div className="hero-visual"><div className="visual-glow"/><div className="decor decor-spark"><Icon name="spark" size={23}/></div><div className="decor decor-pin"><Icon name="pin" size={21}/></div><div className="chat-backdrop"/><ChatPreview/><div className="floating-pill pill-pickup"><span className="pill-icon"><Icon name="pin" size={16}/></span><span><small>PICKUP</small><strong>Right around the corner</strong></span></div><div className="floating-pill pill-rating"><span className="rating-star">★</span><span><strong>5.0</strong><small>Local drivers</small></span></div></div>
      </section>
      <section className="benefit-strip container" id="why-townride"><div className="benefit-intro"><span className="tiny-label">A BETTER RIDE, AROUND THE CORNER</span><strong>Small-town care.<br/>Big-time convenient.</strong></div><div className="benefit"><span className="benefit-icon"><Icon name="chat" size={20}/></span><div><strong>As easy as texting</strong><p>No apps, forms, or fuss.<br/>Just say where to go.</p></div></div><div className="benefit"><span className="benefit-icon"><Icon name="pin" size={20}/></span><div><strong>Know your neighbors</strong><p>Friendly local drivers<br/>who know the way.</p></div></div><div className="benefit"><span className="benefit-icon"><Icon name="clock" size={20}/></span><div><strong>Here when you need us</strong><p>Quick pickups and clear<br/>updates, every time.</p></div></div></section>
      <section className="about-section" id="about-us"><div className="container about-inner"><div className="about-stamp"><span>✳</span><strong>LOCAL<br/>BY HEART</strong><small>HERE FOR<br/>YOUR TOWN</small></div><div className="about-copy"><span className="tiny-label">A LITTLE ABOUT US</span><h2>Good rides.<br/><span>Good neighbors.</span></h2><p>Taxi Messages is here to make getting around feel easy again. We bring neighbors and trusted local drivers together, with a friendly message and a real person ready to help.</p><p>Whether it’s a quick trip across town or a ride to an appointment, we believe the journey should feel as welcoming as the place you call home.</p><a className="text-link" href="#contact">Talk with our team <Icon name="arrow" size={16}/></a></div><div className="about-facts"><div><strong>People first</strong><span>Thoughtful help at every step.</span></div><div><strong>Rooted right here</strong><span>Local knowledge makes the difference.</span></div><div><strong>Simple by design</strong><span>A better ride starts with a hello.</span></div></div></div></section>
      <ChatbotFeatures/>
      <section id="how-it-works" className="how-section"><div className="container how-inner"><div><span className="tiny-label">THREE LITTLE STEPS</span><h2>From “hello”<br/>to <span>on your way.</span></h2></div><div className="steps"><article className="step"><span>01</span><h3>Send us a message</h3><p>Text our friendly chatbot when you’re ready to go.</p></article><article className="step"><span>02</span><h3>Tell us where to</h3><p>Share your pickup and destination in your own words.</p></article><article className="step"><span>03</span><h3>We’ll get you there</h3><p>Your local driver is confirmed. Sit back and enjoy the ride.</p></article></div></div></section>
      <FAQSection />
      <section className="cta-band"><div className="container cta-inner"><div><span className="tiny-label">YOUR NEXT RIDE IS A MESSAGE AWAY</span><h2>Ready to go somewhere?</h2><p>We’ll help you get there, one friendly message at a time.</p></div><a className="cta-band-button" href="#contact">Get a Quote <Icon name="arrow" size={17}/></a><span className="cta-orbit orbit-one"/><span className="cta-orbit orbit-two"/><span className="cta-orbit orbit-three"/></div></section>
      <ContactSection />
    </main>
    <footer id="footer" className="site-footer"><div className="container footer-main"><div><Brand/><p>A little hometown help<br/>for wherever you’re headed.</p></div><div className="footer-note"><span className="footer-heart">✳</span><span>Made for the roads<br/>we call home.</span></div><a className="footer-cta" href="#contact">Contact us <span><Icon name="arrow" size={16}/></span></a></div><div className="container footer-bottom"><span>© 2026 Taxi Messages. Made with care, right here at home.</span><div><a href="/privacy-policy">Privacy policy</a><a href="/terms-of-use">Terms of use</a><a href="#contact">Contact</a></div></div></footer>
  </div>;
}

function ContactSection() {
  const [sent, setSent] = useState(false);
  return <section className="contact-section" id="contact"><div className="container contact-inner"><div className="contact-copy"><span className="tiny-label">WE’RE HERE TO HELP</span><h2>Let’s talk<br/><span>about your ride.</span></h2><p>Questions about a booking, our service, or getting around town? Send us a note and our team will get back to you.</p><div className="contact-note"><span><Icon name="chat" size={18}/></span><div><strong>A real person is here</strong><small>We’ll follow up using the email you provide.</small></div></div></div><form className="contact-form" onSubmit={e=>{e.preventDefault();setSent(true)}}><div className="contact-fields"><label>Your name<input name="name" autoComplete="name" placeholder="Your name" required/></label><label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required/></label></div><label>How can we help?<textarea name="message" rows="5" placeholder="Tell us a little about what you need…" required/></label><button type="submit">Send message <Icon name="arrow" size={16}/></button>{sent&&<p className="form-status" role="status">Thanks for reaching out. Your message is ready, but this demo form needs a connected inbox to deliver it.</p>}<small>By sending this form, you agree that we may use your details to respond to your request. See our <a href="/privacy-policy">Privacy Policy</a>.</small></form></div></section>;
}

function PolicyPage({ type }) {
  const terms = type === 'terms';
  return <div className="page-shell policy-page"><header className="site-header"><div className="container nav-wrap"><Brand/><a className="footer-cta" href="/">Back to home <Icon name="arrow" size={16}/></a></div></header><main className="container policy-content"><span className="tiny-label">TAXI MESSAGES · {terms?'SERVICE TERMS':'YOUR INFORMATION'}</span><h1>{terms?'Terms of Use':'Privacy Policy'}</h1><p className="policy-updated">Last updated: December 4, 2026</p>{terms?<><p>These Terms of Use explain the basic rules for using the Taxi Messages website and contacting us about local rides. By using this website, you agree to these terms. If you do not agree, please do not use the site.</p><h2>About our service</h2><p>Taxi Messages helps riders contact a local transportation service and request ride information through messaging and other channels. A ride request is not a confirmed booking until we or a participating provider explicitly confirm it. Availability, pickup times, fares, routes, and vehicle details can vary and should be confirmed before travel.</p><h2>Using this site</h2><p>Use the site lawfully and provide accurate information when requesting help. Do not interfere with the site, attempt unauthorized access, or use it to send harmful, deceptive, or unlawful content. You are responsible for the contact details and trip information you submit.</p><h2>Bookings, fares, and cancellations</h2><p>Any fare estimate or arrival time is informational unless expressly confirmed. The applicable provider will communicate the final fare, payment methods, cancellation terms, and ride details when confirming a booking. Please contact us promptly if you need to change or cancel a request.</p><h2>Third-party services</h2><p>Messaging platforms, payment services, and transportation providers may have their own terms and privacy practices. We do not control those services. Your use of them is subject to their applicable terms.</p><h2>Website content and availability</h2><p>We aim to keep this site useful and available, but its content may change and interruptions may occur. Content is provided for general information and does not guarantee that a particular ride or feature will be available.</p><h2>Responsibility and contact</h2><p>To the extent permitted by applicable law, Taxi Messages is not responsible for indirect losses arising from use of this informational website. Nothing in these terms limits rights or remedies that cannot legally be limited. We may update these terms by publishing a revised version here. Questions? <a href="/#contact">Contact us</a>.</p></>:<><p>This Privacy Policy describes how Taxi Messages handles information when you visit this website or contact us. We use information to respond to requests and help coordinate rides. The details of a particular ride may also be handled by the transportation provider or messaging service involved.</p><h2>Information you provide</h2><p>When you send a contact request or ride inquiry, you may provide your name, email address, phone number, pickup and destination details, preferred travel time, and message contents. Please share only information needed to help with your request.</p><h2>Information collected through the site</h2><p>Our hosting and security systems may process basic technical data such as browser and device information, approximate network address, and pages requested to operate, protect, and troubleshoot the site. This site does not currently describe or promise any particular analytics or advertising tracking.</p><h2>How we use information</h2><p>We use submitted details to answer you, handle ride inquiries, coordinate requested service, maintain safety and service records, and meet applicable legal obligations. We do not sell personal information. We share relevant details with a transportation provider or service partner only as needed to respond to your request or operate the service.</p><h2>Service providers and retention</h2><p>Website hosting, communications, and ride partners may process information on our behalf or as separate service providers. We keep information for as long as reasonably needed for the purpose it was collected, then delete or de-identify it when practical, unless a longer period is required by law or needed to resolve a request or dispute.</p><h2>Your choices and security</h2><p>You can contact us to ask about, correct, or request deletion of information you submitted, subject to applicable legal requirements. We use reasonable safeguards, though no online transmission or storage system can be guaranteed completely secure.</p><h2>Children and policy changes</h2><p>This site is intended for a general audience and is not designed to collect personal information from children without appropriate permission. We may update this policy by posting a revised version here. Questions or privacy requests? <a href="/#contact">Contact us</a>.</p></>}</main><footer className="site-footer"><div className="container footer-bottom"><span>© 2026 Taxi Messages</span><div><a href="/privacy-policy">Privacy policy</a><a href="/terms-of-use">Terms of use</a><a href="/#contact">Contact</a></div></div></footer></div>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
