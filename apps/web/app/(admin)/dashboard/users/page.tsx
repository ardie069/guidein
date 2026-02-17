"use client";

import { useState } from "react";
import UsersTable from "@/components/admin/users/UsersTable";
import UsersTableSkeleton from "@/components/admin/users/UsersTableSkeleton";
import UserSuspensionDialog from "@/components/admin/users/UserSuspensionDialog";
import UserRestorationDialog from "@/components/admin/users/UserRestorationDialog";
import UserDetailDialog from "@/components/admin/users/UserDetailDialog";

import type { User } from "@guidein/shared";
import { useUsers } from "@/lib/queries/users.query";
import { useSuspendUser, useUnsuspendUser } from "@/lib/queries/users.mutation";

export default function UsersPage() {
  const { data = [], isLoading } = useUsers();

  const [selected, setSelected] = useState<User | null>(null);
  const [suspending, setSuspending] = useState<User | null>(null);
  const [unsuspendTarget, setUnsuspendTarget] = useState<User | null>(null);

  const suspendMutation = useSuspendUser();
  const unsuspendMutation = useUnsuspendUser();

  const handleSuspend = (user: User, reason?: string) => {
    suspendMutation.mutate(
      { id: user.id, reason },
      {
        onSuccess: () => setSuspending(null),
      },
    );
  };

  const handleUnsuspend = () => {
    if (!unsuspendTarget) return;

    unsuspendMutation.mutate(unsuspendTarget.id, {
      onSuccess: () => setUnsuspendTarget(null),
    });
  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold text-gray-900">User Monitoring</h1>

      {isLoading ? (
        <UsersTableSkeleton />
      ) : data.length === 0 ? (
        <div className="rounded-[2rem] border-2 border-dashed border-slate-100 bg-white p-12 text-center">
          <p className="text-xs font-black text-slate-300 uppercase tracking-[0.3em]">
            No Users Found
          </p>
        </div>
      ) : (
        <UsersTable
          users={data}
          onView={(user) => setSelected(user)}
          onSuspend={(user) => setSuspending(user)}
          onUnsuspend={(user) => setUnsuspendTarget(user)}
        />
      )}

      {selected && (
        <UserDetailDialog user={selected} onClose={() => setSelected(null)} />
      )}

      {suspending && (
        <UserSuspensionDialog
          user={suspending}
          isLoading={suspendMutation.isPending}
          onCancel={() => !suspendMutation.isPending && setSuspending(null)}
          onConfirm={(reason) => handleSuspend(suspending, reason)}
        />
      )}

      {unsuspendTarget && (
        <UserRestorationDialog
          user={unsuspendTarget}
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
