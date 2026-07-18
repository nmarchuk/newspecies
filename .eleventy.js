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
}
