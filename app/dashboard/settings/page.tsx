import { PermissionGuard } from "@/components/permission-guard"
import { SettingsTabs } from "@/components/settings-tabs"

export default function SettingsPage() {
  return (
    <PermissionGuard resource="settings" action="view">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Settings</h1>
          <p className="text-muted-foreground mt-2">
            Manage your dashboard settings, agency information, and preferences
          </p>
        </div>

        <SettingsTabs />
      </div>
    </PermissionGuard>
  )
}
