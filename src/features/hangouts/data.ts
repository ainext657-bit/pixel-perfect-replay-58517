import a0 from "@/assets/avatar-0.jpg";
import a1 from "@/assets/avatar-1.jpg";
import a2 from "@/assets/avatar-2.jpg";
import a3 from "@/assets/avatar-3.jpg";
import a4 from "@/assets/avatar-4.jpg";
import a5 from "@/assets/avatar-5.jpg";
import lounge from "@/assets/lounge.jpg";
import rooftop from "@/assets/room-0.jpg";
import cafe from "@/assets/room-1.jpg";
import late from "@/assets/room-2.jpg";
export const avatarImages = [a0, a1, a2, a3, a4, a5];
export interface Person {
  id: string;
  name: string;
  handle: string;
  bio: string;
  interests: string[];
  avatar: string;
  online: boolean;
  roleplay: boolean;
  discord?: string;
}
export const people: Person[] = [
  {
    id: "luna",
    name: "Luna",
    handle: "luna.exe",
    bio: "A little stardust, a lot of late-night conversations.",
    interests: ["Gaming", "Music", "Anime"],
    avatar: a0,
    online: true,
    roleplay: true,
    discord: "luna.exe",
  },
  {
    id: "kai",
    name: "Kai",
    handle: "kai.wav",
    bio: "Probably making a playlist for a moment that hasn’t happened yet.",
    interests: ["Music", "Gaming", "Art"],
    avatar: a1,
    online: true,
    roleplay: false,
  },
  {
    id: "nova",
    name: "Nova",
    handle: "novasoul",
    bio: "Good energy, new worlds, and a coffee in hand.",
    interests: ["Friendship", "Travel", "Art"],
    avatar: a2,
    online: true,
    roleplay: true,
  },
  {
    id: "elio",
    name: "Elio",
    handle: "elio.mp3",
    bio: "Side quests > main quests. Come get a little lost.",
    interests: ["Gaming", "Anime", "Roleplay"],
    avatar: a3,
    online: false,
    roleplay: true,
  },
  {
    id: "sage",
    name: "Sage",
    handle: "sageleaf",
    bio: "Quiet mornings and conversations that go somewhere.",
    interests: ["Art", "Books", "Friendship"],
    avatar: a4,
    online: true,
    roleplay: false,
  },
  {
    id: "jay",
    name: "Jay",
    handle: "jayafterdark",
    bio: "Here for the music. Staying for the people.",
    interests: ["Music", "Gaming", "Friendship"],
    avatar: a5,
    online: true,
    roleplay: false,
  },
];
export const rooms = [
  {
    id: "lounge",
    name: "The Lounge",
    description: "Good company. No agenda.",
    image: lounge,
    count: 24,
    tags: ["Chill", "Everyone welcome"],
  },
  {
    id: "rooftop",
    name: "Golden Hour Rooftop",
    description: "City lights & endless conversations.",
    image: rooftop,
    count: 12,
    tags: ["Social", "Sunset"],
  },
  {
    id: "cafe",
    name: "The Cozy Café",
    description: "A coffee break with your kind of people.",
    image: cafe,
    count: 8,
    tags: ["Cozy", "Friendship"],
  },
  {
    id: "late-night",
    name: "Late Night",
    description: "For the ones who aren’t quite ready to sleep.",
    image: late,
    count: 16,
    tags: ["Music", "Night owls"],
  },
];
export interface Character {
  id: string;
  name: string;
  personality: string;
  background: string;
  interests: string;
  style: string;
  scenario: string;
  avatar: string;
}
export const initialCharacters: Character[] = [
  {
    id: "ai-aria",
    name: "Aria",
    personality: "Thoughtful, curious, a little mysterious",
    background: "An artist exploring a city that never sleeps.",
    interests: "Art, music, midnight walks",
    style: "Warm & thoughtful",
    scenario: "You meet at a rooftop overlooking the city.",
    avatar: a4,
  },
  {
    id: "ai-axel",
    name: "Axel",
    personality: "Playful, adventurous, witty",
    background: "Your co-op partner in a world of infinite side quests.",
    interests: "Gaming, adventure, anime",
    style: "Playful & casual",
    scenario: "Planning your next adventure in the lounge.",
    avatar: a3,
  },
];
export interface Message {
  id: string;
  from: string;
  text: string;
  time: string;
}
export const initialMessages: Record<string, Message[]> = {
  luna: [{ id: "l1", from: "Luna", text: "Hey! Your music taste is immaculate ✨", time: "19:32" }],
  kai: [
    { id: "k1", from: "Kai", text: "Anyone up for a late-night gaming session?", time: "18:45" },
  ],
  nova: [{ id: "n1", from: "Nova", text: "The rooftop is so nice tonight!", time: "17:20" }],
  "ai-aria": [
    {
      id: "a1",
      from: "Aria",
      text: "The city feels different up here, doesn’t it? What’s on your mind tonight?",
      time: "19:30",
    },
  ],
  "ai-axel": [
    {
      id: "x1",
      from: "Axel",
      text: "A new side quest just dropped. Ready, player two?",
      time: "18:50",
    },
  ],
  "room-lounge": [
    { id: "r1", from: "Luna", text: "This is officially my favorite spot ✨", time: "19:35" },
    { id: "r2", from: "Kai", text: "The playlist tonight is so good", time: "19:36" },
    { id: "r3", from: "Nova", text: "Hey everyone! Glad to be here 💜", time: "19:37" },
  ],
};
export function filterPeople(query: string, filter: string, interest: string) {
  return people.filter(
    (p) =>
      (!query ||
        `${p.name} ${p.handle} ${p.bio} ${p.interests.join(" ")}`
          .toLowerCase()
          .includes(query.toLowerCase())) &&
      (filter !== "Online now" || p.online) &&
      (filter !== "Roleplay" || p.roleplay) &&
      (filter !== "Friendship" || p.interests.includes("Friendship")) &&
      (interest === "All interests" || p.interests.includes(interest)),
  );
}
export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} · HANGOUTS` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} · HANGOUTS` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
