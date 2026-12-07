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
    address: "NH-48 (Formerly NH-8), Near Dakbel Puliya, Bagru, Jaipur-303007",

    // Phone as you want it displayed, e.g. "+91 98XXX XXXXX"
    phoneDisplay: "+91 89478 96373",
    // Same number for the Call button, digits with country code: "+9198XXXXXXXX"
    phoneLink: "+918947896373",

    // WhatsApp number, digits only with country code (no + or spaces): "9198XXXXXXXX"
    whatsappNumber: "918947896373",
    whatsappMessage: "Hi Worldnet Computers, I’d like to ask about your services.",
    instagramUrl: "https://www.instagram.com/worldnet_computers/",
    email: "worldnetofficial.it@gmail.com",
    alternatePhone: "+919660402352",
    gstin: "08GEFPK7609N1ZU",
    facebookUrl: "",

    // Paste the "Share" or "Directions" link from your Google Business Profile.
    // e.g. "https://maps.app.goo.gl/xxxxxxxx"
    mapsQuery: "Worldnet Computers, NH-48, Near Dakbel Puliya, Bagru, Jaipur 303007",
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
    src: "/images/brand/shop-logo.webp",
    alt: "Worldnet Computers logo",
    width: 1536,
    height: 1531,
    // Set to false if your logo image already contains the shop name.
    showNameNextToLogo: true,
  },

  /* ------------------------------------------------------------------
     HOME BANNER SLIDER
     Recommended image size: 1920 × 800 px (JPG or WebP, under ~300 KB).
     Text is NOT part of the image; it is edited here.

     position = which part of the photo stays visible when cropped
     ("X% Y%"). "50% 50%" = centre. To keep a shop sign at the top-left
     visible, try "20% 20%". Mobile crops are taller/narrower, so they
     have their own setting.
     ------------------------------------------------------------------ */
  banners: [
  {
    "label": "Worldnet Computers products and services",
    "image": {
      "src": "/images/brand/banner-1.webp",
      "alt": "Worldnet Computers products and services",
      "width": 1536,
      "height": 682
    },
    "button": {
      "label": "Explore services",
      "to": "/services"
    }
  },
  {
    "label": "Laptop, computer and printer repair services",
    "image": {
      "src": "/images/brand/banner-2.webp",
      "alt": "Laptop, computer and printer repair services",
      "width": 1536,
      "height": 1152
    },
    "button": {
      "label": "Explore repairs",
      "to": "/services"
    }
  },
  {
    "label": "Original software installation and setup",
    "image": {
      "src": "/images/brand/banner-3.webp",
      "alt": "Original software installation and setup",
      "width": 1536,
      "height": 683
    },
    "button": {
      "label": "Explore software services",
      "to": "/services"
    }
  },
  {
    "label": "Worldnet Computers, 16 years of trust in Bagru",
    "image": {
      "src": "/images/brand/banner-4.webp",
      "alt": "Worldnet Computers, 16 years of trust in Bagru",
      "width": 1536,
      "height": 683
    },
    "button": {
      "label": "About us",
      "to": "/about"
    }
  }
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
  "heading": "WORLDNET COMPUTERS",
  "tagline": "Your Complete IT Solution Partner",
  "paragraphs": [
    "Welcome to WORLDNET COMPUTERS, Bagru’s trusted destination for complete IT solutions. With 16 years of experience, we bring you quality products, expert technical services and affordable technology solutions — all under one roof.",
    "From new and refurbished laptops and desktop computers to repairing, software installation, CCTV security systems and computer accessories, we provide everything you need to stay connected with technology."
  ],
  "why": [
    "16 Years of Experience & Trust",
    "Quality Products at Competitive Prices",
    "New & Refurbished Computer Solutions",
    "Professional Technical Support",
    "Complete IT Solutions Under One Roof",
    "Customer Satisfaction Is Our Priority"
  ],
  "partner": "Whether you are a student, home user, professional, business owner or organization, WORLDNET COMPUTERS is here to fulfil your technology needs with quality, reliability and dedicated support."
},

  about: {
  "heading": "About WORLDNET COMPUTERS",
  "banner": {
    "src": "/images/brand/about-main.webp",
    "alt": "About Worldnet Computers, your complete IT solution partner in Bagru",
    "width": 1536,
    "height": 1152
  },
  "paragraphs": [
    "Welcome to WORLDNET COMPUTERS, your trusted destination for complete computer and IT solutions in Bagru, Jaipur. With 16 years of experience and customer trust, we are committed to delivering quality products, reliable services and affordable technology solutions.",
    "We specialize in new and professionally refurbished laptops and desktop computers, laptop and computer repairing, printer services, genuine software installation, computer accessories, CCTV and security systems, gaming accessories and content creator equipment.",
    "We also undertake IT supply and service projects for government departments and private organizations, including hardware supply, software solutions, networking, CCTV installation, maintenance and vendor-related work."
  ],
  "why": [
    "16 Years of Trust: Serving customers with dedication and commitment.",
    "Quality Products: New and quality-checked refurbished computers and laptops.",
    "Affordable Prices: Technology solutions at lowest prices.",
    "Complete IT Solutions: Products, repairs, software and technical support under one roof.",
    "Expert Technical Support: Reliable installation, troubleshooting and maintenance.",
    "Customer Satisfaction: Our priority is to build long-term relationships through quality and service."
  ],
  "mission": "To make technology accessible and affordable for everyone by providing reliable IT products, professional services and complete technology solutions.",
  "vision": "To become a leading and most trusted IT solution provider in Rajasthan through innovation, quality, customer satisfaction and continuous improvement.",
    gallery: [
      { src: "/images/gallery/shop-shelves.webp", alt: "Computer accessories and equipment on the shop shelves", width: 293, height: 324 },
      { src: "/images/gallery/shop-interior.webp", alt: "Inside the Worldnet Computers shop in Bagru", width: 292, height: 218 },
      { src: "/images/gallery/dell-laptop.webp", alt: "Open Dell laptop on display", width: 292, height: 323 },
      { src: "/images/gallery/desktop-monitor.webp", alt: "Desktop monitor and stand", width: 293, height: 241 },
      { src: "/images/gallery/laptop-workbench.webp", alt: "Laptop at the shop workbench", width: 292, height: 322 },
      { src: "/images/gallery/rgb-keyboard.webp", alt: "Keyboard with multicoloured backlighting", width: 293, height: 189 },
    ],
    shopPhoto: {
      src: "/images/worldnet-storefront.webp",
      alt: "Worldnet Computers shop front in Bagru, Jaipur",
      width: 1674,
      height: 1270,
      position: { desktop: "50% 45%", mobile: "50% 45%" },
    },
  },

  servicesBanner: {
  "src": "/images/brand/services-main.webp",
  "alt": "Our Services: complete IT solutions under one roof",
  "width": 1536,
  "height": 620
},
  services: [
  {
    "title": "New & Refurbished Laptops and Computers",
    "description": "Explore a wide range of new and professionally refurbished laptops and desktop computers at affordable prices. Get quality-checked systems, reliable performance and expert buying assistance.",
    "summary": "Quality laptops and desktop computers at competitive prices.",
    "image": {
      "src": "/images/brand/service-1.webp",
      "alt": "New & Refurbished Laptops and Computers",
      "width": 1536,
      "height": 1152
    }
  },
  {
    "title": "Laptop, Computer & Printer Repairing",
    "description": "Complete repair and maintenance solutions for laptops, desktops and printers. We provide hardware repairs, troubleshooting, Windows issues, data recovery, printer servicing and performance optimization.",
    "summary": "Professional repair, maintenance and technical support.",
    "image": {
      "src": "/images/brand/service-2.webp",
      "alt": "Laptop, Computer & Printer Repairing",
      "width": 1536,
      "height": 1152
    }
  },
  {
    "title": "Software Installation & IT Solutions",
    "description": "Professional software installation and setup services, including genuine Windows, Microsoft Office, Adobe software, antivirus, drivers, system optimization and original software licensing.",
    "summary": "Windows, Microsoft Office, Adobe software, antivirus and genuine software licensing.",
    "image": {
      "src": "/images/brand/service-3.webp",
      "alt": "Software Installation & IT Solutions",
      "width": 1536,
      "height": 1152
    }
  },
  {
    "title": "Computer Accessories & Peripherals",
    "description": "Find all types of computer accessories, including keyboards, mice, headphones, USB hubs, adapters, SSDs, pen drives, RAM, chargers, cables, monitors, speakers and networking products.",
    "summary": "Keyboards, mice, USB hubs, SSDs, RAM, chargers, cables and much more.",
    "image": {
      "src": "/images/brand/service-4.webp",
      "alt": "Computer Accessories & Peripherals",
      "width": 1536,
      "height": 1152
    }
  },
  {
    "title": "Gaming & Social Media Creator Accessories",
    "description": "Upgrade your gaming and content creation experience with gaming keyboards, mice, headsets, controllers, gaming components, cameras, microphones, ring lights, tripods, gimbals and studio equipment.",
    "summary": "Gaming equipment, cameras, microphones, ring lights, tripods and studio accessories.",
    "image": {
      "src": "/images/brand/service-5.webp",
      "alt": "Gaming & Social Media Creator Accessories",
      "width": 1536,
      "height": 1152
    }
  },
  {
    "title": "Government & Private Sector Vendor Services",
    "description": "We undertake IT-related supply and service projects for government departments and private organizations. Our work includes GeM, e-Tendering, vendor registration, IT hardware supply, software solutions, CCTV systems, printers, installation and AMC contracts.",
    "summary": "IT hardware supply, software solutions, CCTV, networking, installation and maintenance contracts.",
    "image": {
      "src": "/images/brand/service-6.webp",
      "alt": "Government & Private Sector Vendor Services",
      "width": 1536,
      "height": 1152
    }
  }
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
        "Buy or sell computers, get laptop and desktop repairs, and ask about IT support and AMC at Worldnet Computers in Bagru, Jaipur.",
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
        "Computer buying and selling, laptop and desktop repairs, IT support and AMC at Worldnet Computers in Bagru, Jaipur.",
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
