import React from "react";
import { motion } from "motion/react";
import { blocks } from "./face.content.json";
import { TextContent } from "@/components/ui/text-content";
import { Icon } from "@/components/ui/icon";

export default function TimelineFace() {
  const nodes = blocks.nodes.rows;
  const total = nodes.length;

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
              className="text-5xl @md:text-6xl @xl:text-7xl font-bold tracking-[-0.03em] leading-none"
              data-content-keys={["heading"]}
            />
            <TextContent
              content={blocks.subheading.content}
              className="text-2xl @lg:text-3xl text-muted-foreground font-normal mt-3"
              data-content-keys={["subheading"]}
            />
          </motion.div>
        </div>
        <div className="hidden @lg:block text-2xl text-muted-foreground font-mono font-normal">10 / 12</div>
      </div>

      <div className="flex-1 flex items-center">
        <div className="w-full relative px-8">
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-border rounded-full -translate-y-1/2" />
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.4, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: "left" }}
            className="absolute top-1/2 left-0 right-0 h-1 bg-primary rounded-full -translate-y-1/2"
          />

          <div className="relative grid" style={{ gridTemplateColumns: `repeat(${total}, 1fr)` }}>
            {nodes.map((node, i) => {
              const isLast = i === total - 1;
              return (
                <div key={node.id} className="flex flex-col items-center">
                  <motion.div
                    initial={{ opacity: 0, y: -16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 + i * 0.18 }}
                    className="text-center mb-6"
                  >
                    <div className="text-2xl text-muted-foreground font-normal mb-1">
                      {node.phase}
                    </div>
                    <TextContent
                      content={node.date}
                      className="text-3xl @xl:text-4xl font-semibold tabular-nums text-foreground tracking-tight"
                      data-content-keys={[`nodes.rows.${i}.date`]}
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.7 + i * 0.18, type: "spring", stiffness: 200 }}
                    className={`w-16 h-16 @xl:w-20 @xl:h-20 rounded-full flex items-center justify-center border-4 ${
                      isLast
                        ? "bg-primary border-primary text-primary-foreground"
                        : "bg-background border-primary text-primary"
                    } shadow-lg relative z-10`}
                  >
                    <Icon name={node.icon} size={28} />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.85 + i * 0.18 }}
                    className="text-center mt-6 max-w-[140px]"
                  >
                    <TextContent
                      content={node.name}
                      className="text-2xl @xl:text-3xl font-semibold text-foreground tracking-tight leading-tight"
                      data-content-keys={[`nodes.rows.${i}.name`]}
                    />
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
