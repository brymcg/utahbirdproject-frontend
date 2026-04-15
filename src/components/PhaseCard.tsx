"use client";

import { useState } from "react";

interface Task {
  text: string;
  done: boolean;
}

interface PhaseProps {
  number: string;
  title: string;
  subtitle: string;
  tag: string;
  tagStyle: "now" | "next" | "bonus";
  tasks: Task[];
  skills: string[];
  defaultOpen?: boolean;
}

const tagClasses = {
  now: "bg-amber/15 text-amber border border-amber/30",
  next: "bg-white/4 text-text3 border border-border",
  bonus: "bg-green/10 text-green border border-green/20",
};

const numClasses = {
  now: "bg-amber border-amber text-bg",
  next: "border border-border2 text-text2",
  bonus: "bg-green3 border border-green2 text-green",
};

export function PhaseCard({
  number,
  title,
  subtitle,
  tag,
  tagStyle,
  tasks,
  skills,
  defaultOpen = false,
}: PhaseProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="bg-bg2">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-4 px-6 py-5 w-full text-left hover:bg-bg3 transition-colors"
      >
        <div
          className={`w-8 h-8 rounded-full flex items-center justify-center font-mono text-[13px] shrink-0 ${numClasses[tagStyle]}`}
        >
          {number}
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-[15px] font-medium text-text">{title}</div>
          <div className="text-[13px] text-text3">{subtitle}</div>
        </div>
        <span
          className={`font-mono text-[11px] px-2.5 py-0.5 rounded-full tracking-wide ${tagClasses[tagStyle]}`}
        >
          {tag}
        </span>
        <span
          className={`text-text3 text-xs transition-transform ${open ? "rotate-180" : ""}`}
        >
          ▼
        </span>
      </button>
      {open && (
        <div className="px-6 pb-6">
          <div className="h-px bg-border mb-5" />
          <div className="flex flex-col gap-2 mb-5">
            {tasks.map((task, i) => (
              <div key={i} className="flex items-start gap-2.5 text-sm text-text2">
                <span className="mt-0.5 shrink-0">
                  {task.done ? (
                    <span className="text-amber">&#10003;</span>
                  ) : (
                    <span className="text-text3">&#9675;</span>
                  )}
                </span>
                <span className={task.done ? "text-text3 line-through" : ""}>
                  {task.text}
                </span>
              </div>
            ))}
          </div>
          <div>
            <div className="font-mono text-[11px] text-text3 tracking-wide uppercase mb-2">
              skills learned
            </div>
            <div className="flex flex-wrap gap-1.5">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="text-xs px-2.5 py-0.5 rounded-full border border-border2 text-text3 font-mono"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
