// get reviews for meta data
// @param {Object} comments - The comments object
// @returns {Array} - An array of reviews
//  this function is used to get the reviews for the meta data for structured data in product details page for better SEO
const getReviewsForMetaData = (comments) => {
  if (!comments || !comments.data || comments.data.length === 0) return [];
  return comments.data.map((comment) => ({
    "@type": "Review",
    reviewRating: {
      "@type": "Rating",
      ratingValue: comment.rating,
      bestRating: "5",
    },
    author: {
      "@type": "Person",
      name: comment.author,
    },
  }));
};

export default getReviewsForMetaData;
