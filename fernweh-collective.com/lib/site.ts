// Single source of truth for all Fernweh Collective site content.

export const CONTACT_EMAIL = "hello@passikmusic.com";
export const YOUTUBE_URL = "https://www.youtube.com/@fernweh.official";

// First episode with PASSIK. From here on the sets are trance and techno.
export const PASSIK_FROM = 20;

export interface NatureSet {
  ep: number;
  id: string; // youtube.com/watch?v=<id>
  location: string;
  country: string; // empty = hidden
  released: string; // YYYY-MM
  artists: string; // from the video title
  frame?: 1 | 2 | 3; // YouTube auto-still at 25/50/75 % used as cover (default 2); uploaded thumbnails carry title text
}

// Newest first. E7 (first Manaawa club show) is not a nature set and left out.
export const sets: NatureSet[] = [
  { ep: 21, id: "zjtqR-XEIKY", location: "Moiry Glacier", country: "Switzerland", released: "2026-12", artists: "KI/KI, Tiësto, Ueberrest", frame: 3 },
  { ep: 20, id: "f7a9NSrVmxE", location: "Furkapass", country: "Switzerland", released: "2026-11", artists: "PASSIK, KI/KI, Ely Oaks", frame: 3 },
  { ep: 19, id: "Ap5tnKWI4pI", location: "Stein Glacier", country: "Switzerland", released: "2026-07", artists: "Bunt, HotLap, Marten Lou" },
  { ep: 18, id: "I-ABfNPoVVo", location: "Lukmanier Stausee", country: "Switzerland", released: "2026-06", artists: "Marten Lou, Nu Aspect, HotLap" },
  { ep: 17, id: "wmlJbRAY1pU", location: "Hombergturm", country: "Switzerland", released: "2026-05", artists: "Emmit Fenn, Rivo" },
  { ep: 16, id: "1WjScDM6kLI", location: "Sihlsee", country: "Switzerland", released: "2026-04", artists: "Adriatique, WhoMadeWho, Aaron Hibell" },
  { ep: 15, id: "AjNiZbKd9ZY", location: "Schöllenenschlucht", country: "Switzerland", released: "2026-03", artists: "Vision V, Lynnic" },
  { ep: 14, id: "MCwwfDH-mWs", location: "Simplonpass", country: "Switzerland", released: "2026-02", artists: "Rivo, Lynnic, John Summit" },
  { ep: 13, id: "PAr75FgWojQ", location: "Rheinschlucht", country: "Switzerland", released: "2025-12", artists: "Lost Frequencies, Nohr" },
  { ep: 12, id: "IJ3-HVQJ-ys", location: "Alpine Platform", country: "Austria", released: "2025-11", artists: "Argy, Lost Frequencies", frame: 1 },
  { ep: 11, id: "fJVx37TdNzc", location: "Dolomites", country: "Italy", released: "2025-10", artists: "Black Coffee, Lost Frequencies, Rivo" },
  { ep: 10, id: "4F-XuCFw7OY", location: "Mountain Lake", country: "Switzerland", released: "2025-09", artists: "CamelPhat, Rivo, John Summit" },
  { ep: 9, id: "bh6pDL1rpxE", location: "Lake Zurich", country: "Switzerland", released: "2025-08", artists: "Paul Kalkbrenner, Rüfüs Du Sol" },
  { ep: 8, id: "zR6V3BuZiug", location: "Swiss Alps", country: "Switzerland", released: "2025-07", artists: "Aaron Hibell, Hozier, Maz" },
  { ep: 6, id: "37j4sTGcPFM", location: "Swiss Alps", country: "Switzerland", released: "2025-05", artists: "Aaron Hibell, Billie Eilish, The Weeknd" },
  { ep: 5, id: "-CYEXLt-XYM", location: "Manaawa Special", country: "Switzerland", released: "2025-04", artists: "Manaawa" },
  { ep: 4, id: "tRoTI6LBq7w", location: "Atlantic Ocean", country: "", released: "2025-03", artists: "Rüfüs Du Sol, Nora En Pure, Dom Dolla" },
  { ep: 3, id: "aLqnHWQD6J8", location: "Rigi", country: "Switzerland", released: "2025-02", artists: "KREAM, Pryda, Hans Zimmer" },
  { ep: 2, id: "LVeuBleTOvU", location: "Switzerland", country: "", released: "2025-01", artists: "Aaron Hibell, John Summit, Cassian" },
  { ep: 1, id: "anQK_i9TPlk", location: "Switzerland", country: "", released: "2024-12", artists: "The Blaze, Kaskade" },
];

export const about = [
  "Fernweh is a series of DJ sets filmed outdoors: on glaciers, mountain passes and lake shores, most of them in Switzerland.",
  "It began in December 2024 as a collaboration between Swiss DJ and producer Manaawa and HomeVisions Media, with deep house and melancholic dance music. Since episode 20, PASSIK plays the sets, and the sound has moved to trance and techno.",
];

export const people = [
  { name: "PASSIK", role: "Music, since episode 20", url: "https://passikmusic.com" },
  { name: "Manaawa", role: "Music, episodes 1 to 19", url: "https://www.instagram.com/manaawa.project/" },
  { name: "HomeVisions Media", role: "Film", url: "https://www.homevisions.ch" },
];
