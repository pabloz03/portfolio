import Image from "next/image";

export const PHONE_SHELL =
  "relative overflow-hidden rounded-[12%/5.6%] bg-[#0c111f] ring-[5px] ring-[#1b2030] shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_2px_4px_rgba(8,12,28,0.25),0_30px_60px_-16px_rgba(8,12,28,0.55)]";

interface PhoneFrameProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

export function PhoneFrame({ src, alt, className = "", priority }: PhoneFrameProps) {
  return (
    <div className={`${PHONE_SHELL} ${className}`}>
      <Image src={src} alt={alt} width={780} height={1688} priority={priority} sizes="260px" className="w-full h-auto block" />
    </div>
  );
}
