import Image from "next/image";

type EvoLogoProps = {
  priority?: boolean;
  decorative?: boolean;
};

export function EvoLogo({ priority = false, decorative = false }: EvoLogoProps) {
  return (
    <Image
      src="/EVOlogo.png"
      width={2206}
      height={713}
      sizes={decorative ? "(max-width: 767px) 100vw, 850px" : "150px"}
      alt={decorative ? "" : "Evo Smart Technologies"}
      preload={priority}
    />
  );
}
