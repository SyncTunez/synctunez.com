'use client';

import { cn } from "@/lib/utils";
import { Check, ChevronRight } from "lucide-react";
import { Card, CardContent } from "./card";

interface OnboardingProgressProps {
  currentStep: number;
  totalSteps: number;
  steps: {
    title: string;
    description: string;
  }[];
}

export function OnboardingProgress({ currentStep, steps }: OnboardingProgressProps) {
  return (
    <Card className="w-full bg-card shadow-sm !py-4">
      <CardContent className="!px-4 sm:!px-8">
        <ol className="flex items-start">
          {steps.map((step, index) => {
            const stepNumber = index + 1;
            const isCompleted = stepNumber < currentStep;
            const isCurrent = stepNumber === currentStep;
            const isLast = index === steps.length - 1;

            return (
              <li
                key={stepNumber}
                className="flex-1 relative flex flex-col items-center"
                aria-current={isCurrent ? "step" : undefined}
              >
                {/* Connector to the next step, centred between the two circles */}
                {!isLast && (
                  <ChevronRight
                    aria-hidden
                    strokeWidth={1.75}
                    className={cn(
                      "absolute top-[18px] sm:top-[22px] left-full -translate-x-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 transition-colors duration-300",
                      isCompleted ? "text-primary" : "text-muted-foreground/40"
                    )}
                  />
                )}

                <div
                  className={cn(
                    "w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center border transition-all duration-300",
                    isCompleted && "bg-primary border-primary text-primary-foreground",
                    isCurrent && "bg-primary border-primary text-primary-foreground ring-4 ring-primary/15",
                    !isCompleted && !isCurrent && "bg-background border-border text-muted-foreground"
                  )}
                >
                  {isCompleted ? (
                    <Check className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={2.5} />
                  ) : (
                    <span className="text-sm font-semibold tabular-nums">{stepNumber}</span>
                  )}
                </div>

                <p
                  className={cn(
                    "mt-2 text-xs sm:text-sm font-medium transition-colors duration-300",
                    isCurrent || isCompleted ? "text-foreground" : "text-muted-foreground"
                  )}
                >
                  {step.title}
                </p>
              </li>
            );
          })}
        </ol>
      </CardContent>
    </Card>
  );
}
