import { prisma } from "@/lib/prisma";

import {
  ActivityActor,
  ActivityType,
} from "@/generated/prisma/client";

export async function createActivity(
  reportId: string,
  actor: ActivityActor,
  type: ActivityType,
  title: string,
  description?: string
) {
  return prisma.reportActivity.create({
    data: {
      reportId,
      actor,
      type,
      title,
      description,
    },
  });
}