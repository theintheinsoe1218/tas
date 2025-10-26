import axios from "../config";

class TaskDuringService {
  axios;
  constructor() {
    this.axios = axios;
  }

  getTaskDuringList() {
    let url = `/taskduring`;
    return this.axios.get(url).then((request) => request.data);
  }

  getTaskDuringListByTaskType(taskTypeId) {
    let url = `/taskduring/tasktype`;
    return axios
      .get(url, {
        params: {
          taskTypeId,
        },
      })
      .then((request) => request.data);
  }

  addTaskDuring(taskDuring) {
    let url = `/taskduring`;
    return this.axios.post(url, taskDuring).then((request) => request.data);
  }

  updateTaskDuring(taskDuring) {
    let url = `/taskduring/${taskDuring.taskDuringId}`;
    return this.axios.put(url, taskDuring).then((request) => request.data);
  }

  deleteTaskDuring(taskDuringId) {
    let url = `/taskduring/${taskDuringId}`;
    return this.axios.delete(url).then((request) => request.data);
  }
}

const service = new TaskDuringService();
export default service;
