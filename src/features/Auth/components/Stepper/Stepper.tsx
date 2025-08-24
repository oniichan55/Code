import { motion } from "framer-motion";
import { memo, useMemo } from "react";

import { useMobile } from "@/hook/useMobile";

interface StepperProps {
  stepIndex: number;
  setStepIndex: (index: number) => void;
  STEPS: { title: string; icon: string }[];
}

const Stepper = memo(({ stepIndex, setStepIndex, STEPS }: StepperProps) => {
  const isMobile = useMobile();

  const visibleStepsMobile = useMemo(() => {
    if (!isMobile) {
      return STEPS;
    }

    const startIndex = Math.max(0, Math.floor(stepIndex / 3) * 3);
    const endIndex = Math.min(STEPS.length, startIndex + 3);
    return STEPS.slice(startIndex, endIndex);
  }, [isMobile, stepIndex, STEPS]);

  return (
    <div className="mb-4 md:mb-8">
      <div className="relative">
        <div
          className={`absolute w-[calc(100%-30%)] md:w-[calc(100%-20%)] top-6 left-[15%] md:left-[10%] h-1 bg-muted -translate-y-1/2 z-0 ${stepIndex === 6 && isMobile ? "hidden" : ""}`}
        ></div>

        {/* Passos */}
        <div className={`grid ${isMobile ? "grid-cols-3" : "lg:grid-cols-7"} gap-2 lg:gap-0 relative z-20`}>
          {visibleStepsMobile.map((step) => {
            const actualIndex = STEPS.findIndex((s) => s.title === step.title);
            const isCompleted = actualIndex < stepIndex;
            const isActive = actualIndex === stepIndex;
            const isUpcoming = actualIndex > stepIndex;

            return (
              <motion.div
                key={step.title}
                whileHover={!isUpcoming ? { scale: 1.05 } : {}}
                className="flex flex-col items-center px-1"
              >
                <button
                  type="button"
                  onClick={() => !isUpcoming && setStepIndex(actualIndex)}
                  disabled={isUpcoming}
                  className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center text-sm md:text-lg font-medium mb-2 transition-all
                    ${
                      isCompleted
                        ? "bg-gradient-to-br from-primary to-primary/80 text-primary-foreground shadow-lg"
                        : isActive
                          ? "bg-background text-primary shadow-xl ring-4 ring-primary/30 scale-110 border border-border"
                          : "bg-muted text-muted-foreground"
                    }`}
                >
                  {step.icon}
                </button>

                <div className="text-center">
                  <p
                    className={`text-xs font-medium ${isActive ? "text-foreground" : isCompleted ? "text-primary" : "text-muted-foreground"} hidden md:block`}
                  >
                    {step.title}
                  </p>
                </div>

                {/* Indicador mobile */}
                {isActive && (
                  <motion.div
                    className="md:hidden w-2 h-2 rounded-full bg-primary mt-1"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                  />
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
});

export default Stepper;
