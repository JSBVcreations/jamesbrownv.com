module.exports = function(eleventyConfig) {
  // Copied to _site/.htaccess (security headers on DreamHost).
  eleventyConfig.addPassthroughCopy({ "blog/.htaccess": ".htaccess" });

  return {
    dir: {
      input: "blog",
      includes: "../_includes", // assuming _includes is at root
      output: "_site"
    }
  };
};