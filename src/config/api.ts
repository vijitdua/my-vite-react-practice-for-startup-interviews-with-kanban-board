import axios, { type AxiosResponse } from "axios";
import env from './env';

const localProxies = ['post', 'delete', 'get'];
const axiosEnabled = false; // For now, we don't use axios. Documentation in the API Wrapper comments

const axiosApiClient = axios.create(
    {
        baseURL: env.backendBaseUrl,
        withCredentials: true,
        headers: { "Content-Type": "application/json" },
        timeout: 10000
    }
)

// Using an API wrapper so that, 
// for now, everything runs locally on the browse using browser storage
// but the code (since the main goal here is practice) is written in a way designed to be plugged into an API
// (+ this wrapper lets me simply revert back to axios if I ever need to do server side practice for a future interview)
const apiProxyWrapper = new Proxy(axiosApiClient, {
    get(target, prop) {

        if (localProxies.includes(prop as string)) {
            return // TODO: build & use a local save function 
        }

        return axiosEnabled ? target[prop] : {
            status: 404,
            data: {
                messsage: `The request path / operation doesn't exist`
            }
        };
    }
});

export default apiProxyWrapper