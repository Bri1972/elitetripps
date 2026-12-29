/* GROWN FOLKS GETAWAYS: the trip list.
   To add a getaway: copy one { ... } block, paste it above "Where Should We Go Next?",
   and change the words. The page lays out the new card by itself.

   key     the one word of the name to show in italic gold
   status  small line above the name, such as Now Booking or Interest List (optional)
   type    Cruise, Resort, Land Tour or Domestic Getaway (optional)
   details dates first, then places, then ship or resort. Use "Dates to be announced" until dates are confirmed.
   note    small print (optional)
   link    the page the button opens: the trip's interest form, or its booking page once it opens
   featured: true  makes the wide card at the top. Use it on one trip only. */
window.GETAWAYS = [
  {
    name: "New Year’s at Sea 2028",
    key: "Sea",
    status: "Now Booking",
    type: "Cruise",
    details: ["December 26, 2027 to January 2, 2028", "St. Maarten, Barbados, Martinique, Antigua and St. Thomas", "Virgin Voyages, departing San Juan"],
    text: "Ring in 2028 at sea with the grown folks. Leave the planning to me.",
    note: "Flights are booked on your own.",
    photo: "getaway-new-years-at-sea.jpg",
    alt: "A traveler relaxing on a cruise balcony above the ocean",
    button: "Book Your Getaway",
    link: "https://elitetripps.com/grown-folks-new-years-2028-booking.html",
    featured: true
  },
  {
    name: "Alaska 2028",
    key: "Alaska",
    status: "Coming Soon · Interest List",
    type: "Cruise",
    details: ["Dates to be announced"],
    text: "Glaciers, breathtaking views, and an adventure worth looking forward to. Be among the first to get the details.",
    photo: "getaway-alaska-glacier.jpg",
    alt: "A blue glacier meeting calm water below snowy mountains",
    button: "Join the Interest List",
    link: "alaska-2028-interest"
  },
  {
    name: "Where Should We Go Next?",
    key: "Next?",
    text: "Tell me where you’ve been dreaming of going.",
    photo: "getaway-next-oldtown.jpg",
    alt: "Six travelers, men and women, laughing together on an old cobblestone street",
    button: "Tell Me Where to Go Next",
    link: "where-should-we-go-next"
  }
];
