import axios from "axios";

const setHeader = (token) => {
  axios.defaults.headers.common["Nasser"] =
    "eyJ0b2tlbiI6ImQ2ZjU4ZDM4ZGU2ZDVhNDBhODExODg5ZjJkNTI0MDViIiwiaWQiOiIxNTI0NTYwMzgyNTA2In0";
  axios.defaults.headers["MOBILEOS"] = "REACT";
  // axios.defaults.headers["Access-Control-Allow-Origin"] = "*"; // added for test it on local server
  axios.defaults.headers["APPVERSION"] = "1";
  axios.defaults.headers["Content-Encoding"] = "gzip";
  axios.defaults.headers["DCCOMICS"] = "95";

  if (token) {
    axios.defaults.headers["Authorization"] = `Bearer ${token}`;
  }
};

export default setHeader;
