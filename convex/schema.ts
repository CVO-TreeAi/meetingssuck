import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  organizations: defineTable({
    name: v.string(),
    domain: v.string(),
    settings: v.object({
      defaultHourlyRate: v.optional(v.number()),
      currency: v.optional(v.string()),
      timezone: v.optional(v.string()),
    }),
    createdAt: v.number(),
  }).index("by_domain", ["domain"]),

  users: defineTable({
    clerkId: v.string(),
    email: v.string(),
    name: v.string(),
    organizationId: v.id("organizations"),
    role: v.string(),
    hourlyRate: v.number(),
    department: v.optional(v.string()),
    isActive: v.boolean(),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_clerk_id", ["clerkId"])
    .index("by_organization", ["organizationId"])
    .index("by_email", ["email"]),

  meetings: defineTable({
    title: v.string(),
    description: v.optional(v.string()),
    organizationId: v.id("organizations"),
    organizerId: v.id("users"),
    scheduledStart: v.number(),
    scheduledEnd: v.number(),
    actualStart: v.optional(v.number()),
    actualEnd: v.optional(v.number()),
    status: v.union(
      v.literal("scheduled"),
      v.literal("in-progress"),
      v.literal("completed"),
      v.literal("cancelled")
    ),
    meetingType: v.string(),
    totalCost: v.optional(v.number()),
    estimatedCost: v.number(),
    location: v.optional(v.string()),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_organization", ["organizationId"])
    .index("by_organizer", ["organizerId"])
    .index("by_status", ["status"])
    .index("by_scheduled_start", ["scheduledStart"]),

  meeting_attendees: defineTable({
    meetingId: v.id("meetings"),
    userId: v.id("users"),
    hourlyRate: v.number(),
    actualAttendance: v.optional(v.boolean()),
    joinedAt: v.optional(v.number()),
    leftAt: v.optional(v.number()),
    responseStatus: v.optional(
      v.union(
        v.literal("accepted"),
        v.literal("declined"),
        v.literal("tentative"),
        v.literal("pending")
      )
    ),
    createdAt: v.number(),
  })
    .index("by_meeting", ["meetingId"])
    .index("by_user", ["userId"])
    .index("by_meeting_user", ["meetingId", "userId"]),

  meeting_templates: defineTable({
    name: v.string(),
    organizationId: v.id("organizations"),
    defaultDuration: v.number(),
    meetingType: v.string(),
    defaultAttendees: v.array(v.id("users")),
    description: v.optional(v.string()),
    isActive: v.boolean(),
    createdBy: v.id("users"),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_organization", ["organizationId"])
    .index("by_meeting_type", ["meetingType"])
    .index("by_created_by", ["createdBy"]),

  meeting_notes: defineTable({
    meetingId: v.id("meetings"),
    content: v.string(),
    createdBy: v.id("users"),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_meeting", ["meetingId"])
    .index("by_created_by", ["createdBy"]),

  meeting_actions: defineTable({
    meetingId: v.id("meetings"),
    title: v.string(),
    description: v.optional(v.string()),
    assignedTo: v.optional(v.id("users")),
    dueDate: v.optional(v.number()),
    status: v.union(
      v.literal("pending"),
      v.literal("in-progress"),
      v.literal("completed"),
      v.literal("cancelled")
    ),
    createdBy: v.id("users"),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_meeting", ["meetingId"])
    .index("by_assigned_to", ["assignedTo"])
    .index("by_status", ["status"]),
});