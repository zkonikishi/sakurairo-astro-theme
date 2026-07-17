export interface AnimeEntry {
  title: string;
  status: string;
  progress: string;
  score: string;
  note: string;
  cover?: string;
  url?: string;
  source: "bangumi" | "bilibili" | "myanimelist";
}

export interface VideoEntry {
  title: string;
  creator: string;
  duration: string;
  category: string;
  cover?: string;
  url?: string;
  followed?: boolean;
}

export interface GameEntry {
  title: string;
  hours: string;
  status: string;
  tag: string;
  appId?: number;
  cover?: string;
}

export const anime: AnimeEntry[] = [
  { title: "葬送的芙莉莲", status: "看过", progress: "28 / 28", score: "9.5", note: "像一封写给旅途的长信。", source: "bangumi" },
  { title: "孤独摇滚！", status: "看过", progress: "12 / 12", score: "9.0", note: "青春、舞台和一点点慌张。", source: "bilibili" },
  { title: "夏日重现", status: "想看", progress: "0 / 25", score: "-", note: "悬疑类候补。", source: "myanimelist" },
  { title: "跃动青春", status: "在看", progress: "6 / 12", score: "8.6", note: "轻盈又很有人味。", source: "bangumi" },
];

export const favoriteVideos: VideoEntry[] = [
  { title: "春日窗边氛围音乐", creator: "Sakurairo Demo", duration: "04:12", category: "音乐" },
  { title: "Astro 静态主题迁移记录", creator: "Theme Workshop", duration: "12:36", category: "开发" },
  { title: "河岸与樱花的色彩练习", creator: "Palette Notes", duration: "08:20", category: "绘画" },
];

export const followedVideos: VideoEntry[] = [
  { title: "本周动画作画观察", creator: "Anime Notes", duration: "10:18", category: "动画", followed: true },
  { title: "轻量静态站性能整理", creator: "Web Garden", duration: "06:42", category: "技术", followed: true },
  { title: "雨后河流的环境音", creator: "Quiet Field", duration: "30:00", category: "生活", followed: true },
];

export const games: GameEntry[] = [
  { title: "Stardew Valley", hours: "128h", status: "常玩", tag: "生活模拟", appId: 413150 },
  { title: "Hollow Knight", hours: "46h", status: "通关", tag: "银河城", appId: 367520 },
  { title: "Celeste", hours: "18h", status: "收藏", tag: "平台跳跃", appId: 504230 },
  { title: "Cities: Skylines", hours: "72h", status: "偶尔", tag: "建造", appId: 255710 },
];
