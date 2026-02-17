type Tab = "providers" | "crew";

type Props = {
  active: Tab;
  onChange: (tab: Tab) => void;
};

export default function TabSwitcher({ active, onChange }: Props) {
  return (
    <div className="flex gap-2 border-b border-slate-200">
      <TabButton
        label="Trip Providers"
        active={active === "providers"}
        onClick={() => onChange("providers")}
      />
      <TabButton
        label="Crew Members"
        active={active === "crew"}
        onClick={() => onChange("crew")}
      />
    </div>
  );
}

function TabButton({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={[
        "px-4 py-2 text-sm font-black uppercase tracking-widest transition",
        active
          ? "border-b-2 border-emerald-600 text-emerald-600"
          : "text-slate-400 hover:text-slate-700",
      ].join(" ")}
    >
      {label}
    </button>
  );
}
