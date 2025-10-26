import axios from "../config";

class CommentService {
  axios;
  constructor() {
    this.axios = axios;
  }

  getCommentList(taskId) {
    let url = `/comment`;
    return axios
      .get(url, {
        params: {
          taskId,
        },
      })
      .then((request) => request.data);
  }

  addComment(comment) {
    let url = `/comment`;
    return this.axios.post(url, comment).then((request) => request.data);
  }
}

const service = new CommentService();
export default service;
