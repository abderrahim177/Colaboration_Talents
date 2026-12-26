/**
 * Bundled demo dataset. It only ever answers requests that never reached a
 * backend (the published static preview). The real API path is untouched: when
 * the backend answers, this file is never used.
 */
export const demoUser = {
  id: 10,
  name: "Abderrahim Akarchach",
  email: "abdo@colab.ma",
};

const people = [
  {
    id: 1,
    name: "Yassine Amrani",
    category: "Design",
    experience_level: "Expert",
    availability: "available",
    hourly_rate: "32.00",
    portfolio: "https://yassine.design",
    user_id: 1,
    skills: ["Figma", "Design Systems", "Prototyping", "User Research"],
    en: {
      title: "UI/UX Designer",
      location: "Casablanca, Morocco",
      bio: "Product designer with 6 years building interfaces for fintech and e-commerce teams. I turn messy briefs into clear flows, then ship the design system that keeps them consistent.\n\nAvailable for end-to-end product design or focused UX audits.",
      services: ["SaaS product design", "Design system audit"],
      reviews: [
        { name: "Salma B.", rating: 5, comment: "Delivered ahead of schedule and the handoff files were immaculate." },
        { name: "Karim O.", rating: 5, comment: "Understood the brief in one call. The result was better than the mockups." },
      ],
    },
    ar: {
      title: "مصمم واجهات وتجربة مستخدم",
      location: "الدار البيضاء، المغرب",
      bio: "مصمم منتجات عندي 6 سنين فالواجهات ديال شركات الفينتك والتجارة الإلكترونية. كنحول الأفكار المشوشة لمسارات واضحة، ومن بعد كنصاوب نظام التصميم اللي كيخليها متناسقة.\n\nمتاح للتصميم الكامل ديال منتج ولا لتدقيق تجربة المستخدم.",
      services: ["تصميم منتج SaaS", "تدقيق نظام التصميم"],
      reviews: [
        { name: "سلمى ب.", rating: 5, comment: "سلم قبل الوقت والملفات كانت منظمة بشكل ممتاز." },
        { name: "كريم و.", rating: 5, comment: "فهم المشروع من أول مكالمة. النتيجة كانت أحسن من الموكابات." },
      ],
    },
  },
  {
    id: 2,
    name: "Sara El Idrissi",
    category: "Programming",
    experience_level: "Experienced",
    availability: "available",
    hourly_rate: "40.00",
    portfolio: "https://sara.dev",
    user_id: 2,
    skills: ["React", "TypeScript", "Tailwind CSS", "Next.js"],
    en: {
      title: "Frontend Developer",
      location: "Rabat, Morocco",
      bio: "Frontend engineer focused on React and TypeScript. I build fast, accessible interfaces and care about the details that make a product feel finished.\n\nI have shipped dashboards, marketplaces and internal tools.",
      services: ["React app development", "Performance tuning"],
      reviews: [
        { name: "Imane C.", rating: 5, comment: "Fast, precise, and the build has held up perfectly since launch." },
        { name: "Mehdi A.", rating: 4, comment: "Great communication and honest feedback on scope." },
      ],
    },
    ar: {
      title: "مطورة واجهات أمامية",
      location: "الرباط، المغرب",
      bio: "مهندسة واجهات أمامية مركزة على React وTypeScript. كنصاوب واجهات سريعة وسهلة الاستعمال وكنهتم بالتفاصيل اللي كتخلي المنتج كامل.\n\nصايبت لوحات تحكم، منصات بيع، وأدوات داخلية.",
      services: ["تطوير تطبيقات React", "تحسين الأداء"],
      reviews: [
        { name: "إيمان ش.", rating: 5, comment: "سريعة ودقيقة، والموقع باقي كيخدم مزيان من بعد الإطلاق." },
        { name: "مهدي ع.", rating: 4, comment: "تواصل ممتاز وملاحظات صادقة على نطاق الخدمة." },
      ],
    },
  },
  {
    id: 3,
    name: "Omar Bennis",
    category: "Design",
    experience_level: "Intermediate",
    availability: "part-time",
    hourly_rate: "25.00",
    portfolio: "https://omar.studio",
    user_id: 3,
    skills: ["Illustrator", "Brand Identity", "Packaging", "Photoshop"],
    en: {
      title: "Brand & Graphic Designer",
      location: "Marrakech, Morocco",
      bio: "I design identities for small Moroccan brands that want to look as good as they are. Logos, palettes, packaging and the guidelines that keep it all together.",
      services: ["Logo & identity", "Packaging design"],
      reviews: [
        { name: "Nadia F.", rating: 5, comment: "Took the time to understand the brand before drawing anything." },
      ],
    },
    ar: {
      title: "مصمم هوية وغرافيك",
      location: "مراكش، المغرب",
      bio: "كنصمم هويات لعلامات مغربية صغيرة بغات تبان بمستوى الخدمة اللي كتقدم. لوغو، ألوان، تغليف، ودليل كيخلي كلشي متناسق.",
      services: ["لوغو وهوية بصرية", "تصميم التغليف"],
      reviews: [
        { name: "نادية ف.", rating: 5, comment: "خد وقت باش يفهم العلامة قبل ما يبدا يرسم." },
      ],
    },
  },
  {
    id: 4,
    name: "Mehdi Alaoui",
    category: "Programming",
    experience_level: "Experienced",
    availability: "available",
    hourly_rate: "38.00",
    portfolio: "https://mehdi.ma",
    user_id: 4,
    skills: ["Laravel", "React", "MySQL", "Docker"],
    en: {
      title: "Full-Stack Developer",
      location: "Azilal, Morocco",
      bio: "Full-stack developer working with Laravel and React. I like APIs that are predictable and interfaces that do not make people think.",
      services: ["Laravel API development", "Full-stack web apps"],
      reviews: [
        { name: "Sara E.", rating: 5, comment: "Clean API, clear docs, and no surprises at handover." },
      ],
    },
    ar: {
      title: "مطور Full-Stack",
      location: "أزيلال، المغرب",
      bio: "مطور Full-Stack كنخدم بـLaravel وReact. كنحب الـAPIs اللي واضحة والواجهات اللي ما كتخليش الناس يحيرو.",
      services: ["تطوير واجهات برمجية بـLaravel", "تطبيقات ويب كاملة"],
      reviews: [
        { name: "سارة إ.", rating: 5, comment: "API نظيف، توثيق واضح، وبلا مفاجآت فالتسليم." },
      ],
    },
  },
  {
    id: 5,
    name: "Imane Chraibi",
    category: "Video & Animation",
    experience_level: "Expert",
    availability: "busy",
    hourly_rate: "30.00",
    portfolio: "https://imane.motion",
    user_id: 5,
    skills: ["After Effects", "3D Animation", "Cinema 4D", "Blender"],
    en: {
      title: "Motion Designer",
      location: "Tangier, Morocco",
      bio: "Motion designer making product films and 3D loops for tech brands. I handle storyboard, animation and final delivery.",
      services: ["Product explainer video", "Logo animation"],
      reviews: [
        { name: "Yassine A.", rating: 5, comment: "The 3D loop she made became the best performing asset we have." },
        { name: "Omar B.", rating: 5, comment: "Storyboard to final cut, no back and forth needed." },
      ],
    },
    ar: {
      title: "مصممة موشن",
      location: "طنجة، المغرب",
      bio: "مصممة موشن كنصاوب أفلام ديال المنتجات ولووبات 3D لعلامات تقنية. كنتكلف بالستوري بورد، الأنيميشن والتسليم النهائي.",
      services: ["فيديو تعريفي للمنتج", "أنيميشن اللوغو"],
      reviews: [
        { name: "ياسين أ.", rating: 5, comment: "اللووب 3D اللي صايبت ولا أحسن محتوى عندنا." },
        { name: "عمر ب.", rating: 5, comment: "من الستوري بورد للتسليم، بلا ما نحتاجو نعاودو." },
      ],
    },
  },
  {
    id: 6,
    name: "Hamza Tazi",
    category: "Marketing",
    experience_level: "Intermediate",
    availability: "available",
    hourly_rate: "28.00",
    portfolio: "https://hamza.growth",
    user_id: 6,
    skills: ["SEO", "Meta Ads", "Analytics", "Email Marketing"],
    en: {
      title: "Growth Marketer",
      location: "Casablanca, Morocco",
      bio: "I help small teams find their first thousand customers with paid social, SEO and a funnel they can actually measure.",
      services: ["Acquisition audit", "Paid social campaigns"],
      reviews: [
        { name: "Salma B.", rating: 4, comment: "Set up tracking properly, which nobody had done before." },
      ],
    },
    ar: {
      title: "مسوق نمو",
      location: "الدار البيضاء، المغرب",
      bio: "كنساعد الفرق الصغيرة يلقاو أول ألف زبون بالإعلانات، SEO، ومسار قابل للقياس.",
      services: ["تدقيق جلب الزبناء", "حملات إعلانية"],
      reviews: [
        { name: "سلمى ب.", rating: 4, comment: "ظبط التتبع مزيان، شي حاجة ما كانش دارها حتى واحد قبل." },
      ],
    },
  },
  {
    id: 7,
    name: "Nadia Fassi",
    category: "Copywriting",
    experience_level: "Experienced",
    availability: "available",
    hourly_rate: "22.00",
    portfolio: "https://nadia.words",
    user_id: 7,
    skills: ["Landing Pages", "Brand Voice", "UX Writing", "English & French"],
    en: {
      title: "Copywriter",
      location: "Fès, Morocco",
      bio: "Copywriter for products that need to sound human. I write in English, French and Darija, and I test headlines against real readers.",
      services: ["Landing page copy", "Brand voice guide"],
      reviews: [
        { name: "Hamza T.", rating: 5, comment: "The new headline doubled signups in two weeks." },
      ],
    },
    ar: {
      title: "كاتبة محتوى",
      location: "فاس، المغرب",
      bio: "كاتبة محتوى للمنتجات اللي خاصها تبان إنسانية. كنكتب بالإنجليزية، الفرنسية والدارجة، وكنجرب العناوين مع ناس حقيقيين.",
      services: ["كتابة صفحات الهبوط", "دليل نبرة العلامة"],
      reviews: [
        { name: "حمزة ت.", rating: 5, comment: "العنوان الجديد ضاعف التسجيلات فجوج سيمانات." },
      ],
    },
  },
  {
    id: 8,
    name: "Karim Ouazzani",
    category: "Video & Animation",
    experience_level: "Intermediate",
    availability: "part-time",
    hourly_rate: "24.00",
    portfolio: "https://karim.cuts",
    user_id: 8,
    skills: ["Premiere Pro", "Color Grading", "Sound Design", "DaVinci Resolve"],
    en: {
      title: "Video Editor",
      location: "Agadir, Morocco",
      bio: "Editor for creators and small studios. Long-form YouTube, short-form reels and the colour work that ties it together.",
      services: ["YouTube editing", "Short-form reels"],
      reviews: [
        { name: "Imane C.", rating: 4, comment: "Turnaround was quick and the grade was spot on." },
      ],
    },
    ar: {
      title: "مونتير فيديو",
      location: "أكادير، المغرب",
      bio: "مونتير لصناع المحتوى والاستوديوهات الصغيرة. فيديوهات يوتيوب الطويلة، الريلز، والتصحيح اللوني اللي كيجمع كلشي.",
      services: ["مونتاج يوتيوب", "ريلز قصيرة"],
      reviews: [
        { name: "إيمان ش.", rating: 4, comment: "سلم بسرعة والتصحيح اللوني كان مضبوط." },
      ],
    },
  },
  {
    id: 9,
    name: "Salma Berrada",
    category: "Design",
    experience_level: "Experienced",
    availability: "available",
    hourly_rate: "35.00",
    portfolio: "https://salma.build",
    user_id: 9,
    skills: ["Figma", "Webflow", "Interaction Design", "Design Tokens"],
    en: {
      title: "Product Designer",
      location: "Rabat, Morocco",
      bio: "I design and build marketing sites for early-stage startups, from the first wireframe to the live Webflow build.",
      services: ["Marketing site design", "Webflow build"],
      reviews: [
        { name: "Nadia F.", rating: 5, comment: "One of the few designers who also ships the site herself." },
      ],
    },
    ar: {
      title: "مصممة منتجات",
      location: "الرباط، المغرب",
      bio: "كنصمم ونبني مواقع تسويقية للشركات الناشئة، من أول wireframe حتى النشر على Webflow.",
      services: ["تصميم موقع تسويقي", "بناء على Webflow"],
      reviews: [
        { name: "نادية ف.", rating: 5, comment: "من المصممات القلالي اللي كيسلمو الموقع بنفسهم." },
      ],
    },
  },
];

export const demoFreelancers = people.map((person) => ({
  id: person.id,
  name: person.name,
  professional_title: person.en.title,
  portfolio: person.portfolio,
  description: person.en.bio,
  skills: person.skills,
  services: person.en.services,
  experience_level: person.experience_level,
  hourly_rate: person.hourly_rate,
  availability: person.availability,
  category: person.category,
  location: person.en.location,
  user_id: person.user_id,
  is_favorite: 0,
  demo: person,
}));

export function localizeProfile(profile, lang) {
  if (!profile) return profile;

  const source = profile.demo || people.find((person) => person.id === profile.id);
  const variant = source?.[lang] || source?.en;

  if (!variant) return profile;

  return {
    ...profile,
    professional_title: variant.title || profile.professional_title,
    description: variant.bio || profile.description,
    location: variant.location || profile.location,
    services: variant.services || profile.services,
    clientReviews: (variant.reviews || []).map((review, index) => ({
      id: `${profile.id}-${index}`,
      ...review,
      initials: review.name.slice(0, 2).toUpperCase(),
    })),
  };
}

function ok(config, data, status = 200) {
  return {
    data,
    status,
    statusText: "OK",
    headers: {},
    config,
    request: {},
  };
}

export function demoResponse(config) {
  const method = (config.method || "get").toLowerCase();
  const url = String(config.url || "");
  const body =
    typeof config.data === "string" ? JSON.parse(config.data || "{}") : config.data || {};

  if (url.includes("/getFreelancers")) return ok(config, demoFreelancers);

  if (url.includes("/login")) {
    return ok(config, { message: "Login success", access_token: "demo-token" });
  }

  if (url.includes("/Register")) {
    return ok(
      config,
      {
        message: "Account created. We sent a verification code to your email.",
        user: { ...demoUser, name: body.name || demoUser.name, email: body.email || demoUser.email },
        requires_email_verification: true,
        verification_sent: true,
        resend_after: 60,
        expires_in: 600,
      },
      201
    );
  }

  if (url.includes("/verify-email")) {
    return ok(config, { message: "Email verified successfully.", access_token: "demo-token", user: demoUser });
  }

  if (url.includes("/resend-verification-code")) {
    return ok(config, {
      message: "A new verification code is on its way to your inbox.",
      code: "code_sent",
      retry_after: 60,
      expires_in: 600,
    });
  }

  if (url.includes("/me")) return ok(config, { user: demoUser });

  if (url.includes("/favorites")) {
    if (method === "delete") {
      return ok(config, { message: "Freelancer removed from favorites.", is_favorite: false });
    }

    return ok(config, {
      message: "Freelancer saved successfully.",
      is_favorite: true,
      favorite: { freelancer_profiles_id: body.freelancer_profile_id },
    });
  }

  if (url.includes("/reviews")) {
    return ok(
      config,
      {
        message: "Review submitted successfully.",
        review: {
          id: Date.now(),
          user_id: demoUser.id,
          freelancer_profile_id: body.freelancer_profile_id,
          rating: body.rating,
          comment: body.comment,
        },
      },
      201
    );
  }

  if (url.includes("/Add_profile")) {
    return ok(
      config,
      {
        message: "Your freelancer profile has been saved successfully.",
        freelancer: { id: Date.now(), ...body, name: demoUser.name },
      },
      201
    );
  }

  return null;
}
