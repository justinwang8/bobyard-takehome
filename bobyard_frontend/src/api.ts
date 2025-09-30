import axios from "axios";
import type { Comment } from "./types";

const API_URL = "http://localhost:8000/api/comments/";

export const getComments = () => axios.get<Comment[]>(API_URL);

export const addComment = (data: Omit<Comment, "id">) => axios.post<Comment>(API_URL, data);

export const updateComment = (id: number, data: Comment) => axios.put<Comment>(`${API_URL}${id}/`, data);

export const deleteComment = (id: number) => axios.delete(`${API_URL}${id}/`);