import { NextResponse } from "next/server";
import { catalogProjects } from "@/data/catalog";
import { profile } from "@/data/profile";

export const dynamic = "force-static";

/** Machine-readable catalog. Built from data/projects.ts — do not hand-edit. */
export function GET() {
  return NextResponse.json({
    name: profile.name,
    role: profile.role,
    url: "https://tiredbooy.ir",
    email: profile.email,
    sameAs: [profile.github, profile.linkedin],
    projects: catalogProjects(),
  });
}
