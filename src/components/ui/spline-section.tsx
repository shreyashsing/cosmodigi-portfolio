import { useEffect, useRef } from 'react';
import { SplineScene } from '@/components/ui/splite';
import { Spotlight } from '@/components/ui/spotlight';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PANELS = [
  {
    eyebrow: 'AI AUTOMATION',
    title: 'Meet Aria',
    titleAccent: 'Your AI Receptionist',
    body: 'We built an intelligent voice & chat agent that handles inbound calls, books appointments, answers FAQs, and escalates complex queries — 24 hours a day, 7 days a week. No hold music. No missed leads.',
    tag: null,
  },
  {
    eyebrow: 'CLIENT — 01',
    title: 'SpiceDelight',
    titleAccent: 'Restaurant Chain',
    body: 'SpiceDelight deployed Aria across 4 locations. The agent now handles 300+ daily reservation calls autonomously, reduced no-shows by 34%, and freed their front-of-house staff to focus on in-person guests.',
    tag: { label: 'Reservations', metric: '300+ calls / day', metricLabel: 'handled autonomously' },
  },
  {
    eyebrow: 'CLIENT — 02',
    title: "Julio's",
    titleAccent: 'Fine Dining',
    body: "Julio's white-glove clientele demanded a seamless booking experience. Aria was trained on their menu, private events offering, and brand voice — guests can't tell the difference from a human concierge.",
    tag: { label: 'Guest satisfaction', metric: '4.9 / 5', metricLabel: 'average post-call rating' },
  },
  {
    eyebrow: 'READY TO AUTOMATE?',
    title: 'Deploy Aria',
    titleAccent: 'in your business',
    body: `From hospitality to healthcare, Aria adapts to your brand, your workflows, and your customers. Let's build your AI receptionist.`,
    cta: true,
  },
];

export default function SplineSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const panelsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const sticky = stickyRef.current;
    const panelsWrap = panelsRef.current;
    if (!section || !sticky || !panelsWrap) return;

    const panels = gsap.utils.toArray<HTMLElement>('.ai-panel');
    const totalPanels = panels.length;

    // Start all panels invisible except the first
    gsap.set(panels, { opacity: 0, y: 60 });
    gsap.set(panels[0], { opacity: 1, y: 0 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.8,
        pin: sticky,
        pinSpacing: false,
      },
    });

    panels.forEach((panel, i) => {
      if (i === 0) return;
      const prev = panels[i - 1];
      // Outgoing: slide up + fade
      tl.to(prev, { opacity: 0, y: -50, duration: 0.3, ease: 'power2.in' }, i - 1);
      // Incoming: slide in from below + fade
      tl.fromTo(panel, { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, i - 1 + 0.15);
    });

    // Add a small hold at end
    tl.to({}, { duration: 0.5 }, totalPanels - 1);

    return () => { tl.kill(); ScrollTrigger.getAll().forEach(st => st.kill()); };
  }, []);

  return (
    <div className="ai-section" ref={sectionRef} id="ai">
      {/* Sticky viewport — robot + scrolling copy */}
      <div className="ai-sticky" ref={stickyRef}>
        <Spotlight className="-top-40 -left-20 opacity-50" fill="rgba(255,255,255,0.32)" />

        {/* Left: scrolling panels */}
        <div className="ai-left">
          <div className="ai-panels-wrap" ref={panelsRef}>
            {PANELS.map((p, i) => (
              <div key={i} className="ai-panel">
                <span className="ai-panel__eyebrow">{p.eyebrow}</span>
                <h2 className="ai-panel__title">
                  {p.title}<br />
                  <span className="ai-panel__title--accent">{p.titleAccent}</span>
                </h2>
                <p className="ai-panel__body">{p.body}</p>

                {p.tag && (
                  <div className="ai-panel__metric">
                    <span className="ai-panel__metric-num">{p.tag.metric}</span>
                    <span className="ai-panel__metric-label">{p.tag.metricLabel}</span>
                  </div>
                )}

                {p.cta && (
                  <a href="#contact" className="spline-section__cta" style={{ marginTop: '2rem' }}>
                    Talk to us <span>↗</span>
                  </a>
                )}
              </div>
            ))}
          </div>

          {/* Client logos */}
          <div className="ai-clients">
            <span className="ai-clients__label">TRUSTED BY</span>
            <div className="ai-clients__list">
              <span className="ai-clients__name">SpiceDelight</span>
              <span className="ai-clients__sep">·</span>
              <span className="ai-clients__name">Julio's</span>
            </div>
          </div>
        </div>

        {/* Right: robot — stays fixed */}
        <div className="ai-right">
          <div className="ai-scene">
            <SplineScene
              scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
              className="w-full h-full"
            />
          </div>
          {/* Ambient glow under robot */}
          <div className="ai-glow" />
        </div>
      </div>
    </div>
  );
}

