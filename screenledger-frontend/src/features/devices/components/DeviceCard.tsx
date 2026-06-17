import type { Device } from "../../../types/device";
import { formatDeviceType } from "../constants";
import { Button } from "../../../components/ui/Button";

interface DeviceCardProps {
  device: Device;
  onEdit: (device: Device) => void;
  onDelete: (device: Device) => void;
}

const badgeStyles: Record<Device["deviceType"], string> = {
  MOBILE: "border-cyan-200 bg-cyan-50 text-cyan-800",
  LAPTOP: "border-sky-200 bg-sky-50 text-sky-800",
  TABLET: "border-emerald-200 bg-emerald-50 text-emerald-800",
  DESKTOP: "border-violet-200 bg-violet-50 text-violet-800",
  OTHER: "border-slate-200 bg-slate-100 text-slate-700",
};

export function DeviceCard({ device, onEdit, onDelete }: DeviceCardProps) {
  return (
    <article className="rounded-[28px] border border-slate-200 bg-slate-50 p-5 transition hover:-translate-y-0.5 hover:bg-white">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-3">
          <span
            className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] ${badgeStyles[device.deviceType]}`}
          >
            {formatDeviceType(device.deviceType)}
          </span>
          <div>
            <h3 className="text-lg font-semibold text-slate-950">{device.deviceName}</h3>
            <p className="mt-1 text-sm text-slate-600">
              Updated {new Date(device.updatedAt).toLocaleString()}
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          <Button variant="ghost" onClick={() => onEdit(device)}>
            Edit
          </Button>
          <Button variant="secondary" onClick={() => onDelete(device)}>
            Delete
          </Button>
        </div>
      </div>
    </article>
  );
}

