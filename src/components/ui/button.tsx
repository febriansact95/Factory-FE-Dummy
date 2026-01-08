import { theme } from "c:/Users/ASUS/OneDrive/ドキュメント/dummy/factory-dashboard/src/config/theme";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "outline";
};

export function Button({ variant = "primary", className = "", ...props }: Props) {
  const base =
    "inline-flex items-center justify-center rounded-xl px-4 text-sm font-medium h-10 transition disabled:opacity-50 disabled:cursor-not-allowed";

  const styles =
    variant === "primary"
      ? theme.colors.primary
      : "bg-white border border-slate-200 hover:bg-slate-50 text-slate-900";

  return <button className={`${base} ${styles} ${className}`} {...props} />;
}
