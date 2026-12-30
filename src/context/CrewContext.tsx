import * as api from "@/lib/api";
import { Crew, CrewMember } from "@/types";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useEffect, useState, type ReactNode } from "react";
import { Alert } from "react-native";

interface ICrewContext {
  loading: boolean;
  userId: string | null;
  nickname: string;
  setNickname: (nickname: string) => void;
  crew: Crew | null;
  createCrew: () => Promise<void>;
  members: CrewMember[];
  joinCrew: (code: string) => Promise<void>;
  leaveCrew: () => Promise<void>;
}

export const CrewContext = createContext<ICrewContext>({
  loading: true,
  userId: null,
  nickname: "",
  setNickname: () => {},
  crew: null,
  createCrew: async () => {},
  members: [],
  joinCrew: async () => {},
  leaveCrew: async () => {},
});

const CrewProvider = ({ children }: { children: ReactNode }) => {
  const [loading, setLoading] = useState<boolean>(true);
  const [userId, setUserId] = useState<string | null>(null);
  const [nickname, setNickname] = useState<string>("");
  const [crew, setCrew] = useState<Crew | null>(null);
  const [members, setMembers] = useState<CrewMember[]>([]);

  const createCrew = async () => {
    const newCrew = await api.createCrew(nickname);
    setCrew(newCrew);
  };
  const joinCrew = async (code: string) => {
    const join = await api.joinCrew(code, nickname);
    setCrew(join);
  };
  const leaveCrew = async () => {
    if (userId) {
      await api.leaveCrew(userId);
    }
    setCrew(null);
    setMembers([]);
  };

  useEffect(() => {
    const connect = async () => {
      try {
        const value = await AsyncStorage.getItem("nickname");
        const crewValue = await AsyncStorage.getItem("crew");
        if (value !== null) {
          setNickname(value);
        }
        if (crewValue !== null) {
          const crewInputValue: Crew = JSON.parse(crewValue);
          setCrew(crewInputValue);
        }
        setUserId(await api.signIn());
      } catch (error) {
        Alert.alert("connection failed!");
      } finally {
        setLoading(false);
      }
    };
    connect();
  }, []);

  useEffect(() => {
    if (loading) {
      return;
    }
    const save = async () => {
      try {
        await AsyncStorage.setItem("nickname", nickname);
        if (crew) {
          await AsyncStorage.setItem("crew", JSON.stringify(crew));
        } else {
          await AsyncStorage.removeItem("crew");
        }
      } catch (error) {
        console.log("saving failed!");
      }
    };
    save();
  }, [loading, nickname, crew]);

  useEffect(() => {
    if (!crew || !userId) {
      return;
    }
    const loadMembers = async () => {
      try {
        setMembers(await api.getMembers(crew.id));
      } catch (error) {
        console.log("members not found!");
      }
    };
    loadMembers();
    const interval = setInterval(() => {
      loadMembers();
    }, 10000);
    return () => {
      clearInterval(interval);
    };
  }, [crew, userId]);

  return (
    <CrewContext.Provider
      value={{
        loading: loading,
        userId: userId,
        nickname: nickname,
        setNickname: setNickname,
        crew: crew,
        createCrew: createCrew,
        members: members,
        joinCrew: joinCrew,
        leaveCrew: leaveCrew,
      }}
    >
      {children}
    </CrewContext.Provider>
  );
};

export default CrewProvider;
