"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Globe,
  Send,
  User,
  Building,
  MessageSquare,
  ArrowRight,
} from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    organization: "",
    subject: "",
    message: "",
    interest: "",
  });

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Handle form submission here
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Visit Our Office",
      details: ["23 Kew drive, Highlands", "Harare, Zimbabwe"],
      color: "from-blue-500 to-indigo-600",
    },
    {
      icon: Phone,
      title: "Call Us",
      details: ["+263 771 627 093", "+263 774 563 093 (WhatsApp)"],
      color: "from-green-500 to-emerald-600",
    },
    {
      icon: Mail,
      title: "Email Us",
      details: ["info@gfbn.co.zw", "partnerships@gfbn.co.zw"],
      color: "from-purple-500 to-violet-600",
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: [
        "Monday - Friday: 8:00 AM - 5:00 PM",
        "Saturday: 9:00 AM - 1:00 PM",
      ],
      color: "from-orange-500 to-red-600",
    },
  ];

  const reasons = [
    {
      title: "Join Our Network",
      description:
        "Become a member and access exclusive resources, partnerships, and opportunities.",
      icon: Globe,
    },
    {
      title: "Partnership Opportunities",
      description:
        "Explore collaboration opportunities with our global network of food industry leaders.",
      icon: Building,
    },
    {
      title: "Consultancy Services",
      description:
        "Get expert advice on food safety, sustainability, and business development.",
      icon: User,
    },
    {
      title: "Event Participation",
      description:
        "Learn about upcoming events, workshops, and conferences in your region.",
      icon: MessageSquare,
    },
  ];

  return (
    <main className="min-h-screen bg-black">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/global-vision.jpg"
            alt="Contact Us"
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
              Get In Touch
            </span>
            <h1 className="font-display text-5xl md:text-7xl font-bold mb-6 gold-gradient-text">
              Contact Us
            </h1>
            <p className="text-white/90 text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed">
              Ready to transform global food systems together? We're here to
              help you take the next step in your journey towards sustainable
              impact.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Section */}
      <section className="section-padding bg-gradient-to-b from-black to-gray-900">
        <div className="container-custom">
          <SectionHeader
            subtitle="Reach Out"
            title="Get in Touch"
            description="Multiple ways to connect with our team. Choose what works best for you."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card-luxury text-center group relative overflow-hidden"
              >
                <div
                  className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${info.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                ></div>

                <div className="w-16 h-16 bg-gold-gradient rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <info.icon className="text-black" size={24} />
                </div>
                <h3 className="text-xl font-display font-semibold text-gold-primary mb-4">
                  {info.title}
                </h3>
                <div className="space-y-2">
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="text-white/80 text-sm">
                      {detail}
                    </p>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map Section */}
      <section className="section-padding bg-black">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="mb-8">
                <h2 className="font-display text-3xl md:text-4xl font-bold text-gold-primary mb-4">
                  Send Us a Message
                </h2>
                <p className="text-white/80 text-lg leading-relaxed">
                  Fill out the form below and we'll get back to you within 24
                  hours. We're excited to learn about your goals and how we can
                  help.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-white/80 mb-2 font-medium">
                      First Name *
                    </label>
                    <div className="relative">
                      <User
                        className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gold-primary"
                        size={20}
                      />
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        required
                        className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:border-gold-primary focus:bg-white/10 transition-all duration-300"
                        placeholder="John"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-white/80 mb-2 font-medium">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-4 bg-white/5 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:border-gold-primary focus:bg-white/10 transition-all duration-300"
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-white/80 mb-2 font-medium">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail
                        className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gold-primary"
                        size={20}
                      />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:border-gold-primary focus:bg-white/10 transition-all duration-300"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-white/80 mb-2 font-medium">
                      Phone Number
                    </label>
                    <div className="relative">
                      <Phone
                        className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gold-primary"
                        size={20}
                      />
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:border-gold-primary focus:bg-white/10 transition-all duration-300"
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-white/80 mb-2 font-medium">
                    Organization
                  </label>
                  <div className="relative">
                    <Building
                      className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gold-primary"
                      size={20}
                    />
                    <input
                      type="text"
                      name="organization"
                      value={formData.organization}
                      onChange={handleInputChange}
                      className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:border-gold-primary focus:bg-white/10 transition-all duration-300"
                      placeholder="Your Company Name"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-white/80 mb-2 font-medium">
                    Area of Interest
                  </label>
                  <select
                    name="interest"
                    value={formData.interest}
                    onChange={handleInputChange}
                    className="w-full px-4 py-4 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-gold-primary focus:bg-white/10 transition-all duration-300"
                  >
                    <option value="" className="bg-black">
                      Select an area of interest
                    </option>
                    <option value="membership" className="bg-black">
                      Membership
                    </option>
                    <option value="partnership" className="bg-black">
                      Partnership
                    </option>
                    <option value="consultancy" className="bg-black">
                      Consultancy
                    </option>
                    <option value="events" className="bg-black">
                      Events
                    </option>
                    <option value="other" className="bg-black">
                      Other
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-white/80 mb-2 font-medium">
                    Subject *
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-4 bg-white/5 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:border-gold-primary focus:bg-white/10 transition-all duration-300"
                    placeholder="How can we help you?"
                  />
                </div>

                <div>
                  <label className="block text-white/80 mb-2 font-medium">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    className="w-full px-4 py-4 bg-white/5 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:border-gold-primary focus:bg-white/10 transition-all duration-300 resize-none"
                    placeholder="Tell us more about your goals and how we can help..."
                  />
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full group"
                >
                  <Send className="mr-3" size={20} />
                  Send Message
                  <ArrowRight
                    className="ml-3 transition-transform group-hover:translate-x-1"
                    size={20}
                  />
                </Button>
              </form>
            </motion.div>

            {/* Map & Additional Info */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              {/* Map Placeholder */}
              <div className="relative h-80 bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl overflow-hidden border border-gold-primary/20">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin
                      className="text-gold-primary mx-auto mb-4"
                      size={48}
                    />
                    <h3 className="text-xl font-semibold text-white mb-2">
                      Our Location
                    </h3>
                    <p className="text-white/80">23 Kew drive, Highlands</p>
                    <p className="text-white/80">Harare, Zimbabwe</p>
                  </div>
                </div>
              </div>

              {/* Reasons to Contact */}
              <div
                className="card-luxury relative overflow-hidden"
                style={{
                  backgroundImage: "url('/images/handshake.jpg')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundColor: "#000000",
                }}
              >
                <div className="absolute inset-0 bg-black/85"></div>
                <div className="relative z-10">
                  <h3 className="text-2xl font-display font-semibold text-gold-primary mb-6">
                    Why Contact Us?
                  </h3>
                  <div className="space-y-6">
                    {reasons.map((reason) => (
                      <div
                        key={reason.title}
                        className="flex items-start space-x-4"
                      >
                        <div className="w-12 h-12 bg-gold-primary/10 border border-gold-primary/30 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                          <reason.icon
                            className="text-gold-primary"
                            size={20}
                          />
                        </div>
                        <div>
                          <h4 className="text-lg font-semibold text-white mb-2">
                            {reason.title}
                          </h4>
                          <p className="text-white/70 text-sm leading-relaxed">
                            {reason.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Quick Contact */}
              <div className="card-luxury bg-gold-gradient text-black">
                <h3 className="text-xl font-bold mb-4">Quick Contact</h3>
                <p className="mb-6">
                  Need immediate assistance? Reach out directly via phone or
                  WhatsApp for faster response times.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <Phone size={20} />
                    <span className="font-semibold">+263 771 627 093</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MessageSquare size={20} />
                    <span className="font-semibold">+263 774 563 093</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-gradient-to-b from-black to-gray-900">
        <div className="container-custom">
          <SectionHeader
            subtitle="Common Questions"
            title="Frequently Asked Questions"
            description="Quick answers to the most common questions about GFBN and our services."
          />

          <div className="max-w-4xl mx-auto space-y-6">
            {[
              {
                question: "How can I become a member of GFBN?",
                answer:
                  "Membership is open to all food industry stakeholders. Contact us to learn about membership benefits, requirements, and the application process.",
              },
              {
                question: "What types of consultancy services do you offer?",
                answer:
                  "We provide expert consultancy in food safety, quality management, sustainability practices, product development, and regulatory compliance.",
              },
              {
                question: "How do I register for events?",
                answer:
                  "Event registration details are available on our events page. You can also subscribe to our newsletter for early access and exclusive invitations.",
              },
              {
                question: "Do you offer virtual participation options?",
                answer:
                  "Yes, many of our events offer hybrid or fully virtual participation options to accommodate global attendance.",
              },
            ].map((faq, index) => (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card-luxury relative overflow-hidden"
                style={{
                  backgroundImage: "url('/images/collaboration-handshake.jpg')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundColor: "#000000",
                }}
              >
                <div className="absolute inset-0 bg-black/85"></div>
                <div className="relative z-10">
                  <h3 className="text-xl font-semibold text-gold-primary mb-3">
                    {faq.question}
                  </h3>
                  <p className="text-white/80 leading-relaxed">{faq.answer}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
