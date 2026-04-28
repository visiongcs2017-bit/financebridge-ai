import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  BadgeCheck,
  Banknote,
  BarChart3,
  Bot,
  Building2,
  CheckCircle2,
  ChevronRight,
  CircleDollarSign,
  CloudUpload,
  DatabaseZap,
  FileSpreadsheet,
  Gauge,
  Home,
  Link2,
  Lock,
  LogOut,
  PlugZap,
  ReceiptText,
  RefreshCcw,
  Search,
  Send,
  Settings,
  ShieldCheck,
  Sparkles,
  Upload,
  User,
  WalletCards,
  Workflow,
  XCircle,
} from "lucide-react";

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`bg-white ${className}`}>{children}</div>;
}

function CardContent({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={className}>{children}</div>;
}

function Button({
  children,
  onClick,
  className = "",
  disabled = false,
  variant,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  variant?: "outline";
}) {
  const base = "inline-flex items-center justify-center px-4 py-2 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-50";
  const outline = variant === "outline" ? "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50" : "";
  return (
    <button onClick={onClick} disabled={disabled} className={`${base} ${outline} ${className}`}>
      {children}
    </button>
  );
}

const STORAGE_KEY = "financebridge_ai_v1";

type PageKey =
  | "dashboard"
  | "company"
  | "integrations"
  | "upload"
  | "mapping"
  | "ap"
  | "ar"
  | "bank"
  | "ai"
  | "posting"
  | "compliance"
  | "reports"
  | "settings";

type UserProfile = {
  name: string;
  email: string;
  role: string;
};

type CompanyProfile = {
  companyName: string;
  country: string;
  currency: string;
  vatNumber: string;
  industry: string;
  accountingSystem: string;
  financialYearStart: string;
};

type AppState = {
  isAuthenticated: boolean;
  user: UserProfile;
  company: CompanyProfile;
};

const defaultState: AppState = {
  isAuthenticated: false,
  user: {
    name: "Mohamed Azhar",
    email: "saleem@example.com",
    role: "Finance Consultant",
  },
  company: {
    companyName: "Demo GCC Trading LLC",
    country: "Saudi Arabia",
    currency: "SAR",
    vatNumber: "300000000000003",
    industry: "F&B / Restaurants",
    accountingSystem: "QuickBooks Online",
    financialYearStart: "January",
  },
};

const menuItems: { key: PageKey; label: string; icon: React.ElementType }[] = [
  { key: "dashboard", label: "Dashboard", icon: Home },
  { key: "company", label: "Company Setup", icon: Building2 },
  { key: "integrations", label: "Integrations", icon: PlugZap },
  { key: "upload", label: "Upload Center", icon: CloudUpload },
  { key: "mapping", label: "Mapping Center", icon: DatabaseZap },
  { key: "ap", label: "AP Control", icon: ReceiptText },
  { key: "ar", label: "AR Control", icon: CircleDollarSign },
  { key: "bank", label: "Bank Recon", icon: Banknote },
  { key: "ai", label: "AI CFO Chat", icon: Bot },
  { key: "posting", label: "Posting Approvals", icon: Workflow },
  { key: "compliance", label: "Compliance", icon: ShieldCheck },
  { key: "reports", label: "Reports", icon: BarChart3 },
  { key: "settings", label: "Settings", icon: Settings },
];

const integrations = [
  {
    name: "QuickBooks Online",
    status: "Connected",
    health: 94,
    lastSync: "Today, 09:18",
    note: "Bills, invoices, chart of accounts",
  },
  {
    name: "Zoho Books",
    status: "Ready",
    health: 0,
    lastSync: "Not connected",
    note: "VAT, journals, customers, vendors",
  },
  {
    name: "Xero",
    status: "Ready",
    health: 0,
    lastSync: "Not connected",
    note: "Invoices, contacts, reports",
  },
  {
    name: "Tally Bridge",
    status: "Bridge Required",
    health: 0,
    lastSync: "Not configured",
    note: "XML/ODBC/local connector",
  },
  {
    name: "Foodics POS",
    status: "Coming Soon",
    health: 0,
    lastSync: "Coming soon",
    note: "Sales, branches, settlements",
  },
  {
    name: "Excel / CSV",
    status: "Available",
    health: 100,
    lastSync: "Manual upload",
    note: "AP, AR, bank, sales imports",
  },
];

const kpis = [
  { label: "Cash Balance", value: "SAR 428,600", change: "+8.2%", icon: WalletCards },
  { label: "Receivables", value: "SAR 312,900", change: "42% overdue", icon: CircleDollarSign },
  { label: "Payables", value: "SAR 186,400", change: "18 due soon", icon: ReceiptText },
  { label: "VAT Payable", value: "SAR 38,750", change: "Est. this month", icon: ShieldCheck },
  { label: "Cash Risk", value: "Low", change: "Next 30 days", icon: Gauge },
  { label: "Close Score", value: "82%", change: "7 items pending", icon: CheckCircle2 },
];

const approvalRows = [
  {
    source: "Supplier Invoice",
    party: "ABC Trading Co.",
    amount: "SAR 3,220",
    entry: "Dr Food Cost / Dr Input VAT / Cr Supplier Payable",
    confidence: "94%",
    status: "Review",
  },
  {
    source: "Bank Charge",
    party: "Al Rajhi Bank",
    amount: "SAR 185",
    entry: "Dr Bank Charges / Cr Bank",
    confidence: "98%",
    status: "Ready",
  },
  {
    source: "Accrual",
    party: "Monthly Rent",
    amount: "SAR 22,000",
    entry: "Dr Rent Expense / Cr Accrued Expenses",
    confidence: "89%",
    status: "Needs Approval",
  },
];

const fieldMappings = [
  ["Vendor", "Supplier Name", "98%", "Approved"],
  ["Inv Date", "Invoice Date", "97%", "Approved"],
  ["Total", "Gross Amount", "95%", "Approved"],
  ["Tax", "VAT Amount", "91%", "Review"],
  ["Terms", "Payment Terms", "86%", "Review"],
];

const apRows = [
  ["ABC Trading Co.", "INV-4587", "SAR 3,220", "15 May 2026", "Pending"],
  ["Fresh Food Supply", "FFS-901", "SAR 18,450", "05 May 2026", "Due Soon"],
  ["Packaging Hub", "PH-118", "SAR 7,800", "30 Apr 2026", "Overdue"],
];

const arRows = [
  ["B2B Client A", "SI-2091", "SAR 42,000", "10 May 2026", "Pending"],
  ["Event Client B", "SI-2082", "SAR 17,500", "02 May 2026", "Due Soon"],
  ["Corporate Client C", "SI-2074", "SAR 63,900", "20 Apr 2026", "Overdue"],
];

const bankRows = [
  ["28 Apr 2026", "POS Settlement", "SAR 8,920", "Matched"],
  ["27 Apr 2026", "Supplier Payment", "SAR 4,300", "Matched"],
  ["26 Apr 2026", "Unknown Transfer", "SAR 1,250", "Review"],
];

function loadState(): AppState {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? { ...defaultState, ...JSON.parse(saved) } : defaultState;
  } catch {
    return defaultState;
  }
}

function Pill({ children, tone = "neutral" }: { children: React.ReactNode; tone?: "green" | "yellow" | "red" | "blue" | "neutral" }) {
  const styles = {
    green: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    yellow: "bg-amber-50 text-amber-700 ring-amber-200",
    red: "bg-rose-50 text-rose-700 ring-rose-200",
    blue: "bg-blue-50 text-blue-700 ring-blue-200",
    neutral: "bg-slate-50 text-slate-700 ring-slate-200",
  };
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ring-1 ${styles[tone]}`}>{children}</span>;
}

function SectionHeader({ title, subtitle, action }: { title: string; subtitle: string; action?: React.ReactNode }) {
  return (
    <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-950">{title}</h1>
        <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
      </div>
      {action}
    </div>
  );
}

function AuthPage({ onLogin }: { onLogin: () => void }) {
  const [email, setEmail] = useState("saleem@example.com");
  const [password, setPassword] = useState("demo123");

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,#e0f2fe,transparent_30%),linear-gradient(135deg,#f8fafc,#eef2ff)] p-4 text-slate-950">
      <div className="mx-auto grid min-h-[calc(100vh-2rem)] max-w-6xl items-center gap-8 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm ring-1 ring-slate-200">
            <Sparkles className="h-4 w-4" /> AI Finance Control Layer
          </div>
          <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-6xl">
            FinanceBridge AI
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
            Connect existing accounting systems, analyze business risk, approve entries, and post back to QuickBooks, Zoho, Xero, Tally, or Excel workflows.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {[
              ["Connect", Link2],
              ["Analyze", Bot],
              ["Approve & Post", BadgeCheck],
            ].map(([label, Icon]) => (
              <div key={label as string} className="rounded-2xl bg-white/80 p-4 shadow-sm ring-1 ring-slate-200">
                {React.createElement(Icon as React.ElementType, { className: "mb-3 h-5 w-5 text-slate-700" })}
                <div className="font-semibold">{label as string}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.1 }}>
          <Card className="rounded-3xl border-slate-200 bg-white/90 shadow-xl backdrop-blur">
            <CardContent className="p-7">
              <div className="mb-6 flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-slate-950 text-white">
                  <Lock className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold">Sign in</h2>
                  <p className="text-sm text-slate-500">Use demo credentials to enter V1.</p>
                </div>
              </div>

              <label className="text-sm font-medium text-slate-700">Email</label>
              <input value={email} onChange={(e) => setEmail(e.target.value)} className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none ring-blue-100 focus:ring-4" />

              <label className="mt-4 block text-sm font-medium text-slate-700">Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none ring-blue-100 focus:ring-4" />

              <Button onClick={onLogin} className="mt-6 h-12 w-full rounded-2xl bg-slate-950 text-white hover:bg-slate-800">
                Enter FinanceBridge AI <ArrowRight className="ml-2 h-4 w-4" />
              </Button>

              <button onClick={onLogin} className="mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50">
                <User className="h-4 w-4" /> Continue as demo consultant
              </button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

function Sidebar({ active, setActive, onLogout, company }: { active: PageKey; setActive: (p: PageKey) => void; onLogout: () => void; company: CompanyProfile }) {
  return (
    <aside className="hidden h-screen w-72 shrink-0 border-r border-slate-200 bg-white p-4 lg:block">
      <div className="mb-5 flex items-center gap-3 px-2">
        <div className="grid h-11 w-11 place-items-center rounded-2xl bg-slate-950 text-white">
          <DatabaseZap className="h-5 w-5" />
        </div>
        <div>
          <div className="font-bold tracking-tight">FinanceBridge AI</div>
          <div className="text-xs text-slate-500">V1 Demo Base</div>
        </div>
      </div>

      <div className="mb-4 rounded-2xl bg-slate-50 p-3 ring-1 ring-slate-200">
        <div className="truncate text-sm font-semibold">{company.companyName}</div>
        <div className="mt-1 text-xs text-slate-500">{company.industry} • {company.currency}</div>
      </div>

      <nav className="space-y-1 overflow-auto pb-20">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const selected = active === item.key;
          return (
            <button key={item.key} onClick={() => setActive(item.key)} className={`flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left text-sm transition ${selected ? "bg-slate-950 text-white shadow-sm" : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"}`}>
              <Icon className="h-4 w-4" />
              <span className="flex-1">{item.label}</span>
              {selected && <ChevronRight className="h-4 w-4" />}
            </button>
          );
        })}
      </nav>

      <button onClick={onLogout} className="absolute bottom-4 flex w-64 items-center gap-3 rounded-2xl px-3 py-2.5 text-sm text-slate-600 hover:bg-slate-100">
        <LogOut className="h-4 w-4" /> Logout
      </button>
    </aside>
  );
}

function Topbar({ user, setActive }: { user: UserProfile; setActive: (p: PageKey) => void }) {
  return (
    <div className="sticky top-0 z-20 border-b border-slate-200 bg-white/80 px-4 py-3 backdrop-blur lg:px-8">
      <div className="flex items-center justify-between gap-4">
        <div className="relative max-w-md flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input className="w-full rounded-2xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none ring-blue-100 focus:ring-4" placeholder="Search customers, invoices, suppliers, reports..." />
        </div>
        <Button onClick={() => setActive("ai")} className="hidden rounded-2xl bg-slate-950 text-white hover:bg-slate-800 md:inline-flex">
          <Bot className="mr-2 h-4 w-4" /> Ask AI CFO
        </Button>
        <div className="flex items-center gap-3 rounded-2xl bg-slate-50 px-3 py-2 ring-1 ring-slate-200">
          <div className="grid h-8 w-8 place-items-center rounded-xl bg-white ring-1 ring-slate-200">
            <User className="h-4 w-4" />
          </div>
          <div className="hidden sm:block">
            <div className="text-sm font-semibold">{user.name}</div>
            <div className="text-xs text-slate-500">{user.role}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Dashboard({ setActive }: { setActive: (p: PageKey) => void }) {
  return (
    <div>
      <SectionHeader
        title="Finance Control Dashboard"
        subtitle="Real-time view of cash, receivables, payables, VAT, risk, and accounting readiness."
        action={<Button onClick={() => setActive("integrations")} className="rounded-2xl bg-slate-950 text-white hover:bg-slate-800"><PlugZap className="mr-2 h-4 w-4" /> Manage Integrations</Button>}
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Card key={kpi.label} className="rounded-3xl border-slate-200 shadow-sm">
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-slate-500">{kpi.label}</p>
                    <p className="mt-2 text-2xl font-bold tracking-tight">{kpi.value}</p>
                    <p className="mt-1 text-sm text-slate-500">{kpi.change}</p>
                  </div>
                  <div className="grid h-11 w-11 place-items-center rounded-2xl bg-slate-50 ring-1 ring-slate-200">
                    <Icon className="h-5 w-5 text-slate-700" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="mt-6 grid gap-4 xl:grid-cols-3">
        <Card className="rounded-3xl border-slate-200 shadow-sm xl:col-span-2">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold">AI Risk Alerts</h3>
                <p className="text-sm text-slate-500">Suggested actions generated from demo financial activity.</p>
              </div>
              <Pill tone="yellow">3 alerts</Pill>
            </div>
            <div className="mt-5 space-y-3">
              {[
                ["Overdue AR concentration", "Corporate Client C holds 20% of overdue receivables. Prioritize collection this week.", AlertTriangle],
                ["VAT invoice quality", "12 supplier invoices require VAT number validation before claim.", ShieldCheck],
                ["Posting queue", "3 AI-suggested entries are waiting for finance approval.", Workflow],
              ].map(([title, desc, Icon]) => (
                <div key={title as string} className="flex gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  {React.createElement(Icon as React.ElementType, { className: "mt-0.5 h-5 w-5 text-slate-700" })}
                  <div>
                    <div className="font-medium">{title as string}</div>
                    <div className="text-sm text-slate-500">{desc as string}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card className="rounded-3xl border-slate-200 shadow-sm">
          <CardContent className="p-5">
            <h3 className="font-semibold">Integration Health</h3>
            <p className="text-sm text-slate-500">Live sync readiness overview.</p>
            <div className="mt-5 space-y-4">
              {integrations.slice(0, 4).map((i) => (
                <div key={i.name}>
                  <div className="mb-1 flex items-center justify-between text-sm">
                    <span className="font-medium">{i.name}</span>
                    <span className="text-slate-500">{i.health}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100">
                    <div className="h-2 rounded-full bg-slate-950" style={{ width: `${i.health}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function CompanySetup({ company, setCompany }: { company: CompanyProfile; setCompany: (c: CompanyProfile) => void }) {
  const update = (key: keyof CompanyProfile, value: string) => setCompany({ ...company, [key]: value });
  return (
    <div>
      <SectionHeader title="Company Setup" subtitle="Define the company profile, reporting currency, VAT details, industry pack, and accounting system." />
      <Card className="rounded-3xl border-slate-200 shadow-sm">
        <CardContent className="grid gap-4 p-6 md:grid-cols-2">
          {(
            [
              ["companyName", "Company Name"],
              ["country", "Country"],
              ["currency", "Currency"],
              ["vatNumber", "VAT Number"],
              ["industry", "Industry"],
              ["accountingSystem", "Accounting System"],
              ["financialYearStart", "Financial Year Start"],
            ] as [keyof CompanyProfile, string][]
          ).map(([key, label]) => (
            <div key={key}>
              <label className="text-sm font-medium text-slate-700">{label}</label>
              <input value={company[key]} onChange={(e) => update(key, e.target.value)} className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none ring-blue-100 focus:ring-4" />
            </div>
          ))}
          <div className="md:col-span-2">
            <Button className="rounded-2xl bg-slate-950 text-white hover:bg-slate-800"><CheckCircle2 className="mr-2 h-4 w-4" /> Save Company Profile</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function Integrations() {
  return (
    <div>
      <SectionHeader title="Integrations Marketplace" subtitle="Connect accounting, ERP, POS, bank, and spreadsheet sources through the universal FinanceBridge API layer." />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {integrations.map((item) => {
          const tone = item.status === "Connected" || item.status === "Available" ? "green" : item.status === "Coming Soon" ? "neutral" : item.status === "Bridge Required" ? "yellow" : "blue";
          return (
            <Card key={item.name} className="rounded-3xl border-slate-200 shadow-sm">
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-slate-50 ring-1 ring-slate-200">
                    <PlugZap className="h-5 w-5 text-slate-700" />
                  </div>
                  <Pill tone={tone as any}>{item.status}</Pill>
                </div>
                <h3 className="mt-4 text-lg font-semibold">{item.name}</h3>
                <p className="mt-1 text-sm text-slate-500">{item.note}</p>
                <div className="mt-4 rounded-2xl bg-slate-50 p-3 text-sm ring-1 ring-slate-200">
                  <div className="flex justify-between"><span className="text-slate-500">Last sync</span><span className="font-medium">{item.lastSync}</span></div>
                  <div className="mt-2 flex justify-between"><span className="text-slate-500">Health</span><span className="font-medium">{item.health}%</span></div>
                </div>
                <Button className="mt-4 w-full rounded-2xl bg-slate-950 text-white hover:bg-slate-800" disabled={item.status === "Coming Soon"}>
                  {item.status === "Connected" ? "Manage" : item.status === "Bridge Required" ? "Configure Bridge" : "Connect"}
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

function UploadCenter() {
  return (
    <div>
      <SectionHeader title="Upload Center" subtitle="Import AP, AR, bank statements, POS sales, or ERP exports before mapping and validation." />
      <div className="grid gap-4 lg:grid-cols-4">
        {["AP Bills", "AR Invoices", "Bank Statement", "POS Sales"].map((label) => (
          <Card key={label} className="rounded-3xl border-dashed border-slate-300 shadow-sm">
            <CardContent className="p-5 text-center">
              <div className="mx-auto grid h-14 w-14 place-items-center rounded-3xl bg-slate-50 ring-1 ring-slate-200">
                <Upload className="h-6 w-6 text-slate-700" />
              </div>
              <h3 className="mt-4 font-semibold">{label}</h3>
              <p className="mt-1 text-sm text-slate-500">CSV, XLSX, or PDF supported in later version.</p>
              <Button className="mt-4 rounded-2xl bg-slate-950 text-white hover:bg-slate-800">Upload File</Button>
            </CardContent>
          </Card>
        ))}
      </div>
      <Card className="mt-5 rounded-3xl border-slate-200 shadow-sm">
        <CardContent className="p-5">
          <h3 className="font-semibold">Recent Uploads</h3>
          <Table headers={["File", "Type", "Rows", "Status"]} rows={[["ap_demo_april.xlsx", "AP", "86", "Mapped"], ["bank_april.csv", "Bank", "124", "Validation Pending"], ["sales_foodics.csv", "Sales", "342", "Ready"]]} />
        </CardContent>
      </Card>
    </div>
  );
}

function MappingCenter() {
  return (
    <div>
      <SectionHeader title="AI Mapping Center" subtitle="Automatically map external fields to the FinanceBridge standard data model." />
      <Card className="rounded-3xl border-slate-200 shadow-sm">
        <CardContent className="p-5">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-semibold">AP Upload Mapping</h3>
              <p className="text-sm text-slate-500">AI confidence mapping from uploaded supplier invoice file.</p>
            </div>
            <Pill tone="blue">96% overall confidence</Pill>
          </div>
          <Table headers={["Source Field", "FinanceBridge Field", "Confidence", "Status"]} rows={fieldMappings} />
          <div className="mt-5 flex gap-3">
            <Button className="rounded-2xl bg-slate-950 text-white hover:bg-slate-800"><CheckCircle2 className="mr-2 h-4 w-4" /> Approve Mapping</Button>
            <Button variant="outline" className="rounded-2xl"><RefreshCcw className="mr-2 h-4 w-4" /> Re-run AI Mapping</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function ControlTablePage({ title, subtitle, headers, rows }: { title: string; subtitle: string; headers: string[]; rows: string[][] }) {
  return (
    <div>
      <SectionHeader title={title} subtitle={subtitle} />
      <Card className="rounded-3xl border-slate-200 shadow-sm">
        <CardContent className="p-5">
          <Table headers={headers} rows={rows} />
        </CardContent>
      </Card>
    </div>
  );
}

function AICFOChat() {
  const [question, setQuestion] = useState("Why is my cash position changing this month?");
  const [messages, setMessages] = useState([
    {
      from: "ai",
      text: "Welcome. Ask about cashflow, receivables, payables, VAT, profit leakage, or month-end close readiness.",
    },
  ]);

  const ask = () => {
    if (!question.trim()) return;

    const userQuestion = question.trim();
    const q = userQuestion.toLowerCase();

    let answer =
      "Based on the current demo dashboard, your cash position is changing because receivable collections, supplier payments, and VAT obligations are moving at different timings. The biggest immediate pressure is overdue receivables while payables and tax commitments continue to fall due.";

    if (q.includes("cash")) {
      answer =
        "Your cash position is changing mainly because of three items: slower receivable collections, upcoming supplier payments, and VAT payable for the month. Priority action: collect the largest overdue customers before approving non-critical supplier payments.";
    } else if (q.includes("receivable") || q.includes("collection") || q.includes("customer")) {
      answer =
        "Receivables are affecting liquidity because part of the balance is overdue. Focus first on high-value customers, then send structured follow-ups for smaller overdue balances. This will improve short-term cash faster than chasing every invoice equally.";
    } else if (q.includes("payable") || q.includes("supplier")) {
      answer =
        "Payables are creating near-term cash pressure because several supplier invoices are due soon. Suggested action: classify suppliers into critical, operational, and deferrable, then prepare a staged payment plan.";
    } else if (q.includes("vat") || q.includes("tax")) {
      answer =
        "VAT payable is an upcoming cash obligation. Before payment, validate supplier VAT invoices, confirm input VAT claims, and compare VAT due dates against expected customer collections.";
    } else if (q.includes("close") || q.includes("month")) {
      answer =
        "Month-end close readiness is currently acceptable, but pending reconciliations, posting approvals, and document checks should be completed before final reporting. Clearing these items will improve the close score.";
    }

    setMessages((m) => [
      ...m,
      { from: "user", text: userQuestion },
      { from: "ai", text: answer },
    ]);

    setQuestion("");
  };

  return (
    <div>
      <SectionHeader
        title="AI CFO Chat"
        subtitle="Ask direct questions about finance performance, risk, collections, payments, VAT, and closing readiness."
      />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_360px]">
        <Card className="rounded-3xl border border-slate-200 shadow-sm">
          <CardContent className="p-5">
            <div className="min-h-[520px] space-y-3 overflow-auto rounded-3xl bg-slate-50 p-4 ring-1 ring-slate-200">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-3xl px-4 py-3 text-sm leading-6 shadow-sm ${
                      m.from === "user"
                        ? "bg-slate-950 text-white"
                        : "bg-white text-slate-700 ring-1 ring-slate-200"
                    }`}
                  >
                    <div className="mb-1 flex items-center gap-2 text-xs font-semibold opacity-80">
                      {m.from === "user" ? (
                        <>
                          <User className="h-3.5 w-3.5" />
                          You
                        </>
                      ) : (
                        <>
                          <Bot className="h-3.5 w-3.5" />
                          AI CFO
                        </>
                      )}
                    </div>
                    {m.text}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-3xl border border-slate-200 shadow-sm">
          <CardContent className="p-5">
            <h3 className="text-lg font-semibold">Ask AI CFO</h3>
            <p className="mt-1 text-sm text-slate-500">
              Type your question here. Press Enter to ask, or Shift + Enter for a new line.
            </p>

            <textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  ask();
                }
              }}
              className="mt-4 h-40 w-full resize-none rounded-2xl border border-slate-200 bg-white p-4 text-sm outline-none ring-blue-100 focus:ring-4"
              placeholder="Ask about cash, receivables, payables, VAT, or close readiness..."
            />

            <Button
              onClick={ask}
              className="mt-4 h-12 w-full rounded-2xl bg-slate-950 text-white hover:bg-slate-800"
            >
              <Send className="mr-2 h-4 w-4" />
              Ask AI CFO
            </Button>

            <div className="mt-4 rounded-2xl bg-slate-50 p-4 text-xs text-slate-600 ring-1 ring-slate-200">
              <p className="font-semibold text-slate-800">Try these:</p>
              <ul className="mt-2 space-y-1">
                <li>• Why is my cash position changing?</li>
                <li>• Which receivables look risky?</li>
                <li>• What is driving VAT payable?</li>
                <li>• Are we ready for month-end close?</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function PostingApprovals() {
  return (
    <div>
      <SectionHeader title="Posting Approvals" subtitle="Review AI-suggested entries before posting to QuickBooks, Zoho, Xero, Tally, or internal ledgers." />
      <div className="space-y-4">
        {approvalRows.map((row) => (
          <Card key={row.party} className="rounded-3xl border-slate-200 shadow-sm">
            <CardContent className="p-5">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <div className="flex items-center gap-2"><Pill tone="blue">{row.source}</Pill><Pill tone="yellow">Confidence {row.confidence}</Pill></div>
                  <h3 className="mt-3 text-lg font-semibold">{row.party} • {row.amount}</h3>
                  <p className="mt-1 text-sm text-slate-500">{row.entry}</p>
                </div>
                <div className="flex gap-2">
                  <Button className="rounded-2xl bg-slate-950 text-white hover:bg-slate-800"><CheckCircle2 className="mr-2 h-4 w-4" /> Approve & Post</Button>
                  <Button variant="outline" className="rounded-2xl"><XCircle className="mr-2 h-4 w-4" /> Reject</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function ComplianceCenter() {
  return (
    <div>
      <SectionHeader title="Compliance Center" subtitle="VAT, ZATCA readiness, invoice quality, approval audit trail, and document completeness monitoring." />
      <div className="grid gap-4 md:grid-cols-3">
        {[
          ["VAT Readiness", "88%", "7 invoices need validation", ShieldCheck],
          ["Document Completeness", "76%", "Missing 18 attachments", FileSpreadsheet],
          ["Audit Trail", "Active", "All approvals tracked", BadgeCheck],
        ].map(([title, value, desc, Icon]) => (
          <Card key={title as string} className="rounded-3xl border-slate-200 shadow-sm">
            <CardContent className="p-5">
              {React.createElement(Icon as React.ElementType, { className: "h-6 w-6 text-slate-700" })}
              <div className="mt-4 text-sm text-slate-500">{title as string}</div>
              <div className="mt-1 text-2xl font-bold">{value as string}</div>
              <div className="mt-1 text-sm text-slate-500">{desc as string}</div>
            </CardContent>
          </Card>
        ))}
      </div>
      <Card className="mt-5 rounded-3xl border-slate-200 shadow-sm">
        <CardContent className="p-5">
          <h3 className="font-semibold">Compliance Issues</h3>
          <Table headers={["Issue", "Area", "Risk", "Action"]} rows={[["Supplier VAT number missing", "AP", "Medium", "Request corrected invoice"], ["Duplicate invoice number", "AP", "High", "Block posting until checked"], ["Unmatched POS settlement", "Bank", "Medium", "Review settlement report"]]} />
        </CardContent>
      </Card>
    </div>
  );
}

function Reports() {
  return (
    <div>
      <SectionHeader title="Reports" subtitle="Management reporting pack for owners, CFOs, consultants, and accounting firms." />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {["Monthly Board Summary", "Cashflow Forecast", "AP Aging", "AR Aging", "VAT Summary", "Profit Leakage Report"].map((report) => (
          <Card key={report} className="rounded-3xl border-slate-200 shadow-sm">
            <CardContent className="p-5">
              <FileSpreadsheet className="h-6 w-6 text-slate-700" />
              <h3 className="mt-4 font-semibold">{report}</h3>
              <p className="mt-1 text-sm text-slate-500">Generate, export, or email this report in future versions.</p>
              <Button className="mt-4 rounded-2xl bg-slate-950 text-white hover:bg-slate-800">Open Report</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function SettingsPage({ user, setUser }: { user: UserProfile; setUser: (u: UserProfile) => void }) {
  return (
    <div>
      <SectionHeader title="Settings" subtitle="User profile, role, demo preferences, and future security settings." />
      <Card className="rounded-3xl border-slate-200 shadow-sm">
        <CardContent className="grid gap-4 p-6 md:grid-cols-2">
          <div>
            <label className="text-sm font-medium text-slate-700">Name</label>
            <input value={user.name} onChange={(e) => setUser({ ...user, name: e.target.value })} className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none ring-blue-100 focus:ring-4" />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700">Email</label>
            <input value={user.email} onChange={(e) => setUser({ ...user, email: e.target.value })} className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none ring-blue-100 focus:ring-4" />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700">Role</label>
            <input value={user.role} onChange={(e) => setUser({ ...user, role: e.target.value })} className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none ring-blue-100 focus:ring-4" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function Table({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead className="bg-slate-50 text-slate-500">
          <tr>{headers.map((h) => <th key={h} className="px-4 py-3 font-medium">{h}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-slate-200 bg-white">
          {rows.map((row, idx) => (
            <tr key={idx} className="hover:bg-slate-50">
              {row.map((cell, cIdx) => <td key={cIdx} className="px-4 py-3 text-slate-700">{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function App() {
  const [state, setState] = useState<AppState>(() => loadState());
  const [active, setActive] = useState<PageKey>("dashboard");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const setCompany = (company: CompanyProfile) => setState((s) => ({ ...s, company }));
  const setUser = (user: UserProfile) => setState((s) => ({ ...s, user }));

  const content = useMemo(() => {
    switch (active) {
      case "dashboard": return <Dashboard setActive={setActive} />;
      case "company": return <CompanySetup company={state.company} setCompany={setCompany} />;
      case "integrations": return <Integrations />;
      case "upload": return <UploadCenter />;
      case "mapping": return <MappingCenter />;
      case "ap": return <ControlTablePage title="AP Control Tower" subtitle="Supplier bills, payment priorities, overdue status, and approval readiness." headers={["Supplier", "Invoice", "Amount", "Due Date", "Status"]} rows={apRows} />;
      case "ar": return <ControlTablePage title="AR Control Tower" subtitle="Customer invoices, collection priorities, overdue exposure, and cash recovery actions." headers={["Customer", "Invoice", "Amount", "Due Date", "Status"]} rows={arRows} />;
      case "bank": return <ControlTablePage title="Bank Reconciliation" subtitle="Bank transactions matched against accounting, POS, payment gateways, and manual entries." headers={["Date", "Description", "Amount", "Status"]} rows={bankRows} />;
      case "ai": return <AICFOChat />;
      case "posting": return <PostingApprovals />;
      case "compliance": return <ComplianceCenter />;
      case "reports": return <Reports />;
      case "settings": return <SettingsPage user={state.user} setUser={setUser} />;
      default: return <Dashboard setActive={setActive} />;
    }
  }, [active, state.company, state.user]);

  if (!state.isAuthenticated) {
    return <AuthPage onLogin={() => setState((s) => ({ ...s, isAuthenticated: true }))} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-950">
      <div className="flex">
        <Sidebar active={active} setActive={setActive} company={state.company} onLogout={() => setState((s) => ({ ...s, isAuthenticated: false }))} />
        <main className="min-h-screen flex-1">
          <Topbar user={state.user} setActive={setActive} />
          <div className="p-4 lg:p-8">
            <motion.div key={active} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
              {content}
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  );
}
