import { getCleanUrlName } from "./getCleanUrlName";

//* isProductLink is used to determine if the link is for a normal product  link or for structured data
//* if isProductLink is true, the link will be for a product page
//* if isProductLink is false, the link will be structured data link then we need to add the baseUrl

const getProductUrl = (product, lang = "en", isProductLink = false) => {
  if (!product) return "";
  const { name, url_alias, product_id, product_alias } = product;
  const newName = getCleanUrlName(name);
  const baseUrl = "https://nasserpharmacy.com";

  // if url_alias is not available, return the product id
  if (!url_alias?.en && !url_alias?.ar) {
    if (isProductLink) {
      return `/product-details/${newName}/${product_id}`;
    }
    return `${baseUrl}/product-details/${newName}/${product_id}`;
  }

  // if url_alias is available, return the url_alias
  if (isProductLink) {
    return `/bh-${lang}/${product_alias || url_alias[lang]}`;
  }
  return `${baseUrl}/bh-${lang}/${product_alias || url_alias[lang]}`;
};

export default getProductUrl;
