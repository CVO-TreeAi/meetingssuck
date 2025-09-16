"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@clerk/nextjs";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MeetingForm } from "@/components/meeting/meeting-form";
import Link from "next/link";

// Mock data - will be replaced with Convex queries
const mockUsers = [
  {
    id: "1",
    name: "John Doe",
    email: "john@company.com",
    department: "Engineering",
    hourlyRate: 75,
    role: "Senior Developer",
  },
  {
    id: "2",
    name: "Jane Smith",
    email: "jane@company.com",
    department: "Product",
    hourlyRate: 85,
    role: "Product Manager",
  },
  {
    id: "3",
    name: "Mike Johnson",
    email: "mike@company.com",
    department: "Design",
    hourlyRate: 70,
    role: "UX Designer",
  },
  {
    id: "4",
    name: "Sarah Wilson",
    email: "sarah@company.com",
    department: "Engineering",
    hourlyRate: 80,
    role: "Tech Lead",
  },
  {
    id: "5",
    name: "David Brown",
    email: "david@company.com",
    department: "Marketing",
    hourlyRate: 60,
    role: "Marketing Manager",
  },
];

export default function NewMeetingPage() {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { user } = useUser();

  const handleSubmit = async (formData: any) => {
    setIsLoading(true);
    try {
      // TODO: Implement Convex mutation to create meeting
      console.log("Creating meeting:", formData);

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Redirect to meeting details or dashboard
      router.push("/meetings");
    } catch (error) {
      console.error("Error creating meeting:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-4 lg:p-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/meetings">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Meetings
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Create New Meeting</h1>
          <p className="text-gray-600">
            Set up a new meeting and track its cost in real-time
          </p>
        </div>
      </div>

      {/* Form */}
      <MeetingForm
        users={mockUsers}
        onSubmit={handleSubmit}
        isLoading={isLoading}
      />
    </div>
  );
}