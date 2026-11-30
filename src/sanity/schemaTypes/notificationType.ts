import { defineField, defineType } from "sanity";
import { colorField } from "./colorField";

export const notificationType = defineType({
  name: "notification",
  title: "Notification",
  type: "document",
  fieldsets: [
    {
      name: "colors",
      title: "Colours",
      options: { collapsible: true, collapsed: false },
    },
  ],
  fields: [
    defineField({ name: "title", type: "string" }),
    defineField({ name: "body", type: "string" }),
    defineField({ name: "internalCtaText", type: "string" }),
    defineField({ name: "internalCtaUrl", type: "string" }),
    defineField({
      name: "showOnFreeOnly",
      title: "Show on free only",
      type: "boolean",
      initialValue: false,
      description:
        "When on, the app shows this notification to free accounts only. Pro members already have access, so turn this on for offers that are free-tier only, such as the January Tempered Daily freebie. Off, or left unset, shows the notification to every account.",
    }),
    colorField("borderColor", "Border colour", "#2a3142"),
    colorField("bgColor", "Background colour", "#1a1f2b"),
    colorField("titleColor", "Title colour", "#ffffff"),
    colorField("descriptionColor", "Description colour", "#cbd5e1"),
    colorField("ctaColor", "CTA background colour", "#d4b96a"),
    colorField("ctaTextColor", "CTA text colour", "#1a1f2b"),
  ],
  preview: {
    select: {
      title: "title",
      showOnFreeOnly: "showOnFreeOnly",
    },
    prepare({
      title,
      showOnFreeOnly,
    }: {
      title?: string;
      showOnFreeOnly?: boolean;
    }) {
      return {
        title: title || "Untitled notification",
        subtitle: showOnFreeOnly ? "Free accounts only" : "All accounts",
      };
    },
  },
});
