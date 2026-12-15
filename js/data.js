/* =====================================================================
   SITE CONTENT — THE FILE YOU EDIT TO CHANGE WHAT THE SITE SAYS AND SHOWS
   ---------------------------------------------------------------------
   Everything the owner may want to change lives here: contact details,
   hero video, photos, services, steps, social links.

   Text is written as { en: "English", ne: "नेपाली" }.
   To ADD an item: copy one block (from "{" to "},") and paste it below.
   To REMOVE an item: delete its block.
   The page rebuilds itself from this file, so nothing else breaks.
   ===================================================================== */

window.SITE = {

  /* ---------- Company ---------------------------------------------- */
  legalName: {
    en: "Baba Pashupatinath Builders and Designs Pvt. Ltd.",
    ne: "बाबा पशुपतिनाथ बिल्डर्स एण्ड डिजाइन्स प्रा.लि."
  },

  /* ---------- Contact ---------------------------------------------- */
  contact: {
    phoneDisplay: "+977 981-8060081",   // how the number is shown
    phoneDigits:  "9779818060081",      // digits only, with country code (used for call + WhatsApp links)
    email:        "babapashupatinathbuilders@gmail.com",
    address: { en: "Jorpati, Kathmandu", ne: "जोरपाटी, काठमाडौँ" },
    whatsappGreeting: "Hello Baba Pashupatinath Builders and Designs, I would like to ask about your services."
  },

  /* ---------- Social links ----------------------------------------- */
  /* Leave "" until the page exists: the icon then shows greyed out and
     is not clickable. Paste the full link (https://...) to switch it on. */
  social: {
      facebook:  "https://www.facebook.com/profile.php?id=61582915692851",
      instagram: "https://www.instagram.com/babapashupatinathbuilders/",
      tiktok:    "https://www.tiktok.com/@babapashupatinathbuilder?lang=en"
  },

  /* ---------- Hero background (top of the page) -------------------- */
  /* heroVideo: path to a video file, e.g. "assets/hero.mp4"
       (MP4, H.264, 1080p, under ~8 MB, 10-20 seconds, no sound needed).
       Leave "" to show the dark background with no video.
     heroPoster: a photo shown while the video loads, and shown instead of
       the video for visitors who have "reduce motion" turned on, e.g. "assets/hero.jpg". */
  media: {
      heroVideo:  "assets/Shivaratri.mp4",
    heroPoster: ""
  },

  /* ---------- Vision section: short points -------------------------- */
  aboutPoints: [
    { en: "Design and construction in one place", ne: "डिजाइन र निर्माण एउटै ठाउँमा" },
    { en: "Options for different budgets",        ne: "विभिन्न बजेट अनुसारका विकल्प" },
    { en: "Quick contact on WhatsApp",            ne: "व्हाट्सएपमा छिटो सम्पर्क" }
  ],

  /* ---------- Services --------------------------------------------- */
  /* icon options: building, interior, plumbing, design                 */
  services: [
    {
      icon: "building",
      title: { en: "Building Construction", ne: "भवन निर्माण" },
      text:  { en: "Residential and commercial buildings, built from foundation to finish.",
               ne: "आवासीय तथा व्यावसायिक भवनको जगदेखि फिनिसिङसम्म निर्माण।" }
    },
    {
      icon: "interior",
      title: { en: "Interior & Finishing", ne: "भित्री सजावट तथा फिनिसिङ" },
      text:  { en: "Interior work, finishing and decoration for homes and business spaces.",
               ne: "घर तथा व्यावसायिक स्थानका लागि भित्री काम, फिनिसिङ र सजावट।" }
    },
    {
      icon: "plumbing",
      title: { en: "Plumbing & Electrical", ne: "प्लम्बिङ तथा विद्युत जडान" },
      text:  { en: "Pipes, taps, wiring and fittings installed properly.",
               ne: "पाइप, धारा, वायरिङ र अन्य जडान कार्य।" }
    },
    {
      icon: "design",
      title: { en: "Design", ne: "डिजाइन" },
      text:  { en: "Building and interior designs planned around your plot, needs and budget.",
               ne: "तपाईंको जग्गा, आवश्यकता र बजेट अनुसार भवन तथा भित्री डिजाइन।" }
    }
  ],

  /* ---------- Featured project (big photo switcher) ----------------- */
  /* photos: add as many as you like. "src" is the image path, e.g.
     "assets/projects/jorpati-house-1.jpg". Delete  placeholder: true  once
     the photo is real (this removes the "Sample" badge).
     status: "completed" or "ongoing"                                      */
  featuredProject: {
    title:    { en: "Sample residence", ne: "नमूना आवासीय परियोजना" },
    location: { en: "Kathmandu", ne: "काठमाडौँ" },
    year: "",
    status: "completed",
    text: { en: "Replace this with a short description of your best project: what was built, for whom and what makes it special.",
            ne: "यहाँ तपाईंको उत्कृष्ट परियोजनाको छोटो विवरण लेख्नुहोस्: के निर्माण भयो, कसका लागि र के विशेष छ।" },
      photos: [
          { src: "assets/Residental.jpeg", placeholder: false, alt: { en: "Residence photo placeholder", ne: "आवासीय तस्बिरको नमूना" } },
          { src: "assets/Residental2.jpg", placeholder: false, alt: { en: "Interior photo placeholder", ne: "भित्री तस्बिरको नमूना" } },
        { src: "assets/Commericial.jpeg", placeholder: false, alt: { en: "Commercial photo placeholder", ne: "व्यावसायिक तस्बिरको नमूना" } }
    ]
  },

  /* ---------- Gallery (grid of photos, tap to enlarge) -------------- */
  gallery: [
      { src: "assets/Residental.jpeg",  placeholder: true, alt: { en: "Residential project", ne: "आवासीय परियोजना" } },
      { src: "assets/Residental2.jpg",   placeholder: true, alt: { en: "Interior project",    ne: "भित्री सजावट परियोजना" } },
      { src: "assets/Commericial.jpeg", placeholder: true, alt: { en: "Commercial project",  ne: "व्यावसायिक परियोजना" } },
      { src: "assets/Sample.jpeg",       placeholder: true, alt: { en: "Construction site",   ne: "निर्माण स्थल" } },
      { src: "assets/Sample2.jpeg",  placeholder: true, alt: { en: "Residential project", ne: "आवासीय परियोजना" } },
      { src: "assets/Sample3.jpeg",   placeholder: true, alt: { en: "Interior project",    ne: "भित्री सजावट परियोजना" } },
    { src: "assets/4.jpeg", placeholder: true, alt: { en: "Commercial project",  ne: "व्यावसायिक परियोजना" } },
    { src: "assets/3D.jpeg",       placeholder: true, alt: { en: "Construction site",   ne: "निर्माण स्थल" } }
  ],

  /* ---------- Client testimonials ----------------------------------- */
  /* Leave the list EMPTY ( [] ) and the whole section stays hidden.
     Only add real feedback from real clients, with their permission.
     Example block to copy:
     { quote: { en: "...", ne: "..." }, name: "Client name", role: { en: "Homeowner, Jorpati", ne: "घरधनी, जोरपाटी" } }  */
  testimonials: [],

  /* ---------- Client / partner logos ------------------------------- */
  /* Leave EMPTY ( [] ) and the section stays hidden.
     Example block:  { name: "Company", logo: "assets/clients/company.png" }  */
  clients: [],

  /* ---------- How we work ------------------------------------------- */
  process: [
    {
      title: { en: "Design & planning", ne: "डिजाइन र योजना" },
      text:  { en: "We understand your needs, plot and budget, then prepare the first design.",
               ne: "तपाईंको आवश्यकता, जग्गा र बजेट बुझेर प्रारम्भिक डिजाइन तयार गर्छौं।" }
    },
    {
      title: { en: "Drawings & approvals", ne: "नक्सा र स्वीकृति" },
      text:  { en: "We prepare the drawings and help with the required process.",
               ne: "नक्सा तयार गर्छौं र आवश्यक प्रक्रियामा सहयोग गर्छौं।" }
    },
    {
      title: { en: "Construction", ne: "निर्माण" },
      text:  { en: "Work moves ahead as planned and we keep you updated on progress.",
               ne: "योजना अनुसार काम अघि बढाउँछौं र प्रगतिबारे जानकारी दिन्छौं।" }
    },
    {
      title: { en: "Handover", ne: "हस्तान्तरण" },
      text:  { en: "We check the finished work with you and hand it over.",
               ne: "सम्पन्न कामलाई तपाईंसँग जाँच गरेर बुझाउँछौं।" }
    }
  ],

  /* ---------- Quote form choices ------------------------------------ */
  /* "value" is what is written in the WhatsApp message (English, so the
     owner reads it easily). "label" is what the visitor sees.           */
  quote: {
    projectTypes: [
      { value: "New home construction", label: { en: "New home construction", ne: "नयाँ घर निर्माण" } },
      { value: "Renovation",            label: { en: "Renovation",            ne: "नवीकरण" } },
      { value: "Interior & finishing",  label: { en: "Interior & finishing",  ne: "भित्री सजावट तथा फिनिसिङ" } },
      { value: "Commercial building",   label: { en: "Commercial building",   ne: "व्यावसायिक भवन" } },
      { value: "Design only",           label: { en: "Design only",           ne: "डिजाइन मात्र" } },
      { value: "Other",                 label: { en: "Other",                 ne: "अन्य" } }
    ],
    budgets: [
      { value: "Not sure yet", label: { en: "Not sure yet", ne: "अझै निश्चित छैन" } },
      { value: "Affordable",   label: { en: "Affordable",   ne: "किफायती" } },
      { value: "Mid-range",    label: { en: "Mid-range",    ne: "मध्यम" } },
      { value: "Premium",      label: { en: "Premium",      ne: "प्रिमियम" } }
    ]
  }
};
