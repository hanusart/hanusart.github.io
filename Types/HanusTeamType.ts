import { Avatar } from "./Avatar";
export type HanusTeamType = {
  id: number;
  attributes: {
    name: string;
    major: string;
    role: string;
    deleted: boolean;
    createdAt: string;
    updatedAt: string;
    publishedAt: string;
    university: string;
    colorCode: string;
    avatar: { data: Avatar };
  };
};
