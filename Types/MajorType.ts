import { Avatar } from "./Avatar";
export type MajorType = {
  id: number;
  attributes: {
    title: string;
    description: string;
    icon: { data: Avatar };
    deleted: boolean;
    createdAt: string;
    updatedAt: string;
    publishedAt: string;
  };
};
