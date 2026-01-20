// this function is used to get the alt date if the special _end date of the the offer is not exist this only for structured data in meta data
const getAltDataForProduct = (product) => {
  // *create alt date if the special _end date of the the offer is not exist this only for structured data in meta data
  const altDate = () => {
    const date = new Date();
    const formattedDate = `${
      date.getMonth() + 1
    }-${date.getDate()}-${date.getFullYear()}`;
    return formattedDate;
  };
  // return the alt date if the special _end date of the the offer is not exist this only for structured data in meta data

  return product?.special_end === "0" ? altDate() : product?.special_end;
};

export default getAltDataForProduct;
