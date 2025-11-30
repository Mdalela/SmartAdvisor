import axios from "axios";
import { Platform } from "react-native";

// 🚀 CORRECTION - UTILISEZ CETTE IP EXACTE
const LOCAL_PC_IP = "192.168.1.12"; // ⚠️ Celle-ci, pas l'autre!

const BASE_URL = Platform.select({
    ios: `http://${LOCAL_PC_IP}:5000`,
    android: `http://${LOCAL_PC_IP}:5000`, 
    web: "http://localhost:5000",
    default: `http://${LOCAL_PC_IP}:5000`,
});
console.log("🔗 URL de base:", BASE_URL);

const api = axios.create({
    baseURL: BASE_URL,
    timeout: 15000,
    headers: { "Content-Type": "application/json" },
});

// Intercepteur pour le débogage
api.interceptors.request.use(
    (config) => {
        console.log(`➡️ [API] ${config.method?.toUpperCase()} ${config.baseURL}${config.url}`);
        return config;
    },
    (error) => {
        console.error("❌ Erreur requête:", error);
        return Promise.reject(error);
    }
);

api.interceptors.response.use(
    (response) => {
        console.log(`✅ Réponse ${response.status}: ${response.config.url}`);
        return response;
    },
    (error) => {
        console.error("❌ Erreur réponse:", error.message);
        return Promise.reject(error);
    }
);

// --------------------- Auth ---------------------
export const login = (email, password) =>
    api.post("/login", { email, password }).then(r => r.data);

export const register = (firstName, lastName, email, password) =>
    api.post("/register", { firstName, lastName, email, password }).then(r => r.data);

// --------------------- Student ---------------------
export const getStudentProfile = (studentId) =>
    api.get(`/students/${studentId}`).then(r => r.data);

// --------------------- Recos ---------------------
export const getRecommendations = (studentId) =>
    api.get(`/recommendations/${studentId}`).then(r => r.data);

// --------------------- Module ---------------------
export const getModuleDetails = (moduleId) =>
    api.get(`/module/${moduleId}`).then(r => r.data);

// --------------------- Specialization ---------------------
export const getSpecializationDetails = (id) =>
    api.get(`/specialization/${id}`).then(r => r.data);

// --------------------- Internship ---------------------
export const getInternshipDetails = (id) =>
    api.get(`/internship/${id}`).then(r => r.data);

// --------------------- History ---------------------
export const getHistory = (studentId) =>
    api.get(`/history/${studentId}`).then(r => r.data);

// --------------------- FAQ ---------------------
export const getFAQ = () =>
    api.get("/faq").then(r => r.data);

export default api;