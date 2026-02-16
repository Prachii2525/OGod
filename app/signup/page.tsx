"use client"

import { useState } from "react"
import Link from "next/link"
import { Chrome, Facebook, Apple } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    businessName: "",
    agreeToTerms: false,
  })
  const [isLoading, setIsLoading] = useState(false)

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSignup = async (userType: "traveler" | "operator") => {
    setIsLoading(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    console.log(`[v0] Signup attempt for ${userType}:`, formData)
    setIsLoading(false)
    // Redirect logic would go here
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-accent/5 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center space-x-2">
            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-2xl">O</span>
            </div>
            <span className="text-2xl font-bold text-foreground">OGOD</span>
          </Link>
          <p className="text-muted-foreground mt-2">Start your spiritual journey with us</p>
        </div>

        <Card className="bg-card/80 backdrop-blur border-border">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold text-foreground">Create Account</CardTitle>
            <CardDescription>Join thousands of pilgrims and operators</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="traveler" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="traveler">Traveler</TabsTrigger>
                <TabsTrigger value="operator">Tour Operator</TabsTrigger>
              </TabsList>

              <TabsContent value="traveler" className="space-y-4">
                <div className="space-y-4">
                  {/* Social Login Buttons */}
                  <Button variant="outline" className="w-full bg-transparent">
                    <Chrome className="mr-2 h-4 w-4" />
                    Continue with Google
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent">
                    <Facebook className="mr-2 h-4 w-4" />
                    Continue with Facebook
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent">
                    <Apple className="mr-2 h-4 w-4" />
                    Continue with Apple
                  </Button>
                  <div className="mt-6 relative">
                    <div className="absolute inset-0 flex items-center">
                      <span className="w-full border-t border-border" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                      <span className="bg-card px-2 text-muted-foreground">Or</span>
                    </div>
                  </div>
                  <div className="text-center text-sm text-muted-foreground">Email/Mobile signup coming in Phase 2</div>
                </div>
              </TabsContent>

              <TabsContent value="operator" className="space-y-4">
                <div className="space-y-4">
                  {/* Social Login Buttons */}
                  <Button variant="outline" className="w-full bg-transparent">
                    <Chrome className="mr-2 h-4 w-4" />
                    Continue with Google
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent">
                    <Facebook className="mr-2 h-4 w-4" />
                    Continue with Facebook
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent">
                    <Apple className="mr-2 h-4 w-4" />
                    Continue with Apple
                  </Button>
                  <div className="mt-6 relative">
                    <div className="absolute inset-0 flex items-center">
                      <span className="w-full border-t border-border" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                      <span className="bg-card px-2 text-muted-foreground">Or</span>
                    </div>
                  </div>
                  <div className="text-center text-sm text-muted-foreground">Email/Mobile signup coming in Phase 2</div>
                </div>
              </TabsContent>
            </Tabs>

            <div className="mt-6 text-center">
              <p className="text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link href="/login" className="text-primary hover:underline font-medium">
                  Sign in here
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
