import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Maximize2,
  Minimize2,
  Sliders,
  RefreshCw,
  UploadCloud,
  Download,
  Check,
  ChevronDown,
  ArrowRight,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import miImage from '../assets/mi-img.jpeg';
import { useAuth } from '../context/AuthContext';
import { TOOLS_CONFIG, CREDIT_PACKAGES, FAQ_ITEMS } from '../utils/mockData';

const ICON_MAP = {
  Sparkles,
  Maximize2,
  Minimize2,
  Sliders,
  RefreshCw,
};

export default function Landing() {
  const { isAuthenticated, setAuthModalOpen } = useAuth();
  const [openFaq, setOpenFaq] = useState(0);

  const handlePrimaryCta = () => {
    if (!isAuthenticated) {
      setAuthModalOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#111827]">
      <Navbar />

      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 lg:px-8 lg:pt-20">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#DDD6FE] bg-[#F5F3FF] px-3.5 py-1 text-xs font-semibold text-[#5B21B6]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>50 Free Credits on Sign Up · No Card Required</span>
          </div>
          <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-[#111827] sm:text-5xl lg:text-[52px] lg:leading-[1.12]">
            Precision AI Image Studio for{' '}
            <span className="text-[#5B21B6]">Everyday Creators</span>
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#4B5563] sm:text-lg">
            Remove backgrounds with AI, resize, compress, apply studio filters, and
            convert formats in seconds. Built for speed, clarity, and zero learning curve.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            {isAuthenticated ? (
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 rounded-xl bg-[#5B21B6] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#6D28D9]"
              >
                <span>Open Studio Dashboard</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            ) : (
              <button
                onClick={handlePrimaryCta}
                className="inline-flex items-center gap-2 rounded-xl bg-[#5B21B6] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#6D28D9]"
              >
                <span>Start Editing Free</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
            <a
              href="#tools"
              className="inline-flex items-center rounded-xl border border-[#E5E7EB] bg-white px-6 py-3.5 text-sm font-semibold text-[#111827] hover:bg-[#F1F5F9]"
            >
              Explore 5 Tools
            </a>
          </div>
        </div>

        {/* Before & After Demonstration */}
        <div className="mx-auto mt-14 max-w-4xl rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-sm sm:p-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="font-display text-base font-semibold text-[#111827]">
                Interactive Before & After Preview
              </h2>
              <p className="text-xs text-[#4B5563]">
                Drag the slider to compare original vs. studio-processed output
              </p>
            </div>
            <span className="rounded-full bg-[#EDE9FE] px-3 py-1 text-xs font-semibold text-[#5B21B6]">
              AI Background Removal
            </span>
          </div>
          <BeforeAfterSlider
            beforeSrc={miImage}
            afterSrc={miImage}
            checkerboardAfter
            afterFilterStyle={{ filter: 'contrast(1.08) saturate(1.1)' }}
          />
        </div>
      </section>

      {/* Editing Tools Showcase */}
      <section id="tools" className="border-t border-[#E5E7EB] bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold text-[#111827]">
              Five Essential Image Tools
            </h2>
            <p className="mt-3 text-sm text-[#4B5563] sm:text-base">
              Everything you need to prepare product photos, social assets, and web images.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {TOOLS_CONFIG.map((tool) => {
              const Icon = ICON_MAP[tool.icon] || Sparkles;
              return (
                <div
                  key={tool.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] p-6 transition hover:border-[#C4B5FD] hover:bg-white"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EDE9FE] text-[#5B21B6]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span
                        className="rounded-full border border-[#E5E7EB] bg-white px-2.5 py-0.5 text-xs font-semibold text-[#4B5563]"
                        style={{ fontFamily: 'var(--font-mono)' }}
                      >
                        {tool.badge}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-[#111827]">
                      {tool.name}
                    </h3>
                    <p className="mt-2 text-sm text-[#4B5563]">{tool.description}</p>
                  </div>

                  <div className="mt-6">
                    {isAuthenticated ? (
                      <Link
                        to={`/editor/${tool.id}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5B21B6] hover:text-[#6D28D9]"
                      >
                        <span>Open Tool</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    ) : (
                      <button
                        onClick={handlePrimaryCta}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5B21B6] hover:text-[#6D28D9]"
                      >
                        <span>Try Free</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="border-t border-[#E5E7EB] bg-[#F8FAFC] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold text-[#111827]">
              How PixelAI Works
            </h2>
            <p className="mt-3 text-sm text-[#4B5563] sm:text-base">
              Three simple steps from raw upload to studio-ready download.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                step: '01',
                title: 'Upload Your Image',
                desc: 'Drag and drop any JPG, PNG, or WebP file up to 10 MB.',
                icon: UploadCloud,
              },
              {
                step: '02',
                title: 'Choose an Edit Tool',
                desc: 'Remove backgrounds, resize, compress, apply filters, or convert format.',
                icon: Sliders,
              },
              {
                step: '03',
                title: 'Compare & Download',
                desc: 'Inspect the before-and-after slider and download your result.',
                icon: Download,
              },
            ].map(({ step, title, desc, icon: Icon }) => (
              <div
                key={step}
                className="rounded-2xl border border-[#E5E7EB] bg-white p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EDE9FE] text-[#5B21B6]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span
                    className="text-sm font-bold text-[#9CA3AF]"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {step}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-[#111827]">
                  {title}
                </h3>
                <p className="mt-2 text-sm text-[#4B5563]">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section id="pricing" className="border-t border-[#E5E7EB] bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold text-[#111827]">
              Simple, Pay-As-You-Go Credits
            </h2>
            <p className="mt-3 text-sm text-[#4B5563] sm:text-base">
              Start with 50 free credits. Top up anytime with zero subscriptions.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {CREDIT_PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className={`flex flex-col justify-between rounded-2xl border p-6 ${
                  pkg.popular
                    ? 'border-[#5B21B6] bg-[#F5F3FF]/40 shadow-sm'
                    : 'border-[#E5E7EB] bg-white'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-bold text-[#111827]">
                      {pkg.name}
                    </h3>
                    {pkg.popular && (
                      <span className="rounded-full bg-[#5B21B6] px-2.5 py-0.5 text-xs font-semibold text-white">
                        Most Popular
                      </span>
                    )}
                  </div>
                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="font-display text-3xl font-bold text-[#111827] tabular-nums">
                      ₹{pkg.price}
                    </span>
                    <span className="text-sm text-[#4B5563]">
                      / {pkg.credits} credits
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-[#4B5563]">{pkg.description}</p>
                  <ul className="mt-5 space-y-2.5">
                    {pkg.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-[#111827]">
                        <Check className="h-4 w-4 shrink-0 text-[#047857]" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  {isAuthenticated ? (
                    <Link
                      to="/pricing"
                      className={`block w-full rounded-xl py-2.5 text-center text-sm font-semibold transition ${
                        pkg.popular
                          ? 'bg-[#5B21B6] text-white hover:bg-[#6D28D9]'
                          : 'border border-[#E5E7EB] bg-white text-[#111827] hover:bg-[#F8FAFC]'
                      }`}
                    >
                      Buy {pkg.name}
                    </Link>
                  ) : (
                    <button
                      onClick={handlePrimaryCta}
                      className={`block w-full rounded-xl py-2.5 text-center text-sm font-semibold transition ${
                        pkg.popular
                          ? 'bg-[#5B21B6] text-white hover:bg-[#6D28D9]'
                          : 'border border-[#E5E7EB] bg-white text-[#111827] hover:bg-[#F8FAFC]'
                      }`}
                    >
                      Get Started
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="border-t border-[#E5E7EB] bg-[#F8FAFC] py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-display text-3xl font-bold text-[#111827]">
            Frequently Asked Questions
          </h2>
          <div className="mt-10 space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-xl border border-[#E5E7EB] bg-white"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-semibold text-[#111827]"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 text-[#4B5563] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#E5E7EB] px-5 py-3.5 text-sm text-[#4B5563]">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
