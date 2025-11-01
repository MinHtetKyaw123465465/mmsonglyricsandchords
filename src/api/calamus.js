import axios from "axios";

export default axios.create({
  baseURL: "http://lyrics.calamuseducation.com/api/",
});
