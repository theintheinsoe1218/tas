import axios from "../config";

class CompanyService {
  axios;
  constructor() {
    this.axios = axios;
  }

  getCompanyList() {
    let url = `/company`;
    return this.axios.get(url).then((request) => request.data);
  }

  addCompany(company) {
    let url = `/company`;
    return this.axios.post(url, company).then((request) => request.data);
  }

  updateCompany(company) {
    let url = `/company/${company.companyId}`;
    return this.axios.put(url, company).then((request) => request.data);
  }

  deleteCompany(companyId) {
    let url = `/company/${companyId}`;
    return this.axios.delete(url).then((request) => request.data);
  }
}

const service = new CompanyService();
export default service;
