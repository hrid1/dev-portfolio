"use client";

import { useId, useState, type KeyboardEvent } from "react";
import { Layers3, Route } from "lucide-react";

import type { Project } from "@/src/data/projects";

type ProjectWorkflowProps = {
  projectName: string;
  preview: Project["preview"];
};

export default function ProjectWorkflow({ projectName, preview }: ProjectWorkflowProps) {
  const [activeStep, setActiveStep] = useState(0);
  const workflowId = useId();
  const dark = preview.theme === "dark";
  const Icon = dark ? Route : Layers3;

  function handleTabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const count = preview.steps.length;
    let next: number;

    switch (event.key) {
      case "ArrowLeft":
        next = (index + count - 1) % count;
        break;
      case "ArrowRight":
        next = (index + 1) % count;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = count - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    setActiveStep(next);
    event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus();
  }

  return (
    <div className={`project-panel panel ${dark ? "surface-dark" : ""}`}>
      <div className="project-panel-heading flex items-center gap-2.5 border-b px-4 py-3 sm:px-5">
        <span className="project-step-icon grid size-8 shrink-0 place-items-center rounded-full">
          <Icon aria-hidden="true" size={16} />
        </span>
        <h4 className="group-title">{preview.label}</h4>
      </div>

      <div
        role="tablist"
        aria-label={`${projectName} workflow steps`}
        className="project-controls grid grid-cols-3 border-b px-2 sm:px-3"
      >
        {preview.steps.map(({ label }, index) => (
          <button
            key={label}
            id={`${workflowId}-tab-${index}`}
            type="button"
            role="tab"
            aria-selected={activeStep === index}
            aria-controls={`${workflowId}-panel-${index}`}
            tabIndex={activeStep === index ? 0 : -1}
            onClick={() => setActiveStep(index)}
            onKeyDown={(event) => handleTabKey(event, index)}
            className="project-control"
          >
            {label}
          </button>
        ))}
      </div>

      <div className="project-detail">
        {preview.steps.map(({ label, title, detail }, index) => {
          const active = index === activeStep;

          return (
            <div
              key={label}
              id={`${workflowId}-panel-${index}`}
              role="tabpanel"
              aria-labelledby={`${workflowId}-tab-${index}`}
              aria-hidden={active ? undefined : true}
              tabIndex={active ? 0 : -1}
              className="project-tab-panel min-w-0 px-4 py-4 sm:px-5 sm:py-5"
            >
              <div className="workflow-detail">
                <p className="group-title">{title}</p>
                <p className="body-copy-small mt-2">{detail}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
