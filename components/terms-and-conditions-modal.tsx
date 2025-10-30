"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { ScrollArea } from "@/components/ui/scroll-area"

interface TermsAndConditionsModalProps {
  isOpen: boolean
  onAccept: () => void
  onDecline: () => void
}

export function TermsAndConditionsModal({ isOpen, onAccept, onDecline }: TermsAndConditionsModalProps) {
  const [accepted, setAccepted] = useState(false)

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onDecline()}>
      <DialogContent className="max-w-4xl w-[95vw] max-h-[90vh] flex flex-col rounded-2xl shadow-2xl border-0">
        <DialogHeader className="border-b border-slate-200 px-6 py-6 bg-gradient-to-r from-primary/5 to-primary/10">
          <DialogTitle className="text-2xl font-bold text-slate-900">Terms and Conditions</DialogTitle>
        </DialogHeader>

        <ScrollArea className="flex-1 px-6 py-6">
          <div className="space-y-6 text-sm text-slate-700 pr-4">
            <section>
              <h3 className="font-semibold text-foreground mb-2">1. Acceptance of Terms</h3>
              <p>
                By creating an account and using UDAAN NEPAL's services, you agree to be bound by these Terms and
                Conditions. If you do not agree to these terms, please do not proceed with account creation.
              </p>
            </section>

            <section>
              <h3 className="font-semibold text-foreground mb-2">2. User Responsibilities</h3>
              <p>
                You are responsible for maintaining the confidentiality of your account credentials and for all
                activities that occur under your account. You agree to notify us immediately of any unauthorized use of
                your account.
              </p>
            </section>

            <section>
              <h3 className="font-semibold text-foreground mb-2">3. Data Privacy</h3>
              <p>
                We collect and process personal information in accordance with applicable data protection laws. Your
                data will be used solely for recruitment and employment purposes. We will not share your information
                with third parties without your consent, except as required by law.
              </p>
            </section>

            <section>
              <h3 className="font-semibold text-foreground mb-2">4. Acceptable Use</h3>
              <p>
                You agree not to use our platform for any illegal activities, harassment, or distribution of harmful
                content. You will not attempt to gain unauthorized access to our systems or interfere with their
                operation.
              </p>
            </section>

            <section>
              <h3 className="font-semibold text-foreground mb-2">5. Intellectual Property</h3>
              <p>
                All content, features, and functionality of UDAAN NEPAL are owned by us or our licensors and are
                protected by international copyright and trademark laws.
              </p>
            </section>

            <section>
              <h3 className="font-semibold text-foreground mb-2">6. Limitation of Liability</h3>
              <p>
                UDAAN NEPAL is provided on an "as-is" basis. We are not liable for any indirect, incidental, special,
                consequential, or punitive damages arising from your use of our platform.
              </p>
            </section>

            <section>
              <h3 className="font-semibold text-foreground mb-2">7. Termination</h3>
              <p>
                We reserve the right to terminate or suspend your account at any time for violation of these terms or
                for any other reason at our discretion.
              </p>
            </section>

            <section>
              <h3 className="font-semibold text-foreground mb-2">8. Changes to Terms</h3>
              <p>
                We may update these Terms and Conditions at any time. Your continued use of the platform constitutes
                acceptance of the updated terms.
              </p>
            </section>

            <section>
              <h3 className="font-semibold text-foreground mb-2">9. Contact Information</h3>
              <p>
                If you have any questions about these Terms and Conditions, please contact us at support@udaan-nepal.com
              </p>
            </section>
          </div>
        </ScrollArea>

        <div className="space-y-4 pt-4 border-t">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="accept-terms"
              checked={accepted}
              onCheckedChange={(checked) => setAccepted(checked as boolean)}
            />
            <Label htmlFor="accept-terms" className="text-sm font-medium cursor-pointer">
              I agree to the Terms and Conditions
            </Label>
          </div>

          <div className="flex gap-3 justify-end">
            <Button variant="outline" onClick={onDecline}>
              Decline
            </Button>
            <Button onClick={onAccept} disabled={!accepted}>
              Accept & Create Account
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
