import axios from "axios";

export const createProduct = async (data, onProgress) => {
  return axios.post("https://httpbin.org/post", data, {
    headers: { "Content-Type": "multipart/form-data" },
    onUploadProgress: e => {
      const percent = Math.round((e.loaded * 100) / e.total);
      onProgress(percent);
    }
  });
};
