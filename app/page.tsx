import Image from "next/image";
import Link from "next/link";
import Reveal from "./components/Reveal";

export default function StreetwayMediaWebsite() {
const services = [
  {
    title: "Bus Advertising",
    desc: "Turn city buses into high-impact moving billboards that keep your brand visible all day.",
    link: "/services/bus-advertising",
  },
  {
    title: "Modern Jeepney Advertising",
    desc: "Promote your brand through modern jeepneys and reach commuters on busy city routes.",
    link: "/services/modern-jeepney-advertising",
  },
  {
    title: "Tricycle Advertising",
    desc: "Boost local visibility with tricycle ads that connect your business with nearby communities.",
    link: "/services/tricycle-advertising",
  },
  {
    title: "Lamp Post Banner",
    desc: "Increase street-level brand presence with lamp post banners placed in high-traffic areas.",
    link: "/services/lamp-post-banner",
  },
];
  const benefits = [
    "High daily visibility across busy routes",
    "Cost-effective outdoor advertising",
    "Ideal for local and city-wide brand exposure",
    "Multiple transport options across the Philippines",
  ];
  const processSteps = [
  {
    num: "01",
    title: "Consultation",
    desc: "We discuss your brand, target audience, preferred locations, and campaign goals.",
    details: [
      "Identify campaign objectives",
      "Understand brand messaging",
      "Discuss preferred transport routes",
      "Evaluate advertising timeline"
    ]
  },
  {
    num: "02",
    title: "Planning",
    desc: "We recommend the best transport advertising option based on your budget.",
    details: [
      "Select transport media type",
      "Route and location planning",
      "Audience exposure estimation",
      "Campaign schedule preparation"
    ]
  },
  {
    num: "03",
    title: "Execution",
    desc: "Your ad placements are prepared and launched across selected transport units.",
    details: [
      "Ad design placement",
      "Printing and installation",
      "Vehicle deployment",
      "Launch monitoring"
    ]
  },
  {
    num: "04",
    title: "Campaign Support",
    desc: "We coordinate with you throughout the campaign and assist with updates.",
    details: [
      "Performance monitoring",
      "Campaign adjustments",
      "Progress reporting",
      "Client support"
    ]
  }
];

const testimonials = [
  {
    name: "Local Business Owner",
    company: "Retail Brand",
    text: "Streetway Media helped increase our brand visibility through transport advertising. The process was smooth and professional.",
  },
  {
    name: "Marketing Representative",
    company: "Food Business",
    text: "Their advertising solutions gave our campaign stronger street presence and better local exposure.",
  },
  {
    name: "Business Client",
    company: "Service Company",
    text: "Responsive, creative, and easy to work with. Streetway Media made outdoor advertising simpler for our team.",
  },
];

const faqs = [
  {
    question: "What transport advertising services do you offer?",
    answer: "We offer bus advertising, modern jeepney advertising, tricycle advertising, and lamp post banner placements.",
  },
  {
    question: "Can you recommend the best ad format for my business?",
    answer: "Yes. We can suggest the most suitable advertising option based on your target audience, budget, and campaign goals.",
  },
  {
    question: "Do you support local and city-wide campaigns?",
    answer: "Yes. We can help with both localized campaigns and wider visibility projects depending on your preferred placements.",
  },
  {
    question: "How do I start a campaign?",
    answer: "You can contact us through email or Facebook so we can discuss your campaign requirements and next steps.",
  },
];

const stats = [
  { value: "Wide", label: "Transport ad coverage" },
  { value: "Fast", label: "Client coordination" },
  { value: "Flexible", label: "Campaign options" },
  { value: "Targeted", label: "Local visibility solutions" },
];

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-blue-900 text-white">
  {/* LOGO */}
  <div className="pointer-events-none absolute right-4 top-4 z-20 md:right-10 md:top-6">
    <Image
      src="/images/streetway1.png"
      alt="Streetway Media Logo"
      width={180}
      height={90}
      className="h-auto w-[120px] object-contain sm:w-[150px] md:w-[180px]"
    />
  </div>

  {/* ROAD */}
  <div className="pointer-events-none absolute bottom-20 left-0 hidden w-full overflow-hidden md:block">
    <div className="road-line"></div>
  </div>

  {/* MOVING BUS */}
  <div className="pointer-events-none absolute bottom-16 left-[-200px] hidden md:block animate-bus">
    <div className="relative h-16 w-36 rounded-lg bg-yellow-400 shadow-xl">
      <div className="absolute top-3 left-3 h-6 w-8 rounded bg-slate-900"></div>
      <div className="absolute top-3 left-14 h-6 w-8 rounded bg-slate-900"></div>
      <div className="absolute top-3 right-3 h-6 w-6 rounded bg-slate-900"></div>
      <div className="absolute bottom-[-8px] left-6 h-4 w-4 rounded-full bg-black"></div>
      <div className="absolute bottom-[-8px] right-6 h-4 w-4 rounded-full bg-black"></div>
    </div>
  </div>

  <div className="pointer-events-none absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.18),_transparent_35%)]" />

  <div className="relative z-10 mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
    <div className="grid items-center gap-12 md:grid-cols-2">
      <div>
        <p className="mb-4 inline-flex rounded-full border border-white/20 px-4 py-1 text-sm tracking-wide text-white/80">
          Streetway Media • Transport Advertising PH
        </p>

        <h1 className="max-w-2xl text-3xl font-bold leading-tight sm:text-4xl md:text-6xl">
          PUT YOUR BRAND ON THE ROAD.
        </h1>

        <p className="mt-6 max-w-xl text-base leading-7 text-white/80 sm:text-lg sm:leading-8">
          Streetway Media helps businesses get seen through bus, modern jeepney, tricycle, and transport advertising solutions across the Philippines.
        </p>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
          <a
            href="#contact"
            className="rounded-2xl bg-white px-6 py-3 text-center text-sm font-semibold text-slate-900 shadow-lg transition hover:-translate-y-0.5"
          >
            Inquire Now
          </a>
          <a
            href="#services"
            className="rounded-2xl border border-white/25 px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-white/10"
          >
            View Services
          </a>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="h-full rounded-3xl border border-white/20 bg-white/10 p-5 backdrop-blur sm:p-6">
          <p className="text-sm uppercase tracking-[0.25em] text-white/60">Coverage</p>
          <h3 className="mt-2 text-2xl font-semibold">Bus • Modern Jeepney • Tricycle</h3>
          <p className="mt-3 text-sm leading-7 text-white/75">
            Flexible ad placements across multiple transportation units for wider audience reach.
          </p>
        </div>

        <div className="h-full rounded-3xl border border-white/20 bg-white/10 p-5 backdrop-blur sm:mt-10 sm:p-6">
          <p className="text-sm uppercase tracking-[0.25em] text-white/60">Visibility</p>
          <h3 className="mt-3 text-2xl font-semibold">Moving Billboards</h3>
          <p className="mt-3 text-sm leading-7 text-white/75">
            Keep your brand visible in real-world traffic, daily commutes, and busy city routes.
          </p>
        </div>
      </div>
    </div>
  </div>
</section>

      <section className="bg-white px-6 py-20 md:px-10">
  <div className="mx-auto max-w-7xl grid gap-12 md:grid-cols-[1.1fr_0.9fr] items-center">
    <Reveal direction="left">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-red-700">
          About Streetway Media
        </p>
        <h2 className="mt-4 text-3xl font-bold md:text-5xl">
          Transport advertising that moves your business forward.
        </h2>
        <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 md:text-lg">
          We help brands maximize visibility through strategic ad placements on
          buses, modern jeepney, tricycle units, and other transport vehicles in the
          Philippines. Whether you want stronger local exposure or broader
          city-wide awareness, Streetway Media offers mobile advertising
          solutions built to keep your brand seen.
        </p>
      </div>
    </Reveal>

    <Reveal direction="right" delay={100}>
      <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 shadow-sm">
        <h3 className="text-xl font-semibold">Why brands choose us</h3>
        <div className="mt-6 space-y-4">
          {benefits.map((item) => (
            <div key={item} className="flex items-start gap-3">
              <div className="mt-1 h-2.5 w-2.5 rounded-full bg-red-700" />
              <p className="text-slate-700">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  </div>
</section>
      <section id="services" className="relative overflow-hidden bg-slate-50 px-6 py-20 md:px-10">
        {/* Decorative moving bus - desktop only */}
<div className="pointer-events-none absolute inset-0 hidden md:block">
  <div className="services-bus-path">
    <div className="services-bus-trail"></div>
    <div className="services-bus">
      <div className="relative h-7 w-12 rounded-md bg-blue-400 shadow-lg">
        <div className="absolute left-1.5 top-1.5 h-2.5 w-2.5 rounded-[2px] bg-slate-900" />
        <div className="absolute left-5 top-1.5 h-2.5 w-2.5 rounded-[2px] bg-slate-900" />
        <div className="absolute right-1.5 top-1.5 h-2.5 w-2 rounded-[2px] bg-slate-900" />
        <div className="absolute -bottom-1 left-1.5 h-2.5 w-2.5 rounded-full bg-black" />
        <div className="absolute -bottom-1 right-1.5 h-2.5 w-2.5 rounded-full bg-black" />
      </div>
    </div>
  </div>
</div>

        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-red-700">Our Services</p>
            <h2 className="mt-4 text-3xl font-bold md:text-5xl">Advertising solutions for every route.</h2>
            <p className="mt-5 text-base leading-8 text-slate-600 md:text-lg">
              Choose the right transport media for your brand and campaign goals.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {services.map((service, index) => (
  <Reveal key={service.title} direction="up" delay={index * 100}>
    <Link href={service.link} className="block h-full">
      <div className="h-full rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg cursor-pointer">
        <h3 className="text-xl font-semibold">{service.title}</h3>
        <p className="mt-4 text-sm leading-7 text-slate-600">
          {service.desc}
        </p>
        <p className="mt-4 text-sm font-medium text-red-600">
          View Samples →
        </p>
      </div>
    </Link>
  </Reveal>
))}
          </div>
        </div>
      </section>
<section className="bg-white px-6 py-20 md:px-10">
  <div className="mx-auto max-w-7xl">
    <div className="max-w-2xl">
      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-red-700">
        Our Process
      </p>
      <h2 className="mt-4 text-3xl font-bold md:text-5xl">
        How we work with your brand
      </h2>
      <p className="mt-5 text-base leading-8 text-slate-600 md:text-lg">
        We keep the process simple, organized, and focused on delivering the
        right advertising solution for your campaign.
      </p>
    </div>

    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {processSteps.map((step) => (
        <div
          key={step.num}
          className="group relative rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-500 hover:shadow-xl hover:-translate-y-2"
        >
          <p className="text-sm font-bold text-red-600">{step.num}</p>

          <h3 className="mt-2 text-lg font-semibold">
            {step.title}
          </h3>

          <p className="mt-3 text-sm text-slate-600">
            {step.desc}
          </p>

          {/* Expand Area */}
          <div className="max-h-0 overflow-hidden transition-all duration-500 group-hover:max-h-40">
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              {step.details.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 rounded-full bg-red-600"></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>

  </div>
</section>
      <section className="bg-white px-6 py-20 md:px-10">
  <div className="mx-auto max-w-7xl rounded-[2rem] bg-slate-950 px-8 py-12 text-white md:px-12 md:py-16">
    <div className="grid gap-10 md:grid-cols-2 md:items-center">
      <Reveal direction="left">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-red-300">
            Why Transport Ads Work
          </p>
          <h2 className="mt-4 text-3xl font-bold md:text-5xl">
            Your brand travels where people are.
          </h2>
        </div>
      </Reveal>

      <Reveal direction="right" delay={100}>
        <div className="space-y-4 text-white/80">
          <p>
            Unlike static ads, transport advertising moves through busy roads,
            public terminals, business districts, and residential areas—giving
            your brand repeated exposure throughout the day.
          </p>
          <p>
            It is a strong choice for businesses that want visibility, local
            recall, and a practical outdoor advertising option in the Philippine
            market.
          </p>
        </div>
      </Reveal>
    </div>
  </div>
</section>
<section className="bg-slate-950 px-6 py-16 text-white md:px-10">
  <div className="mx-auto max-w-7xl grid gap-6 md:grid-cols-2 xl:grid-cols-4">
    {stats.map((stat) => (
      <div
        key={stat.label}
        className="rounded-3xl border border-white/10 bg-white/5 p-6 text-center"
      >
        <h3 className="text-3xl font-bold text-red-300">{stat.value}</h3>
        <p className="mt-2 text-sm text-white/75">{stat.label}</p>
      </div>
    ))}
  </div>
</section>
<section className="bg-slate-50 px-6 py-20 md:px-10">
  <div className="mx-auto max-w-7xl">
    <div className="max-w-2xl">
      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-red-700">
        Client Feedback
      </p>
      <h2 className="mt-4 text-3xl font-bold md:text-5xl">
        What clients say about Streetway Media
      </h2>
      <p className="mt-5 text-base leading-8 text-slate-600 md:text-lg">
        We value professionalism, smooth coordination, and advertising
        solutions that help brands gain stronger visibility.
      </p>
    </div>

    <div className="mt-12 grid gap-6 md:grid-cols-3">
      {testimonials.map((item) => (
        <div
          key={item.name}
          className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <p className="leading-7 text-slate-600">“{item.text}”</p>
          <div className="mt-6">
            <h3 className="font-semibold text-slate-900">{item.name}</h3>
            <p className="text-sm text-slate-500">{item.company}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>
<section className="bg-white px-6 py-20 md:px-10">
  <div className="mx-auto max-w-7xl grid gap-10 md:grid-cols-2">
    <div>
      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-red-700">
        Business Information
      </p>
      <h2 className="mt-4 text-3xl font-bold md:text-5xl">
        A professional advertising partner you can trust
      </h2>
      <p className="mt-6 text-base leading-8 text-slate-600 md:text-lg">
        Streetway Media provides transport advertising solutions for businesses
        that want stronger brand visibility in busy areas across the
        Philippines. We focus on clear communication, professional coordination,
        and practical campaign support from inquiry to execution.
      </p>
    </div>

    <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 shadow-sm">
      <div className="space-y-4 text-slate-700">
        <p>
          <span className="font-semibold">Business Name:</span> Streetway Media
        </p>
        <p>
          <span className="font-semibold">Industry:</span> Advertising and Media
        </p>
        <p>
          <span className="font-semibold">Service Area:</span> Philippines
        </p>
        <p>
          <span className="font-semibold">Email:</span> hello@streetwaymedia.ph
        </p>
        <p>
          <span className="font-semibold">Availability:</span> Open for
          inquiries and campaign coordination
        </p>
      </div>
    </div>
  </div>
</section>
<section className="bg-slate-50 px-6 py-20 md:px-10">
  <div className="mx-auto max-w-5xl">
    <div className="text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-red-700">
        FAQs
      </p>
      <h2 className="mt-4 text-3xl font-bold md:text-5xl">
        Common questions from clients
      </h2>
      <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-600 md:text-lg">
        Here are some of the questions clients usually ask before starting a
        transport advertising campaign.
      </p>
    </div>

    <div className="mt-12 space-y-4">
      {faqs.map((faq) => (
        <div
          key={faq.question}
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <h3 className="text-lg font-semibold text-slate-900">
            {faq.question}
          </h3>
          <p className="mt-3 leading-7 text-slate-600">{faq.answer}</p>
        </div>
      ))}
    </div>
  </div>
</section>
      <section id="contact" className="bg-blue-50 px-6 py-20 md:px-10">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-red-700">Let’s Work Together</p>
          <h2 className="mt-4 text-3xl font-bold md:text-5xl">Ready to put your brand in motion?</h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 md:text-lg">
            Partner with Streetway Media for bus, modern jeepney, tricycle, and transport advertising solutions tailored to your campaign goals.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:flex-wrap sm:justify-center">
            <a
              href="mailto:hello@streetwaymedia.ph"
              className="rounded-2xl bg-red-700 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5"
            >
              Email Us
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=61586747221069"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border border-blue-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
            >
              Visit Facebook Page
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
