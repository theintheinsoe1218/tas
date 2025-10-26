import axios from "../config";

class UserAccountService {
  axios;
  constructor() {
    this.axios = axios;
  }

  getUserList(userType, branchId, userName) {
    let url = `/useraccounts`;
    return axios
      .get(url, {
        params: {
          userType,
          branchId,
          userName,
        },
      })
      .then((request) => request.data);
  }

  getUserListByRole(userAccountId, branchId, userType) {
    let url = `/useraccounts/home`;
    return axios
      .get(url, {
        params: {
          userAccountId,
          branchId,
          userType,
        },
      })
      .then((request) => request.data);
  }

  addUserList(user) {
    let url = `/useraccounts`;
    return this.axios.post(url, user).then((request) => request.data);
  }

  updateUserList(user) {
    let url = `/useraccounts/${user.userAccountId}`;
    return this.axios.put(url, user).then((request) => request.data);
  }

  deleteUserList(user) {
    let url = `/user/${user.userAccountId}`;
    return this.axios.delete(url).then((request) => request.data);
  }

  getUserByRole(userType, branchId) {
    let url = `/useraccounts/role`;
    return axios
      .get(url, {
        params: {
          userType,
          branchId,
        },
      })
      .then((request) => request.data);
  }

  updateUserPhoto(formData, user) {
    let url = `useraccounts/photo/${user.userAccountId}`;
    return axios
      .put(url, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })
      .then((request) => request.data);
  }
}

const service = new UserAccountService();
export default service;
