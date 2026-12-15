/* Al-Riadah — real Google reviews (never invented).
   One place for the rating and the reviews. Used by the home page reviews strip
   and by the reviews album on the team page.

   GOOGLE   The rating and number of reviews exactly as shown on Google Maps.
   REVIEWS  Copy each review from Google as written. "tech" lists the ids of the team
            members the customer mentions by name (see TEAM in team.js):
              ahmed · nazir · asad · shabir
            Leave tech empty ([]) when no one is named; the review still shows under "All".

   Example:
     { name: 'محمد', when: 'ديسمبر 2026', stars: 5, lang: 'ar',
       text: 'شغل ممتاز، الفني أسد شرح لي المشكلة بالصور…', tech: ['asad'] }

   While GOOGLE.rating is empty or there are no reviews, the site hides the reviews strip
   and shows an invitation to review on Google instead of placeholders. */
window.RIADAH_REVIEWS = {
  GOOGLE: { rating: null, count: null },
  REVIEW_URL: 'https://g.page/r/CZpqO-datVASEAE/review',
  REVIEWS: []
};
