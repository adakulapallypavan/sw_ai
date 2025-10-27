import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "motion/react";
import { GraduationCap, Lightbulb, Rocket, MessageSquare, ArrowRight } from "lucide-react";

export function SolutionsHorizontal() {
  const containerRef = useRef<HTMLDivElement>(null);

  const solutions = [
    {
      icon: GraduationCap,
      title: "AI-Enabled LMS",
      subtitle: "Personalized Learning Platform",
      description: "Intelligent learning management systems offering personalized learning experiences for Sustainable AI with adaptive content delivery and real-time analytics.",
      features: [
        "Personalized Learning Paths",
        "Real-time Progress Tracking",
        "AI-Powered Recommendations",
        "Interactive Assessments",
        "Adaptive Content Delivery",
        "Gamification & Rewards"
      ],
      color: "from-blue-500 to-cyan-500",
      stats: { number: "10K+", label: "Active Learners" }
    },
    {
      icon: Lightbulb,
      title: "Consulting Services",
      subtitle: "Strategic Technology Advisory",
      description: "Expert guidance to navigate AI adoption, digital transformation, and innovation with proven methodologies and industry best practices.",
      features: [
        "Technology Roadmap Development",
        "AI Strategy & Planning",
        "Digital Transformation",
        "Innovation Workshops",
        "Change Management Support",
        "ROI Optimization"
      ],
      color: "from-purple-500 to-pink-500",
      stats: { number: "10+", label: "Clients Served" }
    },
    {
      icon: Rocket,
      title: "Training Programs",
      subtitle: "Comprehensive Skill Development",
      description: "Industry-focused training in AI, ML, cybersecurity, blockchain with hands-on projects and expert mentorship for accelerated career growth.",
      features: [
        "Hands-on Project Work",
        "Industry Expert Mentors",
        "Professional Certifications",
        "Job Placement Assistance",
        "Live Capstone Projects",
        "Career Counseling"
      ],
      color: "from-orange-500 to-red-500",
      stats: { number: "50+", label: "Courses Available" }
    },
    {
      icon: MessageSquare,
      title: "Custom AI Solutions",
      subtitle: "Tailored Technology Development",
      description: "Bespoke AI and ML solutions designed to meet unique business needs with end-to-end implementation and continuous optimization support.",
      features: [
        "Custom AI Model Development",
        "Industry-Specific Solutions",
        "Seamless System Integration",
        "Ongoing Maintenance & Updates",
        "Performance Optimization",
        "24/7 Technical Support"
      ],
      color: "from-green-500 to-emerald-500",
      stats: { number: "95%", label: "Client Satisfaction" }
    },
  ];

  return (
    <section
      id="solutions"
      ref={containerRef}
      className="relative py-24 md:py-32 overflow-hidden bg-white"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-gray-50 to-white" />
      
      {/* Animated Background Gradients */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-teal-200/30 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 100, 0],
          y: [0, 50, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-cyan-200/30 rounded-full blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          x: [0, -100, 0],
          y: [0, -50, 0],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(20,184,166,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(20,184,166,0.03)_1px,transparent_1px)] bg-[size:100px_100px]" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16 md:mb-20"
        >
          <h2 className="text-4xl md:text-6xl lg:text-7xl mb-4">
            Our{" "}
            <span className="bg-gradient-to-r from-teal-600 via-teal-500 to-cyan-500 bg-clip-text text-transparent">
              Solutions
            </span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive AI-powered services designed to transform your business
            and empower your team with cutting-edge technology
          </p>
        </motion.div>

        {/* Solutions Grid */}
        <div className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-7xl mx-auto">
          {solutions.map((solution, index) => (
            <SolutionCard key={index} solution={solution} index={index} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16 md:mt-20"
        >
          <p className="text-gray-600 mb-6">Ready to transform your business with AI?</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-teal-600 via-teal-500 to-cyan-500 text-white rounded-full text-lg relative overflow-hidden group"
          >
            <motion.div
              className="absolute inset-0 bg-white/20"
              initial={{ x: "-100%" }}
              whileHover={{ x: "100%" }}
              transition={{ duration: 0.6 }}
            />
            <span className="relative z-10 flex items-center justify-center gap-2">
              Explore All Solutions
              <ArrowRight className="w-5 h-5" />
            </span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}

function SolutionCard({ solution, index }: any) {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: "-100px" });
  
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.9, 1, 1, 0.9]);

  const Icon = solution.icon;
  
  // Alternate layout for visual interest
  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={cardRef}
      style={{ y, opacity, scale }}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ 
        duration: 0.8, 
        delay: index * 0.1,
        ease: "easeOut"
      }}
      className={`group ${index >= 6 ? 'md:col-span-2 lg:col-span-1' : ''}`}
    >
      <div className="bg-white backdrop-blur-xl border border-gray-200 rounded-3xl p-6 md:p-8 h-full relative overflow-hidden hover:border-teal-300 transition-all duration-500 shadow-sm hover:shadow-lg hover:shadow-teal-100/50">
        {/* Gradient Background on Hover */}
        <motion.div
          className={`absolute inset-0 bg-gradient-to-br ${solution.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
        />

        {/* Corner Accent */}
        <div className="absolute top-0 right-0 w-32 h-32 overflow-hidden opacity-30">
          <motion.div
            className={`absolute -top-16 -right-16 w-32 h-32 bg-gradient-to-br ${solution.color} rounded-full blur-xl`}
            animate={{
              scale: [1, 1.3, 1],
              rotate: [0, 90, 0],
            }}
            transition={{ duration: 8, repeat: Infinity }}
          />
        </div>

        <div className="relative z-10">
          {/* Header Row */}
          <div className="flex items-start justify-between mb-6">
            <motion.div
              className={`w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br ${solution.color} rounded-2xl flex items-center justify-center shadow-lg shadow-black/20`}
              whileHover={{ 
                rotate: [0, -10, 10, -10, 0],
                scale: 1.1 
              }}
              transition={{ duration: 0.5 }}
            >
              <Icon className="w-8 h-8 md:w-10 md:h-10 text-white" />
            </motion.div>

            {/* Stat Badge */}
            <div className="text-right bg-teal-50 backdrop-blur-sm rounded-xl px-3 py-2 border border-teal-200">
              <div className={`text-xl md:text-2xl bg-gradient-to-r ${solution.color} bg-clip-text text-transparent`}>
                {solution.stats.number}
              </div>
              <div className="text-xs text-gray-600">{solution.stats.label}</div>
            </div>
          </div>

          {/* Title & Subtitle */}
          <div className="mb-4">
            <h3 className="text-2xl md:text-3xl text-gray-900 mb-1">
              {solution.title}
            </h3>
            <p className={`text-sm md:text-base bg-gradient-to-r ${solution.color} bg-clip-text text-transparent`}>
              {solution.subtitle}
            </p>
          </div>

          {/* Description */}
          <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-6">
            {solution.description}
          </p>

          {/* Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6">
            {solution.features.map((feature: string, idx: number) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: index * 0.1 + idx * 0.05 }}
                className="flex items-start gap-2 group/item"
              >
                <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${solution.color} mt-1.5 flex-shrink-0 group-hover/item:scale-150 transition-transform`} />
                <span className="text-xs md:text-sm text-gray-600 group-hover/item:text-gray-900 transition-colors">
                  {feature}
                </span>
              </motion.div>
            ))}
          </div>

          {/* CTA Button */}
          <motion.button
            whileHover={{ scale: 1.02, x: 5 }}
            whileTap={{ scale: 0.98 }}
            className={`w-full px-5 py-3 bg-gradient-to-r ${solution.color} text-white rounded-xl relative overflow-hidden shadow-lg group/btn`}
          >
            <motion.div
              className="absolute inset-0 bg-white/20"
              initial={{ x: "-100%" }}
              whileHover={{ x: "100%" }}
              transition={{ duration: 0.6 }}
            />
            <span className="relative z-10 flex items-center justify-center gap-2 text-sm md:text-base">
              Learn More
              <motion.div
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <ArrowRight className="w-4 h-4" />
              </motion.div>
            </span>
          </motion.button>

          {/* Bottom Accent Line */}
          <motion.div
            className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${solution.color}`}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            viewport={{ once: true }}
            style={{ transformOrigin: "left" }}
          />
        </div>
      </div>
    </motion.div>
  );
}
