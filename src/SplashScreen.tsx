import { Link } from "react-router";
import { motion } from "framer-motion";

const SplashScreen = () => {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-red-400/90 h-dvh flex flex-col justify-center items-center gap-8 cursor-pointer"
    >
      <Link to="/home" className="w-1/2 border-2 relative rounded-3xl p-5">
        <h1 className="text-white text-5xl text-balance text-center tracking-wider leading-snug">
          Happy! Order Now
        </h1>
        <p className="text-white text-center pt-2">Click to create order</p>
      </Link>
    </motion.main>
  );
};

export default SplashScreen;
