import axios from "../config";

class BranchService {
  axios;
  constructor() {
    this.axios = axios;
  }

  getBranchList() {
    let url = `/branch`;
    return this.axios.get(url).then((request) => request.data);
  }

  addBranch(branch) {
    let url = `/branch`;
    return this.axios.post(url, branch).then((request) => request.data);
  }

  updateBranch(branch) {
    let url = `/branch/${branch.branchId}`;
    return this.axios.put(url, branch).then((request) => request.data);
  }

  deleteBranch(branchId) {
    let url = `/branch/${branchId}`;
    return this.axios.delete(url).then((request) => request.data);
  }

  getBranchListByLoginUser(userAccountId) {
    let url = `/branch/loginuser`;
    return axios
      .get(url, {
        params: {
          userAccountId,
        },
      })
      .then((request) => request.data);
  }
}

const service = new BranchService();
export default service;
