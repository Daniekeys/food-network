"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  Shield,
  Leaf,
  Handshake,
  Target,
  Users,
  BookOpen,
  Award,
  TrendingUp,
  FileText,
  Briefcase,
  Globe2,
  Lightbulb,
  ArrowRight,
} from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";

export default function ServicesPage() {
  const coreAreas = [
    {
      icon: Shield,
      title: "Good Governance",
      description:
        "Transparent stakeholder collaboration with shared accountability and equal opportunities for all participants in the food value chain.",
      features: [
        "Stakeholder idea interchange",
        "Equal chances and opportunities",
        "Transparency and responsibility",
        "Associative economics principles",
      ],
      color: "from-amber-500 to-yellow-600",
    },
    {
      icon: Leaf,
      title: "Environmental Sustainability",
      description:
        "Promoting agro-ecological production methods and resource-efficient food processing for a sustainable future.",
      features: [
        "Agro-ecological production",
        "Resource-efficient processing",
        "Direct producer-consumer links",
        "Responsible consumption practices",
      ],
      color: "from-green-500 to-emerald-600",
    },
    {
      icon: Handshake,
      title: "Collaborative Relationships",
      description:
        "Building strong communities and local economies while respecting cultural dimensions and fostering innovation.",
      features: [
        "Community building initiatives",
        "Local economy strengthening",
        "Cultural respect and preservation",
        "Innovation and development",
      ],
      color: "from-blue-500 to-indigo-600",
    },
    {
      icon: Target,
      title: "Social Learning",
      description:
        "Advancing innovations in farming, manufacturing, processing, and providing comprehensive entrepreneurial training.",
      features: [
        "Agricultural innovation",
        "Manufacturing improvements",
        "Processing advancements",
        "Entrepreneurial training programs",
      ],
      color: "from-purple-500 to-violet-600",
    },
  ];

  const services = [
    {
      icon: Handshake,
      title: "B2B & B2C Collaborations",
      description:
        "Strengthen business relationships and supply chain collaborations to increase market accessibility through value chain integration.",
      image: "/images/handshake.jpg",
    },
    {
      icon: BookOpen,
      title: "Consultancy & Training",
      description:
        "Expert consultancy and training in certifications, product development, food safety, and quality management systems.",
      image: "/images/global-vision.jpg",
    },
    {
      icon: Users,
      title: "Mentorship Programs",
      description:
        "Facilitate mentorship between experienced leaders and startup founders, helping identify and cultivate industry talent.",
      image: "/images/collaboration-handshake.jpg",
    },
    {
      icon: TrendingUp,
      title: "Training Opportunities",
      description:
        "Partnerships with companies for hands-on training for students, interns, and startups with regular industry updates.",
      image: "/images/sustainable-farming.jpg",
    },
    {
      icon: FileText,
      title: "Advisory Services",
      description:
        "Represent stakeholder interests by providing accurate, sector-related information for policymaking and regulations.",
      image: "/images/global-union.jpg",
    },
    {
      icon: Award,
      title: "Business Academy",
      description:
        "Innovative challenges and collaborative training opportunities for startups and growing businesses.",
      image: "/images/agriculture-innovation.jpg",
    },
    {
      icon: Globe2,
      title: "Import & Export Services",
      description:
        "Expert processing of permits for goods and services, plus assistance acquiring work permits for international hires.",
      image: "/images/global-vision.jpg",
    },
    {
      icon: Briefcase,
      title: "Product Launch Support",
      description:
        "Utilize networking events for businesses to showcase new products and receive real-time customer feedback.",
      image: "/images/business-conference.jpg",
    },
    {
      icon: Lightbulb,
      title: "Technology Sharing",
      description:
        "Facilitate interaction and information sharing on technological changes and new efficiencies to maintain competitiveness.",
      image: "/images/agriculture-innovation.jpg",
    },
  ];

  const process = [
    {
      step: "01",
      title: "Initial Consultation",
      description:
        "We begin with a comprehensive assessment of your needs and goals to create a tailored strategy.",
    },
    {
      step: "02",
      title: "Strategic Planning",
      description:
        "Develop a customized roadmap that aligns with our four foundational pillars and your objectives.",
    },
    {
      step: "03",
      title: "Implementation",
      description:
        "Execute the plan with our expert team and network of global partners and stakeholders.",
    },
    {
      step: "04",
      title: "Ongoing Support",
      description:
        "Continuous monitoring, feedback, and optimization to ensure sustained success and growth.",
    },
  ];

  return (
    <main className="min-h-screen bg-black">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/business-conference.jpg"
            alt="Our Services"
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
              What We Offer
            </span>
            <h1 className="font-display text-5xl md:text-7xl font-bold mb-6 gold-gradient-text">
              Our Services
            </h1>
            <p className="text-white/90 text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed">
              Comprehensive solutions designed to transform food systems through
              collaboration, innovation, and sustainable practices.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Core Areas Section */}
      <section className="section-padding bg-gradient-to-b from-black to-gray-900">
        <div className="container-custom">
          <SectionHeader
            subtitle="Strategic Framework"
            title="Four Core Areas of Action"
            description="Our comprehensive approach is built on four strategic areas that ensure sustainable and impactful transformation of global food systems."
          />

          <div className="grid lg:grid-cols-2 gap-8">
            {coreAreas.map((area, index) => {
              const backgroundImages = [
                "/images/agriculture-innovation.jpg",
                "/images/environmental-sustainability.jpg",
                "/images/collaboration-handshake.jpg",
                "/images/handshake.jpg",
              ];

              return (
                <motion.div
                  key={area.title}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="card-luxury group cursor-pointer relative overflow-hidden"
                  style={{
                    backgroundImage: `url('${
                      backgroundImages[index] || backgroundImages[0]
                    }')`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundColor: "#000000",
                  }}
                >
                  <div className="absolute inset-0 bg-black/85 group-hover:bg-black/80 transition-colors duration-300"></div>
                  <div className="relative z-10">
                    {/* Gradient overlay */}
                    <div
                      className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${area.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                    ></div>

                    <div className="flex items-start space-x-6 mb-6">
                      <div className="w-16 h-16 bg-gold-gradient rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                        <area.icon className="text-black" size={28} />
                      </div>
                      <div>
                        <h3 className="text-2xl font-display font-semibold text-gold-primary mb-3 group-hover:text-white transition-colors duration-300">
                          {area.title}
                        </h3>
                        <p className="text-white/80 leading-relaxed mb-6">
                          {area.description}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {area.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start space-x-3">
                          <div className="w-2 h-2 bg-gold-primary rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-white/70 group-hover:text-white/90 transition-colors duration-300">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 pt-6 border-t border-gold-primary/20">
                      <Button
                        variant="outline"
                        size="sm"
                        className="group-hover:bg-gold-primary group-hover:text-black"
                      >
                        Learn More
                        <ArrowRight className="ml-2" size={16} />
                      </Button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Grid Section */}
      <section className="section-padding bg-black">
        <div className="container-custom">
          <SectionHeader
            subtitle="Complete Solutions"
            title="Our Service Offerings"
            description="From consultation to implementation, we provide comprehensive services to support your journey in transforming food systems."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card-luxury group cursor-pointer overflow-hidden p-0 hover:shadow-gold-xl"
              >
                <div className="relative h-48">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300"></div>
                  <div className="absolute top-4 left-4">
                    <div className="w-12 h-12 bg-gold-gradient rounded-lg flex items-center justify-center">
                      <service.icon className="text-black" size={20} />
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-display font-semibold text-gold-primary mb-3 group-hover:text-white transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-white/80 leading-relaxed mb-4">
                    {service.description}
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full group-hover:bg-gold-primary group-hover:text-black group-hover:border-gold-primary"
                  >
                    Get Started
                    <ArrowRight className="ml-2" size={16} />
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding bg-gradient-to-b from-black to-gray-900">
        <div className="container-custom">
          <SectionHeader
            subtitle="How We Work"
            title="Our Process"
            description="A systematic approach that ensures every partnership delivers maximum value and sustainable results."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                viewport={{ once: true }}
                className="relative"
              >
                {/* Connection line */}
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gold-primary/30 transform -translate-x-1/2 z-0"></div>
                )}

                <div className="card-luxury text-center relative z-10">
                  <div className="w-16 h-16 bg-gold-gradient rounded-full flex items-center justify-center mx-auto mb-6 text-black font-bold text-xl">
                    {step.step}
                  </div>
                  <h3 className="text-xl font-display font-semibold text-gold-primary mb-4">
                    {step.title}
                  </h3>
                  <p className="text-white/80 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-black relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/handshake.jpg"
            alt="Partner with us"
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
              Ready to Transform Your Impact?
            </h2>
            <p className="text-white/90 text-xl mb-12 leading-relaxed">
              Join leading organizations worldwide in creating sustainable food
              systems. Our expert team is ready to help you achieve your goals
              through proven strategies and global partnerships.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button variant="primary" size="lg" className="group">
                Start Your Journey
                <ArrowRight
                  className="ml-3 transition-transform group-hover:translate-x-1"
                  size={20}
                />
              </Button>
              <Button variant="outline" size="lg">
                Schedule Consultation
              </Button>
            </div>

            <div className="mt-16 grid md:grid-cols-3 gap-8 text-center">
              <div className="space-y-2">
                <div className="text-3xl font-display font-bold text-gold-primary">
                  50+
                </div>
                <div className="text-white/60">Global Partners</div>
              </div>
              <div className="space-y-2">
                <div className="text-3xl font-display font-bold text-gold-primary">
                  25+
                </div>
                <div className="text-white/60">Countries Served</div>
              </div>
              <div className="space-y-2">
                <div className="text-3xl font-display font-bold text-gold-primary">
                  100+
                </div>
                <div className="text-white/60">Successful Projects</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
