import { theme } from "c:/Users/ASUS/OneDrive/ドキュメント/dummy/factory-dashboard/src/config/theme";

type Props = {
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
};

export function Card({ title, subtitle, children, className = "" }: Props) {
  return (
    <div className={`rounded-2xl p-5 ${theme.colors.surface} ${className}`}>
      {title && (
        <div className="mb-4">
          <h2 className="text-base font-semibold">{title}</h2>
          {subtitle && <p className={`mt-1 text-sm ${theme.colors.mutedText}`}>{subtitle}</p>}
        </div>
      )}
      {children}
    </div>
  );
}
