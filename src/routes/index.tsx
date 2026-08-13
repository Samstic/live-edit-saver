import { createFileRoute } from "@tanstack/react-router";
import { LoveApp } from "@/components/LoveApp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Anniversary  Love Letter" },
      {
        name: "description",
        content:
          "A romantic anniversary letter with memories, promises and a place for her honest reply.",
      },
      { property: "og:title", content: "Anniversary  Love Letter" },
      {
        property: "og:description",
        content:
          "A romantic anniversary letter with memories, promises and a place for her honest reply.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LoveApp,
});
