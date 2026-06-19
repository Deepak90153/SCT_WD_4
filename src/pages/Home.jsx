import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiCheckSquare, FiActivity, FiBarChart2, FiCalendar, FiSmartphone, FiShield, FiArrowRight } from 'react-icons/fi';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const FEATURES = [
  {
    icon: FiCheckSquare,
    title: 'Smart Task Management',
    desc: 'Easily draft, duplicate, status-track, and archive task entities within a frictionless visual dashboard.',
    color: 'text-primary'
  },
  {
    icon: FiActivity,
    title: 'Progress Tracking',
    desc: 'Observe your completion ratios and real-time metrics dynamically updated to encourage task delivery.',
    color: 'text-secondary'
  },
  {
    icon: FiBarChart2,
    title: 'Productivity Analytics',
    desc: 'Review custom category donut charts and weekly completion bar graphs designed to highlight output patterns.',
    color: 'text-accent'
  },
  {
    icon: FiCalendar,
    title: 'Calendar Integration',
    desc: 'Plan your deadlines using visual daily, weekly, and monthly calendar planners built directly into your workflow.',
    color: 'text-success'
  },
  {
    icon: FiShield,
    title: 'Priority Management',
    desc: 'Filter high, medium, and low tasks easily to safeguard your time and focus on key deliverables.',
    color: 'text-warning'
  },
  {
    icon: FiSmartphone,
    title: 'Responsive Design',
    desc: 'Manage your entire work pipeline seamlessly across desktop, tablet, and mobile devices without breaks.',
    color: 'text-danger'
  }
];

const STATS = [
  { value: '140K+', label: 'Total Tasks Managed' },
  { value: '38%', label: 'Productivity Boost' },
  { value: '92M+', label: 'Tasks Completed' },
  { value: '1.2M+', label: 'Active SaaS Users' }
];

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: 'easeOut' } }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative px-6 py-20 md:py-32 flex flex-col items-center justify-center text-center overflow-hidden">
        {/* Glow effects */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] md:w-[600px] h-[350px] md:h-[600px] bg-gradient-to-tr from-primary/10 to-secondary/10 rounded-full blur-3xl -z-10 pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl flex flex-col items-center gap-6"
        >
          {/* Logo Tag */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-bold text-primary dark:text-primary animate-pulse-subtle">
            <FiCheckSquare className="w-3.5 h-3.5" />
            <span>TaskFlow v4.0 is now live</span>
          </div>

          <h1 className="font-heading font-extrabold text-4xl md:text-7xl leading-tight text-text-custom tracking-tight">
            Manage Your Work<br />With <span className="text-gradient">Confidence</span>
          </h1>

          <p className="max-w-2xl text-slate-500 dark:text-slate-400 font-medium text-sm md:text-lg leading-relaxed">
            TaskFlow helps you organize, prioritize, track, and complete tasks efficiently with a modern productivity-focused experience.
          </p>

          <div className="flex flex-wrap justify-center items-center gap-4 mt-4">
            <Link
              to="/dashboard"
              className="px-7 py-3.5 rounded-xl bg-primary hover:bg-opacity-95 text-white font-extrabold text-sm shadow-lg shadow-indigo-500/20 transition-all hover:scale-[1.03] cursor-pointer flex items-center gap-2"
            >
              <span>Get Started</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#features"
              className="px-7 py-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-card-custom hover:bg-slate-50 dark:hover:bg-slate-900/60 text-slate-600 dark:text-slate-300 font-bold text-sm transition-all hover:scale-[1.03] cursor-pointer"
            >
              Learn More
            </a>
          </div>
        </motion.div>
      </section>

      {/* Statistics Section */}
      <section className="py-12 bg-slate-50/50 dark:bg-slate-900/10 border-y border-slate-200/50 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {STATS.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="flex flex-col gap-1"
              >
                <span className="text-3xl md:text-5xl font-extrabold font-heading text-gradient">{stat.value}</span>
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mt-1">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 md:py-32 px-6 max-w-7xl mx-auto w-full">
        <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col gap-3">
          <span className="text-xs font-bold text-primary dark:text-primary uppercase tracking-widest">Core Capabilities</span>
          <h2 className="font-heading font-extrabold text-3xl md:text-5xl text-text-custom">
            Built for modern workflows
          </h2>
          <p className="text-sm text-slate-400 dark:text-slate-500 leading-relaxed font-medium">
            Discover a comprehensive suite of features engineered to maximize team execution speed and eliminate daily friction.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                whileHover={{ y: -6, boxShadow: '0 12px 30px -10px rgba(0,0,0,0.06)' }}
                className="p-8 rounded-2xl bg-card-custom border border-slate-200/50 dark:border-slate-800 flex flex-col gap-4 shadow-2xs group"
              >
                <div className={`p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 w-fit transition-transform group-hover:scale-105 ${feature.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-heading font-extrabold text-lg text-text-custom mt-2">
                  {feature.title}
                </h3>
                <p className="text-xs text-slate-400 dark:text-slate-500 leading-relaxed font-medium">
                  {feature.desc}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 px-6 flex flex-col items-center justify-center text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 via-transparent to-secondary/5 -z-10 pointer-events-none" />
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl flex flex-col items-center gap-6"
        >
          <h2 className="font-heading font-extrabold text-3xl md:text-6xl text-text-custom tracking-tight leading-tight">
            Start Organizing Your Life Today
          </h2>
          <p className="max-w-xl text-slate-400 dark:text-slate-400 font-medium text-xs md:text-sm leading-relaxed">
            Join over a million developers, managers, and designers using TaskFlow to streamline project schedules and boost weekly completions.
          </p>
          <Link
            to="/dashboard"
            className="px-8 py-4 rounded-xl bg-primary hover:bg-opacity-95 text-white font-extrabold text-sm shadow-xl shadow-indigo-500/25 transition-all hover:scale-[1.03] cursor-pointer mt-2"
          >
            Get Started Free
          </Link>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
