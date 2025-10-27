import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "motion/react";
import { Target, Users, Zap, Award } from "lucide-react";

export function AboutParallax() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.8, 1, 1, 0.8]);

  const features = [
    {
      icon: Target,
      title: "Our Mission",
      description: "Balance technological progress with environmental responsibility",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Award,
      title: "Quality Focus",
      description: "Delivering excellence in AI training and consulting services",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Zap,
      title: "Innovation First",
      description: "AI-enabled solutions that adapt to unique needs",
      color: "from-orange-500 to-red-500",
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "Deep expertise in AI, ML, and emerging technologies",
      color: "from-green-500 to-emerald-500",
    },
  ];

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative py-32 overflow-hidden"
    >
      {/* Background Elements */}
      <motion.div
        style={{ y: y1 }}
        className="absolute top-0 right-0 w-[500px] h-[500px] bg-teal-200/30 rounded-full blur-3xl"
      />
      <motion.div
        style={{ y: y2 }}
        className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-cyan-200/30 rounded-full blur-3xl"
      />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          style={{ opacity, scale }}
          className="max-w-4xl mx-auto text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <h2 className="text-5xl md:text-7xl mb-8">
              <span className="bg-gradient-to-r from-teal-600 via-teal-500 to-cyan-500 bg-clip-text text-transparent">
                Swaiskil Technologies
              </span>
            </h2>
            <p className="text-xl md:text-2xl text-gray-600 leading-relaxed">
              Inspired by <span className="text-teal-600">"Sway"</span> (influence, balance) 
              and <span className="text-teal-600">"Skill"</span> (expertise, technology).
              <br />
              <span className="text-2xl md:text-3xl mt-4 block text-gray-900">स्वयम् (Swayam)</span>
              <span className="text-lg text-gray-600">Self Empowerment through AI</span>
            </p>
          </motion.div>
        </motion.div>

        {/* Features Grid with Stagger */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <FeatureCard key={index} feature={feature} index={index} Icon={Icon} />
            );
          })}
        </div>

        {/* Swayam Section with 3D Effect */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mt-32 relative"
        >
          <motion.div
            whileHover={{ rotateY: 5, rotateX: 5 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="bg-gradient-to-br from-teal-50 to-white backdrop-blur-xl border border-teal-200 rounded-3xl p-12 md:p-16 relative overflow-hidden"
            style={{ transformStyle: "preserve-3d" }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-teal-100/50 via-cyan-100/50 to-teal-100/50"
              animate={{
                backgroundPosition: ["0% 0%", "100% 100%"],
              }}
              transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }}
            />
            <div className="relative z-10 text-center max-w-3xl mx-auto">
              <h3 className="text-3xl md:text-5xl mb-6 bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
                Empowering Organizations in India
              </h3>
              <p className="text-lg md:text-xl text-gray-700">
                With a focus on innovation and excellence, we empower individuals 
                and organizations across India to thrive in a technology-driven world through 
                tailored skilling and consulting solutions.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function FeatureCard({ feature, index, Icon }: any) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50, rotateX: -15 }}
      animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      whileHover={{ y: -10, scale: 1.02 }}
      className="group relative"
      style={{ transformStyle: "preserve-3d" }}
    >
      <div className="bg-white backdrop-blur-xl border border-gray-200 rounded-2xl p-6 h-full relative overflow-hidden shadow-sm hover:shadow-md transition-shadow">
        {/* Gradient Background on Hover */}
        <motion.div
          className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
        />
        
        {/* Icon */}
        <motion.div
          className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-4 relative`}
          whileHover={{ rotate: 360, scale: 1.1 }}
          transition={{ duration: 0.6 }}
        >
          <Icon className="w-8 h-8 text-white" />
        </motion.div>

        {/* Content */}
        <h3 className="text-xl mb-3 text-gray-900">{feature.title}</h3>
        <p className="text-gray-600 text-sm">{feature.description}</p>

        {/* Shine Effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-teal-100/30 to-transparent"
          initial={{ x: "-100%" }}
          whileHover={{ x: "100%" }}
          transition={{ duration: 0.6 }}
        />
      </div>
    </motion.div>
  );
}
