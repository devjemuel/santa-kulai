import angelTransform1 from "@/assets/angel-transform-1.png";
import angelTransform2 from "@/assets/angel-transform-2.png";
import angelTransform3 from "@/assets/angel-transform-3.png";
import monsterTransform1 from "@/assets/monster-transform-1.png";
import monsterTransform2 from "@/assets/monster-transform-2.png";
import monsterTransform3 from "@/assets/monster-transform-3.png";

export interface Person {
  id: number;
  name: string;
  photo: string;
  transformedPhoto: string;
}

export const niceList: Person[] = [
  {
    id: 1,
    name: "Emma Joy",
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop&crop=face",
    transformedPhoto: angelTransform1,
  },
  {
    id: 2,
    name: "Oliver Bright",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
    transformedPhoto: angelTransform2,
  },
  {
    id: 3,
    name: "Sophie Grace",
    photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face",
    transformedPhoto: angelTransform3,
  },
];

export const naughtyList: Person[] = [
  {
    id: 4,
    name: "Max Mischief",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop&crop=face",
    transformedPhoto: monsterTransform1,
  },
  {
    id: 5,
    name: "Ivy Trouble",
    photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=300&fit=crop&crop=face",
    transformedPhoto: monsterTransform2,
  },
  {
    id: 6,
    name: "Jake Chaos",
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
    transformedPhoto: monsterTransform3,
  },
];
