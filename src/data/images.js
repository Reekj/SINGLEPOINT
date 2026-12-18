
/*
  SINGLEPOINT INSURANCE
  WEBSITE IMAGE ASSETS

  Remote Unsplash imagery for development.

  Replace with licensed, approved company assets
  before the production launch.
*/

const unsplash = (photoId, width = 1600) =>
    `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${width}&q=85`;
  
  export const homeImages = {
    // Motor Insurance / Autobase
    autobase: unsplash(
      "photo-1503376780353-7e6692767b70",
      2000
    ),
  
    // Residential Property
    property: unsplash(
      "photo-1600596542815-ffad4c1539a9",
      1600
    ),
  
    // Business / Corporate Advisory
    corporate: unsplash(
      "photo-1497366754035-f200968a6e72",
      1600
    ),
  };
  