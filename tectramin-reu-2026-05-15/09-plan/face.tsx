import React from "react";
import { motion } from "motion/react";
import { blocks } from "./face.content.json";
import { controls } from "./face.controls.json";
import { TextContent } from "@/components/ui/text-content";
import { Icon } from "@/components/ui/icon";

export default function PlanFace() {
  const gap = controls.gap?.value ?? 24;
  const phases = blocks.phases.rows;

  return (
    <div className="w-full h-full bg-background text-foreground flex flex-col p-12 @lg:p-20">
      <div className="flex items-end justify-between mb-10">
        <div>
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 mb-3"
          >
            <div className="h-px w-10 bg-primary" />
            <TextContent
              content={blocks.eyebrow.content}
              className="text-2xl text-muted-foreground font-normal"
              data-content-keys={["eyebrow"]}
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <TextContent
              content={blocks.heading.content}
              className="text-5xl @md:text-6xl @xl:text-7xl font-bold tracking-[-0.03em] leading-none text-foreground"
              data-content-keys={["heading"]}
            />
            <TextContent
              content={blocks.subheading.content}
              className="text-2xl @lg:text-3xl text-muted-foreground font-normal mt-3"
              data-content-keys={["subheading"]}
            />
          </motion.div>
        </div>
        <div className="hidden @lg:block text-2xl text-muted-foreground font-mono font-normal">09 / 12</div>
      </div>

      <div
        className="flex-1 grid grid-cols-1 @md:grid-cols-2 @lg:grid-cols-5"
        style={{ gap: `${gap}px` }}
      >
        {phases.map((phase, i) => (
          <motion.div
            key={phase.id}
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative bg-card border border-border rounded-2xl p-8 flex flex-col overflow-hidden group hover:border-primary/40 transition"
          >
            <div className="flex items-start justify-between mb-5 relative">
              <TextContent
                content={phase.phase}
                className="text-4xl font-semibold text-muted-foreground tabular-nums tracking-tight leading-none"
                data-content-keys={[`phases.rows.${i}.phase`]}
              />
              <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                <Icon name={phase.icon} size={20} className="text-foreground" />
              </div>
            </div>

            <TextContent
              content={phase.name}
              className="text-3xl @xl:text-4xl font-semibold tracking-tight text-foreground leading-tight mb-3 relative"
              data-content-keys={[`phases.rows.${i}.name`]}
            />

            <div className="flex-1 relative">
              <div className="text-2xl text-muted-foreground font-normal mb-1">Responsable</div>
              <TextContent
                content={phase.owner}
                className="text-2xl text-foreground font-normal"
                data-content-keys={[`phases.rows.${i}.owner`]}
              />
            </div>

            <div className="mt-5 pt-5 border-t border-border relative">
              <div className="text-2xl text-muted-foreground font-normal mb-1">Cierre</div>
              <TextContent
                content={phase.date}
                className="text-3xl font-semibold text-primary tracking-tight"
                data-content-keys={[`phases.rows.${i}.date`]}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
