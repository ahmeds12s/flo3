
import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  FileText, 
  Settings, 
  LogOut, 
  Search, 
  Filter, 
  MoreVertical,
  CheckCircle,
  MessageSquare,
  BarChart3,
  TrendingUp,
  Mail,
  Zap,
  Plus,
  ArrowRight
} from 'lucide-react';
import { 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area 
} from 'recharts';
import { Lead, LeadStatus } from '../types';
import { INITIAL_LEADS } from '../constants';
import { Badge, Card, Button } from '../components/UI';
import { analyzeLeadIntent } from '../services/geminiService';

const chartData = [
  { name: 'Jan', leads: 40, traffic: 2400 },
  { name: 'Feb', leads: 30, traffic: 1398 },
  { name: 'Mar', leads: 20, traffic: 9800 },
  { name: 'Apr', leads: 27, traffic: 3908 },
  { name: 'May', leads: 18, traffic: 4800 },
  { name: 'Jun', leads: 23, traffic: 3800 },
  { name: 'Jul', leads: 34, traffic: 4300 },
];

export const Admin: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'leads' | 'cms' | 'settings'>('dashboard');
  const [leads, setLeads] = useState<Lead[]>(INITIAL_LEADS);
  const [loading, setLoading] = useState(false);

  const updateLeadStatus = (id: string, newStatus: LeadStatus) => {
    setLeads(prev => prev.map(l => l.id === id ? { ...l, status: newStatus } : l));
  };

  const handleLeadAnalysis = async (lead: Lead) => {
    setLoading(true);
    const insights = await analyzeLeadIntent(lead.message);
    setLeads(prev => prev.map(l => l.id === lead.id ? { ...l, aiInsights: insights } : l));
    setLoading(false);
  };

  const SidebarItem = ({ id, label, icon: Icon }: { id: typeof activeTab; label: string; icon: any }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
        activeTab === id ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white hover:bg-white/5'
      }`}
    >
      <Icon size={20} />
      <span className="font-semibold">{label}</span>
    </button>
  );

  return (
    <div className="flex h-screen bg-slate-950 overflow-hidden">
      <aside className="w-64 border-r border-white/5 p-6 flex flex-col">
        <div className="flex items-center gap-2 mb-10 px-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <Zap size={16} className="text-white fill-white/20" />
          </div>
          <span className="text-xl font-black tracking-tight text-white">FLO ADMIN</span>
        </div>

        <nav className="space-y-2 flex-grow">
          <SidebarItem id="dashboard" label="Dashboard" icon={LayoutDashboard} />
          <SidebarItem id="leads" label="CRM Leads" icon={Users} />
          <SidebarItem id="cms" label="CMS Center" icon={FileText} />
          <SidebarItem id="settings" label="Settings" icon={Settings} />
        </nav>

        <button className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-red-400 transition-colors mt-auto">
          <LogOut size={20} />
          <span className="font-semibold">Logout</span>
        </button>
      </aside>

      <main className="flex-grow overflow-y-auto bg-slate-950/50">
        <header className="h-20 border-b border-white/5 flex items-center justify-between px-10 sticky top-0 bg-slate-950/80 backdrop-blur-md z-10 text-white">
          <h2 className="text-xl font-bold capitalize">{activeTab}</h2>
          
          <div className="flex items-center gap-6">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
              <input 
                type="text" 
                placeholder="Global search..." 
                className="bg-white/5 border border-white/10 rounded-full pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-indigo-500 w-64 text-white"
              />
            </div>
            <div className="w-10 h-10 rounded-full bg-indigo-600/20 flex items-center justify-center text-indigo-400 font-bold border border-indigo-600/30">
              JD
            </div>
          </div>
        </header>

        <div className="p-10">
          {activeTab === 'dashboard' && (
            <div className="space-y-10 text-white">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                  { label: 'Total Leads', value: '1,284', change: '+12%', icon: Users },
                  { label: 'Conversion', value: '3.4%', change: '+0.8%', icon: TrendingUp },
                  { label: 'Active Projects', value: '24', change: 'Stable', icon: CheckCircle },
                  { label: 'Revenue/Mo', value: '$84k', change: '+5%', icon: BarChart3 },
                ].map((stat, i) => (
                  <Card key={i} className="flex flex-col">
                    <div className="flex justify-between items-start mb-4">
                      <div className="w-10 h-10 bg-indigo-500/10 rounded-lg flex items-center justify-center text-indigo-500">
                        <stat.icon size={20} />
                      </div>
                      <Badge color={stat.change.startsWith('+') ? 'green' : 'slate'}>{stat.change}</Badge>
                    </div>
                    <p className="text-slate-400 text-sm font-medium">{stat.label}</p>
                    <h3 className="text-3xl font-bold">{stat.value}</h3>
                  </Card>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <Card className="lg:col-span-2">
                  <div className="flex justify-between items-center mb-8">
                    <h3 className="font-bold text-lg">Lead Growth & Traffic</h3>
                    <Badge color="indigo">Last 7 Months</Badge>
                  </div>
                  <div className="h-80 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={chartData}>
                        <defs>
                          <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <Tooltip 
                          contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '8px' }}
                          itemStyle={{ color: '#fff' }}
                        />
                        <XAxis dataKey="name" stroke="#475569" fontSize={12} />
                        <YAxis stroke="#475569" fontSize={12} />
                        <Area type="monotone" dataKey="leads" stroke="#6366f1" fillOpacity={1} fill="url(#colorLeads)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </Card>

                <Card>
                  <h3 className="font-bold text-lg mb-6">Recent Activities</h3>
                  <div className="space-y-6">
                    {[
                      { user: 'Admin', action: 'Published Blog Post', time: '2h ago' },
                      { user: 'Sales', action: 'Lead #302 Qualified', time: '5h ago' },
                      { user: 'System', action: 'Monthly Backup Success', time: '12h ago' },
                    ].map((log, i) => (
                      <div key={i} className="flex items-start gap-4">
                        <div className="w-2 h-2 rounded-full bg-indigo-500 mt-2" />
                        <div>
                          <p className="text-sm font-bold">{log.action}</p>
                          <p className="text-xs text-slate-500">{log.user} • {log.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            </div>
          )}

          {activeTab === 'leads' && (
            <div className="space-y-6 text-white">
              <div className="glass rounded-2xl overflow-hidden border border-white/5">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-white/5 border-b border-white/10">
                      <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-400">Client</th>
                      <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-400">Service</th>
                      <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-400">Status</th>
                      <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-400">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leads.map((lead) => (
                      <tr key={lead.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                        <td className="px-6 py-4">
                          <p className="font-bold">{lead.name}</p>
                          <p className="text-xs text-slate-500">{lead.email}</p>
                        </td>
                        <td className="px-6 py-4">
                          <Badge color="indigo">{lead.service}</Badge>
                        </td>
                        <td className="px-6 py-4">
                          <select 
                            value={lead.status}
                            onChange={(e) => updateLeadStatus(lead.id, e.target.value as LeadStatus)}
                            className="bg-transparent border-none text-sm font-bold focus:ring-0 cursor-pointer text-white"
                          >
                            <option value="NEW" className="bg-slate-900">New</option>
                            <option value="CONTACTED" className="bg-slate-900">Contacted</option>
                            <option value="QUALIFIED" className="bg-slate-900">Qualified</option>
                            <option value="CLOSED" className="bg-slate-900">Closed</option>
                          </select>
                        </td>
                        <td className="px-6 py-4">
                          <button 
                            onClick={() => handleLeadAnalysis(lead)}
                            disabled={loading}
                            className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400 hover:bg-indigo-500 hover:text-white transition-all disabled:opacity-50"
                          >
                            <Zap size={14} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'cms' && (
            <div className="space-y-8 text-white">
               <div className="flex justify-between items-center">
                  <h3 className="text-lg font-bold">Manage Content</h3>
                  <Button size="sm" className="gap-2"><Plus size={18} /> New Entry</Button>
               </div>
               <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 {[
                   { title: 'Blog Posts', count: 12, icon: FileText },
                   { title: 'Case Studies', count: 8, icon: BarChart3 },
                   { title: 'Testimonials', count: 15, icon: MessageSquare },
                 ].map((cat, i) => (
                   <Card key={i} className="hover:border-indigo-500/50 cursor-pointer group">
                     <div className="flex justify-between items-center">
                        <div className="flex items-center gap-4">
                           <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all">
                              <cat.icon size={20} />
                           </div>
                           <div>
                             <h4 className="font-bold">{cat.title}</h4>
                             <p className="text-xs text-slate-500">{cat.count} items</p>
                           </div>
                        </div>
                        <ArrowRight size={16} />
                     </div>
                   </Card>
                 ))}
               </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
