import { defineConfig } from "tinacms";

// Your hosting provider likely exposes this as an environment variable
const branch =
  process.env.GITHUB_BRANCH ||
  process.env.VERCEL_GIT_COMMIT_REF ||
  process.env.HEAD ||
  "main";

export default defineConfig({
  branch,

  // Get this from tina.io
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID,
  // Get this from tina.io
  token: process.env.TINA_TOKEN,

  build: {
    outputFolder: "admin",
    publicFolder: "public",
  },
  media: {
    tina: {
      mediaRoot: "",
      publicFolder: "public",
    },
  },
  // See docs on content modeling for more info on how to setup new content models: https://tina.io/docs/schema/
  schema: {
    collections: [
      {
        name: "blog",
        label: "Blog Posts",
        path: "src/data/blog",
        format: "md",
        ui: {
          filename: {
            // if disabled, the editor can not edit the filename
            readonly: false,
            // Generate clean filename from title
            slugify: values => {
              return (
                values?.title
                  ?.toLowerCase()
                  .replace(/[^a-z0-9]+/g, "-")
                  .replace(/(^-|-$)/g, "") || "untitled"
              );
            },
          },
        },
        defaultItem: () => {
          return {
            author: "Sat Naing",
            tags: ["others"],
            pubDatetime: new Date().toISOString(),
            draft: false,
            featured: false,
          };
        },
        fields: [
          {
            type: "string",
            name: "title",
            label: "Title",
            isTitle: true,
            required: true,
          },
          {
            type: "string",
            name: "author",
            label: "Author",
            required: true,
          },
          {
            type: "datetime",
            name: "pubDatetime",
            label: "Publish Date",
            required: true,
            ui: {
              timeFormat: "HH:mm",
              dateFormat: "YYYY-MM-DD",
            },
          },
          {
            type: "datetime",
            name: "modDatetime",
            label: "Modified Date",
            required: false,
            ui: {
              timeFormat: "HH:mm",
              dateFormat: "YYYY-MM-DD",
            },
          },
          {
            type: "string",
            name: "slug",
            label: "Slug (optional)",
            description: "Override the default slug generated from filename",
            required: false,
          },
          {
            type: "boolean",
            name: "featured",
            label: "Featured Post",
            description: "Display this post in featured section of home page",
            required: false,
          },
          {
            type: "boolean",
            name: "draft",
            label: "Draft",
            description: "Mark this post as unpublished",
            required: false,
          },
          {
            type: "string",
            name: "tags",
            label: "Tags",
            description: "Related keywords for this post",
            list: true,
          },
          {
            type: "image",
            name: "ogImage",
            label: "OG Image",
            description: "Open Graph image for social media sharing",
            required: false,
          },
          {
            type: "string",
            name: "description",
            label: "Description",
            description: "Used in post excerpt and SEO",
            required: true,
            ui: {
              component: "textarea",
            },
          },
          {
            type: "string",
            name: "canonicalURL",
            label: "Canonical URL",
            description: "Canonical URL if article exists elsewhere",
            required: false,
          },
          {
            type: "boolean",
            name: "hideEditPost",
            label: "Hide Edit Button",
            description: "Hide the edit post button for this post",
            required: false,
          },
          {
            type: "string",
            name: "timezone",
            label: "Timezone",
            description: "IANA timezone format (overrides global setting)",
            required: false,
          },
          {
            type: "rich-text",
            name: "body",
            label: "Content",
            isBody: true,
            description: "The main content of your blog post",
          },
        ],
      },
    ],
  },
  search: {
    tina: {
      indexerToken: process.env.TINA_INDEXER_TOKEN,
      stopwordLanguages: ["eng"],
    },
    indexBatchSize: 100,
    maxSearchIndexFieldLength: 100,
  },
});
