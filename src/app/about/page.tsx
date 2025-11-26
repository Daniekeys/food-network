"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  Shield,
  Leaf,
  Handshake,
  Target,
  Users,
  Globe,
  Award,
  Lightbulb,
  Heart,
} from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";

export default function AboutPage() {
  const timeline = [
    {
      year: "2020-2021",
      title: "The Awakening",
      description:
        "COVID-19 pandemic reveals critical vulnerabilities in global food systems, highlighting the urgent need for collaborative solutions.",
    },
    {
      year: "2022",
      title: "GFBN Founded",
      description:
        "Global Food Business Network is established as an international forum to address food sector imbalances and promote collaboration.",
    },
    {
      year: "2023",
      title: "Global Expansion",
      description:
        "Network expands across multiple continents, establishing partnerships with key stakeholders in the food industry.",
    },
    {
      year: "2024",
      title: "Innovation Focus",
      description:
        "Launch of technology sharing platforms and sustainable innovation initiatives across member organizations.",
    },
    {
      year: "2025+",
      title: "Future Vision",
      description:
        "Continuing to build resilient food systems through global collaboration and sustainable practices.",
    },
  ];

  const values = [
    {
      icon: Handshake,
      title: "Collaboration",
      description:
        "We believe in the power of teamwork, shared goals, and mutual support to achieve greater success than individual efforts.",
    },
    {
      icon: Award,
      title: "Excellence",
      description:
        "We are committed to excelling in every interaction with stakeholders and exceeding the expectations of those we serve.",
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description:
        "We drive curiosity, creativity, and change by relentlessly pursuing improved methods and solutions.",
    },
    {
      icon: Heart,
      title: "Integrity",
      description:
        "We maintain respectful and ethical interactions, treating everyone with fairness regardless of differences.",
    },
    {
      icon: Users,
      title: "Learning",
      description:
        "We focus on growth opportunities and promote leadership through learning hubs for entrepreneurs and professionals.",
    },
  ];

  const pillars = [
    {
      icon: Shield,
      title: "Good Governance",
      description:
        "Stakeholder interchange of ideas and contribution with equal chances and shared accountability.",
      features: [
        "Equal opportunities for all stakeholders",
        "Transparent decision-making processes",
        "Shared accountability and responsibility",
        "Associative economics principles",
      ],
    },
    {
      icon: Leaf,
      title: "Environmental Sustainability",
      description:
        "Production methods following agro-ecological principles and resource-efficient processing.",
      features: [
        "Agro-ecological production methods",
        "Resource-efficient food processing",
        "Direct producer-consumer linkages",
        "Responsible consumption practices",
      ],
    },
    {
      icon: Handshake,
      title: "Collaborative Relationship",
      description:
        "Community building and strengthening local economies while respecting cultural dimensions.",
      features: [
        "Community building initiatives",
        "Local economy strengthening",
        "Cultural respect and preservation",
        "Innovation and development support",
      ],
    },
    {
      icon: Target,
      title: "Social Learning",
      description:
        "Innovations in farming, manufacturing, processing, and entrepreneurial training programs.",
      features: [
        "Agricultural innovation programs",
        "Manufacturing improvements",
        "Processing technology advancement",
        "Entrepreneurial training initiatives",
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-black">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/global-union.jpg"
            alt="About GFBN"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/70"></div>
        </div>

        <div className="container-custom relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold-primary font-semibold text-sm uppercase tracking-widest mb-4 block">
              About GFBN
            </span>
            <h1 className="font-display text-5xl md:text-7xl font-bold mb-6 gold-gradient-text">
              Our Story
            </h1>
            <p className="text-white/90 text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed">
              Born from the challenges of a global pandemic, GFBN emerged as a
              beacon of collaboration in transforming the world's food systems.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="section-padding bg-gradient-to-b from-black to-gray-900">
        <div className="container-custom">
          <SectionHeader
            subtitle="Our Purpose"
            title="Mission & Vision"
            description="Driven by a shared commitment to creating sustainable and equitable food systems for all."
          />

          <div className="grid lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="card-luxury relative overflow-hidden"
              style={{
                backgroundImage: "url('/images/handshake.jpg')",
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundColor: '#000000'
              }}
            >
              <div className="absolute inset-0 bg-black/85 hover:bg-black/80 transition-colors duration-300"></div>
              <div className="relative z-10">
              <div className="w-16 h-16 bg-gold-gradient rounded-xl flex items-center justify-center mb-6">
                <Target className="text-black" size={28} />
              </div>
              <h3 className="text-2xl font-display font-semibold text-gold-primary mb-4">
                Our Mission
              </h3>
              <p className="text-white/80 text-lg leading-relaxed mb-6">
                To create a network designed to make the food sector more
                value-generating to society and the global community. We serve
                as an international forum for all food business stakeholders to
                engage constructively from farm to fork.
              </p>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-gold-primary rounded-full"></div>
                  <span className="text-white/70">
                    Connect global food stakeholders
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-gold-primary rounded-full"></div>
                  <span className="text-white/70">
                    Promote sustainable practices
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-gold-primary rounded-full"></div>
                  <span className="text-white/70">
                    Ensure food safety and nutrition
                  </span>
                </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="card-luxury relative overflow-hidden"
              style={{
                backgroundImage: "url('/images/agriculture-innovation.jpg')",
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundColor: '#000000'
              }}
            >
              <div className="absolute inset-0 bg-black/85 hover:bg-black/80 transition-colors duration-300"></div>
              <div className="relative z-10">
              <div className="w-16 h-16 bg-gold-gradient rounded-xl flex items-center justify-center mb-6">
                <Globe className="text-black" size={28} />
              </div>
              <h3 className="text-2xl font-display font-semibold text-gold-primary mb-4">
                Our Vision
              </h3>
              <p className="text-white/80 text-lg leading-relaxed mb-6">
                To connect businesses, cultivate new professional relationships,
                facilitate sharing of best practices, and support new
                opportunities among members. We envision food as a collaborative
                common that reestablishes connection with the natural world and
                one another.
              </p>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-gold-primary rounded-full"></div>
                  <span className="text-white/70">
                    Global collaboration network
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-gold-primary rounded-full"></div>
                  <span className="text-white/70">
                    Cultural and social connections
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-gold-primary rounded-full"></div>
                  <span className="text-white/70">
                    Resilient food communities
                  </span>
                </div>
              </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="section-padding bg-black">
        <div className="container-custom">
          <SectionHeader
            subtitle="Our Journey"
            title="Timeline of Growth"
            description="From pandemic response to global transformation - discover the milestones that shaped our mission."
          />

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gold-gradient"></div>

            <div className="space-y-12">
              {timeline.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="relative flex items-start space-x-8"
                >
                  <div className="w-16 h-16 bg-gold-gradient rounded-full flex items-center justify-center text-black font-bold text-lg z-10">
                    {index + 1}
                  </div>
                  <div className="flex-1 pb-12">
                    <div className="bg-black/50 border border-gold-primary/30 rounded-xl p-6 hover:border-gold-primary transition-colors duration-300">
                      <span className="text-gold-primary font-semibold text-lg">
                        {item.year}
                      </span>
                      <h3 className="text-2xl font-display font-semibold text-white mt-2 mb-4">
                        {item.title}
                      </h3>
                      <p className="text-white/80 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-gradient-to-b from-black to-gray-900">
        <div className="container-custom">
          <SectionHeader
            subtitle="What Drives Us"
            title="Our Core Values"
            description="Five fundamental principles that guide our every action and decision in transforming global food systems."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card-luxury text-center group relative overflow-hidden"
                style={{
                  backgroundImage: `url('/images/${index === 0 ? 'handshake.jpg' : index === 1 ? 'environmental-sustainability.jpg' : index === 2 ? 'agriculture-innovation.jpg' : 'collaboration-handshake.jpg'}')`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  backgroundColor: '#000000'
                }}
              >
                <div className="absolute inset-0 bg-black/85 group-hover:bg-black/80 transition-colors duration-300"></div>
                <div className="relative z-10">
                <div className="w-20 h-20 bg-gold-gradient rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <value.icon className="text-black" size={32} />
                </div>
                <h3 className="text-xl font-display font-semibold text-gold-primary mb-4">
                  {value.title}
                </h3>
                <p className="text-white/80 leading-relaxed">
                  {value.description}
                </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Four Pillars Section */}
      <section className="section-padding bg-black">
        <div className="container-custom">
          <SectionHeader
            subtitle="Strategic Framework"
            title="Four Foundational Pillars"
            description="Our comprehensive approach is built on four strategic pillars that ensure sustainable and impactful transformation of global food systems."
          />

          <div className="grid lg:grid-cols-2 gap-8">
            {pillars.map((pillar, index) => {
              const backgroundImages = [
                '/images/handshake.jpg',
                '/images/environmental-sustainability.jpg', 
                '/images/collaboration-handshake.jpg',
                '/images/agriculture-innovation.jpg'
              ];
              
              return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card-luxury group relative overflow-hidden"
                style={{
                  backgroundImage: `url('${backgroundImages[index]}')`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  backgroundColor: '#000000'
                }}
              >
                <div className="absolute inset-0 bg-black/85 group-hover:bg-black/80 transition-colors duration-300"></div>
                <div className="relative z-10">
                <div className="flex items-start space-x-6 mb-6">
                  <div className="w-16 h-16 bg-gold-gradient rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                    <pillar.icon className="text-black" size={28} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-display font-semibold text-gold-primary mb-3">
                      {pillar.title}
                    </h3>
                    <p className="text-white/80 leading-relaxed mb-6">
                      {pillar.description}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  {pillar.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-gold-primary rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-white/70">{feature}</span>
                    </div>
                  ))}
                </div>
                </div>
              </motion.div>
            );
          })}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="section-padding bg-gradient-to-b from-black to-gray-900 relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/collaboration-handshake.jpg"
            alt="Our philosophy"
            fill
            className="object-cover opacity-10"
          />
        </div>

        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center max-w-5xl mx-auto"
          >
            <SectionHeader
              subtitle="Our Philosophy"
              title="Food as a Collaborative Common"
              description=""
            />

            <div className="text-xl md:text-2xl text-white/90 leading-relaxed space-y-8">
              <blockquote className="text-gold-primary font-display italic text-2xl md:text-3xl">
                "Every community's foundation, food, has the ability to
                reestablish a connection with the natural world and one
                another."
              </blockquote>

              <p>
                We believe that{" "}
                <span className="text-gold-primary font-semibold">
                  collaboration is imperative despite our nationality, race and
                  color in order to survive.
                </span>{" "}
                This fundamental truth drove the creation of GFBN as a response
                to the vulnerabilities exposed by the COVID-19 pandemic.
              </p>

              <p>
                Our approach recognizes food not merely as a commodity, but as a
                <span className="text-gold-primary font-semibold">
                  {" "}
                  collaborative common
                </span>{" "}
                - something that belongs to all humanity and connects us across
                cultures, borders, and differences.
              </p>

              <div className="grid md:grid-cols-3 gap-8 mt-16">
                <div className="text-center">
                  <Globe className="text-gold-primary mx-auto mb-4" size={48} />
                  <h4 className="text-xl font-semibold text-white mb-2">
                    Global Unity
                  </h4>
                  <p className="text-white/70">
                    Transcending boundaries for common good
                  </p>
                </div>
                <div className="text-center">
                  <Users className="text-gold-primary mx-auto mb-4" size={48} />
                  <h4 className="text-xl font-semibold text-white mb-2">
                    Community Focus
                  </h4>
                  <p className="text-white/70">
                    Strengthening local and global connections
                  </p>
                </div>
                <div className="text-center">
                  <Leaf className="text-gold-primary mx-auto mb-4" size={48} />
                  <h4 className="text-xl font-semibold text-white mb-2">
                    Natural Harmony
                  </h4>
                  <p className="text-white/70">
                    Reconnecting with our environment
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
