import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const create = mutation({
  args: {
    title: v.string(),
    description: v.optional(v.string()),
    organizationId: v.id("organizations"),
    organizerId: v.id("users"),
    scheduledStart: v.number(),
    scheduledEnd: v.number(),
    meetingType: v.string(),
    estimatedCost: v.number(),
    location: v.optional(v.string()),
    attendees: v.array(v.object({
      userId: v.id("users"),
      hourlyRate: v.number(),
    })),
  },
  handler: async (ctx, { attendees, ...meetingData }) => {
    const meetingId = await ctx.db.insert("meetings", {
      ...meetingData,
      status: "scheduled" as const,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });

    for (const attendee of attendees) {
      await ctx.db.insert("meeting_attendees", {
        meetingId,
        userId: attendee.userId,
        hourlyRate: attendee.hourlyRate,
        responseStatus: "pending",
        createdAt: Date.now(),
      });
    }

    return meetingId;
  },
});

export const getByOrganization = query({
  args: {
    organizationId: v.id("organizations"),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, { organizationId, limit = 50 }) => {
    const meetings = await ctx.db
      .query("meetings")
      .withIndex("by_organization", (q) => q.eq("organizationId", organizationId))
      .order("desc")
      .take(limit);

    return Promise.all(
      meetings.map(async (meeting) => {
        const organizer = await ctx.db.get(meeting.organizerId);
        const attendees = await ctx.db
          .query("meeting_attendees")
          .withIndex("by_meeting", (q) => q.eq("meetingId", meeting._id))
          .collect();

        const attendeeDetails = await Promise.all(
          attendees.map(async (attendee) => {
            const user = await ctx.db.get(attendee.userId);
            return { ...attendee, user };
          })
        );

        return {
          ...meeting,
          organizer,
          attendees: attendeeDetails,
        };
      })
    );
  },
});

export const getById = query({
  args: { id: v.id("meetings") },
  handler: async (ctx, { id }) => {
    const meeting = await ctx.db.get(id);
    if (!meeting) return null;

    const organizer = await ctx.db.get(meeting.organizerId);
    const attendees = await ctx.db
      .query("meeting_attendees")
      .withIndex("by_meeting", (q) => q.eq("meetingId", id))
      .collect();

    const attendeeDetails = await Promise.all(
      attendees.map(async (attendee) => {
        const user = await ctx.db.get(attendee.userId);
        return { ...attendee, user };
      })
    );

    return {
      ...meeting,
      organizer,
      attendees: attendeeDetails,
    };
  },
});

export const startMeeting = mutation({
  args: { id: v.id("meetings") },
  handler: async (ctx, { id }) => {
    return await ctx.db.patch(id, {
      status: "in-progress",
      actualStart: Date.now(),
      updatedAt: Date.now(),
    });
  },
});

export const endMeeting = mutation({
  args: { id: v.id("meetings"), totalCost: v.number() },
  handler: async (ctx, { id, totalCost }) => {
    return await ctx.db.patch(id, {
      status: "completed",
      actualEnd: Date.now(),
      totalCost,
      updatedAt: Date.now(),
    });
  },
});

export const updateStatus = mutation({
  args: {
    id: v.id("meetings"),
    status: v.union(
      v.literal("scheduled"),
      v.literal("in-progress"),
      v.literal("completed"),
      v.literal("cancelled")
    ),
  },
  handler: async (ctx, { id, status }) => {
    return await ctx.db.patch(id, {
      status,
      updatedAt: Date.now(),
    });
  },
});

export const getUpcoming = query({
  args: {
    organizationId: v.id("organizations"),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, { organizationId, limit = 10 }) => {
    const now = Date.now();
    return await ctx.db
      .query("meetings")
      .withIndex("by_organization", (q) => q.eq("organizationId", organizationId))
      .filter((q) =>
        q.and(
          q.gte(q.field("scheduledStart"), now),
          q.eq(q.field("status"), "scheduled")
        )
      )
      .order("asc")
      .take(limit);
  },
});