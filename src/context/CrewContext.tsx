import { signIn } from "@/lib/api";
import { createContext, useEffect, useState, type ReactNode } from "react";
import { Alert } from "react-native";

interface ICrewContext {
  loading: boolean;
  userId: string | null;
  nickname: string;
  setNickname: (nickname: string) => void;
}

export const CrewContext = createContext<ICrewContext>({
  loading: true,
  userId: null,
  nickname: "",
  setNickname: () => {},
});

const CrewProvider = ({ children }: { children: ReactNode }) => {
  const [loading, setLoading] = useState<boolean>(true);
  const [userId, setUserId] = useState<string | null>(null);
  const [nickname, setNickname] = useState<string>("");

  useEffect(() => {
    const connect = async () => {
      try {
        setUserId(await signIn());
      } catch (error) {
        Alert.alert("connection failed!");
      } finally {
        setLoading(false);
      }
    };
    connect();
  }, []);
  return (
    <CrewContext.Provider
      value={{
        loading: loading,
        userId: userId,
        nickname: nickname,
        setNickname: setNickname,
      }}
    >
      {children}
    </CrewContext.Provider>
  );
};

export default CrewProvider;
