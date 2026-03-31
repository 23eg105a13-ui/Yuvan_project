import axios from 'axios';

const AUTH_SERVICE = 'http://localhost:8081/api/auth';
const QUEUE_SERVICE = 'http://localhost:8082/api/queue';
const BRANCH_SERVICE = 'http://localhost:8082/api/branches';
const AI_SERVICE = 'http://localhost:8000';

const api = {
    auth: axios.create({ baseURL: AUTH_SERVICE }),
    queue: axios.create({ baseURL: QUEUE_SERVICE }),
    branch: axios.create({ baseURL: BRANCH_SERVICE }),
    ai: axios.create({ baseURL: AI_SERVICE }),
};

const addAuthInterceptor = (instance) => {
    instance.interceptors.request.use((config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    });
};

addAuthInterceptor(api.auth);
addAuthInterceptor(api.queue);

export default api;
