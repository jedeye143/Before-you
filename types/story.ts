export type SceneId =
  | "before-you"
  | "first-light"
  | "you-arrived"
  | "memories"
  | "little-things"
  | "today"
  | "the-future";

export interface SceneMetadata {
  id: SceneId;
  index: number;
  label: string;
}

export type MemoryMotif =
  | "first-chat"
  | "unphotographed"
  | "first-vc"
  | "courtship"
  | "officially-us";

export interface MemoryFrameData {
  id: string;
  title: string;
  date: string;
  location: string;
  memory: string;
  aspect: "portrait" | "landscape" | "square";
  /** Subtle wall hanging tilt in degrees */
  tilt: number;
  /** Visual motif rendered inside the handcrafted frame */
  motif: MemoryMotif;
  accentColor: string;
  /** Optional real photo path under /public */
  imageSrc?: string;
}

export type LittleThingFormat = "sticky" | "postcard" | "polaroid" | "handwritten";

export interface LittleThingItem {
  id: string;
  category: string;
  title: string;
  note: string;
  timestamp?: string;
  format: LittleThingFormat;
  tilt: number;
  /** Optional real photo path under /public */
  imageSrc?: string;
}
