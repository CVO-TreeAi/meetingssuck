"use client";

import { useState } from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon, Clock, DollarSign, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AttendeeSelector } from "./attendee-selector";
import { cn, formatCurrency, calculateMeetingCost } from "@/lib/utils";

interface MeetingFormData {
  title: string;
  description: string;
  date: Date | undefined;
  startTime: string;
  duration: number;
  meetingType: string;
  attendeeIds: string[];
}

interface User {
  id: string;
  name: string;
  email: string;
  department?: string;
  hourlyRate: number;
  role: string;
}

interface MeetingFormProps {
  users: User[];
  onSubmit: (data: MeetingFormData) => void;
  isLoading?: boolean;
}

const MEETING_TYPES = [
  "Standup",
  "Planning",
  "Review",
  "Retrospective",
  "1:1",
  "All Hands",
  "Workshop",
  "Training",
  "Interview",
  "Other",
];

const DURATION_OPTIONS = [
  { value: 15, label: "15 minutes" },
  { value: 30, label: "30 minutes" },
  { value: 45, label: "45 minutes" },
  { value: 60, label: "1 hour" },
  { value: 90, label: "1.5 hours" },
  { value: 120, label: "2 hours" },
  { value: 180, label: "3 hours" },
  { value: 240, label: "4 hours" },
];

export function MeetingForm({ users, onSubmit, isLoading = false }: MeetingFormProps) {
  const [formData, setFormData] = useState<MeetingFormData>({
    title: "",
    description: "",
    date: undefined,
    startTime: "",
    duration: 60,
    meetingType: "",
    attendeeIds: [],
  });

  const selectedUsers = users.filter((user) => formData.attendeeIds.includes(user.id));
  const estimatedCost = calculateMeetingCost(
    selectedUsers.map((user) => ({ hourlyRate: user.hourlyRate })),
    formData.duration
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const updateFormData = (updates: Partial<MeetingFormData>) => {
    setFormData((prev) => ({ ...prev, ...updates }));
  };

  const isFormValid = formData.title && formData.date && formData.startTime &&
                     formData.meetingType && formData.attendeeIds.length > 0;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Meeting Details */}
      <Card>
        <CardHeader>
          <CardTitle>Meeting Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="title">Meeting Title *</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => updateFormData({ title: e.target.value })}
              placeholder="Enter meeting title"
              required
            />
          </div>

          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => updateFormData({ description: e.target.value })}
              placeholder="Meeting agenda or description (optional)"
              rows={3}
            />
          </div>

          <div>
            <Label htmlFor="meetingType">Meeting Type *</Label>
            <Select
              value={formData.meetingType}
              onValueChange={(value) => updateFormData({ meetingType: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select meeting type" />
              </SelectTrigger>
              <SelectContent>
                {MEETING_TYPES.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Schedule */}
      <Card>
        <CardHeader>
          <CardTitle>Schedule</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Date *</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full justify-start text-left font-normal",
                    !formData.date && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {formData.date ? format(formData.date, "PPP") : "Pick a date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={formData.date}
                  onSelect={(date) => updateFormData({ date })}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="startTime">Start Time *</Label>
              <Input
                id="startTime"
                type="time"
                value={formData.startTime}
                onChange={(e) => updateFormData({ startTime: e.target.value })}
                required
              />
            </div>

            <div>
              <Label htmlFor="duration">Duration *</Label>
              <Select
                value={formData.duration.toString()}
                onValueChange={(value) => updateFormData({ duration: parseInt(value) })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {DURATION_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={option.value.toString()}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Attendees */}
      <Card>
        <CardHeader>
          <CardTitle>Attendees</CardTitle>
        </CardHeader>
        <CardContent>
          <AttendeeSelector
            users={users}
            selectedUserIds={formData.attendeeIds}
            onSelectionChange={(attendeeIds) => updateFormData({ attendeeIds })}
          />
        </CardContent>
      </Card>

      {/* Cost Estimation */}
      {selectedUsers.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="h-5 w-5" />
              Cost Estimation
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                <div>
                  <div className="flex items-center justify-center gap-1 text-gray-600 mb-1">
                    <Users className="h-4 w-4" />
                    <span className="text-sm">Attendees</span>
                  </div>
                  <div className="text-2xl font-bold">{selectedUsers.length}</div>
                </div>
                <div>
                  <div className="flex items-center justify-center gap-1 text-gray-600 mb-1">
                    <Clock className="h-4 w-4" />
                    <span className="text-sm">Duration</span>
                  </div>
                  <div className="text-2xl font-bold">
                    {Math.floor(formData.duration / 60)}h {formData.duration % 60}m
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-center gap-1 text-gray-600 mb-1">
                    <DollarSign className="h-4 w-4" />
                    <span className="text-sm">Total Cost</span>
                  </div>
                  <div className="text-2xl font-bold text-blue-600">
                    {formatCurrency(estimatedCost)}
                  </div>
                </div>
              </div>

              {estimatedCost > 500 && (
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg">
                  <div className="flex items-center gap-2 text-amber-800">
                    <span className="text-sm font-medium">💡 Cost Optimization Tip</span>
                  </div>
                  <p className="text-sm text-amber-700 mt-1">
                    This meeting has a high estimated cost. Consider reducing the duration
                    or number of attendees to optimize expenses.
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Submit */}
      <div className="flex gap-4">
        <Button
          type="submit"
          disabled={!isFormValid || isLoading}
          className="flex-1"
        >
          {isLoading ? "Creating Meeting..." : "Create Meeting"}
        </Button>
        <Button type="button" variant="outline">
          Save as Template
        </Button>
      </div>
    </form>
  );
}