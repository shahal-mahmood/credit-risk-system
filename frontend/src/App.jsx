import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  Users, 
  CheckCircle2, 
  XCircle, 
  TrendingUp, 
  Wallet, 
  FileText,
  Search,
  Bell,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

const App = () => {
  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState({
    pending: 0,
    approved: 0,
    rejected: 0,
    volume: 0
  });

  const empTypes = ['Salaried', 'Self-Employed', 'Business', 'Freelancer'];

  useEffect(() => {
    const interval = setInterval(async () => {
      const newApp = {
        applicant_id: `APP_${Math.floor(Math.random() * 1000000)}`,
        age: Math.floor(Math.random() * 40) + 21,
        annual_income: Math.floor(Math.random() * 4000000) + 300000,
        cibil_score: Math.floor(Math.random() * 600) + 300,
        employment_type: empTypes[Math.floor(Math.random() * empTypes.length)],
        existing_emi: Math.floor(Math.random() * 50000),
        loan_amount: Math.floor(Math.random() * 1500000) + 50000,
        loan_tenure_months: [12, 24, 36, 48, 60][Math.floor(Math.random() * 5)],
      };

      try {
        const response = await axios.post('/api/assess-risk', newApp);
        const result = { ...newApp, ...response.data };
        
        setApplications(prev => [result, ...prev].slice(0, 8));
        setStats(prev => ({
          pending: prev.pending + (result.approval_status === 'PENDING' ? 1 : 0),
          approved: prev.approved + (result.approval_status === 'APPROVED' ? 1 : 0),
          rejected: prev.rejected + (result.approval_status === 'REJECTED' ? 1 : 0),
          volume: prev.volume + result.loan_amount
        }));
      } catch (err) {
        console.error("Error processing application:", err);
      }
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0b10] text-gray-100 flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/5 p-6 flex flex-col gap-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 approval-gradient rounded-xl flex items-center justify-center">
            <BarChart3 className="text-white w-6 h-6" />
          </div>
          <h1 className="text-lg font-bold">CreditRisk <span className="text-indigo-400">AI</span></h1>
        </div>
        
        <nav className="flex flex-col gap-2">
            <NavItem icon={<Users size={18} />} label="Applications" active />
            <NavItem icon={<BarChart3 size={18} />} label="Analytics" />
            <NavItem icon={<FileText size={18} />} label="Audit Logs" />
            <NavItem icon={<Wallet size={18} />} label="Disbursements" />
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-2xl font-bold">Loan Approval Control</h2>
            <p className="text-sm text-gray-500">Real-time credit risk monitoring dashboard</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                <input className="bg-white/5 border border-white/5 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-indigo-500 w-64" placeholder="Search Application ID..." />
            </div>
            <button className="w-10 h-10 rounded-full border border-white/5 flex items-center justify-center hover:bg-white/5 transition-colors">
                <Bell size={20} className="text-gray-400" />
            </button>
          </div>
        </header>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-6 mb-10">
            <StatBox title="Approved" value={stats.approved} icon={<CheckCircle2 className="text-green-500" />} />
            <StatBox title="Rejected" value={stats.rejected} icon={<XCircle className="text-red-500" />} />
            <StatBox title="Total Volume" value={`₹${(stats.volume / 100000).toFixed(1)}L`} icon={<TrendingUp className="text-indigo-500" />} />
            <StatBox title="Default Risk" value="4.2%" icon={<BarChart3 className="text-orange-500" />} />
        </div>

        {/* Application Stream */}
        <div className="fintech-card p-6">
            <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold">Live Application Stream</h3>
                <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-400 bg-indigo-400/10 px-3 py-1 rounded-full border border-indigo-400/20">system active</span>
            </div>

            <div className="space-y-4">
                <AnimatePresence initial={false}>
                    {applications.map(app => (
                        <motion.div 
                            key={app.applicant_id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, y: 20 }}
                            className="flex items-center justify-between p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-colors"
                        >
                            <div className="flex items-center gap-4">
                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${app.approval_status === 'APPROVED' ? 'bg-green-500/10' : 'bg-red-500/10'}`}>
                                    {app.approval_status === 'APPROVED' ? <CheckCircle2 className="text-green-500" /> : <XCircle className="text-red-500" />}
                                </div>
                                <div>
                                    <div className="flex items-center gap-2">
                                        <span className="font-bold text-sm">{app.applicant_id}</span>
                                        <span className="text-[10px] text-gray-500 font-mono uppercase bg-white/5 px-2 py-0.5 rounded">{app.employment_type}</span>
                                    </div>
                                    <p className="text-xs text-gray-400 mt-1">Income: ₹{(app.annual_income/12000).toFixed(1)}K/mo • Score: {app.cibil_score}</p>
                                </div>
                            </div>

                            <div className="text-center">
                                <p className="text-sm font-bold">₹{app.loan_amount.toLocaleString('en-IN')}</p>
                                <p className="text-[10px] text-gray-500">{app.loan_tenure_months} Months</p>
                            </div>

                            <div className="flex flex-col items-end gap-1">
                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${app.approval_status === 'APPROVED' ? 'text-green-500 bg-green-500/10' : 'text-red-500 bg-red-500/10'}`}>
                                    {app.approval_status}
                                </span>
                                <p className="text-[9px] text-gray-600 max-w-[150px] text-right truncate">{app.decision_reason}</p>
                            </div>

                            <button className="p-2 hover:bg-white/5 rounded-lg transition-colors group">
                                <ChevronRight size={18} className="text-gray-600 group-hover:text-white" />
                            </button>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </div>
      </main>
    </div>
  );
};

const NavItem = ({ icon, label, active = false }) => (
    <button className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${active ? 'bg-indigo-500/10 text-indigo-400' : 'text-gray-500 hover:text-white hover:bg-white/5'}`}>
        {icon}
        {label}
    </button>
);

const StatBox = ({ title, value, icon }) => (
    <div className="fintech-card p-6 stat-glow">
        <div className="flex justify-between items-center mb-4">
            <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">{title}</span>
            <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">{icon}</div>
        </div>
        <p className="text-2xl font-bold tracking-tight">{value}</p>
    </div>
);

export default App;
