import { motion } from "framer-motion";
import { Users, Target, Cpu, BarChart2 } from "lucide-react";

const AboutPage = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
      },
    },
  };

  return (
    <motion.div
      className="space-y-16"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      {/* Hero Section */}
      <motion.section
        className="text-center bg-primary text-primary-foreground py-16 px-4 rounded-lg"
        variants={itemVariants}
      >
        <h1 className="text-4xl md:text-5xl font-bold">About AgriDetectAI</h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg opacity-90">
          Empowering farmers worldwide with cutting-edge AI technology for early disease detection and sustainable crop management.
        </p>
      </motion.section>

      {/* Our Mission */}
      <motion.section variants={itemVariants}>
        <h2 className="text-3xl font-bold text-center mb-8">Our Mission</h2>
        <div className="max-w-4xl mx-auto text-center text-muted-foreground text-lg space-y-4">
          <p>
            AgriDetectAI was created to bridge the gap between advanced agricultural technology and farmers on the ground. We believe that every farmer, regardless of location or resources, should have access to intelligent tools that can help protect their crops and livelihoods.
          </p>
          <p>
            Our AI-powered platform combines deep learning, computer vision, and expert agricultural knowledge to provide instant, accurate disease detection and actionable treatment recommendations. We're committed to making farming more sustainable, productive, and profitable for everyone.
          </p>
        </div>
      </motion.section>

      {/* How It Works */}
      <motion.section variants={itemVariants}>
        <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
        <div className="grid md:grid-cols-4 gap-8 text-center">
          <div className="flex flex-col items-center">
            <Cpu className="w-12 h-12 text-primary mb-4" />
            <h3 className="text-xl font-semibold mb-2">AI Model</h3>
            <p className="text-muted-foreground">EfficientNetB0, a state-of-the-art CNN architecture.</p>
          </div>
          <div className="flex flex-col items-center">
            <BarChart2 className="w-12 h-12 text-primary mb-4" />
            <h3 className="text-xl font-semibold mb-2">Training Data</h3>
            <p className="text-muted-foreground">Trained on over 50,000+ images covering multiple crops and diseases.</p>
          </div>
          <div className="flex flex-col items-center">
            <Target className="w-12 h-12 text-primary mb-4" />
            <h3 className="text-xl font-semibold mb-2">Accuracy</h3>
            <p className="text-muted-foreground">~99.9% validated accuracy on real-world farmer submissions.</p>
          </div>
          <div className="flex flex-col items-center">
            <Users className="w-12 h-12 text-primary mb-4" />
            <h3 className="text-xl font-semibold mb-2">Speed</h3>
            <p className="text-muted-foreground">From upload to diagnosis in just 2-3 seconds.</p>
          </div>
        </div>
      </motion.section>

      {/* Meet Our Team */}
      <motion.section variants={itemVariants}>
        <h2 className="text-3xl font-bold text-center mb-12">Meet Our Team</h2>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
          <div className="bg-card p-6 rounded-lg text-center shadow-md">
            <h3 className="text-lg font-semibold">Chebrolu Sudeep</h3>
            <p className="text-muted-foreground">AI/ML Engineer</p>
          </div>
          <div className="bg-card p-6 rounded-lg text-center shadow-md">
            <h3 className="text-lg font-semibold">Sanjeeb Kumar Pothal</h3>
            <p className="text-muted-foreground">Full Stack Developer</p>
          </div>
          <div className="bg-card p-6 rounded-lg text-center shadow-md">
            <h3 className="text-lg font-semibold">Sankuratri Venkata Varun Krishna Chowdary</h3>
            <p className="text-muted-foreground">Agricultural Expert</p>
          </div>
          <div className="bg-card p-6 rounded-lg text-center shadow-md">
            <h3 className="text-lg font-semibold">Sarang K</h3>
            <p className="text-muted-foreground">Data Scientist</p>
          </div>
          <div className="bg-card p-6 rounded-lg text-center shadow-md">
            <h3 className="text-lg font-semibold">Tapajyoti Chakraborty</h3>
            <p className="text-muted-foreground">Project Manager</p>
          </div>
        </div>
      </motion.section>
    </motion.div>
  );
};

export default AboutPage;