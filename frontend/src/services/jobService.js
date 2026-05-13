import api from "./api";

export const jobService = {
  getAllJobs: () => api.get("/jobs"),
  getJobById: (id) => api.get(`/jobs/${id}`),
  applyForJob: (jobId) => api.post(`/applications/apply`, { jobId }),
  getApplications: () => api.get("/applications"),
};

export default jobService;
