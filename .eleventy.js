module.exports = function (eleventyConfig) {
  // Static passthrough — favicons, images, root-level SEO files.
  const passthroughFiles = [
    "src/favicon.ico",
    "src/favicon.svg",
    "src/favicon-16.png",
    "src/favicon-32.png",
    "src/apple-touch-icon.png",
    "src/icon-192.png",
    "src/icon-512.png",
    "src/og-image.png",
    "src/navin-kumar.jpg",
    "src/site.webmanifest",
    "src/CNAME",
  ];
  passthroughFiles.forEach((f) => eleventyConfig.addPassthroughCopy(f));
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({ "src/work/img": "work/img" });
  eleventyConfig.addPassthroughCopy("src/*.txt"); // robots.txt, llms.txt

  eleventyConfig.addFilter("dateToISO", (d) => new Date(d).toISOString());
  eleventyConfig.addFilter("humanDate", (d) =>
    new Date(d).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })
  );
  eleventyConfig.addFilter("monthYear", (isoMonth) => {
    if (!isoMonth) return "Present";
    const [y, m] = isoMonth.split("-");
    const d = new Date(Number(y), Number(m) - 1);
    return d.toLocaleDateString("en-US", { year: "numeric", month: "short" });
  });

  eleventyConfig.addCollection("work", (api) =>
    api.getFilteredByGlob("src/work/*.md")
  );

  return {
    dir: {
      input: "src",
      includes: "_includes",
      data: "_data",
      output: "_site",
    },
    templateFormats: ["njk", "md", "11ty.js"],
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
  };
};
