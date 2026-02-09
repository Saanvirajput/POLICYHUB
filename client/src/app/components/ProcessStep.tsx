import { motion } from "motion/react";
import { useState } from "react";

interface ProcessStepProps {
  step: string;
  title: string;
  description: string;
}

export function ProcessStep({ step, title, description }: ProcessStepProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="text-center relative"
    >
      {/* Step number with creative design */}
      <div className="relative inline-block mb-6">
        <motion.div
          animate={{
            rotate: isHovered ? 360 : 0,
            scale: isHovered ? 1.1 : 1,
          }}
          transition={{ duration: 0.6, ease: "backOut" }}
          className="relative w-20 h-20 bg-gradient-to-br from-primary via-accent to-primary text-white rounded-2xl flex items-center justify-center text-3xl font-black shadow-xl group-hover:shadow-2xl"
        >
          {step}
          
          {/* Animated ring */}
          <motion.div
            animate={{
              scale: isHovered ? [1, 1.3, 1] : 1,
              opacity: isHovered ? [0.5, 0, 0.5] : 0,
            }}
            transition={{ duration: 2, repeat: isHovered ? Infinity : 0 }}
            className="absolute inset-0 border-4 border-primary rounded-2xl"
          />
        </motion.div>

        {/* Floating decorative elements */}
        <motion.div
          animate={{
            y: isHovered ? [-3, 3, -3] : 0,
            x: isHovered ? [-3, 0, -3] : 0,
            rotate: isHovered ? [0, 10, 0] : 0,
          }}
          transition={{ duration: 2, repeat: isHovered ? Infinity : 0 }}
          className="absolute -top-2 -right-2 w-6 h-6 bg-accent rounded-lg shadow-lg"
        />
        <motion.div
          animate={{
            y: isHovered ? [3, -3, 3] : 0,
            x: isHovered ? [3, 0, 3] : 0,
            rotate: isHovered ? [0, -10, 0] : 0,
          }}
          transition={{ duration: 2.5, repeat: isHovered ? Infinity : 0 }}
          className="absolute -bottom-2 -left-2 w-4 h-4 bg-primary rounded-full shadow-lg"
        />
      </div>

      {/* Content */}
      <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-3">
        {title}
      </h3>
      <p className="text-foreground/70 leading-relaxed max-w-xs mx-auto">
        {description}
      </p>

      {/* Bottom accent line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: isHovered ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        className="mt-6 mx-auto w-16 h-1 bg-gradient-to-r from-primary to-accent rounded-full origin-center"
      />
    </motion.div>
  );
}
