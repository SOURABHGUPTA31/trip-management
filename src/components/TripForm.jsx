import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"   // ⬅️ React Router
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { Label } from "./ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { Alert, AlertDescription } from "./ui/alert"
import { Calendar, MapPin, DollarSign, Save, ArrowLeft, CheckCircle } from "lucide-react"

// ✅ Validation schema
const tripSchema = z
  .object({
    destination: z.string().min(1, "Destination is required").max(100, "Destination must be less than 100 characters"),
    startDate: z.string().min(1, "Start date is required"),
    endDate: z.string().min(1, "End date is required"),
    price: z.number().min(0, "Price must be positive").max(999999, "Price must be less than $999,999"),
    status: z.enum(["PLANNED", "ONGOING", "COMPLETED"], {
      required_error: "Status is required",
    }),
  })
  .refine((data) => new Date(data.endDate) >= new Date(data.startDate), {
    message: "End date must be after start date",
    path: ["endDate"],
  })

export default function TripForm({ trip, onSubmit, isEditing = false }) {
  const navigate = useNavigate()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isValid },
  } = useForm({
    resolver: zodResolver(tripSchema),
    mode: "onChange",
    defaultValues: trip || {
      destination: "",
      startDate: "",
      endDate: "",
      price: 0,
      status: "PLANNED",
    },
  })

  const watchedStatus = watch("status")

  const onFormSubmit = async (data) => {
    setIsSubmitting(true)
    try {
      await onSubmit(data)
      setSubmitSuccess(true)

      // Redirect after success
      setTimeout(() => {
        navigate("/")
      }, 1500)
    } catch (error) {
      console.error("Error submitting form:", error)
      setIsSubmitting(false)
    }
  }

  if (submitSuccess) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <Card>
          <CardContent className="p-8 text-center">
            <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-4" />
            <h2 className="text-xl font-semibold mb-2">
              {isEditing ? "Trip Updated Successfully!" : "Trip Created Successfully!"}
            </h2>
            <p className="text-muted-foreground">Redirecting to dashboard...</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <div className="mb-6">
        <Link to="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Dashboard
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl flex items-center">
            <MapPin className="h-6 w-6 mr-2" />
            {isEditing ? "Edit Trip" : "Add New Trip"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-6">
            {/* Destination */}
            <div className="space-y-2">
              <Label htmlFor="destination">Destination *</Label>
              <Input
                id="destination"
                placeholder="e.g., Paris, Tokyo, New York"
                {...register("destination")}
                className={errors.destination ? "border-destructive" : ""}
              />
              {errors.destination && (
                <Alert variant="destructive">
                  <AlertDescription>{errors.destination.message}</AlertDescription>
                </Alert>
              )}
            </div>

            {/* Dates */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="startDate">Start Date *</Label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="startDate"
                    type="date"
                    {...register("startDate")}
                    className={`pl-10 ${errors.startDate ? "border-destructive" : ""}`}
                  />
                </div>
                {errors.startDate && (
                  <Alert variant="destructive">
                    <AlertDescription>{errors.startDate.message}</AlertDescription>
                  </Alert>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="endDate">End Date *</Label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="endDate"
                    type="date"
                    {...register("endDate")}
                    className={`pl-10 ${errors.endDate ? "border-destructive" : ""}`}
                  />
                </div>
                {errors.endDate && (
                  <Alert variant="destructive">
                    <AlertDescription>{errors.endDate.message}</AlertDescription>
                  </Alert>
                )}
              </div>
            </div>

            {/* Price */}
            <div className="space-y-2">
              <Label htmlFor="price">Price (USD) *</Label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="price"
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                  {...register("price", { valueAsNumber: true })}
                  className={`pl-10 ${errors.price ? "border-destructive" : ""}`}
                />
              </div>
              {errors.price && (
                <Alert variant="destructive">
                  <AlertDescription>{errors.price.message}</AlertDescription>
                </Alert>
              )}
            </div>

            {/* Status */}
            <div className="space-y-2">
              <Label htmlFor="status">Status *</Label>
              <Select
                value={watchedStatus}
                onValueChange={(value) => setValue("status", value)}
              >
                <SelectTrigger className={errors.status ? "border-destructive" : ""}>
                  <SelectValue placeholder="Select trip status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="PLANNED">Planned</SelectItem>
                  <SelectItem value="ONGOING">Ongoing</SelectItem>
                  <SelectItem value="COMPLETED">Completed</SelectItem>
                </SelectContent>
              </Select>
              {errors.status && (
                <Alert variant="destructive">
                  <AlertDescription>{errors.status.message}</AlertDescription>
                </Alert>
              )}
            </div>

            {/* Submit */}
            <div className="flex gap-4 pt-4">
              <Button type="submit" disabled={isSubmitting || !isValid} className="flex-1">
                <Save className="h-4 w-4 mr-2" />
                {isSubmitting ? "Saving..." : isEditing ? "Update Trip" : "Create Trip"}
              </Button>
              <Link to="/" className="flex-1">
                <Button type="button" variant="outline" className="w-full bg-transparent">
                  Cancel
                </Button>
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
