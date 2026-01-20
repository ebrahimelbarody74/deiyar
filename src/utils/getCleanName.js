const getCleanName = (name) => {
  if (!name) return "";
  const cleanName = name.replace(/&amp;/g, " ").toLowerCase();
  return cleanName;
};

export default getCleanName;
