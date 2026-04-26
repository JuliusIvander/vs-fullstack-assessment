type BadgeColor =
  | "primary"
  | "success"
  | "error"
  | "warning"
  | "info"
  | "light"
  | "dark";

export const WORKING_ARRANGEMENT_LABEL : Record<
  "REMOTE" | "HYBRID" | "ONSITE",
  BadgeColor
>= {
  "REMOTE": "primary",
  "HYBRID": "success",
  "ONSITE": "warning",
}

export const JOB_STATUS_LABEL: Record<
  "NEW" | "ASSIGNED" | "TRANSCRIBED" | "REVIEWED" | "COMPLETED",
  BadgeColor
>= {
  "NEW": "primary",
  "ASSIGNED": "success",
  "TRANSCRIBED": "error",
  "REVIEWED": "warning",
  "COMPLETED": "info",
}