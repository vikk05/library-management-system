import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8080"
});

api.interceptors.request.use((config)=>{  // we use request.use Because we want to execute some logic before every HTTP request is sent.
     //Q2. Why does it receive config?
        //config represents the HTTP request that Axios is about to send. It contains information such as:
         //URL
         //Method (GET, POST, PUT, DELETE)
         //Headers
         //Request body
         //Timeout, etc.

    const accessToken = localStorage.getItem("accessToken");

    if (accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`;
    }

    return config;// why return config  Because Axios needs the modified request object 
    //to continue sending the request.Without return config, Axios doesn't receive the request configuration back.
})

api.interceptors.response.use(
    (response) => {
        return response;
    },

    async (error) => {

        const originalRequest = error.config;

        if (
            error.response?.status === 401 &&
            !originalRequest._retry
        ) {

            originalRequest._retry = true;

            const refreshToken =
                localStorage.getItem("refreshToken");

            if (!refreshToken) {
                localStorage.removeItem("accessToken");
                window.location.href = "/login";

                return Promise.reject(error);
            }

            try {

                const response = await api.post(
                    "/auth/refresh",
                    {
                        refreshToken: refreshToken
                    }
                );

                const newAccessToken =
                    response.data.accessToken;

                localStorage.setItem(
                    "accessToken",
                    newAccessToken
                );

                originalRequest.headers.Authorization =
                    `Bearer ${newAccessToken}`;

                return api(originalRequest);

            } catch (refreshError) {

                localStorage.removeItem("accessToken");
                localStorage.removeItem("refreshToken");

                window.location.href = "/login";

                return Promise.reject(refreshError);
            }
        }

        return Promise.reject(error);
    }
);

export default api