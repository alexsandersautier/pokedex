import axios from "axios"

export function useApi() {

    const URL = import.meta.env.VITE_API_URL

    const apiClient = axios.create({
        baseURL: URL,
        timeout: 30000,
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
        }
    })

    return apiClient
}