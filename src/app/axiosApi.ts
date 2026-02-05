import axios from "axios";

export  const axiosApi = axios.create({
    baseURL: 'https://js-30-nigora-default-rtdb.europe-west1.firebasedatabase.app/'
})