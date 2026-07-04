import api from './api';

export const addComment = async (payload) => {
  const { data } = await api.post('/comments', payload);
  return data;
};

export const getCommentsByPost = async (postId) => {
  const { data } = await api.get(`/comments/${postId}`);
  return data;
};

export const removeComment = async (id) => {
  const { data } = await api.delete(`/comments/${id}`);
  return data;
};
