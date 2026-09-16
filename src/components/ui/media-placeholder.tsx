interface MediaPlaceholderProps {
  label: string;
  aspectRatio?: string;
  className?: string;
  type?: "dispatch" | "mobile" | "operations" | "generic";
}

const workflows = {
  dispatch: { title: "One operation.\nA connected view.", context: "Dispatch workspace", steps: ["Schedule trips", "Assign drivers", "Track progress"], footer: "Dispatch ↔ Drivers ↔ Administration" },
  operations: { title: "The detail behind\nevery completed trip.", context: "Operations workspace", steps: ["Trip records", "Daily oversight", "Reporting"], footer: "A shared record across the operation" },
  mobile: { title: "The next trip.\nThe right details.", context: "Driver mobile experience", steps: ["Review trip", "Navigate to pickup", "Update status", "Complete trip"], footer: "Built for the realities of the road" },
  generic: { title: "Connected software.", context: "System overview", steps: ["Web", "Mobile", "Backend"], footer: "Software shaped around the operation" },
};

// Explanatory artwork, with no fabricated trips, performance figures, or live status.
export function MediaPlaceholder({ label, aspectRatio = "16/10", className = "", type = "dispatch" }: MediaPlaceholderProps) {
  const workflow = workflows[type];
  return (
    <figure className={`workflow-figure ${type === "mobile" ? "workflow-mobile" : ""} ${className}`}>
      <div className="workflow-art" style={{ aspectRatio }}>
        <div className="workflow-matrix" aria-hidden="true" />
        <div className="workflow-content">
          <div className="workflow-top"><span>{workflow.context}</span><span aria-hidden="true">FS / FT</span></div>
          <p className="workflow-title">{workflow.title}</p>
          <ol className="workflow-steps">
            {workflow.steps.map((step,index) => <li key={step}><span aria-hidden="true">0{index+1}</span><span>{step}</span></li>)}
          </ol>
          <p className="workflow-footer">{workflow.footer}</p>
        </div>
      </div>
      <figcaption><span>{label.replace("Connected Dispatch Engine", "Dispatch workflows").replace("Admin Operations Console", "Operations workflows")}</span><span>Workflow illustration</span></figcaption>
    </figure>
  );
}
