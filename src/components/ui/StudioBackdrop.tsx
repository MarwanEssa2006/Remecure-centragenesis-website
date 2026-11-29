import { cn } from "@/lib/utils";

type BackdropVariant = "sky" | "interior" | "wall";

interface StudioBackdropProps {
  variant: BackdropVariant;
  className?: string;
}

/**
 * Painted architectural studio scenes (sky + stone arch, sunlit interior, shadowed
 * wall) that stand in for lifestyle photography until brand photos are supplied.
 * Purely decorative and GPU-cheap (gradients only).
 */
export function StudioBackdrop({ variant, className }: StudioBackdropProps) {
  return (
    <div
      className={cn("pointer-events-none absolute inset-0", className)}
      aria-hidden="true"
    >
      {variant === "sky" && <SkyScene />}
      {variant === "interior" && <InteriorScene />}
      {variant === "wall" && <WallScene />}
    </div>
  );
}

function SkyScene() {
  return (
    <>
      {/* Mediterranean sky */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#2f8fe6_0%,#5aaef0_32%,#a9d4f7_62%,#e6f1f8_82%,#f3ebe3_100%)]" />
      {/* Soft clouds */}
      <div className="absolute left-[46%] top-[12%] h-[9%] w-[22%] rounded-full bg-white/80 blur-[18px]" />
      <div className="absolute left-[60%] top-[30%] h-[7%] w-[16%] rounded-full bg-white/70 blur-[16px]" />
      <div className="absolute right-[4%] top-[10%] h-[8%] w-[14%] rounded-full bg-white/75 blur-[16px]" />
      <div className="absolute left-[30%] top-[44%] h-[5%] w-[12%] rounded-full bg-white/60 blur-[14px]" />
      {/* Sun glow */}
      <div className="absolute -right-[10%] -top-[16%] h-[60%] w-[46%] rounded-full bg-[radial-gradient(circle,rgba(255,250,232,0.85)_0%,rgba(255,250,232,0)_68%)]" />
      {/* Distant hills */}
      <div className="absolute inset-x-0 top-[62%] h-[10%] bg-[radial-gradient(120%_100%_at_70%_100%,#b9cdb2_0%,#c9d9c3_45%,transparent_70%)] opacity-80" />
      {/* Travertine arch (left) */}
      <div className="absolute left-[3%] top-[4%] h-[78%] w-[27%] rounded-t-[999px] bg-[linear-gradient(90deg,#e9d4c3_0%,#f6e7da_45%,#d9bfa9_100%)] shadow-[inset_-18px_0_40px_rgba(150,110,80,0.25)]">
        <div className="absolute inset-x-[20%] top-[10%] bottom-0 rounded-t-[999px] bg-[linear-gradient(180deg,#3d97e8_0%,#7dbdf2_55%,#cfe5f6_100%)]" />
      </div>
      {/* Stone pedestals */}
      <div className="absolute bottom-0 left-0 h-[30%] w-[36%] bg-[linear-gradient(180deg,#f3e6da_0%,#e3cdbb_100%)] shadow-[inset_0_10px_0_rgba(255,255,255,0.55)]" />
      <div className="absolute bottom-0 left-[30%] h-[20%] w-[40%] bg-[linear-gradient(180deg,#f7ece2_0%,#e7d3c2_100%)] shadow-[inset_0_8px_0_rgba(255,255,255,0.6)]" />
      <div className="absolute bottom-0 right-0 h-[38%] w-[34%] bg-[linear-gradient(180deg,#efe0d2_0%,#dcc3ae_100%)] shadow-[inset_0_10px_0_rgba(255,255,255,0.5)]" />
      <div className="absolute bottom-[38%] right-[6%] h-[3%] w-[22%] rounded-[2px] bg-[#e9d8c8]" />
    </>
  );
}

function InteriorScene() {
  return (
    <>
      <div className="absolute inset-0 bg-[linear-gradient(100deg,#efe2d6_0%,#f6ede4_38%,#fbf6f0_60%,#eaf2f8_100%)]" />
      {/* Large arched window on the right */}
      <div className="absolute right-[6%] top-[6%] h-[96%] w-[44%] rounded-t-[999px] bg-[linear-gradient(90deg,#e4d2c2_0%,#f4e8dd_100%)]">
        <div className="absolute inset-x-[9%] top-[6%] bottom-0 rounded-t-[999px] bg-[linear-gradient(180deg,#6fb5ef_0%,#a8d3f5_48%,#e9f3f9_100%)]">
          <div className="absolute left-[18%] top-[48%] h-[8%] w-[46%] rounded-full bg-white/80 blur-[14px]" />
        </div>
      </div>
      {/* Sun shaft */}
      <div className="absolute left-[24%] top-0 h-full w-[38%] -skew-x-[18deg] bg-[linear-gradient(180deg,rgba(255,252,240,0.65)_0%,rgba(255,252,240,0)_80%)]" />
      {/* Counter top */}
      <div className="absolute inset-x-0 bottom-0 h-[18%] bg-[linear-gradient(180deg,#f4ebe2_0%,#e6d6c6_100%)] shadow-[inset_0_8px_0_rgba(255,255,255,0.6)]" />
    </>
  );
}

function WallScene() {
  return (
    <>
      <div className="absolute inset-0 bg-[linear-gradient(135deg,#f7f7f5_0%,#eceeef_55%,#dfe3e7_100%)]" />
      {/* Diagonal architectural shadows */}
      <div className="absolute -left-[10%] top-[-20%] h-[140%] w-[34%] rotate-[24deg] bg-[linear-gradient(90deg,rgba(84,98,120,0.32),rgba(84,98,120,0.12))]" />
      <div className="absolute left-[30%] top-[-20%] h-[140%] w-[10%] rotate-[24deg] bg-[rgba(84,98,120,0.16)]" />
      <div className="absolute right-[8%] top-[-20%] h-[140%] w-[16%] rotate-[24deg] bg-[rgba(84,98,120,0.12)]" />
      <div className="absolute inset-x-0 bottom-0 h-[22%] bg-[linear-gradient(180deg,rgba(255,255,255,0)_0%,rgba(222,212,200,0.55)_100%)]" />
    </>
  );
}
