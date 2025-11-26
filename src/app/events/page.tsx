"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  Calendar,
  MapPin,
  Users,
  Clock,
  ArrowRight,
  Globe,
  Video,
  Coffee,
} from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";

export default function EventsPage() {
  const featuredEvent = {
    title: "Global Food Security Summit 2024",
    date: "December 15-17, 2024",
    time: "09:00 AM - 6:00 PM GMT",
    location: "Harare International Conference Centre, Zimbabwe",
    type: "Hybrid Event",
    attendees: "500+",
    description:
      "Join world leaders, innovators, and stakeholders as we address the most pressing challenges in global food security. This flagship event brings together decision-makers from across the food value chain to share insights, forge partnerships, and drive sustainable solutions.",
    image: "/images/event-picture-1.jpg",
    highlights: [
      "Keynote speeches from industry leaders",
      "Interactive workshops on sustainability",
      "Networking opportunities with global partners",
      "Technology showcase and demonstrations",
      "Policy discussions and framework development",
    ],
  };

  const upcomingEvents = [
    {
      title: "Sustainable Agriculture Workshop",
      date: "January 20, 2025",
      time: "10:00 AM - 4:00 PM",
      location: "Virtual Event",
      type: "Workshop",
      attendees: "200+",
      image: "/images/event-picture-2.jpg",
      tag: "Virtual",
      description:
        "Learn about cutting-edge sustainable farming practices and technologies from global experts.",
    },
    {
      title: "Food Innovation Expo",
      date: "February 28 - March 2, 2025",
      time: "9:00 AM - 7:00 PM",
      location: "Nairobi, Kenya",
      type: "Exhibition",
      attendees: "1000+",
      image: "/images/event-picture-3.jpg",
      tag: "Expo",
      description:
        "Discover the latest innovations in food technology and connect with industry pioneers.",
    },
    {
      title: "Young Farmers Leadership Summit",
      date: "March 15, 2025",
      time: "11:00 AM - 5:00 PM",
      location: "Lagos, Nigeria",
      type: "Summit",
      attendees: "300+",
      image: "/images/sustainable-farming.jpg",
      tag: "Summit",
      description:
        "Empowering the next generation of agricultural leaders through mentorship and training.",
    },
    {
      title: "Supply Chain Innovation Forum",
      date: "April 10-11, 2025",
      time: "9:30 AM - 6:00 PM",
      location: "Cape Town, South Africa",
      type: "Forum",
      attendees: "400+",
      image: "/images/global-vision.jpg",
      tag: "Forum",
      description:
        "Exploring innovative solutions for more efficient and sustainable food supply chains.",
    },
    {
      title: "Women in Agriculture Conference",
      date: "May 8, 2025",
      time: "8:00 AM - 6:00 PM",
      location: "Accra, Ghana",
      type: "Conference",
      attendees: "600+",
      image: "/images/collaboration-handshake.jpg",
      tag: "Conference",
      description:
        "Celebrating and empowering women leaders in the agricultural and food sectors.",
    },
    {
      title: "Climate-Smart Agriculture Symposium",
      date: "June 22, 2025",
      time: "10:00 AM - 5:00 PM",
      location: "Virtual Event",
      type: "Symposium",
      attendees: "800+",
      image: "/images/environmental-sustainability.jpg",
      tag: "Virtual",
      description:
        "Addressing climate change challenges through smart agricultural practices and technologies.",
    },
  ];

  const eventTypes = [
    {
      icon: Globe,
      title: "Global Summits",
      description:
        "Large-scale international gatherings addressing major industry challenges",
      count: "4 per year",
    },
    {
      icon: Video,
      title: "Virtual Workshops",
      description:
        "Online training sessions and knowledge sharing opportunities",
      count: "12 per year",
    },
    {
      icon: Coffee,
      title: "Regional Meetups",
      description: "Local networking events and community building sessions",
      count: "24 per year",
    },
  ];

  const getTypeColor = (type: string) => {
    switch (type.toLowerCase()) {
      case "virtual":
        return "bg-blue-500";
      case "workshop":
        return "bg-green-500";
      case "expo":
        return "bg-purple-500";
      case "summit":
        return "bg-red-500";
      case "forum":
        return "bg-orange-500";
      case "conference":
        return "bg-pink-500";
      default:
        return "bg-gold-primary";
    }
  };

  return (
    <main className="min-h-screen bg-black">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/business-conference.jpg"
            alt="Events"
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
              Connect & Learn
            </span>
            <h1 className="font-display text-5xl md:text-7xl font-bold mb-6 gold-gradient-text">
              Our Events
            </h1>
            <p className="text-white/90 text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed">
              Join industry leaders, innovators, and change-makers at our
              carefully curated events designed to drive transformation in
              global food systems.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Event Section */}
      <section className="section-padding bg-gradient-to-b from-black to-gray-900">
        <div className="container-custom">
          <SectionHeader
            subtitle="Don't Miss Out"
            title="Featured Event"
            description="Our flagship event bringing together global leaders to address the most pressing challenges in food security."
          />

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            <div className="relative">
              <Image
                src={featuredEvent.image}
                alt={featuredEvent.title}
                width={600}
                height={400}
                className="rounded-2xl w-full"
              />
              <div className="absolute top-6 left-6">
                <span className="bg-gold-gradient text-black px-4 py-2 rounded-full font-semibold">
                  Featured Event
                </span>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-gold-primary mb-4">
                  {featuredEvent.title}
                </h2>
                <p className="text-white/80 text-lg leading-relaxed mb-6">
                  {featuredEvent.description}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-3 text-white/80">
                  <Calendar className="text-gold-primary" size={20} />
                  <span>{featuredEvent.date}</span>
                </div>
                <div className="flex items-center space-x-3 text-white/80">
                  <Clock className="text-gold-primary" size={20} />
                  <span>{featuredEvent.time}</span>
                </div>
                <div className="flex items-center space-x-3 text-white/80">
                  <MapPin className="text-gold-primary" size={20} />
                  <span>{featuredEvent.location}</span>
                </div>
                <div className="flex items-center space-x-3 text-white/80">
                  <Users className="text-gold-primary" size={20} />
                  <span>{featuredEvent.attendees} Expected</span>
                </div>
              </div>

              <div>
                <h4 className="text-xl font-semibold text-gold-primary mb-3">
                  Event Highlights
                </h4>
                <ul className="space-y-2">
                  {featuredEvent.highlights.map((highlight, index) => (
                    <li
                      key={index}
                      className="flex items-center space-x-3 text-white/80"
                    >
                      <div className="w-2 h-2 bg-gold-primary rounded-full"></div>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="primary" size="lg" className="group">
                  Register Now
                  <ArrowRight
                    className="ml-3 transition-transform group-hover:translate-x-1"
                    size={20}
                  />
                </Button>
                <Button variant="outline" size="lg">
                  Learn More
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Event Types Section */}
      <section className="section-padding bg-black">
        <div className="container-custom">
          <SectionHeader
            subtitle="Event Categories"
            title="Types of Events"
            description="We host various types of events throughout the year to accommodate different learning styles and networking preferences."
          />

          <div className="grid md:grid-cols-3 gap-8">
            {eventTypes.map((type, index) => {
              const backgroundImages = [
                "/images/collaboration-handshake.jpg",
                "/images/agriculture-innovation.jpg",
                "/images/environmental-sustainability.jpg",
                "/images/handshake.jpg",
              ];

              return (
                <motion.div
                  key={type.title}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="card-luxury text-center group relative overflow-hidden"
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
                    <div className="w-20 h-20 bg-gold-gradient rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                      <type.icon className="text-black" size={32} />
                    </div>
                    <h3 className="text-xl font-display font-semibold text-gold-primary mb-3">
                      {type.title}
                    </h3>
                    <p className="text-white/80 leading-relaxed mb-4">
                      {type.description}
                    </p>
                    <div className="text-gold-primary font-semibold">
                      {type.count}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Upcoming Events Section */}
      <section className="section-padding bg-gradient-to-b from-black to-gray-900">
        <div className="container-custom">
          <SectionHeader
            subtitle="What's Coming"
            title="Upcoming Events"
            description="Mark your calendar for these exciting upcoming events designed to advance global food system transformation."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {upcomingEvents.map((event, index) => (
              <motion.div
                key={event.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card-luxury group cursor-pointer overflow-hidden p-0 hover:shadow-gold-xl"
              >
                <div className="relative h-48">
                  <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300"></div>
                  <div className="absolute top-4 left-4">
                    <span
                      className={`${getTypeColor(
                        event.tag
                      )} text-white px-3 py-1 rounded-full text-sm font-semibold`}
                    >
                      {event.tag}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center space-x-2 text-white text-sm">
                      <Users size={16} />
                      <span>{event.attendees}</span>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex flex-col space-y-3 mb-4">
                    <div className="flex items-center space-x-2 text-gold-primary text-sm">
                      <Calendar size={16} />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-white/60 text-sm">
                      <Clock size={16} />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-white/60 text-sm">
                      <MapPin size={16} />
                      <span>{event.location}</span>
                    </div>
                  </div>

                  <h3 className="text-xl font-display font-semibold text-white mb-3 group-hover:text-gold-primary transition-colors duration-300">
                    {event.title}
                  </h3>
                  <p className="text-white/80 text-sm leading-relaxed mb-4">
                    {event.description}
                  </p>

                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full group-hover:bg-gold-primary group-hover:text-black group-hover:border-gold-primary"
                  >
                    Register Interest
                    <ArrowRight className="ml-2" size={16} />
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
            <Button variant="ghost" size="lg">
              View All Events
              <ArrowRight className="ml-3" size={20} />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="section-padding bg-black relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/global-union.jpg"
            alt="Stay updated"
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
              Stay in the Loop
            </h2>
            <p className="text-white/90 text-xl mb-12 leading-relaxed">
              Never miss an important event, workshop, or announcement.
              Subscribe to our newsletter for exclusive updates on upcoming
              events and early-bird registration opportunities.
            </p>

            <div className="max-w-md mx-auto">
              <div className="flex gap-4">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="flex-1 px-6 py-4 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:border-gold-primary focus:bg-white/20 transition-all duration-300"
                />
                <Button variant="primary">Subscribe</Button>
              </div>
              <p className="text-white/60 text-sm mt-4">
                Join 5,000+ professionals already receiving our updates
              </p>
            </div>

            <div className="mt-16 grid md:grid-cols-3 gap-8">
              <div className="space-y-2">
                <div className="text-3xl font-display font-bold text-gold-primary">
                  50+
                </div>
                <div className="text-white/60">Events Annually</div>
              </div>
              <div className="space-y-2">
                <div className="text-3xl font-display font-bold text-gold-primary">
                  25+
                </div>
                <div className="text-white/60">Countries Represented</div>
              </div>
              <div className="space-y-2">
                <div className="text-3xl font-display font-bold text-gold-primary">
                  10K+
                </div>
                <div className="text-white/60">Total Attendees</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
