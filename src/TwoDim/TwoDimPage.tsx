import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { measure } from "../measure";
import { Images } from "./Images";
import { PhotoCard } from "../photos";

export const TwoDimPage = ({ photoCards }: { photoCards: PhotoCard[] }) => {
  const { pathname } = useLocation();
  useEffect(() => {
    const name = pathname.split("/")[1].toLowerCase();
    const group = ["nyc", "travel", "infrared"].includes(name) ? name : "other";
    measure("gallery/" + group);
  }, [pathname]);
  return (
    <div className="h-full bg-gradient-to-br from-stone-200 to-stone-400">
      <Images photoCards={photoCards} />
    </div>
  );
};
