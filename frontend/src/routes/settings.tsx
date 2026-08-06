import { createFileRoute } from "@tanstack/react-router";
import { Avatar, Pill, WorkspacePage } from "@/components/workspace-page";
import {
  Bell,
  Building2,
  KeyRound,
  Save,
  ShieldCheck,
  Trash2,
  UserPlus,
  Users,
} from "lucide-react";

export const Route = createFileRoute("/settings")({
  component: SettingsPage,
  head: () => ({
    meta: [
      { title: "Settings — Lara" },
      {
        name: "description",
        content: "Manage workspace policies, preferences, and access controls.",
      },
    ],
  }),
});

function Toggle({ on }: { on: boolean }) {
  return (
    <span
      className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition ${
        on ? "bg-primary" : "border border-border bg-secondary"
      }`}
    >
      <span
        className={`h-4 w-4 rounded-full bg-card shadow transition ${on ? "translate-x-4" : "translate-x-0.5"}`}
      />
    </span>
  );
}

const notifications = [
  { label: "Risk escalations", detail: "Instant alert when severity increases", on: true },
  { label: "Daily digest", detail: "Morning summary of portfolio activity", on: true },
  { label: "Meeting summaries", detail: "AI notes delivered after each meeting", on: true },
  { label: "Task assignments", detail: "Notify when work is assigned to you", on: false },
  { label: "Weekly reports", detail: "Published report notifications", on: false },
];

const members = [
  { name: "Mansur Javid", email: "mansur@lara.tech", role: "Admin", status: "Active" },
  { name: "Anagha P", email: "anagha@lara.tech", role: "Program Manager", status: "Active" },
  { name: "Jeenutha R", email: "jeenutha@lara.tech", role: "Delivery Lead", status: "Active" },
  { name: "Husen A", email: "husen@lara.tech", role: "Engineer", status: "Active" },
  { name: "Tryphena D", email: "tryphena@lara.tech", role: "Engineer", status: "Invited" },
];

function SettingsPage() {
  return (
    <WorkspacePage
      activeLabel="Settings"
      title="Settings"
      subtitle="Workspace controls for users, permissions, automations, and notifications."
      actions={
        <button className="flex items-center gap-2 rounded-lg bg-primary px-3.5 py-2 text-xs font-semibold text-primary-foreground transition hover:opacity-90">
          <Save className="h-3.5 w-3.5" /> Save Changes
        </button>
      }
    >
      <section className="mt-6 grid gap-4 xl:grid-cols-2">
        <article className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center gap-2">
            <Building2 className="h-4 w-4 text-muted-foreground" />
            <h2 className="text-sm font-semibold">Workspace Profile</h2>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-medium text-muted-foreground">Workspace name</span>
              <input
                defaultValue="Lara HQ"
                className="mt-1.5 h-9 w-full rounded-md border border-border bg-input/60 px-3 text-sm outline-none focus:border-primary"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-muted-foreground">Workspace URL</span>
              <input
                defaultValue="lara.tech/hq"
                className="mt-1.5 h-9 w-full rounded-md border border-border bg-input/60 px-3 text-sm outline-none focus:border-primary"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-muted-foreground">Default timezone</span>
              <input
                defaultValue="(UTC+04:00) Dubai"
                className="mt-1.5 h-9 w-full rounded-md border border-border bg-input/60 px-3 text-sm outline-none focus:border-primary"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-muted-foreground">Fiscal year start</span>
              <input
                defaultValue="January"
                className="mt-1.5 h-9 w-full rounded-md border border-border bg-input/60 px-3 text-sm outline-none focus:border-primary"
              />
            </label>
          </div>
        </article>

        <article className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center gap-2">
            <Bell className="h-4 w-4 text-muted-foreground" />
            <h2 className="text-sm font-semibold">Notifications</h2>
          </div>
          <ul className="mt-3 divide-y divide-border/60">
            {notifications.map((n) => (
              <li key={n.label} className="flex items-center justify-between gap-4 py-3">
                <div>
                  <p className="text-sm font-medium">{n.label}</p>
                  <p className="text-xs text-muted-foreground">{n.detail}</p>
                </div>
                <Toggle on={n.on} />
              </li>
            ))}
          </ul>
        </article>

        <article className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-muted-foreground" />
            <h2 className="text-sm font-semibold">Security & Access</h2>
          </div>
          <ul className="mt-3 space-y-3">
            <li className="flex items-center justify-between gap-4 rounded-lg border border-border p-3">
              <div className="flex items-start gap-3">
                <KeyRound className="mt-0.5 h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Two-factor authentication</p>
                  <p className="text-xs text-muted-foreground">Required for all workspace admins</p>
                </div>
              </div>
              <Toggle on={true} />
            </li>
            <li className="flex items-center justify-between gap-4 rounded-lg border border-border p-3">
              <div className="flex items-start gap-3">
                <Users className="mt-0.5 h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">SSO enforcement</p>
                  <p className="text-xs text-muted-foreground">
                    SAML via corporate identity provider
                  </p>
                </div>
              </div>
              <Toggle on={true} />
            </li>
            <li className="flex items-center justify-between gap-4 rounded-lg border border-border p-3">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Session timeout</p>
                  <p className="text-xs text-muted-foreground">
                    Auto sign-out after 8 hours of inactivity
                  </p>
                </div>
              </div>
              <Pill tone="neutral">8 hours</Pill>
            </li>
          </ul>

          <div className="mt-4 rounded-lg border border-dashed border-border p-3">
            <div className="flex items-center gap-2">
              <Trash2 className="h-4 w-4 text-muted-foreground" />
              <p className="text-sm font-medium">Danger zone</p>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              Transfer ownership or permanently delete this workspace and all associated data.
            </p>
            <button className="mt-3 rounded-md border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground transition hover:bg-secondary hover:text-foreground">
              Manage workspace deletion
            </button>
          </div>
        </article>

        <article className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-muted-foreground" />
              <h2 className="text-sm font-semibold">Members</h2>
              <Pill tone="neutral">64 total</Pill>
            </div>
            <button className="flex items-center gap-1.5 rounded-md border border-border px-2.5 py-1.5 text-xs font-medium text-muted-foreground transition hover:text-foreground">
              <UserPlus className="h-3.5 w-3.5" /> Invite
            </button>
          </div>
          <ul className="mt-3 divide-y divide-border/60">
            {members.map((m) => (
              <li key={m.email} className="flex items-center gap-3 py-3">
                <Avatar name={m.name} />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">{m.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{m.email}</p>
                </div>
                <span className="hidden text-xs text-muted-foreground sm:block">{m.role}</span>
                <Pill tone={m.status === "Active" ? "neutral" : "primary"}>{m.status}</Pill>
              </li>
            ))}
          </ul>
        </article>
      </section>
    </WorkspacePage>
  );
}
