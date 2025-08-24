export interface LogModel {
  id: string;
  sessionId: string;
  userId?: number;
  eventType: string;
  details: string;
  eventTimestamp: string;
}
