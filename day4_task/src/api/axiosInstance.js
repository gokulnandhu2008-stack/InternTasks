
import axios from "axios";

const allowedDomains = [
    "jsonplaceholder.typicode.com"
];

const axiosInstance = axios.create({
    baseURL: "https://jsonplaceholder.typicode.com",
    timeout: 10000
});

// Check every outgoing request
axiosInstance.interceptors.request.use(
    (config) => {
        const requestUrl = new URL(
            config.url || "",
            config.baseURL
        );

        if (
            requestUrl.protocol !== "https:" ||
            !allowedDomains.includes(requestUrl.hostname)
        ) {
            return Promise.reject(
                new Error("Domain is not allowed!")
            );
        }

        return config;
    },
    (error) => Promise.reject(error)
);

export { allowedDomains };
export default axiosInstance;
