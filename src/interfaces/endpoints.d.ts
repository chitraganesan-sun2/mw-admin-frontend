type EndpointProps = {
  auth: {
    login: string;
    me: string;
  };
  onboarding: {
    updateOnboardingStatus: (
      id: string,
      type: UserType,
      status: string,
      reason?: string
    ) => string;
    reminders: string;
    funnel: string;
  };
  common: (path: CommonPath) => string;
  broadcast: {
    getRecipients: string;
    sendEmail: string;
    sendEmailWithAttachment: string;
  };
  volunteer: {
    getAllVolunteers: string;
    getVolunteerDetails: (volunteerId: string) => string;
    deleteVolunteer: (volunteerId: string) => string;
  };
  learner: {
    getAllLearners: string;
    getLearnerDetails: (learnerId: string) => string;
    deleteLearner: (learnerId: string) => string;
  };
  resources: {
    get: string;
    getResource: (resource_id: string) => string;
    delete: (resource_id: string) => string;
    getCategories: string;
    getResourcesByCategory: (category: string) => string;
  };
  post: {
    getPosts: string;
    getSinglePost: (post_id: string) => string;
    deletePost: (id: string) => string;
  };
  comment: {
    getPostComments: (post_id: string) => string;
    deleteComment: (comment_id: string) => string;
    getLocation: string;
    getLanguage: string;
  };
  report: {
    getReportStatus: (report_id: string) => string;
    getAllReports: (report_type: string) => string;
    getReport: (report_id: string) => string;
    resolveReport: (report_id: string) => string;
    rejectReport: (report_id: string) => string;
  };
  wingtime: {
    list: (status: string, page: number, pageSize: number) => string;
    approve: (id: string) => string;
    reject: (id: string) => string;
    complete: (id: string) => string;
    cancel: (id: string) => string;
    roster: (id: string) => string;
    recording: (id: string, action: "publish" | "reject" | "unpublish") => string;
  };
  profileChanges: {
    list: (status: string, page: number, pageSize: number) => string;
    get: (id: string) => string;
    approve: (id: string) => string;
    reject: (id: string) => string;
  };
  hiring: {
    getAllApplications: string;
    getApplication: (application_id: string) => string;
    getResume: (application_id: string) => string;
  };
  accounts: {
    list: string;
    create: string;
    role: (id: string) => string;
    disabled: (id: string) => string;
    permissions: (id: string) => string;
    catalog: string;
  };
  notificationRecipients: {
    list: string;
    create: string;
    update: (id: string) => string;
    delete: (id: string) => string;
    log: (limit?: number) => string;
  };
  skills: {
    list: (query: string) => string;
    create: string;
    update: (id: string) => string;
    delete: (id: string) => string;
  };
  donations: {
    list: string;
    getReceipt: (donation_id: string) => string;
  };
  tutorialLinks: {
    getAll: string;
    create: string;
    update: (link_id: string) => string;
    delete: (link_id: string) => string;
  };
  listOfValues: {
    getAll: (type: string) => string;
    create: (type: string) => string;
    update: (type: string, id: string) => string;
    delete: (type: string, id: string) => string;
  };
  match: {
    trigger: string;
    getAll: string;
  };
  dashboard: {
    summary: string;
    sessions: string;
  };
  tracker: (tab: string, status: string, search: string, page: number, size: number) => string;
  auditLog: string;
  feedback: {
    summary: string;
  };
  safety: {
    reports: string;
    report: (id: number | string) => string;
    status: (id: number | string) => string;
    evidence: (id: number | string) => string;
    stats: (id: number | string) => string;
    pdf: (id: number | string) => string;
    bulkDelete: string;
    email: (id: number | string, kind: "alert" | "summary" | "admin") => string;
    analyzeTranscript: string;
    analyzeTranscriptFile: string;
    analyzeAudio: string;
    analyzeVideo: string;
    analytics: string;
    insights: string;
    chat: string;
    drive: {
      status: string;
      authUrl: string;
      files: string;
      import: string;
      disconnect: string;
      watcher: string;
      watcherStart: string;
      watcherStop: string;
    };
  };
};

type CommonPath = "skills" | "languages" | "subjects" | "media" | "categories";
