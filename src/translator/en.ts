export const en = {
  dashboard: {
    title: "Dashboard",
    welcome: "Welcome, {{name}} — Department: {{department}}",
    requestsTitle: "Requests ({{count}})",
    scope: "Department scoped",
    empty: "No requests in your department yet.",
  },
  navbar: {
    language: "Language",
    logout: "Logout",
    createRequest: "+ Create Request",
    teamsIn: "Teams in {{department}}",
    otherDeptLocked: "Cannot access other departments",
  },
  requestForm: {
    title: "Create Request",
    subtitle: "Only between teams in the same department.",
    fromTeam: "From Team",
    toTeam: "To Team",
    reqTitle: "Title",
    description: "Description",
    cancel: "Cancel",
    submit: "Submit",
    sameTeamError: "From Team and To Team must be different.",
  },
} as const;
