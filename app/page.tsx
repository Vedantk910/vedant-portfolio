"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { FaGithub, FaLinkedin, FaEnvelope, FaFileAlt } from "react-icons/fa";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip
} from "recharts";

const KPI = ({ value, label, suffix = "", prefix = "" }: any) => {
  const { ref, inView } = useInView({ triggerOnce: true });

  return (
    <div
      ref={ref}
      className="bg-[#181818]/80 border border-white/10 p-5 rounded-xl hover:border-[#E50914] transition"
    >
      <p className="text-gray-400 text-sm">{label}</p>
      <h2 className="text-3xl font-bold text-[#E50914]">
        {inView && <CountUp end={value} duration={2} prefix={prefix} suffix={suffix} />}
      </h2>
    </div>
  );
};

export default function Portfolio() {
  const [active, setActive] = useState("problem");

  return (
    <div className="min-h-screen bg-[#141414] text-[#E5E5E9]">

      {/* HERO */}
<section className="text-center py-28 px-6">

  <h1 className="text-6xl md:text-8xl font-black bg-gradient-to-r from-[#E50914] to-white text-transparent bg-clip-text">
    Vedant Konde
  </h1>

  <p className="mt-4 text-lg text-gray-400">
    Data Analyst | Growth Analytics | SQL | Python | Funnel Optimization
  </p>

  <p className="mt-2 text-[#E50914]">
    +91 8830494337 • vedantkonde910@gmail.com
  </p>

  {/* ICON LINKS */}
  <div className="flex justify-center gap-6 mt-6">

    <button
      onClick={() => window.open("https://github.com/VedantK910")}
      className="p-3 bg-[#181818] rounded-full hover:bg-[#E50914] hover:text-white transition hover:scale-110"
    >
      <FaGithub size={28} />
    </button>

    <button
      onClick={() => window.open("https://linkedin.com/in/vedant-konde-data-analyst")}
      className="p-3 bg-[#181818] rounded-full hover:bg-[#E50914] hover:text-white transition hover:scale-110"
    >
      <FaLinkedin size={28} />
    </button>

    <button
      onClick={() => window.open("mailto:vedantkonde910@gmail.com")}
      className="p-3 bg-[#181818] rounded-full hover:bg-[#E50914] hover:text-white transition hover:scale-110"
    >
      <FaEnvelope size={28} />
    </button>

    <button
      onClick={() => window.open("/resume.pdf")}
      className="p-3 bg-[#181818] rounded-full hover:bg-[#E50914] hover:text-white transition hover:scale-110"
    >
      <FaFileAlt size={28} />
    </button>

  </div>

</section>

      {/* SUMMARY */}
      <section className="max-w-4xl mx-auto px-6 mb-16 text-center">
        <h2 className="text-2xl mb-4">Professional Summary</h2>
        <p className="text-gray-400">
          Data Analyst with experience in SQL-based analytics, automated reporting,
          and large-scale dataset analysis. Skilled in translating data into actionable
          insights to improve user experience, operational efficiency, and business outcomes.
          Strong foundation in SQL, Python, and data visualization with growing expertise in
          growth analytics and experimentation.
        </p>
      </section>

      {/* KPI */}
      <section className="max-w-5xl mx-auto px-6 mb-16 grid grid-cols-2 md:grid-cols-4 gap-4">
        <KPI label="Efficiency Boost" value={20} suffix="%" />
        <KPI label="Revenue Impact" value={15} suffix="%" />
        <KPI label="Optimization" value={30} suffix="%" />
        <KPI label="Insights Found" value={20} suffix="+" />
      </section>

      {/* SKILLS */}
      <section className="max-w-5xl mx-auto px-6 mb-16">
        <h2 className="text-2xl text-center mb-6">Technical Skills</h2>

        <div className="flex flex-wrap justify-center gap-3">
          {[
            "Python","SQL","R","Funnel Analysis","A/B Testing",
            "Conversion Optimization","LTV/CAC","AWS","Azure",
            "Power BI","Tableau","Excel"
          ].map(skill => (
            <span key={skill}
              className="px-4 py-2 bg-[#181818] rounded-full border border-white/10 hover:border-[#E50914] transition">
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="max-w-5xl mx-auto px-6 mb-16">
        <h2 className="text-2xl text-center mb-6">Experience</h2>

        <div className="space-y-6">

          <div className="bg-[#181818] p-5 rounded-xl border border-white/10">
            <h3 className="font-semibold">Amazon Development Center</h3>
            <p className="text-gray-400 text-sm">Risk Analysis & Operations</p>

            <ul className="text-gray-400 text-sm mt-3 space-y-1">
              <li>• Analyzed large-scale datasets to identify inefficiencies</li>
              <li>• Improved efficiency by 20%</li>
              <li>• Built dashboards improving revenue outcomes by 15%</li>
              <li>• Automated reporting using SQL & Python</li>
              <li>• Identified root causes and improved workflows</li>
            </ul>
          </div>

          <div className="bg-[#181818] p-5 rounded-xl border border-white/10">
            <h3 className="font-semibold">Smartedge IT Solutions</h3>
            <p className="text-gray-400 text-sm">Data Analyst Intern</p>

            <ul className="text-gray-400 text-sm mt-3 space-y-1">
              <li>• Identified 20+ improvement opportunities</li>
              <li>• Increased efficiency by 30%</li>
              <li>• Performed exploratory data analysis</li>
              <li>• Built dashboards for decision-making</li>
            </ul>
          </div>

        </div>
      </section>

      {/* PROJECT */}
      {/* ADVANCED GROWTH ANALYTICS PROJECT */}
<section className="max-w-6xl mx-auto px-6 mb-20">

  <h2 className="text-3xl text-center mb-10">
    Growth Analytics Case Study
  </h2>

  <div className="bg-[#181818] p-6 rounded-xl border border-white/10 space-y-6">

    {/* USER JOURNEY */}
    <div>
      <h3 className="text-[#E50914] font-semibold mb-2">User Journey Analysis</h3>
      <p className="text-gray-400 text-sm">
        Analyzed end-to-end user flow across Landing → Product → Cart → Checkout.
        Identified major drop-offs in checkout stage indicating friction.
      </p>
    </div>

    {/* FUNNEL */}
    <div>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={[
          { stage: "Landing", users: 1000 },
          { stage: "Product", users: 720 },
          { stage: "Cart", users: 410 },
          { stage: "Checkout", users: 250 }
        ]}>
          <XAxis dataKey="stage" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="users" fill="#E50914" />
        </BarChart>
      </ResponsiveContainer>
    </div>

    {/* NPS */}
    <div>
      <h3 className="text-[#E50914] font-semibold mb-2">Customer Insights</h3>
      <ul className="text-gray-400 text-sm space-y-1">
        <li>• Checkout complexity caused dissatisfaction</li>
        <li>• Lack of trust signals reduced confidence</li>
        <li>• High friction impacted retention</li>
      </ul>
    </div>

    {/* CAC / LTV */}
    <div>
      <h3 className="text-[#E50914] font-semibold mb-2">Demand & Marketing Insights</h3>
      <p className="text-gray-400 text-sm">
        Improved conversion directly impacts CAC efficiency and increases LTV.
      </p>
    </div>

    {/* AB TEST */}
    <div>
      <h3 className="text-[#E50914] font-semibold mb-2">A/B Testing</h3>
      <ul className="text-gray-400 text-sm space-y-1">
        <li>• Reduced steps (5 → 2)</li>
        <li>• Guest checkout enabled</li>
        <li>• Trust badges added</li>
      </ul>
    </div>

    {/* RESULTS */}
    <div className="bg-black/30 p-5 rounded-xl">
      <h3 className="text-[#E50914] font-semibold mb-3">Impact</h3>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
        <div>
          <p className="text-[#E50914] font-bold text-lg">+15%</p>
          <p className="text-gray-400 text-xs">Conversion</p>
        </div>
        <div>
          <p className="text-[#E50914] font-bold text-lg">-25%</p>
          <p className="text-gray-400 text-xs">Drop-off</p>
        </div>
        <div>
          <p className="text-[#E50914] font-bold text-lg">+10%</p>
          <p className="text-gray-400 text-xs">Retention</p>
        </div>
        <div>
          <p className="text-[#E50914] font-bold text-lg">+12%</p>
          <p className="text-gray-400 text-xs">ROI</p>
        </div>
      </div>
    </div>

    {/* REPORTING */}
    <div>
      <h3 className="text-[#E50914] font-semibold mb-2">Reporting</h3>
      <p className="text-gray-400 text-sm">
        Built dashboards to track funnel performance and presented insights to stakeholders.
      </p>
    </div>

  </div>

</section>
      <section className="max-w-6xl mx-auto px-6 mb-16">
        <h2 className="text-2xl text-center mb-6">Growth Analytics Project</h2>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={[
            { stage: "Landing", users: 1000 },
            { stage: "Product", users: 720 },
            { stage: "Cart", users: 410 },
            { stage: "Checkout", users: 250 }
          ]}>
            <XAxis dataKey="stage" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="users" fill="#E50914" />
          </BarChart>
        </ResponsiveContainer>

        {/* INTERACTIVE INSIGHT */}
        <div className="mt-6 text-center">
          <div className="flex justify-center gap-4 mb-4">
            {["problem","insight","solution"].map(tab => (
              <button key={tab}
                onClick={() => setActive(tab)}
                className={`px-4 py-2 rounded-lg ${active === tab ? "bg-[#E50914]" : "bg-[#181818]"}`}>
                {tab}
              </button>
            ))}
          </div>

          <div className="bg-[#181818] p-5 rounded-xl">
            {active === "problem" && "Users drop at checkout due to friction"}
            {active === "insight" && "Complex flow reduces conversion"}
            {active === "solution" && "Simplified UX improves performance"}
          </div>
        </div>
      </section>

      {/* SQL */}
      <section className="max-w-5xl mx-auto px-6 mb-16">
        <h2 className="text-2xl text-center mb-6">SQL Analysis</h2>

        <div className="bg-black/40 p-6 rounded-xl">
          <pre className="text-sm text-gray-300 overflow-x-auto">
{`SELECT stage, COUNT(user_id),
LAG(COUNT(user_id)) OVER () AS prev
FROM funnel GROUP BY stage;`}
          </pre>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section className="max-w-4xl mx-auto px-6 mb-16 text-center">
        <h2 className="text-2xl mb-4">Certifications</h2>
        <p className="text-gray-400">
          IBM Data Science • Google Advanced Analytics • Azure DP-100 • AWS Fundamentals
        </p>
      </section>

      {/* EDUCATION */}
      <section className="max-w-4xl mx-auto px-6 mb-16 text-center">
        <h2 className="text-2xl mb-4">Education</h2>
        <p className="text-gray-400">
          B.E. Computer Engineering — CGPA: 8.5
        </p>
      </section>

      {/* SIGNATURE */}
      <section className="text-center py-20">
        <p className="text-gray-400 text-sm">Built with data, driven by impact.</p>
        <p className="text-[#E50914] mt-2 font-semibold">— Vedant Konde</p>
      </section>

    </div>
  );
}