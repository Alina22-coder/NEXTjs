import { IComment } from "../models/IComment";
import { IPost } from "../models/IPost";
import { IUser } from "../models/IUser";

export const getAllUsers = async (): Promise<IUser[]> => {
  const users = await fetch("https://jsonplaceholder.typicode.com/users").then(
    (value) => value.json(),
  );
  return users;
};

export const getUserById = async (id: string): Promise<IUser> => {
  const user = await fetch(
    `https://jsonplaceholder.typicode.com/users/${id}`,
  ).then((value) => value.json());
  return user;
};

export const getAllPosts = async (): Promise<IPost[]> => {
  const posts = await fetch("https://jsonplaceholder.typicode.com/posts").then(
    (value) => value.json(),
  );
  return posts;
};

export const getPostById = async (id: string): Promise<IPost> => {
  const post = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${id}`,
  ).then((value) => value.json());
  return post;
};

export const getAllComments = async (): Promise<IComment[]> => {
  const comments = await fetch(
    "https://jsonplaceholder.typicode.com/comments",
  ).then((value) => value.json());
  return comments;
};

export const getCommentById = async (id: string): Promise<IComment> => {
  const comment = await fetch(
    `https://jsonplaceholder.typicode.com/comments/${id}`,
  ).then((value) => value.json());
  return comment;
};
