/**
 * ====================================================================
 * JAYA MEDIA / EVENT PORTFOLIO - CENTRAL CONFIGURATION
 * ====================================================================
 * Update this file to customize your business details across the website.
 * Any field updated here will be reflected across links, actions, and texts.
 * You can also edit index.html directly for complete control.
 */

const SITE_CONFIG = {
  // Business Identity
  businessName: "Jaya Media",
  businessTagline: "Your Vision, Our Creation.",
  shortBio: "We bring your dream celebrations to life with exceptional event planning, stunning decorations, and flawless execution across India.",
  websiteUrl: "https://jayamedia.in",

  // Contact Details
  location: "India",
  address: "H.NO, 1-146/3, Balaji Enclave, Mothinagar, Borabanda, Hyderabad, Telangana 500114",
  phoneDisplay: "+91 9948705116",
  phoneNumberClean: "+919948705116", // Direct dialing format
  whatsappPhone: "919948705116",    // Direct WhatsApp format with country code
  email: "jayamediaservice@gmail.com",
  instagramUrl: "https://www.instagram.com/jayamedia07/",
  instagramHandle: "@jayamedia07",
  
  // Working Hours & Consultation
  officeHours: "Monday – Saturday | 10:00 AM – 7:00 PM (By Appointment)",
  
  // Services Offered
  servicesList: [
    "Luxury Wedding Planning",
    "Premium Concept Decoration",
    "Mandaps & Stages",
    "Luxury Wedding Planning (Hyderabad)",
    "Candid Photography",
    "Corporate & Social Events"
  ],

  // Form & Email Delivery Settings
  // Web3Forms sends inquiries directly to your email in the background with zero server needed.
  // To activate: Visit https://web3forms.com, enter your email (jayamediaservice@gmail.com), and paste the free Access Key below.
  web3FormsAccessKey: "",
  whatsappDefaultMessage: "Hello Jaya Media, I would like to inquire about planning an event in India.",
  emailSubjectPrefix: "[Event Inquiry] New Celebration Consultation Request"
};

// Export to window for global access
if (typeof window !== "undefined") {
  window.SITE_CONFIG = SITE_CONFIG;
}
