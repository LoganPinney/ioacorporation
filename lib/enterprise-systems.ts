export const enterpriseSystems = [
  {
    id: "automation",
    title: "Workflow automation",
    description: "We automate routine tasks like routing requests, sending reminders and following up on approvals.",
    details: ["Process mapping and redesign", "Approval rules and exceptions", "Automatic alerts and status updates"],
  },
  {
    id: "tools",
    title: "Custom internal tools",
    description: "We build forms, dashboards and tracking tools so your team can manage work in one place.",
    details: ["Intake forms with data checks", "Shared task queues and dashboards", "Permissions and activity history"],
  },
  {
    id: "integration",
    title: "Systems integration",
    description: "We connect the software you already use so your team can enter data once and keep records in sync.",
    details: ["Data mapping and validation", "Connections between apps via APIs", "Checks for duplicate or missing records"],
  },
] as const;

// Supply only verified content with explicit publication authorization.
// No client or project data is stored here before it is approved.
export type PublishedCaseStudy = {
  id: string;
  title: string;
  context: string;
  implementation: string;
  verifiedOutcomes?: readonly string[];
  publicationApproved: true;
};
