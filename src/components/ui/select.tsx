import { theme } from "c:/Users/ASUS/OneDrive/ドキュメント/dummy/factory-dashboard/src/config/theme";

type Option = { label: string; value: string };

type Props = React.SelectHTMLAttributes<HTMLSelectElement> & {
  label?: string;
  options: Option[];
};

export function Select({ label, options, className = "", ...props }: Props) {
  return (
    <label className="grid gap-1 text-sm">
      {label && <span className="text-slate-600">{label}</span>}
      <select
        className={`h-10 rounded-xl px-3 ${theme.colors.input} ${className}`}
        {...props}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}
