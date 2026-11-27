import { createCn } from "cn/config";

export const cn = createCn({
  extend: {
    theme: {
      text: ["display", "h1", "cta", "h2", "title", "lead", "body", "small"],
      radius: ["media", "card", "button"],
      spacing: ["gutter", "section", "header"],
      container: ["site"],
    },
  },
});
