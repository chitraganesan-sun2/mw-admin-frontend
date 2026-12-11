type UserType = "volunteer" | "learner";

export const endpoints: EndpointProps = {
  auth: {
    login: "admin/auth/sign_in",
    me: "admin/auth/me",
  },
  onboarding: {
    // The rejection reason goes in the PUT body, not the URL (URLs end up in access logs/Sentry).
    updateOnboardingStatus: (id: string, type: UserType, status: string) =>
      `admin/onboarding/update_verification_status/${type}/${id}/${status}`,
    // "Finish your profile" reminder email to members who never submitted the form.
    reminders: "admin/onboarding/reminders",
    // Aggregate counts of where sign-ups stall (no names or contact details).
    funnel: "admin/onboarding/funnel",
  },
  common: (path: CommonPath) => `common/${path}/`,
  volunteer: {
    getAllVolunteers: "admin/volunteer",
    getVolunteerDetails: (volunteerId: string) =>
      `admin/volunteer/${volunteerId}`,
    deleteVolunteer: (volunteerId: string) => `admin/volunteer/${volunteerId}`,
  },
  learner: {
    getAllLearners: "admin/learner",
    getLearnerDetails: (learnerId: string) => `admin/learner/${learnerId}`,
    deleteLearner: (learnerId: string) => `admin/learner/${learnerId}`,
  },
  resources: {
    get: "admin/resource",
    getResource: (resource_id: string) => `admin/resource/${resource_id}`,
    delete: (resource_id: string) => `admin/resource/${resource_id}`,
    getResourcesByCategory: (category: string) =>
      `resource/categories/${category}`,
    getCategories: "resource/categories/all",
  },
  post: {
    getPosts: "admin/post",
    getSinglePost: (post_id: string) => `admin/post/${post_id}`,
    deletePost: (id: string) => `admin/post/${id}`,
  },
  comment: {
    getPostComments: (post_id: string) => `admin/comment/${post_id}`,
    deleteComment: (comment_id: string) => `admin/comment/${comment_id}`,
    getLocation: "admin/mail/get_locations",
    getLanguage: "admin/mail/get_languages",
  },
  broadcast: {
    getRecipients: "admin/mail/get_recipients",
    sendEmail: "admin/mail/send_email",
    sendEmailWithAttachment: "admin/mail/send_email_with_attachments",
  },
  report: {
    getReportStatus: (report_id: string) => `admin/report/${report_id}`,
    getAllReports: (report_type: string) => `admin/report/${report_type}`,
    getReport: (report_id: string) => `admin/report/${report_id}`,
    resolveReport: (report_id: string) => `admin/report/${report_id}`,
    rejectReport: (report_id: string) => `admin/report/${report_id}`,
  },
  // Trailing slash before the query on purpose: the collection route is "/", and without it the
  // backend redirects to an http:// URL that an https page can't follow.
  wingtime: {
    list: (status: string, page: number, pageSize: number) =>
      `admin/wingtime/?${status ? `status=${status}&` : ""}page=${page}&size=${pageSize}`,
    approve: (id: string) => `admin/wingtime/${id}/approve`,
    reject: (id: string) => `admin/wingtime/${id}/reject`,
    complete: (id: string) => `admin/wingtime/${id}/complete`,
    cancel: (id: string) => `admin/wingtime/${id}/cancel`,
    roster: (id: string) => `admin/wingtime/${id}/roster`,
    recording: (id: string, action: "publish" | "reject" | "unpublish") => `admin/wingtime/${id}/recording/${action}`,
  },
  profileChanges: {
    list: (status: string, page: number, pageSize: number) =>
      `admin/profile-changes?status=${status}&page=${page}&size=${pageSize}`,
    get: (id: string) => `admin/profile-changes/${id}`,
    approve: (id: string) => `admin/profile-changes/${id}/approve`,
    reject: (id: string) => `admin/profile-changes/${id}/reject`,
  },
  hiring: {
    getAllApplications: "admin/join-us",
    getApplication: (application_id: string) => `admin/join-us/${application_id}`,
    getResume: (application_id: string) => `admin/join-us/${application_id}/resume`,
  },
  accounts: {
    list: "admin/auth/users",
    create: "admin/auth/create_credentials",
    role: (id: string) => `admin/auth/users/${id}/role`,
    disabled: (id: string) => `admin/auth/users/${id}/disabled`,
    permissions: (id: string) => `admin/auth/users/${id}/permissions`,
    catalog: "admin/auth/permissions",
  },
  notificationRecipients: {
    list: "admin/notification-recipients",
    create: "admin/notification-recipients",
    update: (id: string) => `admin/notification-recipients/${id}`,
    delete: (id: string) => `admin/notification-recipients/${id}`,
    log: (limit = 30) => `admin/notification-recipients/log?limit=${limit}`,
  },
  skills: {
    list: (query: string) => `admin/skills${query ? `?${query}` : ""}`,
    create: "admin/skills",
    update: (id: string) => `admin/skills/${id}`,
    delete: (id: string) => `admin/skills/${id}`,
  },
  donations: {
    list: "admin/donation/list",
    getReceipt: (donation_id: string) => `admin/donation/${donation_id}`,
  },
  tutorialLinks: {
    getAll: "admin/tutorial-links/",
    create: "admin/tutorial-links/",
    update: (link_id: string) => `admin/tutorial-links/${link_id}`,
    delete: (link_id: string) => `admin/tutorial-links/${link_id}`,
  },
  listOfValues: {
    getAll: (type: string) => `admin/list-of-values/${type}`,
    create: (type: string) => `admin/list-of-values/${type}`,
    update: (type: string, id: string) => `admin/list-of-values/${type}/${id}`,
    delete: (type: string, id: string) => `admin/list-of-values/${type}/${id}`,
  },
  match: {
    trigger: "admin/match/trigger",
    getAll: "admin/match",
  },
  // Home page numbers; what comes back depends on the signed-in account's permissions.
  dashboard: {
    summary: "admin/dashboard/summary",
    sessions: "admin/dashboard/sessions",
  },

  // Every session request / posting and the emails sent, by tab (scheduled | instant | wingtime | emails).
  tracker: (tab: string, status: string, search: string, page: number, size: number) =>
    `admin/tracker/${tab}?page=${page}&size=${size}${status ? `&status=${encodeURIComponent(status)}` : ""}${
      search ? `&search=${encodeURIComponent(search)}` : ""
    }`,

  // Who did what in the admin portal (admins only), and how sessions are going per the feedback answers.
  auditLog: "admin/audit-log",
  feedback: {
    summary: "admin/feedback/summary",
  },

  // Safety Monitoring (the detection pipeline), reached through the MelodyWings backend.
  safety: {
    reports: "admin/safety/reports",
    report: (id: number | string) => `admin/safety/reports/${id}`,
    status: (id: number | string) => `admin/safety/reports/${id}/status`,
    evidence: (id: number | string) => `admin/safety/reports/${id}/evidence`,
    stats: (id: number | string) => `admin/safety/reports/${id}/stats`,
    pdf: (id: number | string) => `admin/safety/reports/${id}/pdf`,
    bulkDelete: "admin/safety/reports/bulk-delete",
    email: (id: number | string, kind: "alert" | "summary" | "admin") =>
      `admin/safety/reports/${id}/email/${kind}`,
    analyzeTranscript: "admin/safety/analyze/transcript",
    analyzeTranscriptFile: "admin/safety/analyze/transcript-file",
    analyzeAudio: "admin/safety/analyze/audio",
    analyzeVideo: "admin/safety/analyze/video",
    analytics: "admin/safety/analytics",
    insights: "admin/safety/analytics/insights",
    chat: "admin/safety/chat",
    drive: {
      status: "admin/safety/drive/status",
      authUrl: "admin/safety/drive/auth-url",
      files: "admin/safety/drive/files",
      import: "admin/safety/drive/import",
      disconnect: "admin/safety/drive/connection",
      watcher: "admin/safety/drive/watcher",
      watcherStart: "admin/safety/drive/watcher/start",
      watcherStop: "admin/safety/drive/watcher/stop",
    },
  },
};
