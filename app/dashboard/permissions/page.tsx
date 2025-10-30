import { CreateAccountForm } from "@/components/create-account-form"

export default function PermissionsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">User Permissions</h1>
        <p className="text-muted-foreground mt-2">Manage user accounts and customize their access permissions</p>
      </div>

      <CreateAccountForm />
    </div>
  )
}
