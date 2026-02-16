"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight, Upload, Plus, Minus, DollarSign, Camera, CheckCircle, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface PackageFormData {
  // Basic Details
  title: string
  description: string
  category: string
  destination: string
  duration: string
  groupSize: { min: number; max: number }

  // Pricing
  pricing: {
    basePrice: number
    maxPrice: number
    currency: string
  }

  // Itinerary
  itinerary: Array<{
    day: number
    title: string
    description: string
    activities: string[]
  }>

  // Inclusions & Exclusions
  inclusions: string[]
  exclusions: string[]

  // Images
  images: string[]

  // Additional Info
  highlights: string[]
  terms: string
  cancellationPolicy: string

  // Operator Info
  contactPerson: string
  phone: string
  email: string
  businessName: string
}

const initialFormData: PackageFormData = {
  title: "",
  description: "",
  category: "",
  destination: "",
  duration: "",
  groupSize: { min: 1, max: 50 },
  pricing: {
    basePrice: 0,
    maxPrice: 0,
    currency: "INR",
  },
  itinerary: [{ day: 1, title: "", description: "", activities: [] }],
  inclusions: [""],
  exclusions: [""],
  images: [],
  highlights: [""],
  terms: "",
  cancellationPolicy: "",
  contactPerson: "",
  phone: "",
  email: "",
  businessName: "",
}

export default function PostPackagePage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState<PackageFormData>(initialFormData)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const totalSteps = 5

  const updateFormData = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const updateNestedFormData = (field: string, subField: string, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: { ...prev[field as keyof PackageFormData], [subField]: value },
    }))
  }

  const addItineraryDay = () => {
    setFormData((prev) => ({
      ...prev,
      itinerary: [
        ...prev.itinerary,
        {
          day: prev.itinerary.length + 1,
          title: "",
          description: "",
          activities: [],
        },
      ],
    }))
  }

  const removeItineraryDay = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      itinerary: prev.itinerary.filter((_, i) => i !== index).map((item, i) => ({ ...item, day: i + 1 })),
    }))
  }

  const updateItinerary = (index: number, field: string, value: any) => {
    setFormData((prev) => ({
      ...prev,
      itinerary: prev.itinerary.map((item, i) => (i === index ? { ...item, [field]: value } : item)),
    }))
  }

  const addListItem = (field: "inclusions" | "exclusions" | "highlights") => {
    setFormData((prev) => ({
      ...prev,
      [field]: [...prev[field], ""],
    }))
  }

  const removeListItem = (field: "inclusions" | "exclusions" | "highlights", index: number) => {
    setFormData((prev) => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index),
    }))
  }

  const updateListItem = (field: "inclusions" | "exclusions" | "highlights", index: number, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: prev[field].map((item, i) => (i === index ? value : item)),
    }))
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))
    console.log("[v0] Package submission:", formData)
    setIsSubmitting(false)
    // Redirect to success page or dashboard
  }

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Basic Package Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="text-sm font-medium text-foreground mb-2 block">Package Title</label>
                  <Input
                    placeholder="e.g., Kedarnath Yatra Bus Tour"
                    value={formData.title}
                    onChange={(e) => updateFormData("title", e.target.value)}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Category</label>
                  <Select value={formData.category} onValueChange={(value) => updateFormData("category", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="char-dham">Char Dham Yatra</SelectItem>
                      <SelectItem value="south-india">South India Temples</SelectItem>
                      <SelectItem value="north-india">North India Pilgrimage</SelectItem>
                      <SelectItem value="west-india">West India Sacred Sites</SelectItem>
                      <SelectItem value="east-india">East India Temples</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Destination</label>
                  <Input
                    placeholder="e.g., Kedarnath, Uttarakhand"
                    value={formData.destination}
                    onChange={(e) => updateFormData("destination", e.target.value)}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Duration</label>
                  <Input
                    placeholder="e.g., 5 Days / 4 Nights"
                    value={formData.duration}
                    onChange={(e) => updateFormData("duration", e.target.value)}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Group Size</label>
                  <div className="flex space-x-2">
                    <Input
                      type="number"
                      placeholder="Min"
                      value={formData.groupSize.min}
                      onChange={(e) => updateNestedFormData("groupSize", "min", Number.parseInt(e.target.value))}
                    />
                    <Input
                      type="number"
                      placeholder="Max"
                      value={formData.groupSize.max}
                      onChange={(e) => updateNestedFormData("groupSize", "max", Number.parseInt(e.target.value))}
                    />
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label className="text-sm font-medium text-foreground mb-2 block">Package Description</label>
                  <Textarea
                    placeholder="Describe your package in detail..."
                    rows={4}
                    value={formData.description}
                    onChange={(e) => updateFormData("description", e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Pricing Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Base Price (per person)</label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                    <Input
                      type="number"
                      placeholder="12000"
                      className="pl-10"
                      value={formData.pricing.basePrice}
                      onChange={(e) => updateNestedFormData("pricing", "basePrice", Number.parseInt(e.target.value))}
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Maximum Price (per person)</label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                    <Input
                      type="number"
                      placeholder="18000"
                      className="pl-10"
                      value={formData.pricing.maxPrice}
                      onChange={(e) => updateNestedFormData("pricing", "maxPrice", Number.parseInt(e.target.value))}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Package Highlights</h3>
              <div className="space-y-3">
                {formData.highlights.map((highlight, index) => (
                  <div key={index} className="flex space-x-2">
                    <Input
                      placeholder="e.g., Comfortable AC Bus Transportation"
                      value={highlight}
                      onChange={(e) => updateListItem("highlights", index, e.target.value)}
                      className="flex-1"
                    />
                    {formData.highlights.length > 1 && (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => removeListItem("highlights", index)}
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                ))}
                <Button type="button" variant="outline" onClick={() => addListItem("highlights")} className="w-full">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Highlight
                </Button>
              </div>
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Day-wise Itinerary</h3>
              <div className="space-y-4">
                {formData.itinerary.map((day, index) => (
                  <Card key={index} className="bg-card border-border">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">Day {day.day}</CardTitle>
                        {formData.itinerary.length > 1 && (
                          <Button type="button" variant="outline" size="sm" onClick={() => removeItineraryDay(index)}>
                            <Minus className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div>
                        <label className="text-sm font-medium text-foreground mb-1 block">Day Title</label>
                        <Input
                          placeholder="e.g., Delhi to Haridwar"
                          value={day.title}
                          onChange={(e) => updateItinerary(index, "title", e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-foreground mb-1 block">Description</label>
                        <Textarea
                          placeholder="Describe the day's activities..."
                          rows={3}
                          value={day.description}
                          onChange={(e) => updateItinerary(index, "description", e.target.value)}
                        />
                      </div>
                    </CardContent>
                  </Card>
                ))}
                <Button type="button" variant="outline" onClick={addItineraryDay} className="w-full bg-transparent">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Day
                </Button>
              </div>
            </div>
          </div>
        )

      case 4:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-4">Inclusions</h3>
                <div className="space-y-3">
                  {formData.inclusions.map((inclusion, index) => (
                    <div key={index} className="flex space-x-2">
                      <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <Input
                        placeholder="e.g., AC Bus Transportation"
                        value={inclusion}
                        onChange={(e) => updateListItem("inclusions", index, e.target.value)}
                        className="flex-1"
                      />
                      {formData.inclusions.length > 1 && (
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => removeListItem("inclusions", index)}
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  ))}
                  <Button type="button" variant="outline" onClick={() => addListItem("inclusions")} className="w-full">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Inclusion
                  </Button>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-foreground mb-4">Exclusions</h3>
                <div className="space-y-3">
                  {formData.exclusions.map((exclusion, index) => (
                    <div key={index} className="flex space-x-2">
                      <AlertCircle className="h-5 w-5 text-red-500 mt-0.5 flex-shrink-0" />
                      <Input
                        placeholder="e.g., Personal Expenses"
                        value={exclusion}
                        onChange={(e) => updateListItem("exclusions", index, e.target.value)}
                        className="flex-1"
                      />
                      {formData.exclusions.length > 1 && (
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => removeListItem("exclusions", index)}
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  ))}
                  <Button type="button" variant="outline" onClick={() => addListItem("exclusions")} className="w-full">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Exclusion
                  </Button>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Package Images</h3>
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                <Camera className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h4 className="text-lg font-medium text-foreground mb-2">Upload Package Images</h4>
                <p className="text-muted-foreground mb-4">
                  Add high-quality images of destinations, accommodations, and activities
                </p>
                <Button variant="outline">
                  <Upload className="h-4 w-4 mr-2" />
                  Choose Images
                </Button>
              </div>
            </div>
          </div>
        )

      case 5:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Contact Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Business Name</label>
                  <Input
                    placeholder="e.g., Himalayan Tours"
                    value={formData.businessName}
                    onChange={(e) => updateFormData("businessName", e.target.value)}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Contact Person</label>
                  <Input
                    placeholder="e.g., Rajesh Kumar"
                    value={formData.contactPerson}
                    onChange={(e) => updateFormData("contactPerson", e.target.value)}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Phone Number</label>
                  <Input
                    placeholder="e.g., +91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => updateFormData("phone", e.target.value)}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Email Address</label>
                  <Input
                    type="email"
                    placeholder="e.g., info@himalayantours.com"
                    value={formData.email}
                    onChange={(e) => updateFormData("email", e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Terms & Policies</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Terms & Conditions</label>
                  <Textarea
                    placeholder="Enter your terms and conditions..."
                    rows={4}
                    value={formData.terms}
                    onChange={(e) => updateFormData("terms", e.target.value)}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Cancellation Policy</label>
                  <Textarea
                    placeholder="Enter your cancellation policy..."
                    rows={3}
                    value={formData.cancellationPolicy}
                    onChange={(e) => updateFormData("cancellationPolicy", e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="bg-card/50 border border-border rounded-lg p-4">
              <h4 className="font-semibold text-foreground mb-2">Package Preview</h4>
              <div className="text-sm text-muted-foreground space-y-1">
                <p>
                  <strong>Title:</strong> {formData.title || "Not specified"}
                </p>
                <p>
                  <strong>Destination:</strong> {formData.destination || "Not specified"}
                </p>
                <p>
                  <strong>Duration:</strong> {formData.duration || "Not specified"}
                </p>
                <p>
                  <strong>Price Range:</strong> ₹{formData.pricing.basePrice.toLocaleString()} - ₹
                  {formData.pricing.maxPrice.toLocaleString()}
                </p>
                <p>
                  <strong>Category:</strong> {formData.category || "Not specified"}
                </p>
              </div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">O</span>
              </div>
              <span className="text-xl font-bold text-foreground">OGOD</span>
            </Link>

            <div className="flex items-center space-x-4">
              <Button variant="outline" className="bg-transparent">
                Save Draft
              </Button>
              <Link href="/dashboard">
                <Button variant="outline" className="bg-transparent">
                  Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-3xl font-bold text-foreground">Post New Package</h1>
            <div className="text-sm text-muted-foreground">
              Step {currentStep} of {totalSteps}
            </div>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${(currentStep / totalSteps) * 100}%` }}
            />
          </div>
          <div className="flex justify-between mt-2 text-xs text-muted-foreground">
            <span>Basic Info</span>
            <span>Pricing</span>
            <span>Itinerary</span>
            <span>Details</span>
            <span>Review</span>
          </div>
        </div>

        {/* Form Content */}
        <Card className="bg-card border-border">
          <CardContent className="p-8">{renderStepContent()}</CardContent>
        </Card>

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8">
          <Button variant="outline" onClick={prevStep} disabled={currentStep === 1} className="bg-transparent">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Previous
          </Button>

          {currentStep === totalSteps ? (
            <Button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              {isSubmitting ? "Publishing..." : "Publish Package"}
              <CheckCircle className="h-4 w-4 ml-2" />
            </Button>
          ) : (
            <Button onClick={nextStep} className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Next
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
