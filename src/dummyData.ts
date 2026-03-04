import dayjs from "dayjs";
import relativTime from "dayjs/plugin/relativeTime";
import { generateId } from "./shared/utils/utils";

dayjs.extend(relativTime);

export type PostStatus = "published" | "draft";
export type UserRole = "admin" | "author" | "subscriber";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface Post {
  id: string;
  title: string;
  lastUpdated: string;
  postStatus: PostStatus;
}

export const users: User[] = [
  {
    id: generateId(),
    name: "Donald Trump",
    email: "donaldtrump@mail.com",
    role: "admin",
  },
  {
    id: generateId(),
    name: "Benjamin Netanyahu",
    email: "benjaminnetanyahu@mail.com",
    role: "author",
  },
  {
    id: generateId(),
    name: "Prabowo Subianto",
    email: "prabowosubianto@mail.com",
    role: "subscriber",
  },
];

export const posts: Post[] = [
  {
    id: generateId(),
    title: "Understanding Modern Web Development",
    lastUpdated: "2026-03-03T09:00:00Z",
    postStatus: "published",
  },
  {
    id: generateId(),
    title: "Best Practices for React",
    lastUpdated: "2026-03-02T14:30:00Z",
    postStatus: "published",
  },
  {
    id: generateId(),
    title: "Introduction to TypeScript",
    lastUpdated: "2026-03-01T20:15:00Z",
    postStatus: "draft",
  },
];
