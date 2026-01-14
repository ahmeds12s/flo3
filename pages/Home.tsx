
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star, CheckCircle, Search, Share2, TrendingUp, Feather, Zap } from 'lucide-react';
import { Button, Card, SectionHeading, Badge } from '../components/UI';
import { SERVICES, INITIAL_PROJECTS } from '../constants';
import { Link } from 'react-router-dom';

const ServiceIcon = ({ name, size = 24 }: { name: string; size?: number }) => {
  switch (name) {
    case 'Search': return <Search size={size} />;
    case 'Share2': return <Share2 size={size} />;
    case 'TrendingUp': return <TrendingUp size={size} />;
    case 'Feather': return <Feather size={size} />;
    default: return <Zap size={size} />;
  }
};

export const Home: React.FC = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 md:pt-32 md:pb-52">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-6xl h-full -z-10 pointer-events-none opacity-20">
          <div className="absolute top-20 left-0 w-96 h-96 bg-indigo-600 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-600 rounded-full blur-[120px]" />
        </div>

        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8">
                <Badge color="indigo">New</Badge>
                <span className="text-xs font-semibold text-slate-300">AI-Powered Growth Engine is now live 🚀</span>
              </div>
              
              <h1 className="text-5xl md:text-8xl font-black tracking-tight mb-8 leading-[1.1]">
                Scale Your Brand To <span className="text-gradient">Hyper-Growth</span>
              </h1>
              
              <p className="text-lg md:text-xl text-slate-400 mb-12 leading-relaxed max-w-2xl mx-auto">
                The full-service digital marketing agency that combines cutting-edge AI technology with creative excellence to deliver unparalleled ROI.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/contact">
                  <Button size="lg" className="w-full sm:w-auto">
                    Start Your Project <ArrowRight className="ml-2" size={20} />
                  </Button>
                </Link>
                <Link to="/portfolio">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto">
                    View Case Studies
                  </Button>
                </Link>
              </div>

              <div className="mt-16 flex flex-wrap justify-center items-center gap-10 opacity-50 grayscale hover:grayscale-0 transition-all">
                <span className="text-xl font-bold">TECHCORP</span>
                <span className="text-xl font-bold">VORTEX.IO</span>
                <span className="text-xl font-bold">LUMINA</span>
                <span className="text-xl font-bold">NEXUS</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-slate-900/50 relative border-y border-white/5">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Revenue Generated', value: '$45M+' },
              { label: 'Active Clients', value: '120+' },
              { label: 'Team Experts', value: '35+' },
              { label: 'Campaigns Ran', value: '1,500+' },
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <h3 className="text-3xl md:text-5xl font-black mb-2 text-white">{stat.value}</h3>
                <p className="text-sm text-slate-400 font-medium uppercase tracking-widest">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-32 relative">
        <div className="container mx-auto px-6">
          <SectionHeading 
            title="Strategic Marketing Solutions" 
            subtitle="Our Services" 
            centered 
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="h-full group cursor-pointer hover:bg-white/5">
                  <div className="w-14 h-14 rounded-2xl bg-indigo-600/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-indigo-600 transition-all duration-300">
                    <div className="text-indigo-500 group-hover:text-white transition-colors">
                      <ServiceIcon name={service.icon} />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-indigo-400 transition-colors">{service.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6">{service.description}</p>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-auto">{service.price}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="py-32 bg-slate-900/30">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <SectionHeading 
              title="Impactful Results, Delivered." 
              subtitle="Featured Portfolio" 
            />
            <Link to="/portfolio">
              <Button variant="outline" className="mb-12">View All Work</Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {INITIAL_PROJECTS.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[4/3] rounded-3xl overflow-hidden mb-6">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60" />
                  <div className="absolute bottom-6 left-6">
                    <Badge color="indigo">{project.category}</Badge>
                  </div>
                </div>
                <h4 className="text-2xl font-bold mb-2 group-hover:text-indigo-400 transition-colors">{project.title}</h4>
                <div className="flex items-center gap-2 text-indigo-400 font-bold">
                  <CheckCircle size={16} />
                  <span>{project.result}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-indigo-600/5 -z-10" />
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-3xl mx-auto glass p-12 md:p-20 rounded-[3rem] border-white/5">
            <h2 className="text-4xl md:text-6xl font-black mb-8">Ready to dominate your industry?</h2>
            <p className="text-slate-400 mb-12 text-lg">Join 120+ high-growth companies scaling their revenue with FLO Agency.</p>
            <Link to="/contact">
              <Button size="lg" className="px-12 py-4 shadow-2xl shadow-indigo-600/40">
                Book a Free Discovery Call <ArrowRight size={20} className="ml-2" />
              </Button>
            </Link>
            <div className="mt-12 flex items-center justify-center gap-4 text-sm text-slate-500">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map(i => (
                  <img key={i} src={`https://picsum.photos/seed/${i}/40/40`} className="w-8 h-8 rounded-full border-2 border-slate-900" />
                ))}
              </div>
              <p>Trusted by world-class teams</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
