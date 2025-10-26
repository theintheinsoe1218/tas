import axios from "../config";

class ReportService {
  axios;
  constructor() {
    this.axios = axios;
  }

  getMontlyTaskReport(fromDate, toDate, assignBy) {
    let url = `/report/montlytask`;
    return axios
      .get(url, {
        params: {
          fromDate,
          toDate,
          assignBy,
        },
      })
      .then((request) => request.data);
  }
}

const service = new ReportService();
export default service;
