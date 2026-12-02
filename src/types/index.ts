import type { Dispatch, SetStateAction, RefObject } from 'react';

export type DbEntry = {
  _id: string;
  createdAt: string;
  updatedAt?: string;
  __v: number;
};

export type Author = {
  _id: string;
  name: string;
};

export type PostInput = {
  title: string;
  image: string;
  content: string;
};

export type DbPost = DbEntry &
  PostInput & {
    author: Author;
  };

export type SetPost = Dispatch<SetStateAction<DbPost | null>>;

export type ModalRef = RefObject<HTMLDialogElement | null>;
