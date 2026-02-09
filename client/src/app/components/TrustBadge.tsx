import { motion } from "motion/react";
import { LucideIcon } from "lucide-react";
import { useState } from "react";

interface TrustBadgeProps {
  icon: LucideIcon;
  value: string;
  label: string;
}

export function TrustBadge({ icon: Icon, value, label }: TrustBadgeProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="relative text-center p-8 bg-gradient-to-br from-white via-secondary/30 to-white rounded-3xl border-2 border-border hover:border-primary/30 shadow-sm hover:shadow-xl transition-all overflow-hidden group"
    >
      {/* Animated background */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ 
          opacity: isHovered ? 0.1 : 0,
          scale: isHovered ? 1.2 : 0.8,
        }}
        transition={{ duration: 0.4 }}
        className="absolute inset-0 bg-gradient-to-br from-primary to-accent"
      />

      {/* Icon */}
      <div className="relative mb-6">
        <motion.div
          animate={{
            rotate: isHovered ? [0, 360] : 0,
            scale: isHovered ? 1.1 : 1,
          }}
          transition={{ duration: 0.6, ease: "backOut" }}
          className="inline-flex w-16 h-16 bg-gradient-to-br from-primary/10 via-accent/10 to-primary/10 rounded-2xl items-center justify-center relative"
        >
          <motion.div
            animate={{
              scale: isHovered ? [1, 1.2, 1] : 1,
            }}
            transition={{ duration: 0.6 }}
          >
            <Icon className="w-8 h-8 text-primary" />
          </motion.div>

          {/* Orbiting dot */}
          <motion.div
            animate={{
              rotate: isHovered ? 360 : 0,
            }}
            transition={{ duration: 3, repeat: isHovered ? Infinity : 0, ease: "linear" }}
            className="absolute inset-0"
          >
            <div className="relative w-full h-full">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-accent rounded-full shadow-lg" />
            </div>
          </motion.div>
        </motion.div>

        {/* Decorative line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: isHovered ? 1 : 0.6 }}
          transition={{ duration: 0.4 }}
          className="mt-4 mx-auto w-12 h-1 bg-gradient-to-r from-primary via-accent to-primary rounded-full origin-center"
        />
      </div>

      {/* Value */}
      <motion.div
        animate={{
          scale: isHovered ? 1.05 : 1,
        }}
        transition={{ duration: 0.3 }}
        className="relative z-10 text-5xl sm:text-6xl font-black text-transparent bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text mb-3"
      >
        {value}
      </motion.div>

      {/* Label */}
      <div className="relative z-10 text-foreground/70 font-medium">
        {label}
      </div>

      {/* Floating corner accents */}
      <motion.div
        animate={{
          x: isHovered ? [0, 3, 0] : 0,
          y: isHovered ? [0, -3, 0] : 0,
          rotate: isHovered ? [0, 10, 0] : 0,
        }}
        transition={{ duration: 2, repeat: isHovered ? Infinity : 0 }}
        className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-primary/20 rounded-tr-2xl"
      />
      <motion.div
        animate={{
          x: isHovered ? [0, -3, 0] : 0,
          y: isHovered ? [0, 3, 0] : 0,
          rotate: isHovered ? [0, -10, 0] : 0,
        }}
        transition={{ duration: 2, repeat: isHovered ? Infinity : 0 }}
        className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-accent/20 rounded-bl-2xl"
      />
    </motion.div>
  );
}
