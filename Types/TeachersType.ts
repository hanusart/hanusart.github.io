import { Avatar } from "./Avatar";
export type TeachersType = {
  id: number;
  attributes: {
    name: string;
    major: string;
    course: string;
    description: string;
    deleted: boolean;
    createdAt: string;
    updatedAt: string;
    publishedAt: string;
    university: string;
    colorCode: string;
    avatar: { data: Avatar };
  };
};
