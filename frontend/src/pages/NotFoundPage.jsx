import { Link } from "react-router-dom";
import { Button } from "../components/Button";
import { motion } from "framer-motion";

const NotFoundPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center text-center space-y-4"
    >
      <h1 className="text-8xl font-extrabold text-primary tracking-tighter">404</h1>
      <p className="text-2xl font-semibold text-muted-foreground">Page Not Found</p>
      <p className="max-w-md text-center">
        Sorry, we couldn't find the page you're looking for.
      </p>
      <Button asChild>
        <Link to="/">Go back to Home</Link>
      </Button>
    </motion.div>
  );
};

export default NotFoundPage;