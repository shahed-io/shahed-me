import { Code2 } from "lucide-react";

export default function BrandMark({
  size = "md",
  showStatus = false,
}: {
  size?: "sm" | "md" | "lg";
  showStatus?: boolean;
}) {
  const box =
    size === "lg" ? "h-12 w-12 rounded-2xl" : size === "sm" ? "h-9 w-9 rounded-xl" : "h-11 w-11 rounded-2xl";
  const icon = size === "lg" ? "h-6 w-6" : size === "sm" ? "h-4 w-4" : "h-5 w-5";

  return (
    <span
      className={`relative inline-flex ${box} items-center justify-center bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 text-white shadow-md shadow-blue-600/30 ring-1 ring-white/40`}
      aria-hidden="true"
    >
      <Code2 className={icon} strokeWidth={2.25} />
      {showStatus && (
        <span
          className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white bg-emerald-500"
          title="Available for Projects"
        />
      )}
    </span>
  );
}
