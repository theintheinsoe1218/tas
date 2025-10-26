import axios from "../config";

class GroupTaskService {
  axios;
  constructor() {
    this.axios = axios;
  }

  getGroupTaskList(branchId) {
    let url = `/grouptask`;
    return axios
      .get(url, {
        params: {
          branchId,
        },
      })
      .then((request) => request.data);
  }

  addGroupTask(groupTask) {
    let url = `/grouptask`;
    return this.axios.post(url, groupTask).then((request) => request.data);
  }

  updateGroupTask(groupTask) {
    let url = `/grouptask/${groupTask.groupTaskId}`;
    return this.axios.put(url, groupTask).then((request) => request.data);
  }

  deleteGroupTask(groupTaskId) {
    let url = `/grouptask/${groupTaskId}`;
    return this.axios.delete(url).then((request) => request.data);
  }
}

const service = new GroupTaskService();
export default service;
