import React from "react";
import { motion } from "motion/react";
import { blocks } from "./face.content.json";
import { TextContent } from "@/components/ui/text-content";
import { Icon } from "@/components/ui/icon";

export default function LoQueHayFace() {
  const allRows = blocks.stats.rows;
  const [hero, ...secondary] = allRows;
  const secondaryVisible = secondary;

  return (
    <div className="w-full h-full bg-background text-foreground flex flex-col p-12 @lg:p-20">
      <div className="flex items-end justify-between mb-12">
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
              className="text-6xl @md:text-7xl @xl:text-8xl font-bold tracking-[-0.03em] leading-none text-foreground"
              data-content-keys={["heading"]}
            />
          </motion.div>
        </div>
        <div className="hidden @lg:block text-2xl text-muted-foreground font-mono tabular-nums">02 / 12</div>
      </div>

      <div className="flex-1 grid grid-cols-1 @lg:grid-cols-5 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="@lg:col-span-3 bg-card border border-border rounded-2xl p-10 @lg:p-14 flex flex-col justify-between"
        >
          <div className="flex items-start justify-between">
            <div className="w-14 h-14 rounded-xl bg-muted flex items-center justify-center">
              <Icon name={hero.icon} size={28} className="text-foreground" />
            </div>
            <span className="text-2xl text-muted-foreground font-normal">Hoy</span>
          </div>
          <div className="mt-12">
            <TextContent
              content={hero.value}
              className="text-[160px] @lg:text-[220px] font-bold tracking-[-0.05em] leading-[0.85] text-foreground"
              data-content-keys={["stats.rows.0.value"]}
            />
            <div className="mt-6 space-y-2 max-w-xl">
              <TextContent
                content={hero.label}
                className="text-3xl text-foreground font-semibold leading-tight"
                data-content-keys={["stats.rows.0.label"]}
              />
              <TextContent
                content={hero.hint}
                className="text-2xl text-muted-foreground font-normal leading-snug"
                data-content-keys={["stats.rows.0.hint"]}
              />
            </div>
          </div>
        </motion.div>

        <div className="@lg:col-span-2 flex flex-col gap-4">
          {secondaryVisible.map((row, idx) => {
            const realIndex = idx + 1;
            return (
              <motion.div
                key={row.id}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.25 + idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="flex-1 bg-card border border-border rounded-2xl p-8 flex items-center gap-6"
              >
                <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                  <Icon name={row.icon} size={22} className="text-muted-foreground" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline gap-3">
                    <TextContent
                      content={row.value}
                      className="text-5xl @xl:text-6xl font-semibold tabular-nums tracking-tight text-foreground leading-none"
                      data-content-keys={[`stats.rows.${realIndex}.value`]}
                    />
                    <TextContent
                      content={row.label}
                      className="text-2xl text-foreground font-normal leading-tight"
                      data-content-keys={[`stats.rows.${realIndex}.label`]}
                    />
                  </div>
                  <TextContent
                    content={row.hint}
                    className="text-2xl text-muted-foreground font-normal mt-2 leading-snug truncate"
                    data-content-keys={[`stats.rows.${realIndex}.hint`]}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
