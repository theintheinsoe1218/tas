import axios from "../config";

class TaskTypeService {
  axios;
  constructor() {
    this.axios = axios;
  }

  getTaskTypeList() {
    let url = `/tasktype`;
    return this.axios.get(url).then((request) => request.data);
  }

  addTaskType(taskType) {
    let url = `/tasktype`;
    return this.axios.post(url, taskType).then((request) => request.data);
  }

  updateTaskType(taskType) {
    let url = `/tasktype/${taskType.taskTypeId}`;
    return this.axios.put(url, taskType).then((request) => request.data);
  }

  deleteTaskType(taskTypeId) {
    let url = `/tasktype/${taskTypeId}`;
    return this.axios.delete(url).then((request) => request.data);
  }

  getTaskTypeListByGroupTaskd(groupTaskId) {
    let url = `/tasktype/grouptaskdu`;
    return axios
      .get(url, {
        params: {
          groupTaskId,
        },
      })
      .then((request) => request.data);
  }

  getTaskTypeListByRow(taskTypeId, userType, assignBy, assignDate, taskId) {
    let url = `/tasktype/row`;
    return axios
      .get(url, {
        params: {
          taskTypeId,
          userType,
          assignBy,
          assignDate,
          taskId,
        },
      })
      .then((request) => request.data);
  }

  getTaskTypeListByGroupTask(groupTaskId) {
    let url = `/tasktype/grouptask`;
    return axios
      .get(url, {
        params: {
          groupTaskId,
        },
      })
      .then((request) => request.data);
  }
}

const service = new TaskTypeService();
export default service;
