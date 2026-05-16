import React from "react";
import { motion } from "motion/react";
import { blocks } from "./face.content.json";
import { controls } from "./face.controls.json";
import { TextContent } from "@/components/ui/text-content";
import { Icon } from "@/components/ui/icon";

export default function CierreFace() {
  const emphasis = controls.emphasis?.value ?? "Equilibrado";
  const steps = blocks.steps.rows;

  const dateScale =
    emphasis === "Fecha" ? "text-7xl @md:text-8xl @xl:text-[180px]" :
    emphasis === "Pasos" ? "text-6xl @md:text-7xl @xl:text-9xl" :
    "text-7xl @md:text-8xl @xl:text-[140px]";

  const stepsScale =
    emphasis === "Pasos" ? "text-3xl @xl:text-3xl" :
    emphasis === "Fecha" ? "text-2xl" :
    "text-2xl @xl:text-3xl";

  return (
    <div className="w-full h-full bg-background text-foreground flex flex-col p-12 @lg:p-20">
      <div className="flex items-center justify-between">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3"
        >
          <div className="h-px w-10 bg-primary" />
          <TextContent
            content={blocks.eyebrow.content}
            className="text-2xl text-muted-foreground font-normal"
            data-content-keys={["eyebrow"]}
          />
        </motion.div>
        <div className="text-2xl text-muted-foreground font-normal tabular-nums">14 / 14</div>
      </div>

      <div className="flex-1 flex flex-col @lg:flex-row gap-12 @lg:gap-16 items-stretch py-12 @lg:py-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1 flex flex-col justify-center"
        >
          <TextContent
            content={blocks.bigDate.content}
            className={`${dateScale} font-bold tracking-[-0.05em] leading-[0.9] text-foreground`}
            data-content-keys={["bigDate"]}
          />
          <div className="mt-8 flex items-center gap-4">
            <div className="h-px w-24 bg-border" />
            <TextContent
              content={blocks.sub.content}
              className="text-2xl @xl:text-3xl text-muted-foreground font-normal leading-snug max-w-xl"
              data-content-keys={["sub"]}
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1 bg-card border border-border rounded-2xl p-8 @lg:p-12 flex flex-col"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-primary text-primary-foreground flex items-center justify-center">
              <Icon name="list-checks" size={20} />
            </div>
            <TextContent
              content={blocks.nextStepsTitle.content}
              className="text-3xl font-semibold text-foreground tracking-tight"
              data-content-keys={["nextStepsTitle"]}
            />
          </div>

          <div className="flex-1 space-y-4">
            {steps.map((step, i) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.55 + i * 0.1 }}
                className="flex items-start gap-4"
              >
                <div className="flex-shrink-0 w-9 h-9 rounded-md bg-muted border border-border flex items-center justify-center mt-0.5">
                  <span className="text-2xl font-semibold tabular-nums text-foreground">{i + 1}</span>
                </div>
                <TextContent
                  content={step.label}
                  className={`${stepsScale} text-foreground font-normal leading-snug flex-1`}
                  data-content-keys={[`steps.rows.${i}.label`]}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.1 }}
        className="flex items-center justify-between pt-6 border-t border-border"
      >
        <TextContent
          content={blocks.closingNote.content}
          className="text-2xl text-muted-foreground font-normal"
          data-content-keys={["closingNote"]}
        />
        <div className="flex items-center gap-2 text-muted-foreground">
          <Icon name="check-circle" size={18} className="text-primary" />
          <TextContent
            content={blocks.brandLabel.content}
            className="text-2xl font-normal"
            data-content-keys={["brandLabel"]}
          />
        </div>
      </motion.div>
    </div>
  );
}
