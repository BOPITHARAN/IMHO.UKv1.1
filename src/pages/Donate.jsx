import React from "react";
import {
  FaArrowRight,
  FaExternalLinkAlt,
  FaHeart,
  FaHandHoldingHeart,
  FaShieldAlt,
  FaCheckCircle,
  FaStethoscope,
  FaGraduationCap,
  FaUsers,
  FaRegCreditCard,
} from "react-icons/fa";

// These URLs lead to IMHO UK's official JustGiving pages.
const JUSTGIVING_PROFILE = "https://www.justgiving.com/charity/imhouk";
const JUSTGIVING_DONATE =
  "https://link.justgiving.com/v1/charity/donate/charityId/3852107?startedBy=webjustgiving";

const causes = [
  {
    icon: FaStethoscope,
    title: "Healthcare",
    description:
      "Help strengthen access to health services and support vulnerable communities.",
  },
  {
    icon: FaGraduationCap,
    title: "Education",
    description:
      "Support educational programmes and opportunities for people who need them most.",
  },
  {
    icon: FaUsers,
    title: "Community resilience",
    description:
      "Contribute to sustainable, community-driven support and capacity building.",
  },
];

const donationExamples = [
  { amount: "£100", description: "Can support community outreach programmes." },
  { amount: "£150", description: "Can support a replacement limb." },
  { amount: "£500", description: "Can support education programme staff." },
];

const Donate = () => {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900 transition-colors duration-300 dark:bg-gray-950 dark:text-gray-100">
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-teal-700 via-teal-800 to-slate-900 px-4 py-20 text-white sm:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-teal-400/15 blur-3xl" />
        <div className="relative mx-auto max-w-6xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-teal-50">
            <FaHeart aria-hidden="true" /> Make an impact
          </span>
          <h1 className="mx-auto mt-7 max-w-4xl text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Your generosity can change lives.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-teal-50/90 sm:text-lg">
            Support IMHO UK in strengthening healthcare, education and community-led programmes.
            Donate through our official JustGiving page.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={JUSTGIVING_DONATE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-white px-7 py-4 text-base font-bold text-teal-900 shadow-lg transition hover:-translate-y-0.5 hover:bg-teal-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-auto"
            >
              Donate via JustGiving <FaArrowRight aria-hidden="true" />
            </a>
            <a
              href={JUSTGIVING_PROFILE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/40 px-7 py-4 text-base font-semibold text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-auto"
            >
              View charity profile <FaExternalLinkAlt aria-hidden="true" className="text-xs" />
            </a>
          </div>
          <p className="mt-6 inline-flex items-center justify-center gap-2 text-sm text-teal-50/85">
            <FaShieldAlt aria-hidden="true" /> Donations are completed on JustGiving, not on this website.
          </p>
        </div>
      </section>

      {/* Primary donation card */}
      <section className="px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-start gap-8 lg:grid-cols-5">
            <div className="rounded-3xl border border-gray-200 bg-white p-7 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-10 lg:col-span-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-2xl text-teal-700 dark:bg-teal-900/30 dark:text-teal-300">
                <FaHandHoldingHeart aria-hidden="true" />
              </div>
              <h2 className="mt-6 text-2xl font-bold tracking-tight sm:text-3xl">Give with confidence</h2>
              <p className="mt-4 leading-7 text-gray-600 dark:text-gray-300">
                We use JustGiving for online donations. Choose your donation amount and complete
                the process on their website. IMHO UK does not collect your card details here.
              </p>
              <div className="mt-7 space-y-4 text-sm text-gray-700 dark:text-gray-300">
                <p className="flex items-start gap-3"><FaCheckCircle className="mt-0.5 shrink-0 text-teal-600 dark:text-teal-400" aria-hidden="true" /> Official IMHO UK JustGiving donation link</p>
                <p className="flex items-start gap-3"><FaCheckCircle className="mt-0.5 shrink-0 text-teal-600 dark:text-teal-400" aria-hidden="true" /> Donation amount and available giving options are selected on JustGiving</p>
                <p className="flex items-start gap-3"><FaCheckCircle className="mt-0.5 shrink-0 text-teal-600 dark:text-teal-400" aria-hidden="true" /> UK registered charity number: 1211442</p>
              </div>
              <a
                href={JUSTGIVING_DONATE}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-9 inline-flex w-full items-center justify-center gap-3 rounded-xl bg-teal-700 px-6 py-4 text-base font-bold text-white transition hover:bg-teal-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500 dark:bg-teal-600 dark:hover:bg-teal-500"
              >
                <FaHeart aria-hidden="true" /> Donate securely via JustGiving <FaExternalLinkAlt aria-hidden="true" className="text-xs" />
              </a>
              <p className="mt-4 text-center text-xs leading-5 text-gray-500 dark:text-gray-400">
                Opens JustGiving in a new tab. Payment and donation confirmation are handled there.
              </p>
            </div>

            <aside className="rounded-3xl border border-gray-200 bg-white p-7 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-8 lg:col-span-2">
              <div className="flex items-center gap-3">
                <FaRegCreditCard aria-hidden="true" className="text-xl text-teal-700 dark:text-teal-400" />
                <h3 className="text-xl font-bold">Your giving matters</h3>
              </div>
              <p className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-400">
                Examples highlighted on the IMHO UK JustGiving charity page:
              </p>
              <div className="mt-5 divide-y divide-gray-100 dark:divide-gray-800">
                {donationExamples.map((item) => (
                  <div key={item.amount} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                    <span className="min-w-16 text-lg font-extrabold text-teal-700 dark:text-teal-400">{item.amount}</span>
                    <p className="text-sm leading-6 text-gray-600 dark:text-gray-300">{item.description}</p>
                  </div>
                ))}
              </div>
              <p className="mt-6 rounded-xl bg-gray-50 px-4 py-3 text-xs leading-5 text-gray-500 dark:bg-gray-800 dark:text-gray-400">
                These are illustrative examples from JustGiving, not guaranteed outcomes for individual donations.
              </p>
            </aside>
          </div>
        </div>
      </section>

      {/* Causes */}
      <section className="border-t border-gray-200 bg-white px-4 py-16 dark:border-gray-800 dark:bg-gray-900/50 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-teal-700 dark:text-teal-400">Where your support matters</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight">Supporting healthier, stronger communities</h2>
            <p className="mt-4 leading-7 text-gray-600 dark:text-gray-300">
              Our work focuses on long-term, community-driven support and opportunity.
            </p>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {causes.map(({ icon: Icon, title, description }) => (
              <div key={title} className="rounded-2xl border border-gray-200 bg-gray-50 p-6 dark:border-gray-800 dark:bg-gray-900">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-300">
                  <Icon aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final call to action */}
      <section className="px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl rounded-3xl bg-slate-900 px-6 py-12 text-center text-white dark:border dark:border-slate-700 dark:bg-slate-900 sm:px-10">
          <h2 className="text-2xl font-bold sm:text-3xl">Make your next gift count.</h2>
          <p className="mx-auto mt-4 max-w-xl leading-7 text-slate-300">
            Visit IMHO UK's official JustGiving page to learn more or make a donation.
          </p>
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href={JUSTGIVING_DONATE} target="_blank" rel="noopener noreferrer" className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-7 py-3.5 font-bold text-slate-900 transition hover:bg-teal-50 sm:w-auto">
              Donate now <FaArrowRight aria-hidden="true" />
            </a>
            <a href={JUSTGIVING_PROFILE} target="_blank" rel="noopener noreferrer" className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-500 px-7 py-3.5 font-semibold text-white transition hover:bg-white/10 sm:w-auto">
              Our JustGiving page <FaExternalLinkAlt aria-hidden="true" className="text-xs" />
            </a>
          </div>
          <p className="mt-6 text-xs text-slate-400">IMHO UK · Charity registration no. 1211442</p>
        </div>
      </section>
    </main>
  );
};

export default Donate;
