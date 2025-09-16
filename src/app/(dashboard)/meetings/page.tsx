"use client";

import { useState } from "react";
import { Calendar, Clock, DollarSign, Filter, Plus, Search, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Link from "next/link";
import { formatCurrency, formatDuration } from "@/lib/utils";

// Mock data - will be replaced with Convex queries
const mockMeetings = [
  {
    id: "1",
    title: "Weekly Standup",
    description: "Weekly team sync and updates",
    scheduledStart: new Date("2024-01-15T09:00:00"),
    scheduledEnd: new Date("2024-01-15T09:30:00"),
    status: "completed" as const,
    meetingType: "Standup",
    totalCost: 187.50,
    estimatedCost: 187.50,
    attendeeCount: 5,
    organizer: { name: "John Doe" },
  },
  {
    id: "2",
    title: "Product Planning Session",
    description: "Q1 product roadmap planning",
    scheduledStart: new Date("2024-01-15T14:00:00"),
    scheduledEnd: new Date("2024-01-15T16:00:00"),
    status: "scheduled" as const,
    meetingType: "Planning",
    estimatedCost: 720,
    attendeeCount: 6,
    organizer: { name: "Jane Smith" },
  },
  {
    id: "3",
    title: "Design Review",
    description: "Review of new UI designs",
    scheduledStart: new Date("2024-01-14T10:00:00"),
    scheduledEnd: new Date("2024-01-14T11:00:00"),
    status: "completed" as const,
    meetingType: "Review",
    totalCost: 315,
    estimatedCost: 300,
    attendeeCount: 4,
    organizer: { name: "Mike Johnson" },
  },
];

const statusColors = {
  scheduled: "bg-blue-100 text-blue-800",
  "in-progress": "bg-green-100 text-green-800",
  completed: "bg-gray-100 text-gray-800",
  cancelled: "bg-red-100 text-red-800",
};

export default function MeetingsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");

  const filteredMeetings = mockMeetings.filter((meeting) => {
    const matchesSearch = meeting.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         meeting.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || meeting.status === statusFilter;
    const matchesType = typeFilter === "all" || meeting.meetingType === typeFilter;

    return matchesSearch && matchesStatus && matchesType;
  });

  const upcomingMeetings = filteredMeetings.filter(
    (meeting) => meeting.scheduledStart > new Date()
  );
  const pastMeetings = filteredMeetings.filter(
    (meeting) => meeting.scheduledStart <= new Date()
  );

  const MeetingCard = ({ meeting }: { meeting: typeof mockMeetings[0] }) => (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 className="font-semibold text-lg mb-1">{meeting.title}</h3>
            <p className="text-gray-600 text-sm mb-2">{meeting.description}</p>
            <div className="flex items-center gap-4 text-sm text-gray-500">
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                {meeting.scheduledStart.toLocaleDateString()}
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {meeting.scheduledStart.toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit'
                })}
                {" - "}
                {meeting.scheduledEnd.toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </div>
              <div className="flex items-center gap-1">
                <Users className="h-4 w-4" />
                {meeting.attendeeCount} attendees
              </div>
            </div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <Badge className={statusColors[meeting.status]}>
              {meeting.status === "in-progress" ? "In Progress" :
               meeting.status.charAt(0).toUpperCase() + meeting.status.slice(1)}
            </Badge>
            <Badge variant="outline">{meeting.meetingType}</Badge>
          </div>
        </div>

        <div className="flex items-center justify-between pt-3 border-t">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 text-sm">
              <DollarSign className="h-4 w-4" />
              <span className="font-medium">
                {meeting.totalCost
                  ? formatCurrency(meeting.totalCost)
                  : `${formatCurrency(meeting.estimatedCost)} estimated`
                }
              </span>
            </div>
            <span className="text-sm text-gray-500">
              Organized by {meeting.organizer.name}
            </span>
          </div>
          <Button variant="outline" size="sm" asChild>
            <Link href={`/meetings/${meeting.id}`}>
              View Details
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Meetings</h1>
          <p className="text-gray-600">
            Manage and track costs for all your meetings
          </p>
        </div>
        <Button asChild>
          <Link href="/meetings/new">
            <Plus className="h-4 w-4 mr-2" />
            New Meeting
          </Link>
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search meetings..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="All Statuses" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="scheduled">Scheduled</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="All Types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="Standup">Standup</SelectItem>
                <SelectItem value="Planning">Planning</SelectItem>
                <SelectItem value="Review">Review</SelectItem>
                <SelectItem value="Retrospective">Retrospective</SelectItem>
                <SelectItem value="1:1">1:1</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Meetings List */}
      <Tabs defaultValue="upcoming" className="space-y-4">
        <TabsList>
          <TabsTrigger value="upcoming">
            Upcoming ({upcomingMeetings.length})
          </TabsTrigger>
          <TabsTrigger value="past">
            Past ({pastMeetings.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming" className="space-y-4">
          {upcomingMeetings.length > 0 ? (
            upcomingMeetings.map((meeting) => (
              <MeetingCard key={meeting.id} meeting={meeting} />
            ))
          ) : (
            <Card>
              <CardContent className="p-8 text-center">
                <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No upcoming meetings
                </h3>
                <p className="text-gray-600 mb-4">
                  Schedule your first meeting to start tracking costs.
                </p>
                <Button asChild>
                  <Link href="/meetings/new">
                    <Plus className="h-4 w-4 mr-2" />
                    Create Meeting
                  </Link>
                </Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="past" className="space-y-4">
          {pastMeetings.length > 0 ? (
            pastMeetings.map((meeting) => (
              <MeetingCard key={meeting.id} meeting={meeting} />
            ))
          ) : (
            <Card>
              <CardContent className="p-8 text-center">
                <Clock className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No past meetings
                </h3>
                <p className="text-gray-600">
                  Your completed meetings will appear here.
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}