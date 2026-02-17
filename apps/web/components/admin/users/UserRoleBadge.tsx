export default function UserRoleBadge({ role }: { role: string }) {
    const colors: Record<string, string> = {
        admin: "bg-purple-50 text-purple-700 border-purple-100",
        guide: "bg-emerald-50 text-emerald-700 border-emerald-100",
        partner: "bg-blue-50 text-blue-700 border-blue-100",
        customer: "bg-slate-50 text-slate-600 border-slate-100",
    };

    return (
        <span className={`px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-widest border ${colors[role] || colors.customer}`}>
            {role}
        </span>
    )
}