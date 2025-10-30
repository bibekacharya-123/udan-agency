"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { Check, Eye, EyeOff, Bell, Shield } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

export function SettingsTabs() {
  const [showPassword, setShowPassword] = useState(false)
  const [activeTab, setActiveTab] = useState("agency")
  const [savedMessage, setSavedMessage] = useState("")

  const handleSave = (section: string) => {
    setSavedMessage(section)
    setTimeout(() => setSavedMessage(""), 3000)
  }

  return (
    <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
      <TabsList className="grid w-full grid-cols-3 gap-2 h-auto p-2">
        <TabsTrigger value="agency" className="text-xs sm:text-sm">
          Agency
        </TabsTrigger>
        <TabsTrigger value="notifications" className="text-xs sm:text-sm">
          Notifications
        </TabsTrigger>
        <TabsTrigger value="security" className="text-xs sm:text-sm">
          Security
        </TabsTrigger>
      </TabsList>

      {/* Agency Settings */}
      <TabsContent value="agency" className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Agency Information</CardTitle>
            <CardDescription>Update your agency details and branding</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="agency-name">Agency Name</Label>
              <Input id="agency-name" defaultValue="UDAAN NEPAL" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="agency-description">Agency Description</Label>
              <Textarea
                id="agency-description"
                placeholder="Describe your agency..."
                defaultValue="Leading manpower recruitment agency in Nepal"
                rows={4}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="agency-email">Contact Email</Label>
                <Input id="agency-email" type="email" defaultValue="contact@udaan.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="agency-phone">Phone Number</Label>
                <Input id="agency-phone" type="tel" defaultValue="+977 1 4123456" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="agency-website">Website</Label>
                <Input id="agency-website" type="url" placeholder="https://example.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="agency-address">Address</Label>
                <Input id="agency-address" defaultValue="Kathmandu, Nepal" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="agency-logo">Agency Logo</Label>
              <div className="border-2 border-dashed rounded-lg p-6 text-center cursor-pointer hover:bg-secondary transition">
                <p className="text-sm text-muted-foreground">Click to upload or drag and drop</p>
                <p className="text-xs text-muted-foreground mt-1">PNG, JPG up to 5MB</p>
              </div>
            </div>

            <Button onClick={() => handleSave("Agency Settings")} className="w-full">
              Save Changes
            </Button>
            {savedMessage === "Agency Settings" && (
              <Alert className="bg-green-50 border-green-200">
                <Check className="h-4 w-4 text-green-600" />
                <AlertDescription className="text-green-800">Agency settings updated!</AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>
      </TabsContent>

      {/* Notification Settings */}
      <TabsContent value="notifications" className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="w-5 h-5" />
              Notification Preferences
            </CardTitle>
            <CardDescription>Manage how you receive notifications</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <h3 className="font-semibold text-sm">Email Notifications</h3>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>New Applicants</Label>
                  <p className="text-sm text-muted-foreground">Get notified when new applicants apply</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Weekly Reports</Label>
                  <p className="text-sm text-muted-foreground">Receive weekly performance summaries</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Agent Activity</Label>
                  <p className="text-sm text-muted-foreground">Notifications about agent activities</p>
                </div>
                <Switch />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Job Expiring Soon</Label>
                  <p className="text-sm text-muted-foreground">Alert when job postings are about to expire</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Deployment Updates</Label>
                  <p className="text-sm text-muted-foreground">Updates on candidate deployments</p>
                </div>
                <Switch defaultChecked />
              </div>
            </div>

            <Button onClick={() => handleSave("Notification Settings")} className="w-full">
              Save Preferences
            </Button>
            {savedMessage === "Notification Settings" && (
              <Alert className="bg-green-50 border-green-200">
                <Check className="h-4 w-4 text-green-600" />
                <AlertDescription className="text-green-800">Notification preferences updated!</AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>
      </TabsContent>

      {/* Security Settings */}
      <TabsContent value="security" className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              Security Settings
            </CardTitle>
            <CardDescription>Manage your account security and privacy</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <h3 className="font-semibold text-sm">Change Password</h3>

              <div className="space-y-2">
                <Label htmlFor="current-password">Current Password</Label>
                <div className="relative">
                  <Input
                    id="current-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter current password"
                  />
                  <button
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="new-password">New Password</Label>
                <Input id="new-password" type="password" placeholder="Enter new password" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirm-password">Confirm Password</Label>
                <Input id="confirm-password" type="password" placeholder="Confirm new password" />
              </div>

              <Button className="w-full">Update Password</Button>
            </div>

            <div className="border-t pt-6 space-y-4">
              <h3 className="font-semibold text-sm">Two-Factor Authentication</h3>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Enable 2FA</Label>
                  <p className="text-sm text-muted-foreground">Add an extra layer of security to your account</p>
                </div>
                <Switch />
              </div>
            </div>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  )
}
