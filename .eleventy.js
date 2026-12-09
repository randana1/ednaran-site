module.exports = function(eleventyConfig) {
  eleventyConfig.addPassthroughCopy("assets");

  eleventyConfig.addCollection("stages", function(collectionApi) {
    return collectionApi.getFilteredByGlob("src/stages/*.md").sort((a, b) => a.data.order - b.data.order);
  });

  eleventyConfig.addCollection("guides", function(collectionApi) {
    return collectionApi.getFilteredByGlob("src/guides/*.md").sort((a, b) => (a.data.order || 99) - (b.data.order || 99));
  });

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes/_includes"
    }
  };
};
