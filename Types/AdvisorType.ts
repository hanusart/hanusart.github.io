import { Avatar } from "./Avatar";
export type AdvisorType = {
  id: number;
  attributes: {
    name: string;
    major: string;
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
