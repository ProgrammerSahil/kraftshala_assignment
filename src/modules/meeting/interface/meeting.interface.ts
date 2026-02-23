export interface MeetingAttributes {
  id: number;
  userId: number;
  title: string;
  description?: string | null;
  startTime: Date;
  endTime: Date;
  createdAt: Date;
  updatedAt: Date;
}

export type MeetingCreationAttributes = Omit<
  MeetingAttributes,
  "id" | "createdAt" | "updatedAt"
>;

