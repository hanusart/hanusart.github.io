import { TeachersType } from "./TeachersType";
import { Avatar } from "./Avatar";
export type ClassWithPointsType = {
  id: number;
  attributes: {
    name: string;
    description: string;
    number_of_hours: string;
    number_of_sessions: string;
    price: string;
    support: string;
    teacher: { data: TeachersType };
    colorCode: string;
    deleted: boolean;
    createdAt: string;
    updatedAt: string;
    publishedAt: string;
    avatar: { data: Avatar };
  };
};
