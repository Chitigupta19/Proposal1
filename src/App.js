import React, { useState, useEffect } from 'react';
import { FileText, CheckSquare, Video, Users, Mail, DollarSign, TrendingUp, Award, ArrowRight, Zap, Target, Clock } from 'lucide-react';

const HiringPlatformDiagram = () => {
  const [selectedPhase, setSelectedPhase] = useState(null);
  const [animatedIn, setAnimatedIn] = useState(false);
  const [flowStep, setFlowStep] = useState(0);

  useEffect(() => {
    setAnimatedIn(true);
    const interval = setInterval(() => {
      setFlowStep(prev => (prev + 1) % 4);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const problems = [
    { icon: Mail, text: "Manual email distribution of study materials", color: "bg-red-100 text-red-600" },
    { icon: Users, text: "Dependency on external testing portal (Ethara)", color: "bg-red-100 text-red-600" },
    { icon: Video, text: "Time-consuming manual training for Outlier app", color: "bg-red-100 text-red-600" },
    { icon: CheckSquare, text: "Individual interviews causing delays", color: "bg-red-100 text-red-600" }
  ];

  const phases = [
    {
      number: 1,
      title: "Study Material Portal",
      icon: FileText,
      color: "from-blue-500 to-blue-600",
      bgGlow: "shadow-blue-500/50",
      features: [
        "Centralized study material repository",
        "Auto-access links for applicants",
        "Role-wise learning modules",
        "Language-specific content"
      ],
      benefits: [
        "Saves email distribution time",
        "Supports bulk hiring",
        "Uniform candidate guidance"
      ],
      timeline: "Month 1"
    },
    {
      number: 2,
      title: "Testing & Screening Module",
      icon: CheckSquare,
      color: "from-purple-500 to-purple-600",
      bgGlow: "shadow-purple-500/50",
      features: [
        "MCQ-based test platform",
        "Automatic scoring system",
        "Performance-based grouping",
        "Practice test capability"
      ],
      benefits: [
        "Reduces interviewer workload",
        "Faster decision-making",
        "Eliminates Ethara dependency",
        "Internal employee testing"
      ],
      timeline: "Month 2"
    },
    {
      number: 3,
      title: "Outlier App Training",
      icon: Video,
      color: "from-green-500 to-green-600",
      bgGlow: "shadow-green-500/50",
      features: [
        "Pre-loaded instructions",
        "Sample demonstration videos",
        "Self-assessment checklist",
        "Best practice guidelines"
      ],
      benefits: [
        "Reduces training duration",
        "Better-prepared candidates",
        "Fewer submission mistakes",
        "Higher quality applicants"
      ],
      timeline: "Month 3"
    }
  ];

  const longTermBenefits = [
    { icon: DollarSign, title: "Revenue Generation", desc: "License to partner institutions", color: "text-green-400" },
    { icon: TrendingUp, title: "Cost Reduction", desc: "No third-party dependencies", color: "text-blue-400" },
    { icon: Users, title: "Better Analytics", desc: "Internal performance insights", color: "text-purple-400" },
    { icon: Award, title: "Brand Strength", desc: "Professional hiring portal", color: "text-yellow-400" }
  ];

  const stats = [
    { icon: Target, label: "Efficiency Boost", value: "70%", subtitle: "for example", color: "text-green-400" },
    { icon: Clock, label: "Time Saved", value: "50%", subtitle: "for example", color: "text-blue-400" },
    { icon: Zap, label: "Cost Reduction", value: "60%", subtitle: "for example", color: "text-purple-400" }
  ];

  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 overflow-auto">
      <div className="max-w-7xl mx-auto">
        {/* Animated Header */}
        <div className={`text-center mb-12 transition-all duration-1000 ${animatedIn ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
          <div className="inline-block mb-4">
            <div className="relative">
              <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-green-400 bg-clip-text text-transparent animate-pulse">
                Frostrek Hiring Platform
              </h1>
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-purple-600 to-green-600 rounded-lg blur opacity-20 animate-pulse"></div>
            </div>
          </div>
          <p className="text-xl text-slate-300 mb-4">Three-Phase Solution for Streamlined Recruitment</p>
          <div className="inline-flex items-center gap-4 bg-slate-800/50 backdrop-blur-sm border border-slate-700 px-6 py-3 rounded-full text-sm text-slate-300">
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              Prepared by: Ajay Parmar & Chiti Gupta
            </span>
            <span className="text-slate-600">|</span>
            <span>Nov 2025</span>
          </div>
        </div>

        {/* Stats Cards */}
        <div className={`grid grid-cols-1 md:grid-cols-3 gap-4 mb-12 transition-all duration-1000 delay-200 ${animatedIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 hover:border-slate-600 transition-all duration-300 hover:scale-105 group">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm mb-1">{stat.label}</p>
                  <p className={`text-4xl font-bold ${stat.color} group-hover:scale-110 transition-transform`}>{stat.value}</p>
                  <p className="text-slate-500 text-xs mt-1 italic">{stat.subtitle}</p>
                </div>
                <div className={`w-16 h-16 bg-slate-700/50 rounded-2xl flex items-center justify-center ${stat.color} group-hover:rotate-12 transition-transform`}>
                  <stat.icon size={32} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Current Problems with Animation */}
        <div className={`mb-12 bg-slate-800/50 backdrop-blur-sm border border-red-900/30 rounded-2xl shadow-2xl p-8 transition-all duration-1000 delay-300 ${animatedIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
            <div className="w-12 h-12 bg-red-500/20 rounded-xl flex items-center justify-center backdrop-blur-sm animate-pulse">
              <span className="text-red-400 text-2xl">⚠️</span>
            </div>
            Current Challenges
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {problems.map((problem, idx) => (
              <div 
                key={idx} 
                className="flex items-start gap-3 p-4 bg-red-950/30 rounded-xl border border-red-900/50 hover:border-red-700 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-red-900/20 group"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="p-3 rounded-lg bg-red-500/10 text-red-400 group-hover:scale-110 transition-transform">
                  <problem.icon size={24} />
                </div>
                <p className="text-slate-300 flex-1 group-hover:text-white transition-colors">{problem.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Three Phases with Enhanced Animation */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-green-400 bg-clip-text text-transparent">
              Proposed Solution: Three Development Phases
            </span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {phases.map((phase, idx) => (
              <div
                key={phase.number}
                className={`bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl overflow-hidden cursor-pointer transform transition-all duration-500 hover:scale-105 hover:shadow-2xl ${phase.bgGlow} ${selectedPhase === phase.number ? 'ring-2 ring-white/50' : ''}`}
                style={{ 
                  animationDelay: `${idx * 200}ms`,
                  opacity: animatedIn ? 1 : 0,
                  transform: animatedIn ? 'translateY(0)' : 'translateY(20px)'
                }}
                onClick={() => setSelectedPhase(selectedPhase === phase.number ? null : phase.number)}
              >
                <div className={`bg-gradient-to-r ${phase.color} p-6 text-white relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-white/5 transform -skew-x-12 translate-x-full group-hover:translate-x-0 transition-transform duration-700"></div>
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center animate-pulse">
                        <phase.icon size={28} />
                      </div>
                      <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-2xl font-bold animate-bounce">
                        {phase.number}
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold">{phase.title}</h3>
                    <p className="text-sm mt-3 bg-white/20 backdrop-blur-sm inline-block px-4 py-2 rounded-full">
                      ⏱️ {phase.timeline}
                    </p>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="mb-4">
                    <h4 className="font-semibold text-slate-300 mb-3 flex items-center gap-2">
                      <Zap size={16} className="text-yellow-400" />
                      Features:
                    </h4>
                    <ul className="space-y-2">
                      {phase.features.map((feature, idx) => (
                        <li key={idx} className="text-sm text-slate-400 flex items-start gap-2 hover:text-slate-200 transition-colors">
                          <span className="text-green-400 mt-0.5 font-bold">✓</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className={`overflow-hidden transition-all duration-500 ${selectedPhase === phase.number ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                    <div className="mt-4 pt-4 border-t border-slate-700">
                      <h4 className="font-semibold text-slate-300 mb-3 flex items-center gap-2">
                        <Award size={16} className="text-blue-400" />
                        Benefits:
                      </h4>
                      <ul className="space-y-2">
                        {phase.benefits.map((benefit, idx) => (
                          <li key={idx} className="text-sm text-slate-400 flex items-start gap-2 hover:text-slate-200 transition-colors">
                            <span className="text-blue-400 mt-0.5 font-bold">★</span>
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-slate-500 mt-4 animate-pulse">
            💡 Click on any phase to reveal detailed benefits
          </p>
        </div>

        {/* Animated Implementation Flow */}
        <div className="mb-12 bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl shadow-2xl p-8">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">
            Implementation Timeline
          </h2>
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {phases.map((phase, idx) => (
              <React.Fragment key={phase.number}>
                <div className="flex-1 text-center group">
                  <div className={`w-20 h-20 mx-auto bg-gradient-to-r ${phase.color} rounded-2xl flex items-center justify-center text-white text-3xl font-bold mb-4 shadow-2xl transform transition-all duration-500 ${flowStep >= idx ? 'scale-110' : 'scale-100'} hover:rotate-6 ${flowStep === idx ? 'ring-4 ring-white/50 animate-pulse' : ''}`}>
                    {phase.number}
                  </div>
                  <h3 className="font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors">{phase.title}</h3>
                  <p className="text-sm text-slate-400">{phase.timeline}</p>
                </div>
                {idx < phases.length - 1 && (
                  <div className={`hidden md:block transition-all duration-500 ${flowStep > idx ? 'text-green-400 scale-125' : 'text-slate-600'}`}>
                    <ArrowRight size={32} />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Enhanced Long-Term Benefits */}
        <div className="bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 border border-slate-700 rounded-2xl shadow-2xl p-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-purple-600/5 to-green-600/5 animate-pulse"></div>
          <h2 className="text-3xl font-bold text-white mb-8 text-center relative z-10">
            <span className="bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 bg-clip-text text-transparent">
              Long-Term Strategic Advantages
            </span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative z-10">
            {longTermBenefits.map((benefit, idx) => (
              <div 
                key={idx} 
                className="text-center group hover:scale-110 transition-all duration-500"
                style={{ animationDelay: `${idx * 150}ms` }}
              >
                <div className={`w-20 h-20 mx-auto bg-white/5 backdrop-blur-sm border border-slate-700 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-white/10 group-hover:border-slate-500 transition-all duration-300 ${benefit.color}`}>
                  <benefit.icon size={36} className="group-hover:scale-125 transition-transform" />
                </div>
                <h3 className="font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors">{benefit.title}</h3>
                <p className="text-sm text-slate-400 group-hover:text-slate-300 transition-colors">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Animated Footer */}
        <div className="mt-8 text-center">
          <div className="inline-block bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-full px-6 py-3">
            <p className="text-slate-400 text-sm">
              Prepared for: <span className="text-white font-semibold">Mr. Yash Goyal</span> | Frostrek
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HiringPlatformDiagram;