import { Code2 } from "lucide-react";

export default function BrandMark({
  size = "md",
  showStatus = false,
}: {
  size?: "sm" | "md" | "lg";
  showStatus?: boolean;
}) {
  const box =
    size === "lg"
      ? "h-12 w-12 rounded-[16px]"
      : size === "sm"
        ? "h-9 w-9 rounded-[12px]"
        : "h-10 w-10 rounded-[14px]";
  const icon = size === "lg" ? "h-6 w-6" : size === "sm" ? "h-4 w-4" : "h-[18px] w-[18px]";

  return (
    <span
      className={`relative inline-flex ${box} items-center justify-center bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 text-white shadow-[0_8px_18px_-10px_rgba(37,99,235,0.75)] ring-1 ring-white/50`}
      aria-hidden="true"
    >
      <Code2 className={icon} strokeWidth={2.2} />
      {showStatus && (
        <span
          className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500"
          title="Available for Projects"
        />
      )}
    </span>
  );
}
