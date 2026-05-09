export default function(eleventyConfig) {
    eleventyConfig.addPassthroughCopy("style_light.css");
    eleventyConfig.addPassthroughCopy("assets");

    eleventyConfig.setFrontMatterParsingOptions({ excerpt: true });

    return {
        pathPrefix: process.env.PATH_PREFIX || "/",
    };
}
