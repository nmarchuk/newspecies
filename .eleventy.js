import fs from "node:fs";
import markdownIt from "markdown-it";

const md = markdownIt({ html: true, linkify: true, typographer: true });

export default function(eleventyConfig) {
    eleventyConfig.addPassthroughCopy("style_light.css");
    eleventyConfig.addPassthroughCopy("assets");

    eleventyConfig.setFrontMatterParsingOptions({ excerpt: true });

    // Rich-text fields inside CMS blocks arrive as markdown strings in the
    // front matter, so they need rendering explicitly.
    eleventyConfig.addFilter("markdown", (value) =>
        value ? md.render(String(value)) : ""
    );

    // Warn when a nav link points at a page that no longer exists, e.g. after a
    // page is deleted or its title (and so its URL) changes in the CMS.
    eleventyConfig.on("eleventy.after", ({ results }) => {
        const built = new Set(results.map((r) => r.url));
        const nav = JSON.parse(fs.readFileSync("_data/nav.json", "utf8"));
        const broken = (nav.links || []).filter((link) => {
            const url = String(link.url || "");
            if (!url.startsWith("/")) return false; // external link
            return !built.has(url.split(/[?#]/)[0]);
        });
        for (const link of broken) {
            console.warn(
                `[nav] "${link.label}" links to ${link.url}, which is not a page on this site.`
            );
        }
    });
}
