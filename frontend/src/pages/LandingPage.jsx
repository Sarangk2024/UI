import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "../components/Button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/Card";
import { CheckCircle } from "lucide-react";

const LandingPage = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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
        stiffness: 100,
      },
    },
  };

  return (
    <motion.div
      className="space-y-24"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      {/* Hero Section */}
      <motion.section
        className="text-center"
        variants={itemVariants}
      >
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">
          Welcome to AgriDetectAI
        </h1>
        <p className="max-w-2xl mx-auto text-lg text-muted-foreground mb-8">
          Revolutionizing agriculture with AI-powered disease detection for wheat and pumpkin crops.
        </p>
        <Button asChild size="lg">
          <Link to="/dashboard">Get Started</Link>
        </Button>
      </motion.section>

      {/* Features Section */}
      <motion.section variants={itemVariants}>
        <h2 className="text-3xl font-bold text-center mb-12">Key Features</h2>
        <div className="grid gap-8 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CheckCircle className="w-8 h-8 text-primary mb-4" />
              <CardTitle>Unified Model</CardTitle>
            </CardHeader>
            <CardContent>
              A single deep learning model for both wheat and pumpkin disease classification.
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CheckCircle className="w-8 h-8 text-primary mb-4" />
              <CardTitle>High Accuracy</CardTitle>
            </CardHeader>
            <CardContent>
              State-of-the-art performance with ~99.9% accuracy for pumpkin and 100% for wheat.
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CheckCircle className="w-8 h-8 text-primary mb-4" />
              <CardTitle>User-Friendly UI</CardTitle>
            </CardHeader>
            <CardContent>
              A simple, intuitive interface built with React for easy image uploads and analysis.
            </CardContent>
          </Card>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        className="text-center bg-secondary py-16 rounded-lg"
        variants={itemVariants}
      >
        <h2 className="text-3xl font-bold mb-4">Ready to Protect Your Crops?</h2>
        <p className="text-muted-foreground mb-8">
          Upload a leaf image and get an instant disease diagnosis.
        </p>
        <Button asChild size="lg">
          <Link to="/dashboard">Analyze an Image</Link>
        </Button>
      </motion.section>
    </motion.div>
  );
};

export default LandingPage;