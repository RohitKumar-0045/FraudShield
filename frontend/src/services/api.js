import axios from "axios";

const API = axios.create({
    baseURL: "https://fraudshield-2-g94l.onrender.com",
    headers: {
        "Content-Type": "application/json",
    },
});

export const predictTransaction = async (data) => {
    const response = await API.post("/predict", JSON.stringify(data));
    return response.data;
};

export default API;