export const getCleanUrlName = (name) => {
  if (!name) return "";
  const cleanName = name
    .replace(/\s+/g, "-") // Replace spaces with hyphens
    .replace(/&amp;/g, "and") // Replace "&amp;" or "&" with "and" (SEO-friendly)
    .replace(/&/g, "and") // Also handle any remaining "&"
    .toLowerCase(); // Make it lowercase for consistency and SEO
  return cleanName;
};
