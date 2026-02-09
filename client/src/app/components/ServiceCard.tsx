import { motion } from "motion/react";
import { LucideIcon } from "lucide-react";
import { useState } from "react";

interface ServiceCardProps {
  number: string;
  icon: LucideIcon;
  title: string;
  description: string;
  features?: string[];
}

export function ServiceCard({ number, icon: Icon, title, description, features }: ServiceCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ y: -12 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="relative bg-white border-2 border-border rounded-3xl p-8 shadow-sm hover:shadow-2xl hover:border-primary/30 transition-all group overflow-hidden h-full flex flex-col"
    >
      {/* Animated background gradient */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: isHovered ? 0.1 : 0, scale: isHovered ? 1 : 0.8 }}
        transition={{ duration: 0.4 }}
        className="absolute inset-0 bg-gradient-to-br from-primary via-accent to-primary"
      />

      {/* Number Badge - large and playful */}
      <motion.div
        animate={{
          rotate: isHovered ? -5 : 0,
          scale: isHovered ? 1.1 : 1,
        }}
        transition={{ duration: 0.4 }}
        className="absolute top-6 right-6 text-7xl sm:text-8xl font-black text-primary/5 group-hover:text-primary/10 transition-colors select-none"
      >
        {number}
      </motion.div>

      {/* Icon with creative background */}
      <div className="relative mb-8 flex-shrink-0">
        <motion.div
          animate={{
            rotate: isHovered ? 360 : 0,
            scale: isHovered ? 1.1 : 1,
          }}
          transition={{ duration: 0.6, ease: "backOut" }}
          className="relative w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-2xl group-hover:shadow-primary/30"
        >
          <motion.div
            animate={{
              scale: isHovered ? [1, 1.3, 1] : 1,
            }}
            transition={{ duration: 0.6 }}
          >
            <Icon className="w-8 h-8 text-white" />
          </motion.div>

          {/* Floating dot decoration */}
          <motion.div
            animate={{
              y: isHovered ? [-4, 4, -4] : 0,
              opacity: isHovered ? 1 : 0,
            }}
            transition={{ duration: 2, repeat: isHovered ? Infinity : 0 }}
            className="absolute -top-2 -right-2 w-4 h-4 bg-accent rounded-full"
          />
        </motion.div>

        {/* Decorative line */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: isHovered ? "60%" : "40%" }}
          transition={{ duration: 0.4 }}
          className="absolute -bottom-2 left-0 h-1 bg-gradient-to-r from-primary to-transparent rounded-full"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex-grow flex flex-col">
        <h3 className="text-2xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-foreground/70 leading-relaxed mb-6">
          {description}
        </p>

        {features && (
          <div className="mt-auto space-y-2 mb-6">
            {features.map((feature, idx) => (
              <div key={idx} className="flex items-center gap-2 text-sm text-foreground/70">
                <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0" />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        )}

        {/* Animated arrow indicator */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{
            opacity: isHovered ? 1 : 0,
            x: isHovered ? 0 : -10
          }}
          transition={{ duration: 0.3 }}
          className="flex items-center gap-2 text-primary font-semibold mt-auto"
        >
          <span>Learn more</span>
          <motion.span
            animate={{ x: isHovered ? [0, 5, 0] : 0 }}
            transition={{ duration: 1, repeat: isHovered ? Infinity : 0 }}
          >
            →
          </motion.span>
        </motion.div>
      </div>

      {/* Corner accent */}
      <motion.div
        animate={{
          scale: isHovered ? 1 : 0,
          rotate: isHovered ? 0 : 45,
        }}
        transition={{ duration: 0.4 }}
        className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-br from-transparent via-primary/5 to-accent/10 rounded-tl-3xl"
      />
    </motion.div>
  );
}
