import React, { useState } from 'react';
import {
  TrendingDown,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  BarChart3,
  MessageSquare,
  Calendar,
  Layers,
  ShieldCheck,
  Sliders,
  ChevronDown,
  Menu,
  X,
  Sparkles,
  Building2,
  Check,
  DollarSign,
  ShoppingCart,
  Headphones,
  Users,
  Package,
  FileText,
  Clock,
  Bell,
  Briefcase,
} from 'lucide-react';

const EXECUTIVE_QUESTIONS = [
  {
    id: 'august-rev',
    pill: 'August Revenue Drop',
    question: 'Why did revenue decline in August?',
    headline: 'Revenue decreased 8% compared to July ($412,000 vs. $447,800).',
    mostSignificant: 'Enterprise segment (accounted for 68% of total shortfall)',
    factors: [
      {
        rank: '1',
        label: 'Enterprise sales',
        change: '↓ 14%',
        detail: 'Four expected enterprise renewals slipped into September procurement review.',
      },
      {
        rank: '2',
        label: 'Customer churn',
        change: '↑ 4%',
        detail: 'Mid-market cancellations rose after onboarding response times slowed in July.',
      },
      {
        rank: '3',
        label: 'Average order value',
        change: '↓ 3%',
        detail: 'Higher share of starter-tier orders during seasonal summer discounting.',
      },
    ],
    recommendation:
      'Recommended Move: Prioritize executive follow-up on the 4 delayed Enterprise contracts ($62,000 total) and assign senior onboarding check-ins to July cohorts.',
  },
  {
    id: 'margin-dip',
    pill: 'Profit Margin Squeeze',
    question: 'Why did net profit shrink last month even though sales grew 6%?',
    headline: 'Net profit margin dropped from 21.4% to 16.8% despite higher top-line orders.',
    mostSignificant: 'Expedited freight & rush warehouse restocking costs',
    factors: [
      {
        rank: '1',
        label: 'Express shipping expenses',
        change: '↑ 31%',
        detail: 'Stockouts on 3 top-selling SKUs forced air-freight replacements.',
      },
      {
        rank: '2',
        label: 'Sales team discounting',
        change: '↑ 5.5%',
        detail: 'End-of-month rep discounts averaged 14.5% vs. your 9% target cap.',
      },
      {
        rank: '3',
        label: 'Refund & return credits',
        change: '↑ 2.8%',
        detail: 'One defective supplier batch triggered 42 customer replacements.',
      },
    ],
    recommendation:
      'Recommended Move: Trigger automatic inventory reorders 14 days earlier for your top 10 SKUs to eliminate emergency air-freight fees.',
  },
  {
    id: 'inventory-risk',
    pill: 'Inventory & Stockout Risk',
    question: 'Which products are at risk of running out before next month’s rush?',
    headline: '4 high-margin items will hit zero stock within 16 days at current sales velocity.',
    mostSignificant: 'Pro-Series Industrial Valve Kit (generates 24% of weekly gross profit)',
    factors: [
      {
        rank: '1',
        label: 'Pro-Series Valve Kit',
        change: '11 days left',
        detail: 'Weekly orders jumped 29% while current warehouse count is down to 190 units.',
      },
      {
        rank: '2',
        label: 'Commercial Filter 4-Pack',
        change: '14 days left',
        detail: 'Repeat subscription orders accelerated faster than Q3 forecast.',
      },
      {
        rank: '3',
        label: 'Heavy-Duty Mounting Bracket',
        change: '16 days left',
        detail: 'Supplier lead time recently extended from 10 days to 21 days.',
      },
    ],
    recommendation:
      'Recommended Move: Place purchase orders today for the 4 flagged SKUs to protect an estimated $94,000 in upcoming orders.',
  },
  {
    id: 'support-churn',
    pill: 'Support & Renewal Warning',
    question: 'Which key accounts show early warning signs of canceling next quarter?',
    headline: '7 high-value accounts show a 3x spike in unresolved support tickets this month.',
    mostSignificant: 'Northstar Logistics Group ($48,000 annual contract)',
    factors: [
      {
        rank: '1',
        label: 'Unresolved billing & setup tickets',
        change: '↑ 210%',
        detail: 'Average ticket resolution time stretched from 4 hours to 38 hours.',
      },
      {
        rank: '2',
        label: 'Product usage frequency',
        change: '↓ 34%',
        detail: 'Weekly active team logins dropped steadily over the past 3 weeks.',
      },
      {
        rank: '3',
        label: 'Overdue invoice balance',
        change: '18 days late',
        detail: 'Accounting shows 2 open invoices awaiting billing clarification.',
      },
    ],
    recommendation:
      'Recommended Move: Have your account director and support lead host a joint 15-minute check-in with these 7 accounts this week.',
  },
];

const MONDAY_BRIEFINGS = [
  {
    id: 'this-week',
    tabLabel: 'This Monday (8:00 AM)',
    dateTitle: 'Monday Morning Executive Briefing',
    subtitle: 'Here are the five most important changes in your business over the past 7 days:',
    changes: [
      {
        num: '01',
        tag: 'Sales & Pipeline',
        title: 'Mid-market deal close rate jumped +19% after faster quote follow-ups',
        detail:
          'Deals answered within 2 hours closed at 38% compared to 19% for next-day replies—adding $54,000 in new bookings.',
        tone: 'positive',
      },
      {
        num: '02',
        tag: 'Accounting & Cash',
        title: 'Overdue customer invoices climbed $31,500 across 6 repeat buyers',
        detail:
          'Three accounts crossed 45 days past due in Accounting while simultaneously placing new orders in Sales.',
        tone: 'warning',
      },
      {
        num: '03',
        tag: 'Inventory & Fulfillment',
        title: 'Top-selling SKU #402 is selling 32% faster than your reorder schedule',
        detail:
          'At this pace, warehouse stock will run out 9 days before your next scheduled supplier shipment arrives.',
        tone: 'warning',
      },
      {
        num: '04',
        tag: 'Customer Support',
        title: 'First-response support time improved by 41% following new routing rules',
        detail:
          'Customer satisfaction scores hit 96.4%—the highest weekly mark of the entire year.',
        tone: 'positive',
      },
      {
        num: '05',
        tag: 'Gross Margin',
        title: 'West Coast shipping costs rose 11% due to split-warehouse orders',
        detail:
          'Consolidating low-stock items at your Dallas hub will save an estimated $4,800 per month.',
        tone: 'warning',
      },
    ],
  },
  {
    id: 'last-week',
    tabLabel: 'Prior Monday Briefing',
    dateTitle: 'Prior Week Executive Briefing',
    subtitle: 'Here are the five most important changes in your business from last week:',
    changes: [
      {
        num: '01',
        tag: 'Revenue Mix',
        title: 'Repeat customer orders accounted for 64% of weekly revenue (up from 52%)',
        detail:
          'Strong reorder momentum from Q2 customers offset slower paid ad lead volume.',
        tone: 'positive',
      },
      {
        num: '02',
        tag: 'CRM Pipeline',
        title: '11 enterprise proposals have sat untouched in Proposal Stage for 14+ days',
        detail:
          'Represents $148,000 in stalled pipeline that historically drops sharply after week three.',
        tone: 'warning',
      },
      {
        num: '03',
        tag: 'Accounting',
        title: 'Software & vendor subscriptions increased $3,900/mo over 60 days',
        detail:
          'Four duplicate departmental tool seats were identified across Operations and Marketing.',
        tone: 'warning',
      },
      {
        num: '04',
        tag: 'Support & Retention',
        title: 'Onboarding tickets dropped 27% after updating customer setup guides',
        detail:
          'New accounts reached full weekly usage 4 days faster than the previous quarter.',
        tone: 'positive',
      },
      {
        num: '05',
        tag: 'Inventory',
        title: 'Slow-moving seasonal stock tied up $42,000 in warehouse capital',
        detail:
          'Bundling these 5 SKUs with top sellers can clear excess inventory within 30 days.',
        tone: 'warning',
      },
    ],
  },
];

const CONNECTED_SYSTEMS = [
  {
    id: 'accounting',
    icon: DollarSign,
    name: 'Accounting',
    examples: 'QuickBooks, Xero, NetSuite, Sage',
    whatWeWatch:
      'Tracks cash flow, profit margins, overdue customer invoices, rising vendor expenses, and budget variances automatically.',
    liveAlert: 'Alert Caught: $31,500 in invoices crossed 45 days overdue while new orders kept shipping.',
  },
  {
    id: 'crm',
    icon: Users,
    name: 'CRM & Pipeline',
    examples: 'HubSpot, Salesforce, Pipedrive, Zoho',
    whatWeWatch:
      'Monitors win rates, stalled deals, sales rep cycle times, and renewal risks before quarterly targets slip.',
    liveAlert: 'Alert Caught: Enterprise close speed slowed 6 days—4 deals need executive outreach.',
  },
  {
    id: 'sales',
    icon: ShoppingCart,
    name: 'Sales & Orders',
    examples: 'Shopify, Stripe, POS, Order Systems',
    whatWeWatch:
      'Analyzes daily revenue, average order value, product mix, discount creep, and repeat buying frequency.',
    liveAlert: 'Alert Caught: Average order value dipped 3% due to unapproved summer bundle discounts.',
  },
  {
    id: 'inventory',
    icon: Package,
    name: 'Inventory',
    examples: 'Cin7, Fishbowl, NetSuite, Warehouse Logs',
    whatWeWatch:
      'Compares live stock levels against current sales speed to warn you weeks before stockouts or dead stock occur.',
    liveAlert: 'Alert Caught: Top-selling SKU #402 will run out in 11 days unless reordered today.',
  },
  {
    id: 'support',
    icon: Headphones,
    name: 'Customer Support',
    examples: 'Zendesk, Intercom, Freshdesk, Help Scout',
    whatWeWatch:
      'Connects ticket spikes, response delays, and complaint themes directly to customer churn and renewal risk.',
    liveAlert: 'Alert Caught: 7 high-value accounts logged 3x more urgent tickets over the past 14 days.',
  },
];

const EIGHT_FEATURES = [
  {
    icon: Layers,
    title: 'One-Click Data Connectors',
    desc: 'Connect your accounting, CRM, sales, inventory, and support platforms in minutes—with zero spreadsheets or manual uploads.',
  },
  {
    icon: MessageSquare,
    title: 'Plain-English Business Questions',
    desc: 'Ask direct questions like "Why did revenue decline in August?" and get clear, ranked answers in everyday language.',
  },
  {
    icon: BarChart3,
    title: 'Self-Updating Dashboards',
    desc: 'Every key revenue, margin, inventory, and retention scorecard updates itself automatically without anyone building charts.',
  },
  {
    icon: Bell,
    title: '24/7 Unusual-Trend Detection',
    desc: 'Watches your numbers continuously and flags sudden drops, margin leaks, or churn spikes before they hurt your quarter.',
  },
  {
    icon: TrendingUp,
    title: 'Revenue & Inventory Forecasting',
    desc: 'Projects next month’s cash flow, sales trajectory, and stock needs based on real cross-department momentum.',
  },
  {
    icon: Calendar,
    title: 'Automated Weekly & Monthly Reports',
    desc: 'Delivers crisp Monday morning briefings and board-ready monthly summaries straight to your inbox on schedule.',
  },
  {
    icon: FileText,
    title: 'Plain-English Executive Summaries',
    desc: 'Turns thousands of rows of numbers into short, scannable leadership takeaways anyone on your team can act on.',
  },
  {
    icon: Sparkles,
    title: 'Guided Cross-Department Exploration',
    desc: 'Click any number to immediately see how sales, support tickets, inventory, and invoices contributed to the result.',
  },
];

const FAQS = [
  {
    q: 'How is Hagtel different from standard dashboard tools or writing queries?',
    a: 'Traditional dashboard tools give you blank charts and expect you—or a hired analyst—to know what to look for and dig through tabs every week. Hagtel works like a proactive senior analyst: it monitors your whole business continuously, sends you the 5 most important changes every Monday morning, and explains why numbers moved in plain English.',
  },
  {
    q: 'Do we need a data analyst or technical staff to set up Hagtel?',
    a: 'Not at all. You simply sign into your existing accounting, CRM, sales, inventory, and support tools using guided one-click connectors. Most leadership teams see their first full cross-company briefing within 15 minutes.',
  },
  {
    q: 'Is our company’s financial and customer data kept private and secure?',
    a: 'Yes. Hagtel connects with read-only permissions so it can never alter your accounting books or CRM records, and all business information is encrypted and isolated strictly for your leadership team.',
  },
  {
    q: 'How do we join private testing?',
    a: 'Enter your work email in either early-access form on this page. Our team will reach out to set up a private workspace connected to your core business tools.',
  },
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Interactive "Ask Your Business" State
  const [selectedQuestionId, setSelectedQuestionId] = useState('august-rev');
  const [customQuestionInput, setCustomQuestionInput] = useState(
    EXECUTIVE_QUESTIONS[0].question
  );
  const [isThinking, setIsThinking] = useState(false);

  // Monday Morning Briefing State
  const [selectedBriefingId, setSelectedBriefingId] = useState('this-week');
  const [expandedChangeIdx, setExpandedChangeIdx] = useState(0);

  // 5-System Connected Pulse State
  const [activeSystemId, setActiveSystemId] = useState('accounting');

  // Watchdog vs Forecast Tab State
  const [insightMode, setInsightMode] = useState('watchdog');

  // ROI & Analyst Replacement Calculator State
  const [annualRevenueM, setAnnualRevenueM] = useState(8);
  const [toolsConnected, setToolsConnected] = useState(5);

  // FAQ Accordion State
  const [openFaq, setOpenFaq] = useState(0);

  // Early Access Form States
  const [heroEmail, setHeroEmail] = useState('');
  const [heroSubmitted, setHeroSubmitted] = useState(false);
  const [heroError, setHeroError] = useState('');

  const [pilotEmail, setPilotEmail] = useState('');
  const [pilotCompany, setPilotCompany] = useState('');
  const [pilotRole, setPilotRole] = useState('Founder / CEO');
  const [pilotSubmitted, setPilotSubmitted] = useState(false);
  const [pilotError, setPilotError] = useState('');

  const activeQuestion =
    EXECUTIVE_QUESTIONS.find((q) => q.id === selectedQuestionId) || EXECUTIVE_QUESTIONS[0];
  const activeBriefing =
    MONDAY_BRIEFINGS.find((b) => b.id === selectedBriefingId) || MONDAY_BRIEFINGS[0];
  const activeSystem =
    CONNECTED_SYSTEMS.find((s) => s.id === activeSystemId) || CONNECTED_SYSTEMS[0];

  const handleSelectPresetQuestion = (item) => {
    setIsThinking(true);
    setSelectedQuestionId(item.id);
    setCustomQuestionInput(item.question);
    setTimeout(() => setIsThinking(false), 320);
  };

  const handleAskCustomQuestion = (e) => {
    e.preventDefault();
    if (!customQuestionInput.trim()) return;
    setIsThinking(true);
    setTimeout(() => setIsThinking(false), 400);
  };

  // Savings Calculations
  const analystSalarySaved = 135000;
  const profitLeaksRecovered = Math.round(annualRevenueM * 1000000 * 0.018);
  const totalAnnualValue = analystSalarySaved + profitLeaksRecovered;
  const weeklyLeadershipHoursSaved = toolsConnected * 2 + 4;

  const isValidEmail = (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());

  const handleHeroSubmit = (e) => {
    e.preventDefault();
    if (!isValidEmail(heroEmail)) {
      setHeroError('Please enter a valid work email address.');
      return;
    }
    setHeroError('');
    setHeroSubmitted(true);
  };

  const handlePilotSubmit = (e) => {
    e.preventDefault();
    if (!isValidEmail(pilotEmail)) {
      setPilotError('Please enter a valid work email address.');
      return;
    }
    setPilotError('');
    setPilotSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-slate-900 font-sans">
      {/* =====================================================================
          STICKY BOARDROOM NAVIGATION BAR
      ====================================================================== */}
      <header className="sticky top-0 z-50 bg-[#FAF9F6]/95 backdrop-blur-md border-b border-stone-200/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-950 text-amber-400 flex items-center justify-center shadow-sm">
              <Briefcase className="w-5 h-5" />
            </div>
            <div className="flex items-center gap-2.5">
              <span className="text-2xl font-extrabold tracking-tight text-teal-950">
                Hagtel
              </span>
              <span className="hidden sm:inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-950">
                Private Beta
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
            <a href="#ask-hagtel" className="hover:text-teal-950 transition">
              Ask Your Business
            </a>
            <a href="#monday-briefing" className="hover:text-teal-950 transition">
              Monday Briefings
            </a>
            <a href="#connected-tools" className="hover:text-teal-950 transition">
              5-System Sync
            </a>
            <a href="#capabilities" className="hover:text-teal-950 transition">
              Capabilities
            </a>
            <a href="#savings-calculator" className="hover:text-teal-950 transition">
              ROI Calculator
            </a>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center">
            <a
              href="#early-access"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-950 hover:bg-teal-900 text-white text-sm font-bold shadow-sm transition"
            >
              Request Early Access
              <ArrowRight className="w-4 h-4 text-amber-400" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-stone-200/70"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#FAF9F6] border-b border-stone-200 px-4 pt-3 pb-6 space-y-3">
            <a
              href="#ask-hagtel"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 font-semibold text-slate-700"
            >
              Ask Your Business Anything
            </a>
            <a
              href="#monday-briefing"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 font-semibold text-slate-700"
            >
              Monday Morning Briefings
            </a>
            <a
              href="#connected-tools"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 font-semibold text-slate-700"
            >
              5-Department Live Sync
            </a>
            <a
              href="#capabilities"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 font-semibold text-slate-700"
            >
              All 8 Analyst Capabilities
            </a>
            <a
              href="#savings-calculator"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 font-semibold text-slate-700"
            >
              Analyst & Profit Calculator
            </a>
            <a
              href="#early-access"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center py-3 rounded-xl bg-teal-950 text-white font-bold"
            >
              Join Private Testing
            </a>
          </div>
        )}
      </header>

      {/* =====================================================================
          SECTION 1: EXECUTIVE HERO + INTERACTIVE "ASK YOUR BUSINESS" CONSOLE
      ====================================================================== */}
      <section
        id="ask-hagtel"
        className="pt-12 pb-20 lg:pt-20 lg:pb-24 border-b border-stone-200 bg-gradient-to-b from-white via-[#FAF9F6] to-stone-100/80"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left 6 Cols: Executive Promise & Email Signup */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-950 text-amber-300 text-xs sm:text-sm font-bold shadow-sm">
                <Sparkles className="w-4 h-4 text-amber-400" />
                Your 24/7 Senior Business Analyst — Without the $135K Salary
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-teal-950 leading-[1.08]">
                Stop Guessing Why Numbers Moved. Just Ask Your Business.
              </h1>

              <p className="text-lg sm:text-xl text-slate-600 leading-relaxed">
                Hagtel connects your accounting, CRM, sales, inventory, and customer support
                tools—monitoring your entire company around the clock, sending you the 5 biggest
                changes every Monday morning, and answering tough leadership questions in plain
                English.
              </p>

              {/* Hero Email Capture */}
              <div className="pt-1 max-w-xl">
                {!heroSubmitted ? (
                  <form onSubmit={handleHeroSubmit} className="space-y-2.5">
                    <div className="flex flex-col sm:flex-row gap-3">
                      <input
                        type="email"
                        value={heroEmail}
                        onChange={(e) => setHeroEmail(e.target.value)}
                        placeholder="Enter your work email (e.g. founder@company.com)"
                        required
                        className="flex-1 px-4 py-3.5 rounded-xl bg-white border border-stone-300 text-slate-950 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-900 text-base shadow-sm"
                      />
                      <button
                        type="submit"
                        className="px-6 py-3.5 rounded-xl bg-teal-950 hover:bg-teal-900 text-white font-bold text-base shadow-md transition flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
                      >
                        Request Early Access
                        <ArrowRight className="w-4 h-4 text-amber-400" />
                      </button>
                    </div>
                    {heroError && (
                      <p className="text-sm text-rose-600 font-semibold">{heroError}</p>
                    )}
                    <p className="text-xs text-slate-500 flex flex-wrap items-center gap-x-4 gap-y-1">
                      <span className="inline-flex items-center gap-1">
                        <Check className="w-3.5 h-3.5 text-emerald-700" /> Connects in 10 minutes
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Check className="w-3.5 h-3.5 text-emerald-700" /> Zero spreadsheets or
                        custom reports required
                      </span>
                    </p>
                  </form>
                ) : (
                  <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-start gap-3.5">
                    <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-extrabold text-emerald-950 text-base">
                        Private Testing Priority Confirmed!
                      </p>
                      <p className="text-sm text-emerald-800 mt-1">
                        Thank you! Our production and onboarding specialists will reach out to{' '}
                        <span className="font-bold">{heroEmail}</span> shortly to set up your
                        private business analyst workspace.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Bold Business Benchmarks */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-stone-200 max-w-lg">
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-teal-950">3 sec</p>
                  <p className="text-xs sm:text-sm text-slate-600 font-medium">
                    Plain-English root-cause answers
                  </p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-emerald-700">24 / 7</p>
                  <p className="text-xs sm:text-sm text-slate-600 font-medium">
                    Continuous company monitoring
                  </p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-amber-600">5 tools</p>
                  <p className="text-xs sm:text-sm text-slate-600 font-medium">
                    Analyzed together automatically
                  </p>
                </div>
              </div>
            </div>

            {/* Right 6 Cols: Interactive "Ask Your Business Anything" Root-Cause Card */}
            <div className="lg:col-span-6">
              <div className="bg-teal-950 text-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-teal-900">
                <div className="flex items-center justify-between pb-4 border-b border-teal-900">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-amber-400" />
                    <span className="text-xs font-extrabold uppercase tracking-wider text-teal-200">
                      Executive Root-Cause Desk
                    </span>
                  </div>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    5 Systems Live
                  </span>
                </div>

                {/* Preset Executive Questions */}
                <div className="mt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-teal-300 mb-2">
                    Click a Leadership Question to Test:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {EXECUTIVE_QUESTIONS.map((q) => (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => handleSelectPresetQuestion(q)}
                        className={`text-xs font-bold px-3 py-1.5 rounded-lg transition cursor-pointer ${
                          selectedQuestionId === q.id
                            ? 'bg-amber-400 text-teal-950 shadow'
                            : 'bg-teal-900/80 text-teal-100 hover:bg-teal-800'
                        }`}
                      >
                        {q.pill}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Editable Question Input */}
                <form onSubmit={handleAskCustomQuestion} className="mt-4">
                  <div className="bg-teal-900/50 border border-teal-800 rounded-2xl p-3 flex flex-col sm:flex-row gap-2.5 focus-within:border-amber-400 transition">
                    <input
                      type="text"
                      value={customQuestionInput}
                      onChange={(e) => setCustomQuestionInput(e.target.value)}
                      className="flex-1 bg-transparent text-white text-sm sm:text-base font-semibold focus:outline-none px-1"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-teal-950 font-extrabold text-xs whitespace-nowrap transition cursor-pointer"
                    >
                      Ask Hagtel
                    </button>
                  </div>
                </form>

                {/* Structured Root-Cause Breakdown Output */}
                <div
                  className={`mt-5 space-y-3.5 transition-opacity duration-200 ${
                    isThinking ? 'opacity-40' : 'opacity-100'
                  }`}
                >
                  <div className="p-4 rounded-2xl bg-teal-900/70 border border-teal-800">
                    <p className="text-base sm:text-lg font-extrabold text-white">
                      {activeQuestion.headline}
                    </p>
                    <p className="text-xs sm:text-sm text-amber-300 font-bold mt-1">
                      Most significant change: {activeQuestion.mostSignificant}
                    </p>
                  </div>

                  {/* Primary Factors List */}
                  <div className="space-y-2">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-teal-300">
                      Primary Contributing Factors:
                    </p>
                    {activeQuestion.factors.map((f) => (
                      <div
                        key={f.rank}
                        className="p-3 rounded-xl bg-teal-950/90 border border-teal-800/90 flex items-start justify-between gap-3"
                      >
                        <div>
                          <p className="text-sm font-bold text-white">
                            {f.rank}. {f.label}{' '}
                            <span className="text-amber-400 font-extrabold ml-1">{f.change}</span>
                          </p>
                          <p className="text-xs text-teal-200/80 mt-0.5">{f.detail}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Actionable Next Step */}
                  <div className="p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-xs sm:text-sm text-emerald-200 font-medium">
                    {activeQuestion.recommendation}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2: MONDAY MORNING EXECUTIVE BRIEFING (THE KILLER DIFFERENCE)
      ====================================================================== */}
      <section id="monday-briefing" className="py-20 bg-white border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-xs font-extrabold uppercase tracking-widest text-teal-800">
              Proactive Intelligence — Not Another Blank Dashboard
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-teal-950">
              Every Monday Morning: “Here Are the Five Most Important Changes in Your Business”
            </h2>
            <p className="mt-3 text-base sm:text-lg text-slate-600">
              You shouldn’t have to hunt through charts to spot trouble. Hagtel reviews every
              department over the weekend and briefs you before your first Monday meeting.
            </p>

            {/* Briefing Period Switcher */}
            <div className="mt-6 inline-flex p-1.5 rounded-2xl bg-stone-100 border border-stone-200">
              {MONDAY_BRIEFINGS.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => {
                    setSelectedBriefingId(b.id);
                    setExpandedChangeIdx(0);
                  }}
                  className={`px-5 py-2 rounded-xl text-sm font-bold transition cursor-pointer ${
                    selectedBriefingId === b.id
                      ? 'bg-teal-950 text-white shadow'
                      : 'text-slate-700 hover:text-teal-950'
                  }`}
                >
                  {b.tabLabel}
                </button>
              ))}
            </div>
          </div>

          {/* Executive Memo Card */}
          <div className="bg-[#FAF9F6] rounded-3xl p-6 sm:p-10 border border-stone-200 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-6 border-b border-stone-200">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-amber-700">
                  Automated Executive Briefing
                </span>
                <h3 className="text-2xl font-extrabold text-teal-950 mt-0.5">
                  {activeBriefing.dateTitle}
                </h3>
                <p className="text-sm text-slate-600 mt-1">{activeBriefing.subtitle}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-1.5 rounded-full bg-teal-950 text-amber-300 w-fit">
                <Calendar className="w-3.5 h-3.5" />
                Delivered Every Monday 8:00 AM
              </span>
            </div>

            <div className="mt-6 space-y-3">
              {activeBriefing.changes.map((item, idx) => {
                const isExpanded = expandedChangeIdx === idx;
                return (
                  <div
                    key={item.num}
                    onClick={() => setExpandedChangeIdx(idx)}
                    className={`p-5 rounded-2xl border transition cursor-pointer ${
                      isExpanded
                        ? 'bg-white border-teal-800 shadow-md'
                        : 'bg-white/60 border-stone-200 hover:border-teal-400'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-extrabold text-teal-900 bg-teal-100 px-2.5 py-1 rounded-lg">
                          #{item.num}
                        </span>
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                          {item.tag}
                        </span>
                      </div>
                      <span
                        className={`text-xs font-extrabold px-2.5 py-0.5 rounded-full w-fit ${
                          item.tone === 'positive'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-100 text-amber-900'
                        }`}
                      >
                        {item.tone === 'positive' ? 'Growth Opportunity' : 'Action Recommended'}
                      </span>
                    </div>

                    <h4 className="text-base sm:text-lg font-extrabold text-slate-950 mt-2.5">
                      {item.title}
                    </h4>

                    {isExpanded && (
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed pt-2 border-t border-stone-100">
                        {item.detail}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3: INTERACTIVE 5-DEPARTMENT UNIFIED PULSE HUB
      ====================================================================== */}
      <section id="connected-tools" className="py-20 bg-[#FAF9F6] border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-xs font-extrabold uppercase tracking-widest text-teal-800">
              Complete Cross-Company Visibility
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-teal-950">
              Connects All Five Core Systems So Nothing Falls Through the Cracks
            </h2>
            <p className="mt-3 text-base sm:text-lg text-slate-600">
              Click any department below to see how Hagtel connects the dots between your tools.
            </p>
          </div>

          {/* 5 System Selector Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-8">
            {CONNECTED_SYSTEMS.map((sys) => {
              const Icon = sys.icon;
              const isSelected = activeSystemId === sys.id;
              return (
                <button
                  key={sys.id}
                  type="button"
                  onClick={() => setActiveSystemId(sys.id)}
                  className={`p-4 rounded-2xl border text-left transition cursor-pointer ${
                    isSelected
                      ? 'bg-teal-950 text-white border-teal-950 shadow-lg'
                      : 'bg-white text-slate-900 border-stone-200 hover:border-teal-400'
                  }`}
                >
                  <Icon
                    className={`w-5 h-5 mb-2 ${
                      isSelected ? 'text-amber-400' : 'text-teal-800'
                    }`}
                  />
                  <p className="font-extrabold text-sm sm:text-base">{sys.name}</p>
                  <p
                    className={`text-[11px] mt-0.5 ${
                      isSelected ? 'text-teal-200' : 'text-slate-500'
                    }`}
                  >
                    {sys.examples}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Selected System Spotlight Card */}
          <div className="bg-white rounded-3xl p-7 sm:p-10 border border-stone-200 shadow-md grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <span className="inline-block text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-teal-50 text-teal-900">
                Continuous Monitoring • {activeSystem.name}
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-teal-950">
                {activeSystem.whatWeWatch}
              </h3>
              <p className="text-sm text-slate-500">
                Works seamlessly with {activeSystem.examples}
              </p>
            </div>
            <div className="lg:col-span-5 p-6 rounded-2xl bg-amber-50 border border-amber-200 space-y-2">
              <div className="flex items-center gap-2 text-amber-800 text-xs font-extrabold uppercase">
                <AlertTriangle className="w-4 h-4" />
                Real Cross-System Catch
              </div>
              <p className="text-sm sm:text-base font-bold text-slate-900">
                {activeSystem.liveAlert}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: PROACTIVE BUSINESS ANALYST VS. STATIC CHART DASHBOARDS
      ====================================================================== */}
      <section className="py-20 bg-white border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-xs font-extrabold uppercase tracking-widest text-teal-800">
              Why Busy Founders Switch to Hagtel
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-teal-950">
              More Than a Question Box—An Analyst Who Watches Your Business Every Day
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Old Static Tools */}
            <div className="bg-stone-50 rounded-3xl p-8 border border-stone-200">
              <span className="inline-block text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-rose-100 text-rose-800 mb-4">
                Traditional Dashboards & Spreadsheets
              </span>
              <h3 className="text-2xl font-extrabold text-slate-900 mb-5">
                You Only Find Problems After It’s Too Late
              </h3>
              <ul className="space-y-4 text-slate-600 text-sm sm:text-base">
                <li className="flex items-start gap-3">
                  <X className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-slate-900">Sits silent until you log in</strong> and
                    manually click through 15 different charts and filters.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <X className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-slate-900">Shows what happened, never why</strong>—leaving
                    you to guess whether sales dropped from pricing, churn, or stockouts.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <X className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-slate-900">Keeps departments isolated</strong> so
                    accounting, sales, and support data never talk to each other.
                  </span>
                </li>
              </ul>
            </div>

            {/* Hagtel Proactive Analyst */}
            <div className="bg-teal-950 text-white rounded-3xl p-8 shadow-xl border border-teal-900">
              <span className="inline-block text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 mb-4">
                The Hagtel Proactive Analyst
              </span>
              <h3 className="text-2xl font-extrabold text-white mb-5">
                Brings Every Important Change Straight to You
              </h3>
              <ul className="space-y-4 text-teal-100 text-sm sm:text-base">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">Delivers Monday morning briefings</strong> listing
                    the 5 biggest changes in your company automatically.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">Explains exact root causes</strong> in plain
                    English whenever you ask why a metric rose or fell.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">Connects all 5 core systems</strong> so you see
                    the whole business picture on one screen.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5: INTERACTIVE UNUSUAL-TREND WATCHDOG & 90-DAY FORECASTER
      ====================================================================== */}
      <section className="py-20 bg-[#FAF9F6] border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <p className="text-xs font-extrabold uppercase tracking-widest text-teal-800">
              Early Warnings & Forward Planning
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-teal-950">
              Spot Hidden Profit Leaks Today & See Next Quarter’s Trajectory Clearly
            </h2>

            <div className="mt-6 inline-flex p-1.5 rounded-2xl bg-stone-200/70">
              <button
                type="button"
                onClick={() => setInsightMode('watchdog')}
                className={`px-5 py-2.5 rounded-xl text-sm font-bold transition cursor-pointer ${
                  insightMode === 'watchdog'
                    ? 'bg-teal-950 text-white shadow'
                    : 'text-slate-700 hover:text-teal-950'
                }`}
              >
                24/7 Unusual-Trend Watchdog
              </button>
              <button
                type="button"
                onClick={() => setInsightMode('forecast')}
                className={`px-5 py-2.5 rounded-xl text-sm font-bold transition cursor-pointer ${
                  insightMode === 'forecast'
                    ? 'bg-teal-950 text-white shadow'
                    : 'text-slate-700 hover:text-teal-950'
                }`}
              >
                90-Day Revenue & Cash Forecast
              </button>
            </div>
          </div>

          {insightMode === 'watchdog' ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  badge: 'Margin Alert',
                  title: 'Gross margin on wholesale orders slipped 4.2% this week',
                  detail:
                    'Triggered by rising raw material supplier bills not yet reflected in sales quote templates.',
                },
                {
                  badge: 'Retention Alert',
                  title: 'Repeat order frequency dipped 18% in Northeast region',
                  detail:
                    'Correlates with 3-day shipping delays from regional carrier over the past fortnight.',
                },
                {
                  badge: 'Cash Alert',
                  title: '4 top accounts exceeded their normal 30-day payment window',
                  detail:
                    '$58,400 in expected cash receipts shifted into next month unless followed up this week.',
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="bg-white rounded-3xl p-7 border border-stone-200 shadow-sm space-y-3"
                >
                  <span className="inline-block text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-amber-100 text-amber-900">
                    {card.badge}
                  </span>
                  <h3 className="text-lg font-extrabold text-teal-950">{card.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{card.detail}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-7 sm:p-10 border border-stone-200 shadow-lg">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-stone-200">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">
                    Rolling 90-Day Business Projection
                  </span>
                  <h3 className="text-2xl font-extrabold text-teal-950 mt-1">
                    Projected Q4 Revenue: $1.42M (+14.5% Over Prior Quarter)
                  </h3>
                </div>
                <span className="px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-800 text-xs font-extrabold">
                  Updated Live From Pipeline & Repeat Orders
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-6">
                <div className="p-5 rounded-2xl bg-stone-50 border border-stone-200">
                  <p className="text-xs font-bold uppercase text-slate-500">Month 1 Projection</p>
                  <p className="text-2xl font-extrabold text-teal-950 mt-1">$448,000</p>
                  <p className="text-xs text-emerald-700 font-semibold mt-1">
                    92% backed by signed contracts & repeat subscriptions
                  </p>
                </div>
                <div className="p-5 rounded-2xl bg-stone-50 border border-stone-200">
                  <p className="text-xs font-bold uppercase text-slate-500">Month 2 Projection</p>
                  <p className="text-2xl font-extrabold text-teal-950 mt-1">$472,000</p>
                  <p className="text-xs text-slate-600 mt-1">
                    Requires stocking 1,200 extra units of top 3 SKUs by Oct 15
                  </p>
                </div>
                <div className="p-5 rounded-2xl bg-stone-50 border border-stone-200">
                  <p className="text-xs font-bold uppercase text-slate-500">Month 3 Projection</p>
                  <p className="text-2xl font-extrabold text-teal-950 mt-1">$500,000</p>
                  <p className="text-xs text-amber-700 font-semibold mt-1">
                    Hiring 1 support specialist recommended to keep response times fast
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* =====================================================================
          SECTION 6: COMPLETE 8-CAPABILITY EXECUTIVE INTELLIGENCE SUITE
      ====================================================================== */}
      <section id="capabilities" className="py-20 bg-white border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-xs font-extrabold uppercase tracking-widest text-teal-800">
              Complete Analyst Toolkit
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-teal-950">
              Eight Essential Business Intelligence Capabilities Built Into One Workspace
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {EIGHT_FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="bg-[#FAF9F6] rounded-2xl p-6 border border-stone-200 hover:border-teal-500 transition"
                >
                  <div className="w-11 h-11 rounded-xl bg-teal-950 text-amber-400 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-extrabold text-teal-950 mb-2">{feat.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{feat.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 7: INTERACTIVE ANALYST & PROFIT-LEAK SAVINGS CALCULATOR
      ====================================================================== */}
      <section id="savings-calculator" className="py-20 bg-[#FAF9F6] border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-teal-950 text-white rounded-3xl p-7 sm:p-12 shadow-2xl border border-teal-900">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-extrabold uppercase tracking-wider">
                  <Sliders className="w-4 h-4" />
                  Executive Value & Savings Calculator
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight">
                  See What Replacing Manual Reporting & Catching Profit Leaks Adds Up To
                </h2>

                {/* Slider 1 */}
                <div className="space-y-2 pt-2">
                  <div className="flex justify-between text-sm font-bold">
                    <span className="text-teal-200">Annual Company Revenue</span>
                    <span className="text-amber-400 text-lg">${annualRevenueM}M / year</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="50"
                    step="1"
                    value={annualRevenueM}
                    onChange={(e) => setAnnualRevenueM(Number(e.target.value))}
                    className="w-full accent-amber-400 cursor-pointer"
                  />
                </div>

                {/* Slider 2 */}
                <div className="space-y-2 pt-2">
                  <div className="flex justify-between text-sm font-bold">
                    <span className="text-teal-200">Business Software Tools Connected</span>
                    <span className="text-amber-400 text-lg">{toolsConnected} Systems</span>
                  </div>
                  <input
                    type="range"
                    min="2"
                    max="12"
                    step="1"
                    value={toolsConnected}
                    onChange={(e) => setToolsConnected(Number(e.target.value))}
                    className="w-full accent-amber-400 cursor-pointer"
                  />
                </div>
              </div>

              {/* Output Panel */}
              <div className="lg:col-span-6 bg-teal-900/60 rounded-2xl p-6 sm:p-8 border border-teal-800 space-y-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-teal-300">
                    Estimated Annual Combined Value
                  </p>
                  <p className="text-4xl sm:text-5xl font-extrabold text-emerald-400 mt-1">
                    ${totalAnnualValue.toLocaleString()}
                    <span className="text-base font-medium text-teal-200"> / year</span>
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-teal-800">
                  <div className="p-4 rounded-xl bg-teal-950/80 border border-teal-800">
                    <p className="text-xs font-bold uppercase text-amber-400">
                      Analyst Hire Saved
                    </p>
                    <p className="text-2xl font-extrabold text-white mt-1">$135,000 / yr</p>
                  </div>
                  <div className="p-4 rounded-xl bg-teal-950/80 border border-teal-800">
                    <p className="text-xs font-bold uppercase text-emerald-400">
                      Leadership Time Freed
                    </p>
                    <p className="text-2xl font-extrabold text-white mt-1">
                      {weeklyLeadershipHoursSaved} hrs / wk
                    </p>
                  </div>
                </div>

                <a
                  href="#early-access"
                  className="block w-full py-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-teal-950 font-extrabold text-center transition"
                >
                  Request Early Access For Your Business
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 8: 3-STEP 10-MINUTE SETUP & SMB LEADER FAQ
      ====================================================================== */}
      <section className="py-20 bg-white border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-xs font-extrabold uppercase tracking-widest text-teal-800">
              Zero IT Setup Required
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-teal-950">
              Connect Your Tools in 10 Minutes & Get Your First Briefing Tomorrow
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mb-20">
            {[
              {
                step: '01',
                title: 'Connect Your Business Tools',
                desc: 'Sign into your accounting, CRM, sales, inventory, and support accounts with guided one-click connections.',
              },
              {
                step: '02',
                title: 'Hagtel Learns Your Normal Patterns',
                desc: 'Within minutes, Hagtel reviews your historical performance across every department to spot baselines and hidden anomalies.',
              },
              {
                step: '03',
                title: 'Get Monday Briefings & Ask Anything',
                desc: 'Receive weekly executive summaries automatically and type any question whenever you need instant root-cause answers.',
              },
            ].map((s) => (
              <div
                key={s.step}
                className="bg-[#FAF9F6] rounded-3xl p-7 border border-stone-200 shadow-sm"
              >
                <span className="text-3xl font-extrabold text-teal-800/35">{s.step}</span>
                <h3 className="text-xl font-extrabold text-teal-950 mt-3 mb-2">{s.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>

          {/* FAQ Accordion */}
          <div className="max-w-4xl mx-auto space-y-4">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-teal-950 text-center mb-8">
              Questions From Business Owners & Executive Leaders
            </h3>
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-stone-200 bg-[#FAF9F6] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-bold text-teal-950 text-base hover:bg-stone-100 transition cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-500 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-2 text-sm sm:text-base text-slate-600 leading-relaxed border-t border-stone-200/70">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 9: PRIVATE TESTING REGISTRATION HUB & FOOTER
      ====================================================================== */}
      <section id="early-access" className="py-20 bg-teal-950 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-teal-900/50 rounded-3xl p-8 sm:p-14 border border-teal-800 shadow-2xl text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/20 border border-amber-400/40 text-amber-300 text-xs font-extrabold uppercase tracking-wider mb-5">
              <Building2 className="w-4 h-4" />
              Limited Private Testing Cohort
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight max-w-3xl mx-auto leading-tight">
              Ready to Put a 24/7 Business Analyst Inside Your Company?
            </h2>

            <p className="mt-4 text-base sm:text-lg text-teal-100/85 max-w-2xl mx-auto">
              Join our private testing cohort today. Submit your business email below and we will
              prepare a dedicated Hagtel workspace connected to your core operating tools.
            </p>

            {/* Bottom Early Access Form */}
            <div className="mt-8 max-w-2xl mx-auto">
              {!pilotSubmitted ? (
                <form onSubmit={handlePilotSubmit} className="space-y-4 text-left">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <input
                      type="text"
                      value={pilotCompany}
                      onChange={(e) => setPilotCompany(e.target.value)}
                      placeholder="Company Name"
                      className="px-4 py-3.5 rounded-xl bg-teal-950 border border-teal-800 text-white placeholder-teal-300/50 focus:outline-none focus:ring-2 focus:ring-amber-400 text-sm"
                    />
                    <input
                      type="email"
                      value={pilotEmail}
                      onChange={(e) => setPilotEmail(e.target.value)}
                      placeholder="Work Email Address *"
                      required
                      className="px-4 py-3.5 rounded-xl bg-teal-950 border border-teal-800 text-white placeholder-teal-300/50 focus:outline-none focus:ring-2 focus:ring-amber-400 text-sm"
                    />
                    <select
                      value={pilotRole}
                      onChange={(e) => setPilotRole(e.target.value)}
                      className="px-4 py-3.5 rounded-xl bg-teal-950 border border-teal-800 text-white focus:outline-none focus:ring-2 focus:ring-amber-400 text-sm"
                    >
                      <option value="Founder / CEO">Founder / CEO</option>
                      <option value="COO / Head of Operations">COO / Head of Operations</option>
                      <option value="CFO / Head of Finance">CFO / Head of Finance</option>
                      <option value="VP Sales / General Manager">
                        VP Sales / General Manager
                      </option>
                    </select>
                  </div>

                  {pilotError && (
                    <p className="text-sm text-rose-300 font-semibold">{pilotError}</p>
                  )}

                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-teal-950 font-extrabold text-base sm:text-lg shadow-lg transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Join Private Testing & Request Early Access
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </form>
              ) : (
                <div className="p-6 rounded-2xl bg-emerald-500/15 border border-emerald-400/40 text-left flex items-start gap-4">
                  <CheckCircle2 className="w-7 h-7 text-emerald-300 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-lg font-extrabold text-white">
                      Early Access Request Confirmed
                    </h3>
                    <p className="text-sm sm:text-base text-emerald-100 mt-1">
                      Thank you{pilotCompany ? `, ${pilotCompany}` : ''}! Our production and
                      onboarding team will be in touch with{' '}
                      <span className="font-bold underline">{pilotEmail}</span> shortly to set up
                      your private Hagtel workspace.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Footer Bottom Bar */}
          <footer className="mt-16 pt-8 border-t border-teal-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-teal-300/80">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-amber-400 text-teal-950 flex items-center justify-center">
                <Briefcase className="w-4 h-4" />
              </div>
              <span className="font-extrabold text-white text-base">Hagtel</span>
              <span className="text-teal-400/70">— Proactive Business Intelligence for SMBs</span>
            </div>
            <p>© {new Date().getFullYear()} Hagtel Inc. (hagtel.com). All rights reserved.</p>
          </footer>
        </div>
      </section>
    </div>
  );
}