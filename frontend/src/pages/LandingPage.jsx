import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Activity, Search, Zap, Lock, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="h-20 flex items-center justify-between px-8 md:px-20 border-b border-border bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <Shield className="w-8 h-8 text-primary" />
          <span className="text-2xl font-bold tracking-tight text-foreground">DataShield</span>
        </div>
        <div className="flex items-center gap-6">
          <Link to="/login" className="text-sm font-semibold text-muted-foreground hover:text-primary transition-colors">Login</Link>
          <Link to="/register" className="bg-primary text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-primary/90 transition-all shadow-sm">Get Started</Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-8 md:px-20 max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest rounded-full mb-6">
            Next-Gen Cybersecurity
          </span>
          <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-8 tracking-tight leading-tight">
            DataShield – Real-Time <br />
            <span className="text-primary">Threat Detection</span> Platform
          </h1>
          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
            Protect your business with lightweight, intelligent log monitoring and behavior analysis. 
            Detect threats before they become breaches.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/register" className="w-full sm:w-auto bg-primary text-white px-8 py-4 rounded-xl text-lg font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2 group">
              Start Free Trial <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/login" className="w-full sm:w-auto bg-white border border-border text-foreground px-8 py-4 rounded-xl text-lg font-bold hover:bg-muted transition-all">
              View Demo
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section className="py-24 bg-white border-y border-border">
        <div className="px-8 md:px-20 max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">Enterprise-Grade Protection</h2>
            <p className="text-muted-foreground">Comprehensive security monitoring tailored for modern businesses.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Activity, title: 'Real-Time Monitoring', desc: 'Continuous analysis of system logs and network traffic.' },
              { icon: Shield, title: 'Threat Detection', desc: 'Advanced heuristics to identify suspicious behavior patterns.' },
              { icon: Search, title: 'Incident Investigation', desc: 'Deep dive tools to trace the root cause of security events.' },
              { icon: Zap, title: 'Attack Simulation', desc: 'Test your defenses with controlled security simulations.' }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-2xl border border-border hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 transition-all group"
              >
                <div className="w-12 h-12 bg-primary/5 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-8 md:px-20 border-t border-border bg-muted/30">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Shield className="w-6 h-6 text-primary" />
            <span className="text-xl font-bold tracking-tight text-foreground">DataShield</span>
          </div>
          <p className="text-sm text-muted-foreground">© 2026 DataShield Security. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
