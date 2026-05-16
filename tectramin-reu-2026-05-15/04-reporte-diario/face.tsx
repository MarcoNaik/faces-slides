import React from "react";
import { motion } from "motion/react";
import { blocks } from "./face.content.json";
import { TextContent } from "@/components/ui/text-content";
import { Icon } from "@/components/ui/icon";

export default function ReporteDiarioDemoFace() {
  return (
    <div className="w-full h-full bg-muted grid grid-cols-1 @lg:grid-cols-[1.85fr_1fr] gap-8 @lg:gap-12 p-8 @lg:p-12">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="min-w-0 h-full bg-card border border-border rounded-2xl overflow-hidden flex flex-col shadow-2xl"
      >
        <div className="flex items-center gap-3 px-5 py-3 border-b border-border bg-background">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-rose-400" />
            <div className="w-3 h-3 rounded-full bg-amber-400" />
            <div className="w-3 h-3 rounded-full bg-emerald-400" />
          </div>
          <div className="flex-1 flex justify-center">
            <TextContent
              content={blocks.breadcrumb.content}
              className="text-xl text-muted-foreground font-normal"
              data-content-keys={["breadcrumb"]}
            />
          </div>
          <div className="text-2xl text-muted-foreground font-mono font-normal tabular-nums w-16 text-right">04</div>
        </div>

        <div className="flex-1 relative overflow-hidden bg-muted m-6 rounded-xl">
          <img
            src={blocks.screenshot.src as string}
            alt="Reporte Diario screenshot"
            className="w-full h-full object-contain"
          />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col justify-center gap-6 min-w-0"
      >
        <TextContent
          content={blocks.moduleName.content}
          className="text-3xl font-semibold text-foreground"
          data-content-keys={["moduleName"]}
        />
        <TextContent
          content={blocks.valueProp.content}
          className="text-2xl text-muted-foreground leading-relaxed font-normal"
          data-content-keys={["valueProp"]}
        />
        <div className="h-px bg-border" />
        <TextContent
          content={blocks.capabilitiesHeading.content}
          className="text-xl text-muted-foreground font-semibold uppercase tracking-wide"
          data-content-keys={["capabilitiesHeading"]}
        />
        <div className="flex flex-col gap-4">
          {[
            { key: "capability1" as const, content: blocks.capability1.content },
            { key: "capability2" as const, content: blocks.capability2.content },
            { key: "capability3" as const, content: blocks.capability3.content },
          ].map((cap) => (
            <div key={cap.key} className="flex items-start gap-3">
              <div className="flex-shrink-0 mt-1">
                <Icon name="check" size={20} className="text-primary" />
              </div>
              <TextContent
                content={cap.content}
                className="text-2xl text-foreground font-normal leading-relaxed"
                data-content-keys={[cap.key]}
              />
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
