import { cn } from "@/lib/utils";

export function Stat({ value, label, className }: { value: string | number; label: string; className?: string }) {
  return (
    <div className="flex flex-col">
      <strong className={cn("font-display text-[44px] leading-[1.05] font-bold", className)}>{value}</strong>
      <span className="text-[15px]">{label}</span>
    </div>
  );
}
