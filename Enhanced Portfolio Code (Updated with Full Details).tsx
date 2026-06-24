// app/page.tsx

import Image from 'next/image'

export default function Home() {
  return (
    <main className="bg-black text-white min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black/90 backdrop-blur-sm z-50 border-b border-gold/20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <span className="text-2xl font-bold text-gold">EA</span>
          <div className="hidden md:flex gap-8 text-sm">
            <a href="#about" className="hover:text-gold transition">About</a>
            <a href="#expertise" className="hover:text-gold transition">Expertise</a>
            <a href="#experience" className="hover:text-gold transition">Experience</a>
            <a href="#work" className="hover:text-gold transition">Results</a>
            <a href="#skills" className="hover:text-gold transition">Skills</a>
            <a href="#testimonials" className="hover:text-gold transition">Testimonials</a>
            <a href="#contact" className="hover:text-gold transition">Contact</a>
          </div>
          <a href="#contact" className="bg-gold text-black px-4 py-2 rounded font-semibold text-sm hover:bg-gold/90 transition">
            Get in Touch
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center pt-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-gold text-sm tracking-widest mb-4">DIRECTOR – BUSINESS DEVELOPMENT, MARKETING & OPERATIONS</p>
            <h1 className="text-5xl md:text-7xl font-serif font-bold leading-tight mb-6">
              Edgar<br />
              <span className="text-gold">Apable</span>
            </h1>
            <p className="text-gray-400 text-lg mb-8 max-w-md">
              Driving scalable growth for IT, Cybersecurity & SaaS businesses through performance marketing, 
              digital strategy, and operational excellence. Founder of Ox Digital Growth.
            </p>
            
            {/* Career Stats */}
            <div className="grid grid-cols-4 gap-4 mb-8">
              <div className="border-l-2 border-gold pl-4">
                <p className="text-2xl md:text-3xl font-bold text-gold">5+</p>
                <p className="text-gray-500 text-xs">Years Experience</p>
              </div>
              <div className="border-l-2 border-gold pl-4">
                <p className="text-2xl md:text-3xl font-bold text-gold">3.8x</p>
                <p className="text-gray-500 text-xs">Avg. ROAS</p>
              </div>
              <div className="border-l-2 border-gold pl-4">
                <p className="text-2xl md:text-3xl font-bold text-gold">$45K+</p>
                <p className="text-gray-500 text-xs">Ad Spend Managed</p>
              </div>
              <div className="border-l-2 border-gold pl-4">
                <p className="text-2xl md:text-3xl font-bold text-gold">200+</p>
                <p className="text-gray-500 text-xs">Leads Generated</p>
              </div>
            </div>
            
            <div className="flex gap-4">
              <a href="#work" className="bg-gold text-black px-6 py-3 rounded font-semibold hover:bg-gold/90 transition">
                View My Work
              </a>
              <a href="#contact" className="border border-gold text-gold px-6 py-3 rounded font-semibold hover:bg-gold/10 transition">
                Contact Me
              </a>
            </div>
          </div>
          
          <div className="relative">
            <div className="w-80 h-96 mx-auto relative">
              <div className="absolute inset-0 bg-gradient-to-br from-gold/20 to-transparent rounded-2xl"></div>
              <img 
                src="/edgar-hero.jpg" 
                alt="Edgar Apable"
                className="w-full h-full object-cover rounded-2xl border-2 border-gold/30"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-gradient-to-b from-black to-gray-950">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-gold text-sm tracking-widest mb-2">ABOUT ME</p>
          <h2 className="text-4xl font-serif font-bold mb-12">The Person Behind the Results</h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-gray-400 text-lg leading-relaxed mb-6">
                I'm <strong className="text-white">Edgar Apable</strong> — Director of Business Development, Marketing & Operations 
                at Ciphre Tech and Founder & CEO of Ox Digital Growth. I specialize in helping IT, Cybersecurity, 
                and SaaS companies scale through digital marketing, lead generation, and operational excellence.
              </p>
              <p className="text-gray-400 text-lg leading-relaxed mb-6">
                With over 5 years of experience across companies like TELUS, TTEC, Alorica, and 3S Offshoring, 
                I've led integrated campaigns across Google Ads, Meta Ads, SEO, LinkedIn, and email marketing — 
                consistently delivering measurable ROI and sustainable growth.
              </p>
              <p className="text-gray-400 text-lg leading-relaxed">
                I combine strategic thinking with hands-on execution, coordinating cross-functional teams while 
                maintaining a relentless focus on data-driven results. My approach blends creativity with analytics 
                to turn challenges into opportunities.
              </p>
            </div>
            
            {/* Highlight Cards */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-900 border border-gold/20 rounded-xl p-6 hover:border-gold/50 transition">
                <div className="w-12 h-12 bg-gold/10 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="font-semibold mb-2">Focus</h3>
                <p className="text-gray-500 text-sm">Digital Growth, Performance Marketing & Operations</p>
              </div>
              
              <div className="bg-gray-900 border border-gold/20 rounded-xl p-6 hover:border-gold/50 transition">
                <div className="w-12 h-12 bg-gold/10 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <h3 className="font-semibold mb-2">Industries</h3>
                <p className="text-gray-500 text-sm">IT, Cybersecurity, SaaS, BPO, Telecom</p>
              </div>
              
              <div className="bg-gray-900 border border-gold/20 rounded-xl p-6 hover:border-gold/50 transition">
                <div className="w-12 h-12 bg-gold/10 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h3 className="font-semibold mb-2">Location</h3>
                <p className="text-gray-500 text-sm">Philippines (Remote-Ready, AU/US Timezone)</p>
              </div>
              
              <div className="bg-gray-900 border border-gold/20 rounded-xl p-6 hover:border-gold/50 transition">
                <div className="w-12 h-12 bg-gold/10 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-semibold mb-2">Availability</h3>
                <p className="text-gray-500 text-sm">Open to New Opportunities & Partnerships</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section id="expertise" className="py-24 bg-gray-950">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-gold text-sm tracking-widest mb-2">EXPERTISE</p>
          <h2 className="text-4xl font-serif font-bold mb-12">What I Bring to the Table</h2>
          
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
            {[
              {
                title: "Digital Marketing",
                desc: "Google Ads, Meta Ads, LinkedIn campaigns with proven ROI",
                icon: "📈"
              },
              {
                title: "Performance Marketing",
                desc: "Data-driven optimization, A/B testing, conversion tracking",
                icon: "🎯"
              },
              {
                title: "Growth Strategy",
                desc: "Lead generation, funnel optimization, scaling operations",
                icon: "🚀"
              },
              {
                title: "SEO & Content",
                desc: "Organic traffic growth, keyword strategy, content marketing",
                icon: "✍️"
              },
              {
                title: "Business Development",
                desc: "Client acquisition, partnerships, account management",
                icon: "🤝"
              }
            ].map((item, i) => (
              <div key={i} className="bg-gray-900 border border-gold/20 rounded-xl p-6 hover:border-gold hover:bg-gray-900/50 transition group">
                <span className="text-4xl mb-4 block">{item.icon}</span>
                <h3 className="font-semibold text-lg mb-2 group-hover:text-gold transition">{item.title}</h3>
                <p className="text-gray-500 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Timeline Section */}
      <section id="experience" className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-gold text-sm tracking-widest mb-2">EXPERIENCE</p>
          <h2 className="text-4xl font-serif font-bold mb-12">Career Journey</h2>
          
          <div className="space-y-8">
            {/* Ox Digital Growth */}
            <div className="bg-gray-900 border border-gold/20 rounded-xl p-8 hover:border-gold/50 transition">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-gold to-yellow-600 rounded-lg flex items-center justify-center text-black font-bold text-xl">
                    OX
                  </div>
                  <div>
                    <h3 className="font-bold text-xl">Ox Digital Growth</h3>
                    <p className="text-gold">Founder & Chief Executive Officer</p>
                  </div>
                </div>
                <p className="text-gray-500 text-sm mt-2 md:mt-0">Aug 2024 – Present</p>
              </div>
              <p className="text-gray-400">
                Founded and lead a marketing and operational partnership company specializing in digital marketing, 
                business development, lead generation, and operational management for local and international clients. 
                Develop and execute campaigns across SEO, Google Ads, Meta Ads, social media, and email marketing.
              </p>
            </div>

            {/* Ciphre Tech */}
            <div className="bg-gray-900 border border-gold/20 rounded-xl p-8 hover:border-gold/50 transition">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div className="flex items-center gap-4">
                  <img src="/ciphretech-logo.png" alt="Ciphre Tech" className="w-14 h-14 rounded-lg bg-white p-2" />
                  <div>
                    <h3 className="font-bold text-xl">Ciphre Tech</h3>
                    <p className="text-gold">Director – Business Development, Marketing & Operations</p>
                  </div>
                </div>
                <p className="text-gray-500 text-sm mt-2 md:mt-0">Oct 2023 – Present</p>
              </div>
              <p className="text-gray-400 mb-4">
                Lead business growth, marketing management, and operational strategy for SaaS and cybersecurity 
                solutions in the Australian market. Direct end-to-end campaign management including audits, 
                strategy, funnel development, and scaling.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="bg-gold/10 text-gold text-xs px-3 py-1 rounded-full">SEO</span>
                <span className="bg-gold/10 text-gold text-xs px-3 py-1 rounded-full">SEM</span>
                <span className="bg-gold/10 text-gold text-xs px-3 py-1 rounded-full">Google Ads</span>
                <span className="bg-gold/10 text-gold text-xs px-3 py-1 rounded-full">Meta Ads</span>
                <span className="bg-gold/10 text-gold text-xs px-3 py-1 rounded-full">CRO</span>
                <span className="bg-gold/10 text-gold text-xs px-3 py-1 rounded-full">Lead Generation</span>
              </div>
            </div>

            {/* TELUS */}
            <div className="bg-gray-900 border border-gold/20 rounded-xl p-8 hover:border-gold/50 transition">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-lg bg-purple-600 flex items-center justify-center">
                    <span className="text-white font-bold text-sm">TELUS</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-xl">TELUS</h3>
                    <p className="text-gold">Business Growth and Marketing Manager</p>
                  </div>
                </div>
                <p className="text-gray-500 text-sm mt-2 md:mt-0">Sep 2022 – Jun 2026</p>
              </div>
              <p className="text-gray-400">
                Led B2B business growth initiatives through integrated digital marketing and performance-driven 
                campaign strategies. Managed SEO, SEM, Google Ads, LinkedIn marketing, email marketing, and 
                brand marketing campaigns focused on customer acquisition and conversion optimization.
              </p>
            </div>

            {/* TTEC */}
            <div className="bg-gray-900 border border-gold/20 rounded-xl p-8 hover:border-gold/50 transition">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-lg bg-blue-800 flex items-center justify-center">
                    <span className="text-white font-bold text-xs">ttec</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-xl">TTEC</h3>
                    <p className="text-gold">Business Growth and Marketing Manager</p>
                  </div>
                </div>
                <p className="text-gray-500 text-sm mt-2 md:mt-0">Aug 2022 – Oct 2023</p>
              </div>
              <p className="text-gray-400">
                Supported business growth and digital marketing initiatives for Australian SMB and enterprise campaigns. 
                Managed integrated marketing campaigns involving Google Ads, SEO, SEM, Meta Ads, and audience targeting.
              </p>
            </div>

            {/* Alorica */}
            <div className="bg-gray-900 border border-gold/20 rounded-xl p-8 hover:border-gold/50 transition">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-lg bg-orange-600 flex items-center justify-center">
                    <span className="text-white font-bold text-xs">Alorica</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-xl">Alorica</h3>
                    <p className="text-gold">Business Development & Marketing Manager</p>
                  </div>
                </div>
                <p className="text-gray-500 text-sm mt-2 md:mt-0">Feb 2022 – Mar 2023</p>
              </div>
              <p className="text-gray-400">
                Managed business growth and digital marketing strategies for B2B telecom campaigns targeting U.S.-based clients. 
                Applied performance marketing strategies including Google Ads optimization, conversion tracking, and KPI reporting.
              </p>
            </div>

            {/* 3S Offshoring */}
            <div className="bg-gray-900 border border-gold/20 rounded-xl p-8 hover:border-gold/50 transition">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-lg bg-blue-600 flex items-center justify-center">
                    <span className="text-white font-bold text-lg">3S</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-xl">3S Offshoring and Outsourcing</h3>
                    <p className="text-gold">Marketing Business Development Manager</p>
                  </div>
                </div>
                <p className="text-gray-500 text-sm mt-2 md:mt-0">Jan 2019 – Feb 2022</p>
              </div>
              <p className="text-gray-400">
                Led digital marketing and business growth initiatives for international B2B clients across multiple industries. 
                Managed integrated campaigns involving SEO, SEM, Google Ads, Meta Ads, LinkedIn marketing, and email marketing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Work / Campaign Results Section */}
      <section id="work" className="py-24 bg-gradient-to-b from-black to-gray-950">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-gold text-sm tracking-widest mb-2">RESULTS</p>
          <h2 className="text-4xl font-serif font-bold mb-12">Campaign Performance & Impact</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* CiphreTech */}
            <div className="bg-gray-900 border border-gold/20 rounded-xl p-8 hover:border-gold/50 transition">
              <div className="flex items-center gap-4 mb-6">
                <img src="/ciphretech-logo.png" alt="CiphreTech" className="w-12 h-12 rounded bg-white p-1" />
                <div>
                  <h3 className="font-bold text-xl">CiphreTech</h3>
                  <p className="text-gold text-sm">Digital Marketing & Lead Generation</p>
                </div>
              </div>
              <p className="text-gray-400 mb-6">
                Managed Google Ads, Meta Ads & SEO campaigns to generate high-quality leads for cybersecurity and IT solutions.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="bg-black/50 rounded-lg p-4">
                  <p className="text-2xl font-bold text-gold">1.48K</p>
                  <p className="text-gray-500 text-sm">Conversions</p>
                </div>
                <div className="bg-black/50 rounded-lg p-4">
                  <p className="text-2xl font-bold text-gold">42.3%</p>
                  <p className="text-gray-500 text-sm">Increase in Leads</p>
                </div>
                <div className="bg-black/50 rounded-lg p-4">
                  <p className="text-2xl font-bold text-gold">35.7%</p>
                  <p className="text-gray-500 text-sm">Increase in Clicks</p>
                </div>
                <div className="bg-black/50 rounded-lg p-4">
                  <p className="text-2xl font-bold text-gold">18.4%</p>
                  <p className="text-gray-500 text-sm">Lower Cost/Conv.</p>
                </div>
              </div>
            </div>

            {/* TELUS */}
            <div className="bg-gray-900 border border-gold/20 rounded-xl p-8 hover:border-gold/50 transition">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded bg-purple-600 flex items-center justify-center">
                  <span className="text-white font-bold text-xs">TELUS</span>
                </div>
                <div>
                  <h3 className="font-bold text-xl">TELUS</h3>
                  <p className="text-gold text-sm">Paid Media & Campaign Optimization</p>
                </div>
              </div>
              <p className="text-gray-400 mb-6">
                Executed performance-driven Google Ads and Meta Ads campaigns to promote telecom services and drive conversions.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="bg-black/50 rounded-lg p-4">
                  <p className="text-2xl font-bold text-gold">3.2M+</p>
                  <p className="text-gray-500 text-sm">Impressions</p>
                </div>
                <div className="bg-black/50 rounded-lg p-4">
                  <p className="text-2xl font-bold text-gold">76.6K</p>
                  <p className="text-gray-500 text-sm">Clicks</p>
                </div>
                <div className="bg-black/50 rounded-lg p-4">
                  <p className="text-2xl font-bold text-gold">4.1K</p>
                  <p className="text-gray-500 text-sm">Conversions</p>
                </div>
                <div className="bg-black/50 rounded-lg p-4">
                  <p className="text-2xl font-bold text-gold">3.8x</p>
                  <p className="text-gray-500 text-sm">ROAS Achieved</p>
                </div>
              </div>
            </div>

            {/* RemoteGenies */}
            <div className="bg-gray-900 border border-gold/20 rounded-xl p-8 hover:border-gold/50 transition">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center">
                  <span className="text-white font-bold text-xs">RG</span>
                </div>
                <div>
                  <h3 className="font-bold text-xl">RemoteGenies</h3>
                  <p className="text-gold text-sm">SEO & Content Marketing</p>
                </div>
              </div>
              <p className="text-gray-400 mb-6">
                Implemented SEO strategies and content marketing to improve search rankings and organic traffic.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="bg-black/50 rounded-lg p-4">
                  <p className="text-2xl font-bold text-gold">120%</p>
                  <p className="text-gray-500 text-sm">Organic Traffic ↑</p>
                </div>
                <div className="bg-black/50 rounded-lg p-4">
                  <p className="text-2xl font-bold text-gold">45+</p>
                  <p className="text-gray-500 text-sm">Top 10 Keywords</p>
                </div>
                <div className="bg-black/50 rounded-lg p-4">
                  <p className="text-2xl font-bold text-gold">65%</p>
                  <p className="text-gray-500 text-sm">Organic Leads ↑</p>
                </div>
                <div className="bg-black/50 rounded-lg p-4">
                  <p className="text-2xl font-bold text-gold">2.3K</p>
                  <p className="text-gray-500 text-sm">Backlinks</p>
                </div>
              </div>
            </div>

            {/* TTEC */}
            <div className="bg-gray-900 border border-gold/20 rounded-xl p-8 hover:border-gold/50 transition">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded bg-blue-800 flex items-center justify-center">
                  <span className="text-white font-bold text-xs">ttec</span>
                </div>
                <div>
                  <h3 className="font-bold text-xl">TTEC</h3>
                  <p className="text-gold text-sm">PPC & Lead Generation</p>
                </div>
              </div>
              <p className="text-gray-400 mb-6">
                Managed multi-channel PPC campaigns to generate qualified leads for BPO and customer experience solutions.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="bg-black/50 rounded-lg p-4">
                  <p className="text-2xl font-bold text-gold">2.6K</p>
                  <p className="text-gray-500 text-sm">Leads Generated</p>
                </div>
                <div className="bg-black/50 rounded-lg p-4">
                  <p className="text-2xl font-bold text-gold">47%</p>
                  <p className="text-gray-500 text-sm">Lower Cost/Lead</p>
                </div>
                <div className="bg-black/50 rounded-lg p-4">
                  <p className="text-2xl font-bold text-gold">3.2x</p>
                  <p className="text-gray-500 text-sm">Return on Ad Spend</p>
                </div>
                <div className="bg-black/50 rounded-lg p-4">
                  <p className="text-2xl font-bold text-gold">13.64%</p>
                  <p className="text-gray-500 text-sm">Conv. Rate</p>
                </div>
              </div>
            </div>

            {/* Alorica */}
            <div className="bg-gray-900 border border-gold/20 rounded-xl p-8 hover:border-gold/50 transition">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded bg-orange-600 flex items-center justify-center">
                  <span className="text-white font-bold text-xs">Alorica</span>
                </div>
                <div>
                  <h3 className="font-bold text-xl">Alorica</h3>
                  <p className="text-gold text-sm">Social Media Advertising</p>
                </div>
              </div>
              <p className="text-gray-400 mb-6">
                Created and optimized Meta Ads campaigns to boost brand awareness and drive recruitment leads.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="bg-black/50 rounded-lg p-4">
                  <p className="text-2xl font-bold text-gold">5.6M+</p>
                  <p className="text-gray-500 text-sm">Reach</p>
                </div>
                <div className="bg-black/50 rounded-lg p-4">
                  <p className="text-2xl font-bold text-gold">92K+</p>
                  <p className="text-gray-500 text-sm">Engagements</p>
                </div>
                <div className="bg-black/50 rounded-lg p-4">
                  <p className="text-2xl font-bold text-gold">1.2K+</p>
                  <p className="text-gray-500 text-sm">Leads Generated</p>
                </div>
                <div className="bg-black/50 rounded-lg p-4">
                  <p className="text-2xl font-bold text-gold">2.21%</p>
                  <p className="text-gray-500 text-sm">CTR</p>
                </div>
              </div>
            </div>

            {/* 3S Offshoring */}
            <div className="bg-gray-900 border border-gold/20 rounded-xl p-8 hover:border-gold/50 transition">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded bg-blue-600 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">3S</span>
                </div>
                <div>
                  <h3 className="font-bold text-xl">3S Offshoring & Outsourcing</h3>
                  <p className="text-gold text-sm">SEO & Local Search Optimization</p>
                </div>
              </div>
              <p className="text-gray-400 mb-6">
                Improved local search visibility and organic rankings to drive inquiries for outsourcing services.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="bg-black/50 rounded-lg p-4">
                  <p className="text-2xl font-bold text-gold">85%</p>
                  <p className="text-gray-500 text-sm">Organic Traffic ↑</p>
                </div>
                <div className="bg-black/50 rounded-lg p-4">
                  <p className="text-2xl font-bold text-gold">30+</p>
                  <p className="text-gray-500 text-sm">Page 1 Keywords</p>
                </div>
                <div className="bg-black/50 rounded-lg p-4">
                  <p className="text-2xl font-bold text-gold">70%</p>
                  <p className="text-gray-500 text-sm">Inquiries ↑</p>
                </div>
                <div className="bg-black/50 rounded-lg p-4">
                  <p className="text-2xl font-bold text-gold">1.6K</p>
                  <p className="text-gray-500 text-sm">Backlinks</p>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Work */}
          <div className="mt-12">
            <h3 className="text-xl font-semibold mb-6">Also Worked With</h3>
            <div className="flex flex-wrap gap-4 items-center">
              <div className="bg-gray-900 border border-gold/20 rounded-lg px-6 py-4 flex items-center gap-3">
                <span className="font-semibold">Forge Plumbing</span>
                <span className="text-gray-500 text-sm">IT Support & Licensing</span>
              </div>
              <div className="bg-gray-900 border border-gold/20 rounded-lg px-6 py-4 flex items-center gap-3">
                <span className="font-semibold">Treadwell Group</span>
                <span className="text-gray-500 text-sm">Marketing & Operations</span>
              </div>
              <div className="bg-gray-900 border border-gold/20 rounded-lg px-6 py-4 flex items-center gap-3">
                <span className="font-semibold">DOZR</span>
                <span className="text-gray-500 text-sm">Equipment Rental</span>
              </div>
              <div className="bg-gray-900 border border-gold/20 rounded-lg px-6 py-4 flex items-center gap-3">
                <span className="font-semibold">Matply Infotech</span>
                <span className="text-gray-500 text-sm">Tech Consulting</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills & Tools Section */}
      <section id="skills" className="py-24 bg-gray-950">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-gold text-sm tracking-widest mb-2">SKILLS & TOOLS</p>
          <h2 className="text-4xl font-serif font-bold mb-12">My Technical Arsenal</h2>
          
          <div className="grid md:grid-cols-2 gap-12">
            {/* Skills by Category */}
            <div>
              <h3 className="text-xl font-semibold mb-6">Skills</h3>
              
              <div className="mb-6">
                <h4 className="text-gold text-sm mb-3">Performance Marketing</h4>
                <div className="flex flex-wrap gap-2">
                  {["PPC Management", "Google Ads", "Meta Ads", "LinkedIn Ads", "Conversion Tracking", "A/B Testing", "ROAS Optimization"].map((skill, i) => (
                    <span key={i} className="bg-gray-900 border border-gold/30 text-sm px-3 py-1 rounded-full">{skill}</span>
                  ))}
                </div>
              </div>
              
              <div className="mb-6">
                <h4 className="text-gold text-sm mb-3">SEO & Content</h4>
                <div className="flex flex-wrap gap-2">
                  {["Technical SEO", "On-Page SEO", "Keyword Research", "Content Strategy", "Link Building", "Local SEO"].map((skill, i) => (
                    <span key={i} className="bg-gray-900 border border-gold/30 text-sm px-3 py-1 rounded-full">{skill}</span>
                  ))}
                </div>
              </div>
              
              <div className="mb-6">
                <h4 className="text-gold text-sm mb-3">Analytics & Strategy</h4>
                <div className="flex flex-wrap gap-2">
                  {["Data Analysis", "Campaign Optimization", "Funnel Strategy", "Lead Generation", "Growth Hacking", "CRO"].map((skill, i) => (
                    <span key={i} className="bg-gray-900 border border-gold/30 text-sm px-3 py-1 rounded-full">{skill}</span>
                  ))}
                </div>
              </div>
              
              <div className="mb-6">
                <h4 className="text-gold text-sm mb-3">Business Development</h4>
                <div className="flex flex-wrap gap-2">
                  {["Client Management", "Proposal Writing", "Sales Strategy", "Partnership Development", "Account Management", "CRM Management"].map((skill, i) => (
                    <span key={i} className="bg-gray-900 border border-gold/30 text-sm px-3 py-1 rounded-full">{skill}</span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-gold text-sm mb-3">Operations & Leadership</h4>
                <div className="flex flex-wrap gap-2">
                  {["Team Leadership", "Process Improvement", "KPI Tracking", "Workflow Optimization", "Strategic Planning", "Budget Management"].map((skill, i) => (
                    <span key={i} className="bg-gray-900 border border-gold/30 text-sm px-3 py-1 rounded-full">{skill}</span>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Tools Grid */}
            <div>
              <h3 className="text-xl font-semibold mb-6">Platforms & Tools</h3>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { name: "Google Ads", icon: "🎯" },
                  { name: "Meta Ads", icon: "📘" },
                  { name: "Google Analytics", icon: "📊" },
                  { name: "Search Console", icon: "🔍" },
                  { name: "SEMRush", icon: "📈" },
                  { name: "Ahrefs", icon: "🔗" },
                  { name: "Looker Studio", icon: "📉" },
                  { name: "Canva", icon: "🎨" },
                  { name: "HubSpot", icon: "🧡" },
                  { name: "Salesforce", icon: "☁️" },
                  { name: "Zoho CRM", icon: "📋" },
                  { name: "Mailchimp", icon: "📧" },
                ].map((tool, i) => (
                  <div key={i} className="bg-gray-900 border border-gold/20 rounded-lg p-4 text-center hover:border-gold/50 transition">
                    <span className="text-2xl mb-2 block">{tool.icon}</span>
                    <span className="text-sm">{tool.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-gold text-sm tracking-widest mb-2">TESTIMONIALS</p>
          <h2 className="text-4xl font-serif font-bold mb-12">What People Say</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Gary Connors */}
            <div className="bg-gradient-to-br from-gray-900 to-gray-950 border border-gold/30 rounded-2xl p-8">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-gold" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                  </svg>
                ))}
              </div>
              
              <p className="text-gray-300 leading-relaxed mb-6">
                "Worked with Edgar Apable at Ciphre Tech (Treadwell Group LLC), where he led marketing, business 
                development, and project execution. He showed strong director-level ownership across SEO, content, 
                and growth strategy while aligning cross-functional teams. Edgar combines strategy with execution 
                and played a key role in strengthening our SaaS and Cybersecurity presence in Australia."
              </p>
              
              <div className="flex items-center gap-4">
                <img 
                  src="/gary-connors.jpg" 
                  alt="Gary Connors"
                  className="w-12 h-12 rounded-full border-2 border-gold"
                />
                <div>
                  <p className="font-semibold">Gary Connors</p>
                  <p className="text-gold text-sm">Business Development Manager, Ciphre Tech</p>
                </div>
              </div>
            </div>

            {/* Satish Chand */}
            <div className="bg-gradient-to-br from-gray-900 to-gray-950 border border-gold/30 rounded-2xl p-8">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-gold" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                  </svg>
                ))}
              </div>
              
              <p className="text-gray-300 leading-relaxed mb-6">
                "I had the privilege of working with Edgar Apable at Ciphre Tech under Treadwell Group LLC. As Director, 
                he led marketing, SEO, content, business development, and operations, coordinating cross-functional teams 
                with precision. Edgar combines strategic thinking with hands-on execution, driving growth, market visibility, 
                and operational alignment. Highly recommended for leadership roles in SaaS and cybersecurity."
              </p>
              
              <div className="flex items-center gap-4">
                <img 
                  src="/satish-chand.jpg" 
                  alt="Satish Chand"
                  className="w-12 h-12 rounded-full border-2 border-gold"
                />
                <div>
                  <p className="font-semibold">Satish Chand</p>
                  <p className="text-gold text-sm">Senior IT Consultant | Group IT Manager</p>
                </div>
              </div>
            </div>
          </div>

          {/* Email Testimonial */}
          <div className="mt-8">
            <div className="bg-gradient-to-br from-gray-900 to-gray-950 border border-gold/30 rounded-2xl p-8 max-w-4xl mx-auto">
              <div className="flex items-center gap-2 mb-4">
                <svg className="w-6 h-6 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className="text-gold font-semibold">Email Acknowledgment</span>
              </div>
              
              <p className="text-gray-300 leading-relaxed mb-6">
                "Edgar has poured his effort, integrity, and dedication into building this business with us. His work 
                doesn't feel like a task – it feels like a mission he has chosen to take on wholeheartedly. And that 
                level of commitment extends beyond his responsibilities. He brings a calm but powerful energy that 
                strengthens the entire team. His resilience, empathy, and relentless drive have become central pillars 
                in our growth. Simply put: Edgar makes this team stronger. I'm grateful to have him by my side as we 
                continue to build Ciphre Tech."
              </p>
              
              <p className="text-gray-500 text-sm">— Gary Connors, Business Development Manager, Ciphre Tech</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-gradient-to-b from-black to-gray-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-gold text-sm tracking-widest mb-2">GET IN TOUCH</p>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Let's Build Something Great</h2>
            <p className="text-gray-400 text-lg mb-12">
              Ready to scale your digital presence? Whether you need performance marketing, 
              growth strategy, or a dedicated partner for your next campaign — I'm here to help.
            </p>
            
            <div className="flex flex-col md:flex-row gap-6 justify-center mb-12">
              <a 
                href="mailto:apablee@gmail.com" 
                className="bg-gold text-black px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gold/90 transition flex items-center justify-center gap-3"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Email Me
              </a>
              
              <a 
                href="[linkedin.com](https://www.linkedin.com/in/edgar-apable-94a6b0294/)" 
                target="_blank"
                className="border-2 border-gold text-gold px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gold/10 transition flex items-center justify-center gap-3"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
                LinkedIn
              </a>
              
              <a 
                href="[wa.me](https://wa.me/639679968632)" 
                target="_blank"
                className="border-2 border-green-500 text-green-500 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-green-500/10 transition flex items-center justify-center gap-3"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                WhatsApp
              </a>
            </div>
            
            <div className="text-gray-500 space-y-2">
              <p>📧 apablee@gmail.com | je.apable31@gmail.com</p>
              <p>📱 +63 967 996 8632</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-gold/20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © 2024 Edgar Apable. Built with passion for digital growth.
          </p>
          <div className="flex gap-6">
            <a href="[linkedin.com](https://www.linkedin.com/in/edgar-apable-94a6b0294/)" target="_blank" className="text-gray-500 hover:text-gold transition">
              LinkedIn
            </a>
            <a href="mailto:apablee@gmail.com" className="text-gray-500 hover:text-gold transition">
              Email
            </a>
            <a href="[wa.me](https://wa.me/639679968632)" target="_blank" className="text-gray-500 hover:text-gold transition">
              WhatsApp
            </a>
          </div>
        </div>
      </footer>
    </main>
  )
}
