import Bg from "@/public/hero_bg.jpg";
import Image from "next/image";

export default function Hero() {
  return (
    <div className="flex w-full bg-blue-200">
      <div className="relative w-full h-[700px]">
        <Image src={Bg} alt="Background Image" fill className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-blue-400/50 to-blue-700/70 flex justify-center items-center">
          <div>
            <p className="text-white text-xl">
              From IT outsourcing development to IT business consulting
            </p>
            <h1 className="text-white text-8xl font-bold">TEAMPLATE</h1>
          </div>
        </div>
      </div>
    </div>
  );
}
