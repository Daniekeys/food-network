"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Users,
  Globe,
  Leaf,
  Handshake,
  Calendar,
  Star,
  Target,
  Shield,
} from "lucide-react";
import Button from "@/components/ui/Button";
import SectionHeader from "@/components/ui/SectionHeader";

export default function Home() {
  const pillars = [
    {
      icon: Shield,
      title: "Good Governance",
      description:
        "Stakeholder collaboration with transparency, accountability, and shared responsibility.",
      features: [
        "Equal opportunities",
        "Transparent processes",
        "Shared accountability",
        "Associative economics",
      ],
    },
    {
      icon: Leaf,
      title: "Environmental Sustainability",
      description:
        "Agro-ecological practices and resource-efficient food processing.",
      features: [
        "Agro-ecological methods",
        "Resource efficiency",
        "Producer-consumer linkage",
        "Responsible consumption",
      ],
    },
    {
      icon: Handshake,
      title: "Collaborative Relationship",
      description: "Building communities and strengthening local economies.",
      features: [
        "Community building",
        "Local economy support",
        "Cultural respect",
        "Innovation development",
      ],
    },
    {
      icon: Target,
      title: "Social Learning",
      description:
        "Innovation in farming, processing, and entrepreneurial training.",
      features: [
        "Agricultural innovation",
        "Processing improvements",
        "Entrepreneurial training",
        "Research initiatives",
      ],
    },
  ];

  const stats = [
    { number: "2022", label: "Established" },
    { number: "50+", label: "Global Partners" },
    { number: "25+", label: "Countries" },
    { number: "100+", label: "Projects" },
  ];

  const events = [
    {
      title: "Global Food Security Summit 2024",
      date: "December 15, 2024",
      location: "Harare, Zimbabwe",
      image: "/images/business-conference.jpg",
      tag: "Summit",
    },
    {
      title: "Sustainable Agriculture Workshop",
      date: "January 20, 2025",
      location: "Virtual Event",
      image: "/images/sustainable-farming.jpg",
      tag: "Workshop",
    },
    {
      title: "Food Innovation Expo",
      date: "February 28, 2025",
      location: "Nairobi, Kenya",
      image: "/images/agriculture-innovation.jpg",
      tag: "Expo",
    },
  ];

  return (
    <main className="min-h-screen relative">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/premium-food.jpg"
            alt="Global Food Network"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/70"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent"></div>
        </div>

        {/* Floating gold particles animation */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-gold-primary rounded-full opacity-40"
              animate={{
                y: [
                  -100,
                  typeof window !== "undefined"
                    ? window.innerHeight + 100
                    : 800,
                ],
                x: [
                  typeof window !== "undefined"
                    ? Math.random() * window.innerWidth
                    : Math.random() * 1200,
                  typeof window !== "undefined"
                    ? Math.random() * window.innerWidth
                    : Math.random() * 1200,
                ],
              }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                ease: "linear",
              }}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
            />
          ))}
        </div>

        <div className="container-custom relative z-10">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-6"
            >
              <span className="text-gold-primary font-semibold text-sm uppercase tracking-widest">
                Established 2022 • Global Food Business Network
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-display text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight"
            >
              <span className="gold-gradient-text">Transforming</span>
              <br />
              <span className="text-white">Global Food</span>
              <br />
              <span className="gold-gradient-text">Systems</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-white/90 text-xl md:text-2xl mb-12 max-w-3xl leading-relaxed"
            >
              Creating a more value-generating food sector for society through
              international collaboration, sustainable practices, and innovation
              from farm to fork.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-6"
            >
              <Button variant="primary" size="lg" className="group">
                Join the Global Network
                <ArrowRight
                  className="ml-3 transition-transform group-hover:translate-x-1"
                  size={20}
                />
              </Button>
              <Button variant="ghost" size="lg">
                Explore Our Mission
              </Button>
            </motion.div>
          </div>
        </div>

        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-gold-primary rounded-full flex justify-center">
            <div className="w-1 h-3 bg-gold-primary rounded-full mt-2"></div>
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-black/50 backdrop-blur-sm">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-display font-bold text-gold-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-white/80 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="section-padding bg-black">
        <div className="container-custom">
          <SectionHeader
            subtitle="About GFBN"
            title="Who We Are"
            description="The Global Food Business Network is an international forum established to address vulnerabilities in the global food sector and create sustainable, collaborative solutions."
          />

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="relative overflow-hidden">
                <Image
                  src="/images/global-union.jpg"
                  alt="Global collaboration"
                  width={800}
                  height={600}
                  className="rounded-2xl w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gold-gradient/20 rounded-2xl"></div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="prose prose-lg text-white/80">
                <p className="mb-6">
                  Founded in 2022 as a response to the COVID-19 pandemic's
                  impact on global food systems, GFBN serves as a catalyst for
                  positive change in the food industry.
                </p>
                <p className="mb-6">
                  We believe that{" "}
                  <span className="text-gold-primary font-semibold">
                    "collaboration is imperative despite our nationality, race
                    and color in order to survive"
                  </span>{" "}
                  and work to connect stakeholders across the entire value
                  chain.
                </p>
                <p>
                  Our philosophy centers on treating{" "}
                  <span className="text-gold-primary font-semibold">
                    "food as a collaborative common"
                  </span>
                  , recognizing its profound cultural, social, and economic
                  significance to communities worldwide.
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <div className="flex items-center space-x-2">
                  <Users className="text-gold-primary" size={20} />
                  <span className="text-white">Global Collaboration</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Globe className="text-gold-primary" size={20} />
                  <span className="text-white">Sustainable Practices</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Star className="text-gold-primary" size={20} />
                  <span className="text-white">Innovation Focus</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Four Pillars Section */}
      <section className="section-padding bg-gradient-to-b from-black to-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/sustainable-farming.jpg"
            alt="Four Pillars Background"
            fill
            className="object-cover opacity-10"
          />
          <div className="absolute inset-0 bg-black/70"></div>
        </div>
        <div className="container-custom relative z-10">
          <SectionHeader
            subtitle="Our Foundation"
            title="Four Pillars of Excellence"
            description="Our strategic framework is built on four fundamental pillars that guide every initiative and drive sustainable change in the global food ecosystem."
          />

          <div className="grid md:grid-cols-2 gap-8">
            {pillars.map((pillar, index) => {
              const backgroundImages = [
                "/images/handshake.jpg",
                "/images/environmental-sustainability.jpg",
                "/images/collaboration-handshake.jpg",
                "/images/agriculture-innovation.jpg",
              ];
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="card-luxury group cursor-pointer relative overflow-hidden"
                  style={{
                    backgroundImage: `url('${backgroundImages[index]}')`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundColor: "#000000",
                  }}
                >
                  <div className="absolute inset-0 bg-black/85 group-hover:bg-black/80 transition-colors duration-300"></div>
                  <div className="relative z-10">
                    <div className="flex items-start space-x-4 mb-6">
                      <div className="w-16 h-16 bg-gold-gradient rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <pillar.icon className="text-black" size={28} />
                      </div>
                      <div>
                        <h3 className="text-2xl font-display font-semibold text-gold-primary mb-2">
                          {pillar.title}
                        </h3>
                        <p className="text-white/80 leading-relaxed">
                          {pillar.description}
                        </p>
                      </div>
                    </div>

                    <ul className="space-y-3">
                      {pillar.features.map((feature, idx) => (
                        <li
                          key={idx}
                          className="flex items-center space-x-3 text-white/70"
                        >
                          <div className="w-2 h-2 bg-gold-primary rounded-full"></div>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why It Matters Section */}
      <section className="section-padding bg-black">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <SectionHeader
                subtitle="Global Impact"
                title="Why It Matters"
                description="The world faces unprecedented challenges in food security, sustainability, and equitable distribution. Our collaborative approach addresses these critical issues."
                align="left"
              />

              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gold-primary/10 border border-gold-primary/30 rounded-lg flex items-center justify-center mt-1">
                    <Globe className="text-gold-primary" size={20} />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-white mb-2">
                      Global Food Security
                    </h4>
                    <p className="text-white/70">
                      Addressing food insecurity through collaborative networks
                      and sustainable practices.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gold-primary/10 border border-gold-primary/30 rounded-lg flex items-center justify-center mt-1">
                    <Leaf className="text-gold-primary" size={20} />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-white mb-2">
                      Environmental Sustainability
                    </h4>
                    <p className="text-white/70">
                      Promoting eco-friendly practices that preserve our planet
                      for future generations.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gold-primary/10 border border-gold-primary/30 rounded-lg flex items-center justify-center mt-1">
                    <Users className="text-gold-primary" size={20} />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-white mb-2">
                      Community Empowerment
                    </h4>
                    <p className="text-white/70">
                      Building stronger communities through knowledge sharing
                      and economic development.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <Image
                src="/images/environmental-sustainability.jpg"
                alt="Global food impact"
                width={800}
                height={800}
                className="rounded-2xl"
              />
              <div className="absolute inset-0 bg-gold-gradient/10 rounded-2xl"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Events Section */}
      <section className="section-padding bg-gradient-to-b from-black to-gray-900">
        <div className="container-custom">
          <SectionHeader
            subtitle="Upcoming Events"
            title="Featured Events"
            description="Join us at our upcoming events where industry leaders, innovators, and stakeholders come together to shape the future of global food systems."
          />

          <div className="grid md:grid-cols-3 gap-8">
            {events.map((event, index) => (
              <motion.div
                key={event.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card-luxury group cursor-pointer overflow-hidden p-0"
              >
                <div className="relative h-48">
                  <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-gold-gradient text-black px-3 py-1 rounded-full text-sm font-semibold">
                      {event.tag}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center space-x-2 text-gold-primary text-sm mb-3">
                    <Calendar size={16} />
                    <span>{event.date}</span>
                    <span>•</span>
                    <span>{event.location}</span>
                  </div>

                  <h3 className="text-xl font-semibold text-white mb-4 group-hover:text-gold-primary transition-colors">
                    {event.title}
                  </h3>

                  <Button variant="outline" size="sm" className="w-full">
                    Learn More
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link href="/events">
              <Button variant="ghost" size="lg">
                View All Events
                <ArrowRight className="ml-3" size={20} />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-black relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/collaboration-handshake.jpg"
            alt="Join the network"
            fill
            className="object-cover opacity-20"
          />
        </div>

        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto"
          >
            <h2 className="font-display text-4xl md:text-6xl font-bold mb-6 gold-gradient-text">
              Join the Global Network
            </h2>
            <p className="text-white/90 text-xl mb-12 leading-relaxed">
              Be part of the movement transforming global food systems. Connect
              with like-minded professionals, access exclusive resources, and
              contribute to a sustainable future.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button variant="primary" size="lg" className="group">
                Become a Member
                <ArrowRight
                  className="ml-3 transition-transform group-hover:translate-x-1"
                  size={20}
                />
              </Button>
              <Button variant="outline" size="lg">
                Schedule a Consultation
              </Button>
            </div>

            <div className="mt-12 flex flex-wrap justify-center gap-8 text-white/60">
              <div className="flex items-center space-x-2">
                <Users size={20} />
                <span>50+ Global Partners</span>
              </div>
              <div className="flex items-center space-x-2">
                <Globe size={20} />
                <span>25+ Countries</span>
              </div>
              <div className="flex items-center space-x-2">
                <Star size={20} />
                <span>100+ Successful Projects</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
