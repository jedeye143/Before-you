import { LittleThingItem, MemoryFrameData, SceneMetadata } from "@/types/story";

export const SCENES: SceneMetadata[] = [
  { id: "before-you", index: 0, label: "Before You" },
  { id: "first-light", index: 1, label: "First Light" },
  { id: "you-arrived", index: 2, label: "You Arrived" },
  { id: "memories", index: 3, label: "Memories" },
  { id: "little-things", index: 4, label: "Little Things" },
  { id: "today", index: 5, label: "Today" },
  { id: "the-future", index: 6, label: "The Future" },
];

export const MEMORY_FRAMES: MemoryFrameData[] = [
  {
    id: "mem-1",
    title: "“Jeed” → “op”",
    date: "November 19, 2023",
    location: "Our First Chat",
    memory:
      "You sent a single word—“Jeed”—and I replied “op”. Neither of us knew that one tiny hello was about to change my entire life.",
    aspect: "portrait",
    tilt: -2.2,
    motif: "first-chat",
    accentColor: "#9bb89b",
    imageSrc: "/photos/first-chat.jpg",
  },
  {
    id: "mem-2",
    title: "No Pictures, Just Truth",
    date: "February 27, 2024",
    location: "Unphotographed",
    memory:
      "We don’t have a single picture from that day—only the moment we finally admitted our feelings for each other. Some memories don’t need a camera.",
    aspect: "landscape",
    tilt: 1.6,
    motif: "unphotographed",
    accentColor: "#d9b38c",
  },
  {
    id: "mem-3",
    title: "Our First VC",
    date: "March 27, 2024",
    location: "First Video Call",
    memory:
      "Seeing your face live and hearing your voice on our very first video call—suddenly the distance between two screens felt smaller than ever.",
    aspect: "square",
    tilt: -1.4,
    motif: "first-vc",
    accentColor: "#e5b8b0",
    imageSrc: "/photos/photo-2.jpg",
  },
  {
    id: "mem-4",
    title: "Asking to Court You",
    date: "December 13, 2024",
    location: "With Your Parents",
    memory:
      "Heart racing, I asked your parents for permission to court you—because loving you properly meant honoring everything and everyone you love.",
    aspect: "landscape",
    tilt: 2.1,
    motif: "courtship",
    accentColor: "#f4d69c",
    imageSrc: "/photos/photo-3.jpg",
  },
  {
    id: "mem-5",
    title: "The Day You Said Yes",
    date: "January 4, 2026",
    location: "Officially Us",
    memory:
      "You accepted me as your boyfriend. Every patient month, every quiet prayer, and every late-night talk led right to that moment.",
    aspect: "portrait",
    tilt: -1.8,
    motif: "officially-us",
    accentColor: "#6b8e6e",
    imageSrc: "/photos/photo-4.jpg",
  },
];

export const LITTLE_THINGS: LittleThingItem[] = [
  {
    id: "lt-1",
    category: "Where it started",
    title: "“Jeed” · “op”",
    note: "Two tiny words on November 19, 2023 that quietly opened the door to everything we have today.",
    timestamp: "Nov 19, 2023",
    format: "handwritten",
    tilt: -2.4,
  },
  {
    id: "lt-2",
    category: "First photo you sent",
    title: "The First Picture",
    note: "One of the very first pictures you ever sent me—I still remember smiling at my phone like an idiot.",
    timestamp: "Early days",
    format: "polaroid",
    tilt: 2.1,
    imageSrc: "/photos/first-sent-1.jpg",
  },
  {
    id: "lt-3",
    category: "First VC",
    title: "March 27, 2024",
    note: "Our first video call—nervous smiles, soft laughs, and wishing the call didn’t have to end.",
    timestamp: "First VC",
    format: "sticky",
    tilt: -1.5,
  },
  {
    id: "lt-4",
    category: "Worth the wait",
    title: "December 13, 2024",
    note: "Asking your parents to court you—nervous hands, steady heart, certain you were worth every step.",
    timestamp: "Courtship",
    format: "postcard",
    tilt: 1.8,
  },
  {
    id: "lt-5",
    category: "The answer",
    title: "January 4, 2026",
    note: "The day you accepted me as your boyfriend. The day waiting turned into home.",
    timestamp: "Officially Us",
    format: "handwritten",
    tilt: 1.3,
  },
  {
    id: "lt-6",
    category: "First photos you sent",
    title: "Kept Forever",
    note: "The other first picture you sent me—saved right away, still one of my favorite things to look back on.",
    timestamp: "335 Days",
    format: "polaroid",
    tilt: -2.0,
    imageSrc: "/photos/first-sent-2.jpg",
  },
];

export const MILESTONE_DATA = {
  daysTogether: 335,
  nextMilestone: 365,
  officialDate: "January 4, 2026",
  anniversaryDate: "January 4, 2027",
};
