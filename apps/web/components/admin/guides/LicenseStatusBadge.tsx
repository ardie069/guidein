import clsx from "clsx";

type LicenseStatus = "active" | "expired";

type Props = {
  validUntil: string;
};

function getLicenseStatus(validUntil: string) {
  const today = new Date();
  const expiry = new Date(validUntil);

  return expiry >= today ? "active" : "expired";
}

const STATUS_STYLE: Record<LicenseStatus, string> = {
  active: "bg-green-100 text-green-700",
  expired: "bg-red-100 text-red-700",
};

export default function LicenseStatusBadge({ validUntil }: Props) {
  const status = getLicenseStatus(validUntil);

  return (
    <span
      className={clsx(
        "inline-flex rounded-full px-2 py-0.5 text-xs font-medium capitalize",
        STATUS_STYLE[status]
      )}
    >
      {status}
    </span>
  );
}
