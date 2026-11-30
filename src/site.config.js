/* =====================================================================
   WORLDNET COMPUTERS — SITE CONFIGURATION
   ---------------------------------------------------------------------
   This is the ONE file to edit for business details, images, banner
   text, crop positions, services and page SEO.

   Rules used throughout:
   • An empty string ""  = "not confirmed yet". The site shows a clearly
     labelled placeholder and keeps the related button inactive.
   • Copy name, address, phone and hours EXACTLY as they appear on your
     Google Business Profile so the website and Google always match.
   • Images live in /public/images/. Reference them as "/images/file.jpg".
   ===================================================================== */

const site = {
  /* ------------------------------------------------------------------
     FINAL DOMAIN — REPLACE BEFORE LAUNCH
     Used for canonical links, sitemap.xml and robots.txt.
     Example: "https://www.worldnetcomputers.in"  (no trailing slash)
     ------------------------------------------------------------------ */
  siteUrl: "https://worldnetcomputer.com",

  /* ------------------------------------------------------------------
     BUSINESS DETAILS (match your Google Business Profile)
     ------------------------------------------------------------------ */
  business: {
    name: "Worldnet Computers",
    locality: "Bagru, Jaipur, Rajasthan",
    shortLocality: "Bagru, Jaipur",

    // Full street address, exactly as on Google. Use \n for line breaks.
    address: "Dakbell Puliya, NH 8, Delhi–Ajmer Highway, near Goyal General Store, RIICO Industrial Area, Bagru, Jaipur, Rajasthan 303007",

    // Phone as you want it displayed, e.g. "+91 98XXX XXXXX"
    phoneDisplay: "+91 89478 96373",
    // Same number for the Call button, digits with country code: "+9198XXXXXXXX"
    phoneLink: "+918947896373",

    // WhatsApp number, digits only with country code (no + or spaces): "9198XXXXXXXX"
    whatsappNumber: "918947896373",
    whatsappMessage: "Hi Worldnet Computers, I’d like to ask about your services.",
    instagramUrl: "",
    facebookUrl: "",

    // Paste the "Share" or "Directions" link from your Google Business Profile.
    // e.g. "https://maps.app.goo.gl/xxxxxxxx"
    mapsQuery: "Worldnet Computers, Dakbell Puliya, Bagru, Jaipur, Rajasthan 303007",
    mapsUrl: "",

    // Business hours, exactly as on Google. Leave the array empty until confirmed.
    // Example:
    //   hours: [
    //     { days: "Monday – Saturday", time: "10:00 AM – 8:00 PM" },
    //     { days: "Sunday", time: "Closed" },
    //   ],
    hours: [],
  },

  /* ------------------------------------------------------------------
     LOGO — shown in the header and footer
     Put the file at /public/images/logo.png (or .svg / .webp) and set src.
     width/height = the file's real pixel size (keeps the layout stable).
     ------------------------------------------------------------------ */
  logo: {
    src: "", // e.g. "/images/logo.png"
    alt: "Worldnet Computers logo",
    width: 160,
    height: 48,
    // Set to false if your logo image already contains the shop name.
    showNameNextToLogo: true,
  },

  /* ------------------------------------------------------------------
     HOME BANNER SLIDER — exactly three slides
     Recommended image size: 1920 × 800 px (JPG or WebP, under ~300 KB).
     Text is NOT part of the image; it is edited here.

     position = which part of the photo stays visible when cropped
     ("X% Y%"). "50% 50%" = centre. To keep a shop sign at the top-left
     visible, try "20% 20%". Mobile crops are taller/narrower, so they
     have their own setting.
     ------------------------------------------------------------------ */
  banners: [
    {
      label: "Banner 1",
      image: {
        src: "", // e.g. "/images/banner-1.jpg"
        alt: "",
        width: 1920,
        height: 800,
        position: { desktop: "50% 50%", mobile: "50% 50%" },
      },
      title: "Worldnet Computers",
      text: "Your local computer shop in Bagru, Jaipur.",
      button: { label: "View services", to: "/services" },
    },
    {
      label: "Banner 2",
      image: {
        src: "",
        alt: "",
        width: 1920,
        height: 800,
        position: { desktop: "50% 50%", mobile: "50% 50%" },
      },
      title: "See what we offer",
      text: "Browse our services and find what you need.",
      button: { label: "Our services", to: "/services" },
    },
    {
      label: "Banner 3",
      image: {
        src: "",
        alt: "",
        width: 1920,
        height: 800,
        position: { desktop: "50% 50%", mobile: "50% 50%" },
      },
      title: "Visit us in Bagru",
      text: "Call, WhatsApp or get directions to the shop.",
      button: { label: "Contact us", to: "/contact" },
    },
  ],

  // Autoplay is paused automatically on hover, keyboard focus, after any
  // manual slide change, and is never used with "reduce motion" enabled.
  bannerAutoplay: {
    enabled: true,
    intervalMs: 6000,
  },

  /* ------------------------------------------------------------------
     HOME PAGE INTRO
     ------------------------------------------------------------------ */
  home: {
    heading: "Welcome to Worldnet Computers",
    paragraphs: [
      "Worldnet Computers is a local computer business in Bagru, Jaipur, Rajasthan.",
      // Placeholder — replace with your own confirmed introduction:
      "[Add a short line about the shop here once confirmed.]",
    ],
  },

  /* ------------------------------------------------------------------
     ABOUT PAGE
     ------------------------------------------------------------------ */
  about: {
    heading: "About Worldnet Computers",
    paragraphs: [
      "Worldnet Computers is a local computer business based in Bagru, Jaipur, Rajasthan.",
      // Placeholders — replace with confirmed details only:
      "[Add your story here: when the shop opened, who runs it, and what customers can expect.]",
    ],
    // Recommended: 1200 × 900 px photo of the shop front with the sign visible.
    shopPhoto: {
      src: "", // e.g. "/images/shop.jpg"
      alt: "Worldnet Computers shop front in Bagru, Jaipur",
      width: 1200,
      height: 900,
      position: { desktop: "50% 50%", mobile: "50% 50%" },
    },
  },

  /* ------------------------------------------------------------------
     SERVICES — add, remove or reorder cards freely.
     image is optional: set  image: null  to hide the photo area,
     or give it a src to show a photo. Recommended 800 × 600 px.
     ------------------------------------------------------------------ */
  services: [
    {
      title: "Service 1 — to be confirmed",
      description: "Short description to be confirmed.",
      image: { src: "", alt: "", width: 800, height: 600, position: { desktop: "50% 50%", mobile: "50% 50%" } },
    },
    {
      title: "Service 2 — to be confirmed",
      description: "Short description to be confirmed.",
      image: { src: "", alt: "", width: 800, height: 600, position: { desktop: "50% 50%", mobile: "50% 50%" } },
    },
    {
      title: "Service 3 — to be confirmed",
      description: "Short description to be confirmed.",
      image: { src: "", alt: "", width: 800, height: 600, position: { desktop: "50% 50%", mobile: "50% 50%" } },
    },
    {
      title: "Service 4 — to be confirmed",
      description: "Short description to be confirmed.",
      image: { src: "", alt: "", width: 800, height: 600, position: { desktop: "50% 50%", mobile: "50% 50%" } },
    },
    {
      title: "Service 5 — to be confirmed",
      description: "Short description to be confirmed.",
      image: { src: "", alt: "", width: 800, height: 600, position: { desktop: "50% 50%", mobile: "50% 50%" } },
    },
    {
      title: "Service 6 — to be confirmed",
      description: "Short description to be confirmed.",
      image: { src: "", alt: "", width: 800, height: 600, position: { desktop: "50% 50%", mobile: "50% 50%" } },
    },
  ],

  /* ------------------------------------------------------------------
     PAGE SEO — title + meta description per page.
     These are written into the built HTML of each page.
     ------------------------------------------------------------------ */
  pages: {
    "/": {
      nav: "Home",
      title: "Worldnet Computers | Bagru, Jaipur",
      description:
        "Worldnet Computers is a local computer shop in Bagru, Jaipur, Rajasthan. See our services, shop details and how to reach us.",
    },
    "/about": {
      nav: "About",
      title: "About Us | Worldnet Computers, Bagru, Jaipur",
      description:
        "Learn about Worldnet Computers, a local computer business in Bagru, Jaipur, Rajasthan.",
    },
    "/services": {
      nav: "Services",
      title: "Services | Worldnet Computers, Bagru, Jaipur",
      description:
        "Computer services offered by Worldnet Computers in Bagru, Jaipur, Rajasthan.",
    },
    "/contact": {
      nav: "Contact",
      title: "Contact | Worldnet Computers, Bagru, Jaipur",
      description:
        "Contact Worldnet Computers in Bagru, Jaipur: address, phone, business hours, WhatsApp and Google Maps directions.",
    },
  },
};

export default site;
