"use client"

import { useState } from "react"
import Navigation from "@/components/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function AdminSettings() {
  const [isAuthenticated, setIsAuthenticated] = useState(true)

  return (
    <div className="min-h-screen bg-background">
      <Navigation isAuthenticated={isAuthenticated} setIsAuthenticated={setIsAuthenticated} />

      <main className="pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4">
          {/* Back Button */}
          <Link href="/admin" className="flex items-center gap-2 text-green-600 hover:text-green-700 font-medium mb-8">
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>

          <h1 className="text-4xl font-bold text-foreground mb-12">Admin Settings</h1>

          <Tabs defaultValue="platform" className="mb-8">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="platform">Platform</TabsTrigger>
              <TabsTrigger value="fees">Fees & Pricing</TabsTrigger>
              <TabsTrigger value="verification">Verification</TabsTrigger>
              <TabsTrigger value="security">Security</TabsTrigger>
            </TabsList>

            {/* Platform Settings */}
            <TabsContent value="platform" className="space-y-6">
              <Card className="p-8">
                <h2 className="text-2xl font-bold text-foreground mb-6">Platform Configuration</h2>

                <div className="space-y-6">
                  <div>
                    <Label className="text-base font-semibold mb-3 block">Platform Name</Label>
                    <Input defaultValue="Nestly" className="py-3" />
                  </div>

                  <div>
                    <Label className="text-base font-semibold mb-3 block">Support Email</Label>
                    <Input defaultValue="support@nestly.com" type="email" className="py-3" />
                  </div>

                  <div>
                    <Label className="text-base font-semibold mb-3 block">Commission Rate (%)</Label>
                    <Input defaultValue="10" type="number" className="py-3" />
                  </div>

                  <div>
                    <Label className="text-base font-semibold mb-3 block">Escrow Fee (%)</Label>
                    <Input defaultValue="5" type="number" className="py-3" />
                  </div>

                  <Button className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700">
                    Save Changes
                  </Button>
                </div>
              </Card>
            </TabsContent>

            {/* Fees & Pricing */}
            <TabsContent value="fees" className="space-y-6">
              <Card className="p-8">
                <h2 className="text-2xl font-bold text-foreground mb-6">Fees & Pricing Configuration</h2>

                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label className="text-base font-semibold mb-3 block">Platform Commission (%)</Label>
                      <Input defaultValue="10" type="number" className="py-3" />
                    </div>

                    <div>
                      <Label className="text-base font-semibold mb-3 block">Escrow Fee (%)</Label>
                      <Input defaultValue="5" type="number" className="py-3" />
                    </div>

                    <div>
                      <Label className="text-base font-semibold mb-3 block">Minimum Booking Amount ($)</Label>
                      <Input defaultValue="25" type="number" className="py-3" />
                    </div>

                    <div>
                      <Label className="text-base font-semibold mb-3 block">Maximum Booking Amount ($)</Label>
                      <Input defaultValue="5000" type="number" className="py-3" />
                    </div>
                  </div>

                  <Button className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700">
                    Save Changes
                  </Button>
                </div>
              </Card>
            </TabsContent>

            {/* Verification Settings */}
            <TabsContent value="verification" className="space-y-6">
              <Card className="p-8">
                <h2 className="text-2xl font-bold text-foreground mb-6">Verification Requirements</h2>

                <div className="space-y-6">
                  <div>
                    <Label className="text-base font-semibold mb-3 block">Minimum Guide Rating for Verification</Label>
                    <Input defaultValue="4.5" type="number" step="0.1" className="py-3" />
                  </div>

                  <div>
                    <Label className="text-base font-semibold mb-3 block">
                      Minimum Completed Experiences for Verification
                    </Label>
                    <Input defaultValue="5" type="number" className="py-3" />
                  </div>

                  <div>
                    <Label className="text-base font-semibold mb-3 block">Verification Approval Timeout (days)</Label>
                    <Input defaultValue="7" type="number" className="py-3" />
                  </div>

                  <Button className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700">
                    Save Changes
                  </Button>
                </div>
              </Card>
            </TabsContent>

            {/* Security Settings */}
            <TabsContent value="security" className="space-y-6">
              <Card className="p-8">
                <h2 className="text-2xl font-bold text-foreground mb-6">Security Configuration</h2>

                <div className="space-y-6">
                  <div>
                    <Label className="text-base font-semibold mb-3 block">Session Timeout (minutes)</Label>
                    <Input defaultValue="30" type="number" className="py-3" />
                  </div>

                  <div>
                    <Label className="text-base font-semibold mb-3 block">Max Login Attempts</Label>
                    <Input defaultValue="5" type="number" className="py-3" />
                  </div>

                  <div>
                    <Label className="text-base font-semibold mb-3 block">Lockout Duration (minutes)</Label>
                    <Input defaultValue="15" type="number" className="py-3" />
                  </div>

                  <div>
                    <Label className="text-base font-semibold mb-3 block">Enable Two-Factor Authentication</Label>
                    <div className="flex items-center gap-4">
                      <input type="checkbox" defaultChecked className="w-4 h-4" />
                      <span className="text-muted-foreground">Require 2FA for admin accounts</span>
                    </div>
                  </div>

                  <Button className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700">
                    Save Changes
                  </Button>
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}
