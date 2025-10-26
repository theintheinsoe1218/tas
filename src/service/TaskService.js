import axios from "../config";

class TaskService {
  axios;
  constructor() {
    this.axios = axios;
  }

  addTask(task) {
    let url = `/task`;
    return this.axios.post(url, task).then((request) => request.data);
  }

  getUserTaskList(fromDate, toDate, assignBy) {
    let url = `/task/user`;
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

  getUserTaskListDetail(assignDate, status, assignBy) {
    let url = `/task/userdetail`;
    return axios
      .get(url, {
        params: {
          assignDate,
          status,
          assignBy,
        },
      })
      .then((request) => request.data);
  }

  getTaskByRole(assignDate, groupTaskId, userType, assignBy) {
    let url = `/task/role`;
    return axios
      .get(url, {
        params: {
          assignDate,
          groupTaskId,
          userType,
          assignBy,
        },
      })
      .then((request) => request.data);
  }

  getTaskTypeList(fromDate, toDate, taskTypeId) {
    let url = `/task/tasktype`;
    return axios
      .get(url, {
        params: {
          fromDate,
          toDate,
          taskTypeId,
        },
      })
      .then((request) => request.data);
  }

  getTaskTypeDetail(assignDate, status, taskTypeId) {
    let url = `/task/tasktypedetail`;
    return axios
      .get(url, {
        params: {
          assignDate,
          status,
          taskTypeId,
        },
      })
      .then((request) => request.data);
  }

  getTaskListByOwn(userAccountId, status) {
    let url = `/task/own`;
    return axios
      .get(url, {
        params: {
          userAccountId,
          status,
        },
      })
      .then((request) => request.data);
  }

  updateTaskStatus(task) {
    let url = `/task/${task.taskId}`;
    return this.axios.put(url, task).then((request) => request.data);
  }

  getTaskListByTask(userAccountId, assignBy, status) {
    let url = `/task/task`;
    return axios
      .get(url, {
        params: {
          userAccountId,
          assignBy,
          status,
        },
      })
      .then((request) => request.data);
  }

  getTrackingList(fromDate, toDate, taskTypeId, userAccountId) {
    let url = `/task/tracking`;
    return axios
      .get(url, {
        params: {
          fromDate,
          toDate,
          taskTypeId,
          userAccountId,
        },
      })
      .then((request) => request.data);
  }

  deleteTask(taskId) {
    let url = `/task/${taskId}`;
    return this.axios.delete(url).then((request) => request.data);
  }
}

const service = new TaskService();
export default service;
