
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, MessageSquare, Phone, Mail, MapPin, CheckCircle2 } from 'lucide-react';
import { Button, Card, SectionHeading } from '../components/UI';

export const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // In a real app, send to API
  };

  if (submitted) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md glass p-12 rounded-[2rem]"
        >
          <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-8 text-green-500">
            <CheckCircle2 size={40} />
          </div>
          <h2 className="text-3xl font-black mb-4">Message Received!</h2>
          <p className="text-slate-400 mb-8">Thanks for reaching out. Our strategy team will review your project and get back to you within 24 hours.</p>
          <Button onClick={() => window.location.href = '#/'}>Back to Home</Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <SectionHeading 
            title="Let's build something exceptional together." 
            subtitle="Get In Touch" 
          />
          <p className="text-slate-400 mb-12 text-lg">
            Have a project in mind? We'd love to hear from you. Our experts are ready to help you navigate your next growth phase.
          </p>

          <div className="space-y-8">
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 bg-indigo-600/10 rounded-2xl flex items-center justify-center text-indigo-500">
                <Mail size={24} />
              </div>
              <div>
                <h4 className="font-bold text-white mb-1">Email Us</h4>
                <p className="text-slate-400">hello@flo.agency</p>
              </div>
            </div>
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 bg-indigo-600/10 rounded-2xl flex items-center justify-center text-indigo-500">
                <MessageSquare size={24} />
              </div>
              <div>
                <h4 className="font-bold text-white mb-1">WhatsApp Chat</h4>
                <p className="text-slate-400">+1 (555) 123-4567</p>
              </div>
            </div>
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 bg-indigo-600/10 rounded-2xl flex items-center justify-center text-indigo-500">
                <MapPin size={24} />
              </div>
              <div>
                <h4 className="font-bold text-white mb-1">Office</h4>
                <p className="text-slate-400">123 Digital Ave, Creative District<br />New York, NY 10001</p>
              </div>
            </div>
          </div>
        </div>

        <Card className="p-8 md:p-12">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Name</label>
                <input required type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-indigo-500 text-white" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Email</label>
                <input required type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-indigo-500 text-white" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Service Required</label>
              <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-indigo-500 text-white appearance-none">
                <option>SEO Strategy</option>
                <option>PPC & Ads</option>
                <option>Social Media</option>
                <option>Brand Identity</option>
                <option>Other</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Monthly Budget</label>
              <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-indigo-500 text-white appearance-none">
                <option>$1,000 - $3,000</option>
                <option>$3,000 - $10,000</option>
                <option>$10,000 - $50,000</option>
                <option>$50,000+</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Message</label>
              <textarea required rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-indigo-500 text-white"></textarea>
            </div>
            <Button size="lg" className="w-full">
              Send Message <Send size={20} className="ml-2" />
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
};
