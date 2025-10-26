import axios from "../config";

class RatingService {
  axios;
  constructor() {
    this.axios = axios;
  }

  getRatingList(taskId) {
    let url = `/rating`;
    return axios
      .get(url, {
        params: {
          taskId,
        },
      })
      .then((request) => request.data);
  }

  addRating(rating) {
    let url = `/rating`;
    return this.axios.post(url, rating).then((request) => request.data);
  }
}

const service = new RatingService();
export default service;
