import React from 'react';
import SectionHeading from './components/SectionHeading';

const navItems = [
  ['Overview', 'overview'],
  ['Architecture', 'architecture'],
  ['Features', 'features'],
  ['Hardware', 'hardware'],
  ['Stack', 'stack'],
  ['Demo', 'demo'],
  ['Screenshots', 'screenshots'],
  ['Process', 'process'],
  ['Contact', 'contact'],
];

const features = [
  {
    title: 'Intrusion Detection',
    description: 'PIR-based motion sensing detects suspicious activity and triggers an immediate alert.',
    icon: MotionIcon,
  },
  {
    title: 'Fire Detection',
    description: 'Flame sensor input helps identify fire risk early and support faster response.',
    icon: FlameIcon,
  },
  {
    title: 'Real-time Alerts',
    description: 'Alerts are pushed through the backend so the dashboard can reflect live status changes.',
    icon: AlertIcon,
  },
  {
    title: 'Admin Dashboard',
    description: 'A central interface lets the admin monitor events, devices, and system health.',
    icon: DashboardIcon,
  },
  {
    title: 'User Management',
    description: 'Role-based access supports different users, profiles, and operational control.',
    icon: UsersIcon,
  },
  {
    title: 'Email Alerts',
    description: 'Optional notification flow can notify stakeholders when an event is detected.',
    icon: MailIcon,
  },
  {
    title: 'Live System Status',
    description: 'The current system state is visible in the dashboard for quick inspection.',
    icon: StatusIcon,
  },
];

const architecture = [
  {
    title: 'ESP32 Sensors',
    detail: 'PIR + Flame',
    description: 'Collects physical-world signals from motion and fire sensors.',
  },
  {
    title: 'WiFi',
    detail: 'Wireless transfer',
    description: 'Sends event data from the hardware to the cloud backend over HTTP.',
  },
  {
    title: 'Backend API',
    detail: 'Node.js + Express on Vercel',
    description: 'Processes sensor data, validates payloads, and handles alert logic.',
  },
  {
    title: 'Database',
    detail: 'MongoDB',
    description: 'Stores users, alerts, events, and operational records.',
  },
  {
    title: 'Frontend Dashboard',
    detail: 'React',
    description: 'Displays live events, admin controls, and system activity.',
  },
];

const stack = [
  {
    group: 'Frontend',
    items: ['React', 'Tailwind CSS'],
  },
  {
    group: 'Backend',
    items: ['Node.js', 'Express.js'],
  },
  {
    group: 'Database',
    items: ['MongoDB'],
  },
  {
    group: 'Deployment',
    items: ['Vercel (backend + frontend)', 'Netlify (showcase site)'],
  },
  {
    group: 'Hardware',
    items: ['ESP32'],
  },
];

const screenshots = [
  'Login Page',
  'Dashboard',
  'Admin Panel',
  'Alerts',
];

const steps = [
  'Sensor detects motion/fire',
  'ESP32 sends data via HTTP',
  'Backend processes alert',
  'Stored in database',
  'Dashboard updates in real-time',
  'User takes action',
];

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main>
        <Hero />

        <section id="overview" className="section-shell py-20 sm:py-24">
          <SectionHeading
            eyebrow="Project overview"
            title="A practical security system built to protect homes and respond faster"
            description="This project solves the gap between physical sensing and immediate visibility. It combines an ESP32, sensors, an API layer, and a responsive dashboard so homeowners can detect intrusion or fire events, review alerts in context, and act quickly when something unusual happens."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            <InfoCard
              title="What problem it solves"
              description="Traditional alarms can be noisy but disconnected. This system connects detection, storage, and monitoring in one flow so events are visible anywhere."
            />
            <InfoCard
              title="Why it matters"
              description="Early awareness is critical for safety. A connected dashboard and alert workflow improves response time and makes the system easier to manage."
            />
            <InfoCard
              title="Real-world use"
              description="Useful for homes, small apartments, shared spaces, and any setup that needs intrusion alerts, fire warnings, and a live view of system status."
            />
          </div>
        </section>

        <section id="architecture" className="section-shell py-20 sm:py-24">
          <SectionHeading
            eyebrow="System architecture"
            title="A simple end-to-end flow from sensor to dashboard"
            description="The architecture keeps the hardware lightweight while letting the web stack handle persistence, alert processing, and visibility."
          />
          <div className="mt-10 grid gap-4 lg:grid-cols-5">
            {architecture.map((item, index) => (
              <React.Fragment key={item.title}>
                <ArchitectureCard {...item} />
                {index < architecture.length - 1 ? <ArrowConnector /> : null}
              </React.Fragment>
            ))}
          </div>
        </section>

        <section id="features" className="section-shell py-20 sm:py-24">
          <SectionHeading
            eyebrow="Features"
            title="Core capabilities designed for monitoring and response"
            description="The feature set focuses on the essentials: detection, alerting, visibility, and control."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {features.map((feature) => (
              <FeatureCard key={feature.title} {...feature} />
            ))}
          </div>
        </section>

        <section id="hardware" className="section-shell py-20 sm:py-24">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
            <div>
              <SectionHeading
                eyebrow="Hardware"
                title="The hardware layer translates the physical environment into actionable events"
                description="ESP32 is the control board at the center of the system. It reads the sensors, issues local warnings, and sends events to the backend so the web app can react in real time."
              />
              <div className="mt-8 space-y-4">
                <HardwarePoint title="ESP32" text="The microcontroller manages sensor input and WiFi communication while keeping the device compact and affordable." />
                <HardwarePoint title="PIR sensor" text="Detects motion by measuring changes in infrared radiation, which is useful for intrusion detection." />
                <HardwarePoint title="Flame sensor" text="Observes infrared patterns associated with flame presence to support fire detection." />
                <HardwarePoint title="Buzzer + LED" text="Provides local visual and audible feedback so nearby users can react immediately." />
              </div>
            </div>
            <div className="card-surface p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">How detection works</p>
              <div className="mt-6 space-y-4 text-slate-600">
                <p>
                  When the PIR sensor detects motion or the flame sensor observes abnormal heat or light patterns, the ESP32 immediately marks the event and can activate the buzzer or LED.
                </p>
                <p>
                  The device then sends a structured HTTP request to the backend. That data can be logged, stored, and surfaced in the dashboard so the user sees both the current state and the event history.
                </p>
                <p>
                  This keeps the physical alarm and the web monitoring experience connected, which is the main advantage of the project.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="stack" className="section-shell py-20 sm:py-24">
          <SectionHeading
            eyebrow="Software stack"
            title="A full-stack structure that is easy to deploy and maintain"
            description="The stack combines a modern React interface with a Node/Express backend and MongoDB persistence, while deployment keeps the app simple to share."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {stack.map((entry) => (
              <StackCard key={entry.group} {...entry} />
            ))}
          </div>
        </section>

        <section id="demo" className="section-shell py-20 sm:py-24">
          <SectionHeading
            eyebrow="Working demo"
            title="Watch full working demo (hardware + software integration)"
            description="The placeholder below is ready for an embedded video when the final demo link is available."
          />
          <div className="mt-10 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft">
            <div className="aspect-video bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.18),_transparent_36%),linear-gradient(135deg,_#ffffff,_#f8fafc)] p-6 sm:p-10">
              <div className="flex h-full items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white/70 text-center">
                <div className="max-w-xl px-6">
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg shadow-blue-600/20">
                    <PlayIcon />
                  </div>
                  <p className="mt-6 text-xl font-semibold text-slate-900">Embedded video placeholder</p>
                  <p className="mt-3 text-slate-600">Replace this block with your Google Drive or YouTube embed when the final demo asset is ready.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="screenshots" className="section-shell py-20 sm:py-24">
          <SectionHeading
            eyebrow="Screenshots"
            title="Key UI moments from the project"
            description="These placeholders are prepared for the login page, dashboard, admin panel, and alerts views."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {screenshots.map((item) => (
              <ScreenshotCard key={item} label={item} />
            ))}
          </div>
        </section>

        <section id="process" className="section-shell py-20 sm:py-24">
          <SectionHeading
            eyebrow="How it works"
            title="A straightforward signal path from detection to action"
            description="Each step keeps the workflow understandable for both technical reviewers and non-technical stakeholders."
          />
          <div className="mt-10 grid gap-4 lg:grid-cols-6">
            {steps.map((step, index) => (
              <React.Fragment key={step}>
                <StepCard index={index + 1} text={step} />
                {index < steps.length - 1 ? <StepArrow /> : null}
              </React.Fragment>
            ))}
          </div>
        </section>

        <section id="contact" className="section-shell py-20 sm:py-24">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-stretch">
            <div className="card-surface p-8 sm:p-10">
              <SectionHeading
                eyebrow="Contact / author"
                title="Built for a full-stack developer working across MERN and IoT"
                description="Use this section to present your identity and direct viewers to the code and professional profiles."
              />
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <ProfileBlock label="Name" value="Your Name" />
                <ProfileBlock label="Role" value="Full Stack Developer (MERN + IoT)" />
                <ProfileBlock label="GitHub" value="github.com/your-username" href="https://github.com/your-username" />
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <ProfileBlock label="LinkedIn" value="linkedin.com/in/your-profile" href="https://www.linkedin.com/in/your-profile" />
                <ProfileBlock label="Project link" value="Live Project" href="https://iot-project-11.vercel.app/login" />
              </div>
            </div>
            <aside className="card-surface bg-slate-900 p-8 text-white sm:p-10">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-200">Summary</p>
              <p className="mt-4 text-2xl font-semibold tracking-tight">Smart Home Security Monitoring System</p>
              <p className="mt-4 leading-7 text-slate-300">
                A professional portfolio page for an IoT security project that combines ESP32 hardware, event-driven backend logic, and a responsive React dashboard.
              </p>
              <div className="mt-8 space-y-3 text-sm text-slate-300">
                <p>Live monitoring</p>
                <p>Intrusion and fire detection</p>
                <p>Clean web dashboard for alerts and status</p>
              </div>
            </aside>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur">
      <div className="section-shell flex flex-col gap-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <a href="#top" className="text-sm font-semibold tracking-wide text-slate-900">
          Smart Home Security Monitoring System
        </a>
        <nav className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-slate-600">
          {navItems.map(([label, id]) => (
            <a key={id} href={`#${id}`} className="transition-colors hover:text-slate-900">
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-slate-200 bg-hero-gradient">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute left-[-6rem] top-16 h-72 w-72 rounded-full bg-blue-200/40 blur-3xl" />
        <div className="absolute right-[-4rem] top-28 h-80 w-80 rounded-full bg-emerald-200/40 blur-3xl" />
        <div className="absolute bottom-[-6rem] left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-white/70 blur-3xl" />
      </div>

      <div className="section-shell relative grid gap-12 py-20 sm:py-24 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div className="fade-in">
          <span className="inline-flex items-center rounded-full border border-blue-200 bg-white px-4 py-2 text-sm font-medium text-blue-700 shadow-sm">
            IoT + Web App Portfolio Showcase
          </span>
          <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Smart Home Security Monitoring System
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
            Real-time IoT-based security system with intrusion and fire detection.
          </p>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600">
            This project combines ESP32 hardware with a MERN-style web application to turn physical sensor events into live dashboard insights and fast user action.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="https://iot-project-11.vercel.app/login"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/10 transition-transform hover:-translate-y-0.5"
            >
              Live Project
            </a>
            <a
              href="#demo"
              className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 shadow-sm transition-transform hover:-translate-y-0.5"
            >
              Watch Demo
            </a>
          </div>
        </div>

        <div className="fade-in lg:justify-self-end">
          <div className="card-surface relative p-6 sm:p-8">
            <div className="absolute right-5 top-5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
              Live status enabled
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <MiniStat title="Intrusion" value="PIR sensor" />
              <MiniStat title="Fire" value="Flame sensor" />
            </div>
            <div className="mt-4 rounded-3xl border border-slate-200 bg-slate-50 p-5">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">System flow</p>
              <div className="mt-4 space-y-3 text-sm text-slate-700">
                <FlowLine label="ESP32 sensors" value="Motion + flame data" />
                <FlowLine label="WiFi" value="HTTP transfer" />
                <FlowLine label="Backend API" value="Node.js + Express" />
                <FlowLine label="Database" value="MongoDB" />
                <FlowLine label="Dashboard" value="React UI" />
              </div>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              <StatusChip>Alerts</StatusChip>
              <StatusChip>Users</StatusChip>
              <StatusChip>Events</StatusChip>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoCard({ title, description }) {
  return (
    <article className="card-surface p-6">
      <h3 className="text-xl font-semibold text-slate-900">{title}</h3>
      <p className="mt-3 leading-7 text-slate-600">{description}</p>
    </article>
  );
}

function ArchitectureCard({ title, detail, description }) {
  return (
    <article className="card-surface p-6 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">{detail}</p>
      <h3 className="mt-4 text-xl font-semibold text-slate-900">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
    </article>
  );
}

function ArrowConnector() {
  return (
    <div className="flex items-center justify-center lg:py-10">
      <div className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-400 shadow-sm">
        <span className="hidden lg:block">→</span>
        <span className="lg:hidden">↓</span>
      </div>
    </div>
  );
}

function FeatureCard({ title, description, icon: Icon }) {
  return (
    <article className="card-surface p-6 transition-transform hover:-translate-y-1">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
        <Icon />
      </div>
      <h3 className="mt-5 text-xl font-semibold text-slate-900">{title}</h3>
      <p className="mt-3 leading-7 text-slate-600">{description}</p>
    </article>
  );
}

function HardwarePoint({ title, text }) {
  return (
    <div className="card-surface p-5">
      <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
      <p className="mt-2 leading-7 text-slate-600">{text}</p>
    </div>
  );
}

function StackCard({ group, items }) {
  return (
    <article className="card-surface p-6">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">{group}</p>
      <div className="mt-4 flex flex-wrap gap-3">
        {items.map((item) => (
          <span key={item} className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700">
            {item}
          </span>
        ))}
      </div>
    </article>
  );
}

function ScreenshotCard({ label }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft">
      <div className="flex aspect-[4/5] items-center justify-center bg-[linear-gradient(135deg,_#f8fafc,_#e2e8f0)] p-5">
        <div className="w-full rounded-2xl border border-dashed border-slate-300 bg-white/80 p-5 text-center">
          <div className="mx-auto h-10 w-10 rounded-full bg-slate-900/90" />
          <p className="mt-4 text-lg font-semibold text-slate-900">{label}</p>
          <p className="mt-2 text-sm text-slate-500">Placeholder screenshot</p>
        </div>
      </div>
    </div>
  );
}

function StepCard({ index, text }) {
  return (
    <article className="card-surface flex min-h-28 flex-col justify-between p-6 lg:col-span-1">
      <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-sm font-semibold text-white">
        {index}
      </div>
      <p className="mt-4 text-base font-medium leading-7 text-slate-700">{text}</p>
    </article>
  );
}

function StepArrow() {
  return (
    <div className="flex items-center justify-center text-slate-300 lg:pt-14">
      <span className="hidden lg:block text-2xl">→</span>
      <span className="lg:hidden text-2xl">↓</span>
    </div>
  );
}

function ProfileBlock({ label, value, href }) {
  const content = (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 transition-colors hover:bg-slate-100">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">{label}</p>
      <p className="mt-2 break-words text-sm font-medium text-slate-900">{value}</p>
    </div>
  );

  if (!href) return content;

  return (
    <a href={href} target="_blank" rel="noreferrer" className="block">
      {content}
    </a>
  );
}

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="section-shell flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-500">Smart Home Security Monitoring System</p>
        <p className="text-sm text-slate-500">Built with React, Tailwind CSS, and a clean light-theme portfolio layout.</p>
      </div>
    </footer>
  );
}

function MiniStat({ title, value }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">{title}</p>
      <p className="mt-2 text-lg font-semibold text-slate-900">{value}</p>
    </div>
  );
}

function FlowLine({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-4 py-3">
      <span className="font-medium text-slate-900">{label}</span>
      <span className="text-slate-500">{value}</span>
    </div>
  );
}

function StatusChip({ children }) {
  return (
    <div className="rounded-full border border-slate-200 bg-white px-4 py-3 text-center text-sm font-medium text-slate-700">
      {children}
    </div>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-8 w-8 translate-x-0.5">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

function MotionIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6" aria-hidden="true">
      <path d="M4 12h4l2-4 4 8 2-4h4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function FlameIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6" aria-hidden="true">
      <path d="M12 3s4 4 4 8-2 3-2 5 1 5-2 5-4-2-4-6 4-5 4-12z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function AlertIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6" aria-hidden="true">
      <path d="M12 9v4" strokeLinecap="round" />
      <path d="M12 17h.01" strokeLinecap="round" />
      <path d="M10.3 4.3 2.7 18a2 2 0 0 0 1.7 3h15.2a2 2 0 0 0 1.7-3L13.7 4.3a2 2 0 0 0-3.4 0z" strokeLinejoin="round" />
    </svg>
  );
}

function DashboardIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6" aria-hidden="true">
      <path d="M4 5h16v14H4z" strokeLinejoin="round" />
      <path d="M8 9h8M8 13h5" strokeLinecap="round" />
    </svg>
  );
}

function UsersIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6" aria-hidden="true">
      <path d="M17 20v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9.5 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" strokeLinejoin="round" />
      <path d="M18 11a2.5 2.5 0 1 0 0-5" strokeLinecap="round" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6" aria-hidden="true">
      <path d="M4 6h16v12H4z" strokeLinejoin="round" />
      <path d="m4 8 8 6 8-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function StatusIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6" aria-hidden="true">
      <path d="M4 12h4l2-6 4 12 2-6h4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default App;
