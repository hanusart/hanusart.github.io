import { Avatar } from "./Avatar";
import { WriterType } from "./WriterType";
export type BlogPostType = {
  id: number;
  attributes: {
    deleted: boolean;
    createdAt: string;
    updatedAt: string;
    publishedAt: string;
    title: string;
    description: string;
    tag: { data: { categories: string[] } };
    study_time: string;
    picture: { data: Avatar };
    writer: { data: WriterType };
  };
};
