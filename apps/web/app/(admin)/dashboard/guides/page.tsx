"use client";

import { useState } from "react";
import GuidesTable from "@/components/admin/guides/GuidesTable";
import GuidesTableSkeleton from "@/components/admin/guides/GuidesTableSkeleton";
import GuideSuspensionDialog from "@/components/admin/guides/GuideSuspensionDialog";
import GuideDetailDialog from "@/components/admin/guides/GuideDetailDialog";
import { useGuides } from "@/lib/queries/guides.query";
import type { Guide } from "@guidein/shared";
import {
  useSuspendGuide,
  useUnsuspendGuide,
} from "@/lib/queries/guides.mutation";
import GuideRestorationDialog from "@/components/admin/guides/GuideRestorationDialog";

export default function GuidesPage() {
  const { data = [], isLoading } = useGuides();
  const [selected, setSelected] = useState<Guide | null>(null);

  const [suspending, setSuspending] = useState<Guide | null>(null);
  const suspendMutation = useSuspendGuide();

  const [unsuspendTarget, setUnsuspendTarget] = useState<Guide | null>(null);
  const unsuspendMutation = useUnsuspendGuide();

  const handleSuspend = (guide: Guide, reason?: string) => {
    suspendMutation.mutate(
      { guideId: guide.id, reason },
      {
        onSuccess: () => {
          setSuspending(null);
        },
      },
    );
  };

  const handleUnsuspend = () => {
    if (!unsuspendTarget) return;
    unsuspendMutation.mutate(unsuspendTarget.id, {
      onSuccess: () => {
        setUnsuspendTarget(null);
      },
    });
  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold text-gray-900">Guides</h1>

      {isLoading ? (
        <GuidesTableSkeleton />
      ) : data.length === 0 ? (
        <div className="rounded-[2rem] border-2 border-dashed border-slate-100 bg-white p-12 text-center">
          <p className="text-xs font-black text-slate-300 uppercase tracking-[0.3em]">
            No Data Found in Basecamp
          </p>
        </div>
      ) : (
        <GuidesTable
          guides={data}
          onView={(guide) => setSelected(guide)}
          onSuspend={(guide) => setSuspending(guide)}
          onUnsuspend={(guide) => setUnsuspendTarget(guide)}
        />
      )}

      {selected && (
        <GuideDetailDialog guide={selected} onClose={() => setSelected(null)} />
      )}

      {suspending && (
        <GuideSuspensionDialog
          guide={suspending}
          isLoading={suspendMutation.isPending}
          onCancel={() => !suspendMutation.isPending && setSuspending(null)}
          onConfirm={(reason) => handleSuspend(suspending, reason)}
        />
      )}

      {unsuspendTarget && (
        <GuideRestorationDialog
          guide={unsuspendTarget}
          isLoading={unsuspendMutation.isPending}
          onClose={() =>
            !unsuspendMutation.isPending && setUnsuspendTarget(null)
          }
          onConfirm={handleUnsuspend}
        />
      )}
    </div>
  );
}
