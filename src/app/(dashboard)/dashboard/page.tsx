"use client";

import { useUser } from "@clerk/nextjs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Calendar,
  Clock,
  DollarSign,
  TrendingUp,
  Users,
  Plus,
} from "lucide-react";
import Link from "next/link";
import { formatCurrency, formatDuration } from "@/lib/utils";

export default function DashboardPage() {
  const { user } = useUser();

  // Mock data for now - will be replaced with Convex queries
  const todaysMeetings = [
    {
      id: "1",
      title: "Weekly Standup",
      time: "9:00 AM",
      duration: 30,
      attendees: 5,
      estimatedCost: 125,
      status: "scheduled" as const,
    },
    {
      id: "2",
      title: "Product Review",
      time: "2:00 PM",
      duration: 60,
      attendees: 8,
      estimatedCost: 480,
      status: "scheduled" as const,
    },
  ];

  const weeklyStats = {
    totalCost: 2450,
    totalMeetings: 12,
    averageDuration: 45,
    costTrend: 12,
  };

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Welcome Section */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome back, {user?.firstName || "there"}!
        </h1>
        <p className="text-gray-600">
          Here's your meeting cost overview for today.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">This Week's Cost</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(weeklyStats.totalCost)}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+{weeklyStats.costTrend}%</span> from last week
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Meetings</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{weeklyStats.totalMeetings}</div>
            <p className="text-xs text-muted-foreground">
              This week
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Duration</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatDuration(weeklyStats.averageDuration)}</div>
            <p className="text-xs text-muted-foreground">
              Per meeting
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Efficiency</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">85%</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+5%</span> improvement
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Today's Meetings */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Today's Meetings</CardTitle>
          <Button asChild size="sm">
            <Link href="/meetings/new">
              <Plus className="h-4 w-4 mr-2" />
              New Meeting
            </Link>
          </Button>
        </CardHeader>
        <CardContent>
          {todaysMeetings.length > 0 ? (
            <div className="space-y-4">
              {todaysMeetings.map((meeting) => (
                <div
                  key={meeting.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <h3 className="font-medium">{meeting.title}</h3>
                      <Badge variant="outline">
                        {meeting.status === "scheduled" ? "Scheduled" : meeting.status}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {meeting.time} ({formatDuration(meeting.duration)})
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        {meeting.attendees} attendees
                      </div>
                      <div className="flex items-center gap-1">
                        <DollarSign className="h-4 w-4" />
                        {formatCurrency(meeting.estimatedCost)} estimated
                      </div>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" asChild>
                    <Link href={`/meetings/${meeting.id}`}>
                      View
                    </Link>
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No meetings scheduled for today
              </h3>
              <p className="text-gray-600 mb-4">
                Start by creating your first meeting to track costs.
              </p>
              <Button asChild>
                <Link href="/meetings/new">
                  <Plus className="h-4 w-4 mr-2" />
                  Schedule Meeting
                </Link>
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="cursor-pointer hover:shadow-md transition-shadow" asChild>
          <Link href="/meetings/new">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5 text-blue-600" />
                Quick Meeting
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                Start a new meeting and begin tracking costs immediately.
              </p>
            </CardContent>
          </Link>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow" asChild>
          <Link href="/analytics">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-green-600" />
                View Analytics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                Analyze your meeting costs and efficiency trends.
              </p>
            </CardContent>
          </Link>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow" asChild>
          <Link href="/team">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-purple-600" />
                Manage Team
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                Add team members and set their hourly rates.
              </p>
            </CardContent>
          </Link>
        </Card>
      </div>
    </div>
  );
}