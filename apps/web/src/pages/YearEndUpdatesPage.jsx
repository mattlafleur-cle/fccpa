import React from 'react';
import { Helmet } from 'react-helmet';
import { CalendarDays, CheckCircle2, FileText } from 'lucide-react';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import FooterCTA from '../components/FooterCTA.jsx';
import { yearEndUpdates as c } from '@/content/yearEndUpdates.js';

const TITLE = `Year End Updates ${c.taxYear} | Forest City CPA`;
const DESC = `Tax and year-end planning reminders from Forest City CPA before the ${c.taxYear} tax year closes.`;
const URL = 'https://forestcity.pro/cpa/year-end-updates';
const IMG = 'https://forestcity.pro/images/cleveland-skyline-dusk.jpg';

const YearEndUpdatesPage = () => (
  <>
    <Helmet>
      <title>Year End Updates 2026 | Forest City CPA</title>
      <meta name="description" content="Tax and year-end planning reminders from Forest City CPA before the 2026 tax year closes." />
      <link rel="canonical" href={URL} />
      <meta property="og:title" content={TITLE} />
      <meta property="og:description" content={DESC} />
      <meta property="og:url" content={URL} />
      <meta property="og:type" content="article" />
      <meta property="og:image" content={IMG} />
      <meta property="og:site_name" content="Forest City" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={TITLE} />
      <meta name="twitter:description" content={DESC} />
      <meta name="twitter:image" content={IMG} />
    </Helmet>

    <Header transparent={true} />

    {/* Hero */}
    <section className="relative overflow-hidden pt-28 bg-[#0F1820]">
      <img src="/images/cleveland-skyline-dusk.webp" alt="" className="absolute inset-0 w-full h-full object-cover opacity-35" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0F1820]/70 to-[#0F1820]" />
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 text-center">
        <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full mb-6 border border-white/20">
          <FileText className="w-4 h-4 text-[#F2D09F]" />
          <span className="text-white text-sm font-medium tracking-wide uppercase">Forest City CPA</span>
        </div>
        <h1 className="serif-heading text-4xl md:text-5xl lg:text-6xl text-white mb-4 leading-tight">Year End Updates {c.taxYear}</h1>
        <p className="text-lg md:text-xl text-white/85 max-w-2xl mx-auto mb-5 font-light">
          Tax and year-end planning reminders before the {c.taxYear} tax year closes.
        </p>
        <p className="text-sm text-white/70">Matt LaFleur, CPA | Forest City CPA | Last updated {c.lastUpdated}</p>
      </div>
    </section>

    <main className="bg-[#F9F6F0]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-14">
        <p className="text-lg text-[#0F1820]/80 leading-relaxed">{c.intro}</p>

        {/* Key dates */}
        {c.keyDates.length > 0 && (
          <section>
            <h2 className="serif-heading text-2xl md:text-3xl text-[#0F1820] mb-5 flex items-center gap-3">
              <CalendarDays className="w-6 h-6 text-[#477956]" /> Key dates
            </h2>
            <ul className="bg-white rounded-xl border border-black/10 divide-y divide-black/5">
              {c.keyDates.map((d, i) => (
                <li key={i} className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6 px-5 py-4">
                  <span className="sm:w-40 shrink-0 text-sm font-semibold text-[#477956]">{d.date}</span>
                  <span className="text-[#0F1820]">{d.item}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Topic sections */}
        {c.sections.map((s, i) => (
          <section key={i}>
            {s.audience && (
              <span className="inline-block text-xs font-semibold tracking-[0.14em] uppercase text-[#477956] mb-2">{s.audience}</span>
            )}
            <h2 className="serif-heading text-2xl md:text-3xl text-[#0F1820] mb-4">{s.title}</h2>
            {s.paragraphs.map((p, j) => (
              <p key={j} className="text-[#0F1820]/80 leading-relaxed mb-4">{p}</p>
            ))}
            {s.bullets && s.bullets.length > 0 && (
              <ul className="space-y-2">
                {s.bullets.map((b, j) => (
                  <li key={j} className="flex items-start gap-3 text-[#0F1820]/85">
                    <CheckCircle2 className="w-5 h-5 text-[#477956] shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}

        {/* Checklist */}
        {c.checklist.length > 0 && (
          <section className="bg-white rounded-xl border border-black/10 p-6 md:p-8">
            <h2 className="serif-heading text-2xl text-[#0F1820] mb-4">Before year end</h2>
            <ul className="space-y-2">
              {c.checklist.map((b, j) => (
                <li key={j} className="flex items-start gap-3 text-[#0F1820]/85">
                  <CheckCircle2 className="w-5 h-5 text-[#477956] shrink-0 mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <p className="text-sm text-[#0F1820]/60 leading-relaxed">
          This page provides general information, not advice for any specific situation. Tax rules change and outcomes depend on individual facts and circumstances. Talk with us before acting on anything here.
        </p>
      </div>
    </main>

    <FooterCTA description="Questions about your year-end planning? Start with a 20-minute conversation with Forest City CPA." />
    <Footer />
  </>
);

export default YearEndUpdatesPage;
