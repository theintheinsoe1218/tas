import axios from "../config";

class PhotoService {
  axios;
  constructor() {
    this.axios = axios;
  }

  getPhotoList(taskId) {
    let url = `/taskphoto`;
    return axios
      .get(url, {
        params: {
          taskId,
        },
      })
      .then((request) => request.data);
  }

  // addPhoto(taskphoto) {
  //   let url = `/taskphoto`;
  //   return this.axios.post(url, taskphoto).then((request) => request.data);
  // }

  addTaskPhoto(formData, taskId) {
    let url = `taskphoto/${taskId}`;
    return axios
      .post(url, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })
      .then((request) => request.data);
  }
}

const service = new PhotoService();
export default service;
