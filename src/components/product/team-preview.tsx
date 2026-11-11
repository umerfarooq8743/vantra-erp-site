"use client";

import { useState, type FormEvent } from "react";
import { Lock, UserPlus } from "lucide-react";
import { demoMembers, permissionCatalog, roleNames, rolePermissions, type DemoMember, type RoleName } from "@/data/demo-data";
import { isValidEmail } from "@/lib/validation";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { TabPanel, Tabs } from "@/components/ui/tabs";
import { ProductWindow, PreviewNote, TableWrap, td, th } from "./product-window";

const ACTIONS = ["view", "create", "edit", "delete", "post", "void", "use", "export", "invite", "returnWithoutInvoice"];
const ACTION_LABEL: Record<string, string> = { returnWithoutInvoice: "return w/o inv." };
type View = "members" | "roles";
type Invite = { email: string; role: RoleName };

export function TeamPreview({ initial }: { initial?: string }) {
  const [view, setView] = useState<View>(initial === "roles" ? "roles" : "members");
  const [members, setMembers] = useState<DemoMember[]>(demoMembers);
  const [invites, setInvites] = useState<Invite[]>([]);
  const [inviteOpen, setInviteOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [inviteRole, setInviteRole] = useState<RoleName>("Cashier");
  const [error, setError] = useState<string | null>(null);
  const [role, setRole] = useState<RoleName>("Cashier");
  const [perms, setPerms] = useState<Record<RoleName, string[]>>(rolePermissions);

  const granted = new Set(perms[role]);
  const locked = role === "Owner";

  function toggle(module: string, action: string) {
    if (locked) return;
    const key = `${module}.${action}`;
    setPerms((current) => {
      const set = new Set(current[role]);
      if (set.has(key)) {
        set.delete(key);
        // Removing view removes the rest of the module, because any action implies view.
        if (action === "view") for (const k of [...set]) if (k.startsWith(`${module}.`)) set.delete(k);
      } else {
        set.add(key);
        if (permissionCatalog.find((m) => m.module === module)?.actions.includes("view")) set.add(`${module}.view`);
      }
      return { ...current, [role]: [...set] };
    });
  }

  function invite(event: FormEvent) {
    event.preventDefault();
    const value = email.trim().toLowerCase();
    if (!isValidEmail(value)) return setError("Enter a valid email address.");
    if (members.some((m) => m.email === value) || invites.some((i) => i.email === value)) return setError("This person is already a member or invited.");
    setInvites((current) => [...current, { email: value, role: inviteRole }]);
    setEmail("");
    setError(null);
    setInviteOpen(false);
  }

  const activeOwners = members.filter((m) => m.role === "Owner" && m.active).length;

  return (
    <ProductWindow title="Users & Roles" path={view === "members" ? "/app/admin/users" : "/app/admin/roles"} active="users">
      <Tabs
        idPrefix="team"
        label="Team views"
        value={view}
        onChange={setView}
        className="mb-3"
        items={[
          { id: "members", label: "Members", badge: String(members.length) },
          { id: "roles", label: "Roles & permissions" },
        ]}
      />
      <TabPanel idPrefix="team" activeId={view}>
        {view === "members" ? (
          <div>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs text-fg-3">Members see only what their role allows. A company always keeps one active owner.</p>
              <button
                type="button"
                onClick={() => setInviteOpen((v) => !v)}
                aria-expanded={inviteOpen}
                aria-controls="invite-form"
                className="inline-flex items-center gap-1.5 rounded-md bg-action px-3 py-1.5 text-xs font-semibold text-white hover:bg-action-hover"
              >
                <UserPlus aria-hidden className="size-3.5" /> Invite user
              </button>
            </div>
            {inviteOpen && (
              <form id="invite-form" onSubmit={invite} noValidate className="mb-3 grid gap-2 rounded-md border border-line bg-surface/60 p-3 sm:grid-cols-[1fr_auto_auto]">
                <label className="text-xs text-fg-2">
                  Email
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-invalid={error ? true : undefined}
                    aria-describedby={error ? "invite-error" : undefined}
                    placeholder="name@company.example"
                    className="mt-1 w-full rounded-md border border-line-strong bg-bg-deep/60 px-2.5 py-1.5 text-sm text-fg placeholder:text-fg-3 focus:border-primary focus:outline-none"
                  />
                </label>
                <label className="text-xs text-fg-2">
                  Role
                  <select value={inviteRole} onChange={(e) => setInviteRole(roleNames.find((r) => r === e.target.value) ?? "Cashier")} className="mt-1 w-full rounded-md border border-line-strong bg-surface px-2 py-1.5 text-sm text-fg">
                    {roleNames.filter((r) => r !== "Owner").map((r) => (
                      <option key={r}>{r}</option>
                    ))}
                  </select>
                </label>
                <button type="submit" className="self-end rounded-md bg-action px-3 py-1.5 text-sm font-semibold text-white hover:bg-action-hover">
                  Send invite
                </button>
                {error && (
                  <p id="invite-error" className="text-xs text-danger-text sm:col-span-3" role="alert">
                    {error}
                  </p>
                )}
              </form>
            )}
            <TableWrap label="Members">
              <table className="w-full">
                <thead className="bg-surface-2/70">
                  <tr>
                    <th className={th}>Member</th>
                    <th className={th}>Role</th>
                    <th className={th}>Status</th>
                    <th className={th}>Last sign-in</th>
                    <th className={th}>
                      <span className="sr-only">Actions</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {members.map((m) => {
                    const lastOwner = m.role === "Owner" && activeOwners <= 1;
                    return (
                      <tr key={m.id}>
                        <td className={td}>
                          <span className="block text-fg">{m.name}</span>
                          <span className="text-[0.65rem] text-fg-3">{m.email}</span>
                        </td>
                        <td className={td}>
                          <Badge tone={m.role === "Owner" ? "accent" : "primary"}>{m.role}</Badge>
                        </td>
                        <td className={td}>
                          <Badge tone={m.active ? "success" : "danger"} dot>
                            {m.active ? "Active" : "Inactive"}
                          </Badge>
                        </td>
                        <td className={td}>{m.lastSignIn}</td>
                        <td className={td}>
                          <button
                            type="button"
                            disabled={lastOwner}
                            title={lastOwner ? "The last active owner cannot be deactivated" : undefined}
                            onClick={() => setMembers((current) => current.map((x) => (x.id === m.id ? { ...x, active: !x.active } : x)))}
                            className="rounded-md border border-line-strong px-2 py-1 text-[0.7rem] text-fg-2 hover:text-fg disabled:opacity-40"
                          >
                            {m.active ? "Deactivate" : "Reactivate"}
                            {lastOwner && <span className="sr-only"> (not allowed: last active owner)</span>}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                  {invites.map((i) => (
                    <tr key={i.email} className="bg-warning-soft/30">
                      <td className={td}>
                        <span className="block text-fg">{i.email}</span>
                        <span className="text-[0.65rem] text-fg-3">Single-use link · expires in 72 h</span>
                      </td>
                      <td className={td}>
                        <Badge tone="primary">{i.role}</Badge>
                      </td>
                      <td className={td}>
                        <Badge tone="warning" dot>
                          Pending
                        </Badge>
                      </td>
                      <td className={td}>—</td>
                      <td className={td}>
                        <button type="button" onClick={() => setInvites((c) => c.filter((x) => x.email !== i.email))} className="rounded-md border border-line-strong px-2 py-1 text-[0.7rem] text-fg-2 hover:text-danger-text">
                          Revoke
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </TableWrap>
          </div>
        ) : (
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="text-xs text-fg-3">Role</span>
              {roleNames.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  aria-pressed={r === role}
                  className={cn("rounded-full border px-3 py-1 text-xs", r === role ? "border-primary bg-primary-soft text-primary-text" : "border-line-strong text-fg-2 hover:text-fg")}
                >
                  {r}
                </button>
              ))}
              {locked && (
                <span className="inline-flex items-center gap-1 text-xs text-fg-3">
                  <Lock aria-hidden className="size-3.5" /> Owner is locked and has every permission
                </span>
              )}
            </div>
            <TableWrap label={`Permission matrix for ${role}`}>
              <table className="w-full">
                <thead className="bg-surface-2/70">
                  <tr>
                    <th className={th}>Module</th>
                    {ACTIONS.map((a) => (
                      <th key={a} className={`${th} text-center`}>
                        {ACTION_LABEL[a] ?? a}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {permissionCatalog.map((m) => (
                    <tr key={m.module}>
                      <td className={`${td} type-num text-fg`}>{m.module}</td>
                      {ACTIONS.map((a) => (
                        <td key={a} className="px-2 py-1.5 text-center">
                          {m.actions.includes(a) ? (
                            <input
                              type="checkbox"
                              checked={granted.has(`${m.module}.${a}`)}
                              disabled={locked}
                              onChange={() => toggle(m.module, a)}
                              aria-label={`${role}: ${m.module}.${a}`}
                              className="size-3.5 cursor-pointer accent-primary disabled:cursor-not-allowed"
                            />
                          ) : (
                            <span aria-hidden className="text-fg-3/50">
                              ·
                            </span>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </TableWrap>
            <p className="mt-2 text-xs text-fg-3">
              <span className="type-num text-fg">{granted.size}</span> permissions granted. Granting any action also grants that module’s view. Module routes check these permissions on the server.
            </p>
          </div>
        )}
      </TabPanel>
      <PreviewNote>Preview only: invites and permission changes stay in your browser. Role defaults shown are an illustration of the documented built-in roles.</PreviewNote>
    </ProductWindow>
  );
}
