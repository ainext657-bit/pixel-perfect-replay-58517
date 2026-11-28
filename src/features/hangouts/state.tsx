import { createContext, useContext, useState, type ReactNode } from "react";
import {
  initialCharacters,
  initialMessages,
  avatarImages,
  type Character,
  type Message,
} from "./data";
const useAppState = () => {
  const [friends, setFriends] = useState<string[]>([]);
  const [messages, setMessages] = useState(initialMessages);
  const [characters, setCharacters] = useState(initialCharacters);
  const [avatar, setAvatar] = useState(avatarImages[0] ?? "");
  const [profile, setProfile] = useState({
    name: "Alex",
    bio: "Finding my people, one conversation at a time.",
    interests: ["Gaming", "Music", "Art"],
    discord: "",
  });
  const [presets, setPresets] = useState<Record<string, string>>({
    Face: "Soft",
    Hair: "Bob",
    "Hair color": "Silver",
    Clothing: "Streetwear",
    Accessories: "Silver hoops",
    Style: "Realistic",
  });
  const addFriend = (id: string) =>
    setFriends((prev) => (prev.includes(id) ? prev : [...prev, id]));
  const sendMessage = (id: string, text: string, from = "You") => {
    if (!text.trim()) return;
    const message: Message = {
      id: crypto.randomUUID(),
      from,
      text: text.trim(),
      time: new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }),
    };
    setMessages((prev) => ({ ...prev, [id]: [...(prev[id] ?? []), message] }));
  };
  const addCharacter = (c: Character) => {
    setCharacters((prev) => [...prev, c]);
    setMessages((prev) => ({
      ...prev,
      [c.id]: [
        {
          id: crypto.randomUUID(),
          from: c.name,
          text: `Hey, I’m ${c.name}. ${c.scenario || "It’s good to meet you."}`,
          time: "Now",
        },
      ],
    }));
  };
  return {
    friends,
    addFriend,
    messages,
    sendMessage,
    characters,
    addCharacter,
    avatar,
    setAvatar,
    profile,
    setProfile,
    presets,
    setPresets,
  };
};
const AppContext = createContext<ReturnType<typeof useAppState> | null>(null);
export function HangoutsProvider({ children }: { children: ReactNode }) {
  const state = useAppState();
  return <AppContext.Provider value={state}>{children}</AppContext.Provider>;
}
export function useHangouts() {
  const state = useContext(AppContext);
  if (!state) throw new Error("HANGOUTS provider is missing");
  return state;
}
