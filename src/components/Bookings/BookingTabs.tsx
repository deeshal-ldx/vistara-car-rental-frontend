"use client";

import { Check } from "lucide-react";
import { useEffect, useRef } from "react";

interface Step {
  id: number;
  name: string;
}

interface BookingStepsProps {
  activeStep: number;
  onChangeStep?: any;
  steps?: Step[];
}

const DEFAULT_STEPS: Step[] = [
  { id: 1, name: "Vehicle List" },
  { id: 2, name: "Add Options" },
  { id: 3, name: "Driver Details" },
  { id: 4, name: "Booking Confirmation" },
];

export default function BookingSteps({
  activeStep,
  onChangeStep,
  steps = DEFAULT_STEPS,
}: BookingStepsProps) {
  const currentSteps = steps;
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });

    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const activeTab = container.querySelector('[data-active="true"]');
      if (activeTab) {
        const tabEl = activeTab as HTMLElement;
        const scrollPos = tabEl.offsetLeft - container.clientWidth / 2 + tabEl.clientWidth / 2;
        
        container.scrollTo({
          left: scrollPos,
          behavior: "smooth"
        });
      }
    }
  }, [activeStep]);

  return (
    <div 
      className="w-full py-4 overflow-x-auto [&::-webkit-scrollbar]:hidden"
      ref={scrollContainerRef}
    >
      
      <div className="flex items-center w-full min-w-[500px] md:min-w-0 h-12 bg-white gap-[2px]">
        {currentSteps.map((step, index) => {
          const isActive = step.id === activeStep;
          const isCompleted = step.id < activeStep;

          return (
            <div
              key={step.id}
              data-active={isActive}
              onClick={() => onChangeStep(step.id)}
              className={`relative flex flex-1 h-full items-center justify-center cursor-pointer transition-all duration-200 ${
                isActive
                  ? "bg-[#92DBC5] text-slate-700"
                  : "bg-[#F2F2F2] text-slate-500 hover:bg-slate-200"
              }`}
              style={{
                /**
                 * CLIP PATH LOGIC:
                 * Every segment (except the first) has an arrow-shaped cutout on the left.
                 * Every segment (except the last) has an arrow-shaped point on the right.
                 * The small gap between flex items creates the white "line".
                 */
                clipPath:
                  index === 0
                    ? "polygon(0% 0%, 95% 0%, 100% 50%, 95% 100%, 0% 100%)"
                    : index === currentSteps.length - 1
                      ? "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%, 5% 50%)"
                      : "polygon(0% 0%, 95% 0%, 100% 50%, 95% 100%, 0% 100%, 5% 50%)",
              }}
            >
              <div
                className={`flex items-center justify-center gap-1 md:gap-1.5 ${index !== 0 ? "pl-2 md:pl-4" : ""}`}
              >
                <span className="text-[10px] sm:text-xs md:text-[13px] font-medium whitespace-nowrap tracking-tight flex items-center">
                  {isCompleted ? (
                    <Check
                      className="w-3.5 h-3.5 inline text-emerald-600 mr-1"
                      strokeWidth={3}
                    />
                  ) : (
                    <span>{step.id}. </span>
                  )}
                  <span className="ml-1">{step.name}</span>
                </span>
              </div>

            </div>
          );
        })}
      </div>
    </div>
  );
}
