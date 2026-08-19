import type { AchievementType } from "@/types";

export const ACHIEVEMENT_TYPE_LABELS: Record<AchievementType, string> = {
  award: "Award",
  certificate: "Certificate",
  collaboration: "Collaboration",
  event: "Event",
  media: "Media",
  podcast: "Podcast",
};

export const ACHIEVEMENT_TYPE_ICONS: Record<AchievementType, string> = {
  award: "🏆",
  certificate: "📜",
  collaboration: "🤝",
  event: "🎤",
  media: "📺",
  podcast: "🎙️",
};
