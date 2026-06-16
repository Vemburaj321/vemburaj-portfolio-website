"use client";

import { education } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TimelineItem } from "@/components/ui/TimelineItem";

export function Education() {
  return (
    <section id="education" className="section-shell scroll-mt-24">
      <SectionHeading
        eyebrow="Education"
        title="Academic foundation with strong momentum."
        description="A chronological timeline across school, higher secondary, and engineering in AI and Data Science."
      />
      <div className="relative mx-auto grid max-w-4xl gap-5 before:absolute before:left-6 before:top-6 before:hidden before:h-[calc(100%-3rem)] before:w-px before:bg-gradient-to-b before:from-electric before:via-cyan-pop before:to-magenta-pop sm:before:block">
        {education.map((item, index) => (
          <TimelineItem key={item.qualification} item={item} index={index} />
        ))}
      </div>
    </section>
  );
}
