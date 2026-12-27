export default function BrandMark({
  size = "md",
}: {
  size?: "sm" | "md" | "lg";
  showStatus?: boolean;
}) {
  const box =
    size === "lg"
      ? "brand-mark brand-mark-lg"
      : size === "sm"
        ? "brand-mark brand-mark-sm"
        : "brand-mark";

  return (
    <span className={box} aria-hidden="true">
      <img
        src="/images/md-shahed-avatar.png?v=4"
        alt=""
        width={64}
        height={64}
      />
    </span>
  );
}
