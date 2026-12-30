import { Crew, CrewMember, Position } from "../types";
import { supabase } from "./supabase";

const CREW_NOT_FOUND = "P0002";

export const signIn = async (): Promise<string> => {
  const { data } = await supabase.auth.getSession();
  if (data.session) {
    return data.session.user.id;
  }

  const { data: signInData, error } = await supabase.auth.signInAnonymously();
  if (error || !signInData.user) {
    throw new Error("Could not connect to the server");
  }
  return signInData.user.id;
};

export const createCrew = async (nickname: string): Promise<Crew> => {
  const { data, error } = await supabase.rpc("create_crew", { member_nickname: nickname });
  if (error) {
    throw new Error("Could not create the crew");
  }
  return data as Crew;
};

export const joinCrew = async (code: string, nickname: string): Promise<Crew> => {
  const { data, error } = await supabase.rpc("join_crew", {
    crew_code: code,
    member_nickname: nickname,
  });
  if (error?.code === CREW_NOT_FOUND) {
    throw new Error(`There is no crew with code ${code}`);
  }
  if (error) {
    throw new Error("Could not join the crew");
  }
  return data as Crew;
};

export const getMembers = async (crewId: string): Promise<CrewMember[]> => {
  const { data, error } = await supabase
    .from("members")
    .select("*")
    .eq("crew_id", crewId)
    .order("nickname");
  if (error) {
    throw new Error("Could not load the crew");
  }
  return data as CrewMember[];
};

export const updatePosition = async (userId: string, position: Position) => {
  const { error } = await supabase
    .from("members")
    .update({
      latitude: position.latitude,
      longitude: position.longitude,
      updated_at: new Date().toISOString(),
    })
    .eq("id", userId);
  if (error) {
    throw new Error("Could not send your location");
  }
};

export const leaveCrew = async (userId: string) => {
  const { error } = await supabase.from("members").delete().eq("id", userId);
  if (error) {
    throw new Error("Could not leave the crew");
  }
};
