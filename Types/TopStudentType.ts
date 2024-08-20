import { Avatar } from "./Avatar";
export type TopStudentType = {
  id: number;
  attributes: {
    name: string;
    rank: string;
    major: string;
    university: string;
    deleted: boolean;
    createdAt: string;
    updatedAt: string;
    publishedAt: string;
    avatar: { data: Avatar };
  };
};
