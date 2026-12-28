export interface Crew {
  id: string;
  code: string;
  created_at: string;
}
export interface CrewMember {
  id: string;
  crew_id: string;
  nickname: string;
  color: string;
  updated_at: string;
  latitude: number | null;
  longitude: number | null;
}
export interface Position {
  latitude: number;
  longitude: number;
}
