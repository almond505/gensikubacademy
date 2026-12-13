export interface SiteLinks {
  linktree: string;
  lineOaId: string;
  instagramUrl: string;
  instagramHandle: string;
  facebookUrl: string;
  phoneHref: string;
  phoneDisplay: string;
  contactName: string;
}

export const SITE_LINKS: SiteLinks = {
  linktree: "https://linktr.ee/gensikub",
  lineOaId: "",
  instagramUrl: "https://instagram.com/gensi.kub",
  instagramHandle: "@gensi.kub",
  facebookUrl: "https://www.facebook.com/gensikub",
  phoneHref: "tel:0614241493",
  phoneDisplay: "06-1424-1493 (เควิน)",
  contactName: "เควิน",
};

export function assetUrl(path: string): string {
  const base = import.meta.env.BASE_URL || "/";
  return `${base}${path.replace(/^\/+/, "")}`;
}

export function getB2CLink(keyword: string): string {
  const cleanId = SITE_LINKS.lineOaId.trim();
  if (!cleanId) {
    return SITE_LINKS.linktree;
  }
  const normalizedId = cleanId.startsWith("@") ? cleanId : `@${cleanId}`;
  return `https://line.me/R/oaMessage/${normalizedId}/?${encodeURIComponent(keyword)}`;
}

export type OfferStatus = "pre-sell" | "early-access" | "waitlist";

export interface OfferItem {
  id: "guide-1" | "bundle" | "guide-2";
  badge: string;
  status: OfferStatus;
  title: string;
  subtitle: string;
  duration: string;
  price: string;
  originalPrice?: string;
  keyword: string;
  ctaLabel: string;
  coverImage: string;
  featured?: boolean;
  highlights: string[];
}

export const OFFERS: OfferItem[] = [
  {
    id: "guide-1",
    badge: "Pre-Sell Open · Guide #1",
    status: "pre-sell",
    title: "AI Business Video Shortcut",
    subtitle: "ทำคลิปโฆษณาสินค้าและคอนเทนต์ธุรกิจด้วย AI ฉบับคนไม่เก่งเทค",
    duration: "ออนไลน์ 100% · 45-60 นาที · ดูย้อนหลังได้ตลอด",
    price: "฿790",
    originalPrice: "฿1,190",
    keyword: "GUIDE1",
    ctaLabel: "จองสิทธิ์ Early Bird ฿790",
    coverImage: assetUrl("images/guide-1-cover.png"),
    highlights: [
      "เวิร์กโฟลว์สร้างภาพและวิดีโอสินค้าระดับแบรนด์แบบทำตามทีละขั้น",
      "ชุด Prompt ภาษาไทยพร้อมก๊อปใช้งานได้ทันที ไม่ต้องงมคำสั่งเอง",
      "เทคนิคเล่าเรื่อง 15-30 วินาทีให้หยุดนิ้วคนดูและปิดการขายได้จริง",
    ],
  },
  {
    id: "bundle",
    badge: "Early Access · คุ้มที่สุด",
    status: "early-access",
    title: "All-in-One Gensi.verse Bundle",
    subtitle: "เหมาครบทั้ง Guide #1 + Guide #2 พร้อมคลัง Template ธุรกิจ",
    duration: "ออนไลน์ 100% · ครบทั้ง Production และ Sponsor Playbook",
    price: "฿2,490",
    originalPrice: "฿3,990",
    keyword: "BUNDLE",
    ctaLabel: "รับสิทธิ์ Early Access ฿2,490",
    coverImage: assetUrl("images/bento-workflow.png"),
    featured: true,
    highlights: [
      "เข้าเรียน Guide #1 ทันทีที่เปิดรอบ พร้อมล็อกสิทธิ์ Guide #2 อัตโนมัติ",
      "รวมไฟล์สคริปต์ Prompt ภาษาไทย + โครงสร้าง Pitch Deck เสนอแบรนด์",
      "ประหยัดกว่าซื้อแยกและไม่ต้องรอปรับราคาเต็มหลังจบช่วง Early Access",
    ],
  },
  {
    id: "guide-2",
    badge: "เร็วๆ นี้ · Waitlist Only",
    status: "waitlist",
    title: "AI Content to Paid Sponsors",
    subtitle: "เบื้องหลังการปั้นช่องและทำคอนเทนต์ AI ให้แบรนด์จ้างงานต่อเนื่อง",
    duration: "ออนไลน์ 100% · 45-60 นาที · เปิดลงทะเบียนล่วงหน้า",
    price: "Waitlist Only",
    keyword: "WAITLIST2",
    ctaLabel: "ลงทะเบียน Waitlist ฟรี",
    coverImage: assetUrl("images/guide-2-cover.png"),
    highlights: [
      "วิธีวาง Position ช่องให้แบรนด์อยากทักมาจ้าง โดยไม่ต้องรอผู้ติดตามหลักแสน",
      "โครงสร้าง Rate Card และวิธีปิดดีลสปอนเซอร์แบบมืออาชีพ",
      "เคสจริงจากประสบการณ์ปิดดีลแบรนด์และสปอนเซอร์ของ Gensi.kub",
    ],
  },
];

export interface GuideModuleItem {
  step: string;
  duration: string;
  title: string;
  description: string;
}

export const GUIDE_1_MODULES: GuideModuleItem[] = [
  {
    step: "01",
    duration: "10 นาที",
    title: "Commercial Concept & Hook",
    description: "วางโครงคลิปสั้นสำหรับธุรกิจให้ตรงจุดขายใน 3 วินาทีแรก โดยไม่ต้องมีทีมครีเอทีฟ",
  },
  {
    step: "02",
    duration: "20 นาที",
    title: "AI Visual & Video Pipeline",
    description: "เปลี่ยนภาพสินค้าธรรมดาให้เป็นฟุตเทจโฆษณาระดับสตูดิโอด้วยเครื่องมือ AI ที่คัดมาแล้ว",
  },
  {
    step: "03",
    duration: "15 นาที",
    title: "Thai Prompt & Brand Consistency",
    description: "ใช้ชุด Prompt สำเร็จรูปภาษาไทย คุมโทนสี แสง และมู้ดแบรนด์ให้ไม่ดูเป็นงาน AI ทั่วไป",
  },
  {
    step: "04",
    duration: "10 นาที",
    title: "Cut, Voice & Conversion CTA",
    description: "ประกอบเสียง จังหวะตัดต่อ และปิดท้ายด้วย CTA ที่พาคนดูทักซื้อหรือทักถามงานต่อได้จริง",
  },
];

export interface TrustedBrand {
  id: string;
  name: string;
  logoPath: string;
}

export const TRUSTED_BRANDS: TrustedBrand[] = [
  {
    id: "parameter-thailand",
    name: "Parameter Thailand",
    logoPath: assetUrl("assets/brands/parameter-thailand.png"),
  },
  {
    id: "its-always-saturday",
    name: "Its Always Saturday",
    logoPath: assetUrl("assets/brands/its-always-saturday.png"),
  },
  {
    id: "kai-grooming",
    name: "Kai Grooming",
    logoPath: assetUrl("assets/brands/kai-grooming.png"),
  },
  {
    id: "i-wanna-eat-yogurt",
    name: "I Wanna Eat Yogurt",
    logoPath: assetUrl("assets/brands/i-wanna-eat-yogurt.png"),
  },
  {
    id: "350-cleanfood",
    name: "350 Cleanfood",
    logoPath: assetUrl("assets/brands/350-cleanfood.png"),
  },
  {
    id: "soleelle",
    name: "Soléelle",
    logoPath: assetUrl("assets/brands/soleelle.png"),
  },
  {
    id: "jaaja-band",
    name: "Jaaja Band",
    logoPath: assetUrl("assets/brands/jaaja-band.png"),
  },
];

export interface ComparisonItem {
  topic: string;
  others: string;
  gensi: string;
}

export const COMPARISON_ITEMS: ComparisonItem[] = [
  {
    topic: "เนื้อหาและจุดโฟกัส",
    others: "สอนแต่ชื่อเครื่องมือและทฤษฎี Prompt ยาวหลายชั่วโมง ดูจบแล้วไม่รู้จะขายใคร",
    gensi: "รวม AI Execution + กลยุทธ์ธุรกิจและวิธีหาสปอนเซอร์ในคลิปเดียว เน้นใช้หาเงินได้จริง",
  },
  {
    topic: "ความกระชับในการเรียน",
    others: "คอร์สยาว 8-12 ชั่วโมง เนื้อหาน้ำเยอะ คนทำงานไม่มีเวลาดูจนจบ",
    gensi: "คอร์สออนไลน์สั้นกระชับ 45-60 นาที ตัดน้ำทิ้งทั้งหมด ทำตามได้จบในเย็นเดียว",
  },
  {
    topic: "ความยากง่ายสำหรับมือใหม่",
    others: "ศัพท์เทคนิคเยอะ ต้องตั้งค่าหลายขั้นตอน เหมาะกับสายเทคหรือโปรแกรมเมอร์",
    gensi: "ออกแบบเพื่อคนไม่เก่งเทค ก๊อปชุด Prompt ภาษาไทยและทำตามทีละสเต็ปได้ทันที",
  },
  {
    topic: "รูปแบบและราคา",
    others: "อบรมสดราคาหลักหลายพันถึงหมื่น ต้องเดินทางหรือรอจัดรอบ",
    gensi: "ออนไลน์ 100% เรียนที่ไหนเมื่อไหร่ก็ได้ ราคาจับต้องง่ายเริ่มต้นเพียง ฿790",
  },
];

export interface BentoOutcome {
  id: string;
  tag: string;
  title: string;
  description: string;
  metric: string;
}

export const BENTO_OUTCOMES: BentoOutcome[] = [
  {
    id: "speed",
    tag: "45-60 MIN",
    title: "จบไว ใช้งานได้ในวันเดียว",
    description: "ย่อกระบวนการลองผิดลองถูกหลายเดือนให้เหลือคู่มือออนไลน์ 45-60 นาทีที่ทำตามได้ทันที",
    metric: "100% Online Self-Paced",
  },
  {
    id: "templates",
    tag: "PLUG & PLAY",
    title: "ชุด Prompt ภาษาไทยพร้อมใช้",
    description: "ไม่ต้องนั่งคิดคำสั่งภาษาอังกฤษเอง มีโครง Prompt สำหรับงานโฆษณาและรีวิวสินค้าให้ก๊อปใช้เลย",
    metric: "Copy & Paste Ready",
  },
  {
    id: "commercial",
    tag: "BRAND GRADE",
    title: "ภาพลักษณ์ระดับแบรนด์จ้างจริง",
    description: "คุมแสง สี และจังหวะเล่าเรื่องแบบเดียวกับงานที่แบรนด์และสปอนเซอร์ยอมจ่ายเงินจ้าง",
    metric: "Zero AI-Slop Look",
  },
  {
    id: "monetize",
    tag: "BUSINESS EDGE",
    title: "ต่อยอดสู่ยอดขายและสปอนเซอร์",
    description: "เชื่อมการทำคลิปเข้ากับ Funnel ปิดการขายและการดีลแบรนด์ ไม่ใช่แค่ทำคลิปสวยแล้วจบ",
    metric: "Creator + Brand Playbook",
  },
  {
    id: "workflow",
    tag: "ZERO TECH",
    title: "ระบบทำงานชัดเจน ทำซ้ำได้ทุกวัน",
    description: "รู้ลำดับตั้งแต่คิดไอเดีย สร้างภาพ ตัดต่อ จนถึงส่งไฟล์ลงโซเชียลแบบไม่หลงขั้นตอน",
    metric: "Step-by-Step System",
  },
];

export interface AccessStep {
  step: string;
  title: string;
  description: string;
}

export const ACCESS_STEPS: AccessStep[] = [
  {
    step: "01",
    title: "เลือกคอร์สและทักรับสิทธิ์",
    description: "กดปุ่มคอร์สที่ต้องการเพื่อเปิดหน้า Linktree หรือช่องทาง LINE OA ของ Gensi.kub",
  },
  {
    step: "02",
    title: "โอนชำระ PromptPay และส่งสลิป",
    description: "ชำระค่าเรียนราคา Early Bird ฿790 หรือ Bundle ฿2,490 พร้อมแนบสลิปยืนยันในแชท",
  },
  {
    step: "03",
    title: "รับลิงก์เข้าเรียนออนไลน์ 100%",
    description: "รับลิงก์วิดีโอคอร์สและไฟล์ Prompt ภาษาไทย เปิดดูผ่านมือถือหรือคอมได้ทุกเวลา",
  },
];

export interface GencorpB2BConfig {
  badge: string;
  title: string;
  subtitle: string;
  startingPrice: string;
  priceNote: string;
  services: Array<{
    title: string;
    description: string;
  }>;
  complianceBullets: string[];
  ctaPrimaryLabel: string;
  ctaSecondaryLabel: string;
}

export const GENCORP_B2B: GencorpB2BConfig = {
  badge: "GEN.CORP · B2B STUDIO & CORPORATE TRAINING",
  title: "ยกระดับทีมการตลาดและงานวิดีโอแบรนด์ด้วย AI ระดับโปรดักชัน",
  subtitle:
    "บริการผลิต AI Commercial Video สำหรับแบรนด์ และอบรม AI สำหรับทีม Marketing โดยเฉพาะ เริ่มต้นจากความเข้าใจธุรกิจและการตลาดจริง",
  startingPrice: "เริ่มต้น ฿59,000 / วัน",
  priceNote: "สำหรับเวิร์กช็อปทีมการตลาดองค์กร (ปรับเนื้อหาตามแบรนด์และอุตสาหกรรม)",
  services: [
    {
      title: "AI Commercial Video Production",
      description:
        "ผลิตวิดีโอโฆษณาและคอนเทนต์สินค้าด้วย AI ที่คุมอัตลักษณ์แบรนด์และลิขสิทธิ์เชิงพาณิชย์ได้ครบถ้วน",
    },
    {
      title: "In-House AI Marketing Training",
      description:
        "เทรนทีมการตลาดและคอนเทนต์ให้ใช้ AI ลดเวลาผลิตสื่อและเพิ่มคุณภาพงานโฆษณาในองค์กร",
    },
  ],
  complianceBullets: [
    "ออกใบกำกับภาษีเต็มรูปแบบในนามนิติบุคคล",
    "รองรับการหักภาษี ณ ที่จ่าย 3% และเงื่อนไขมัดจำ 50% ก่อนเริ่มงาน",
    "รองรับเกณฑ์ลดหย่อนภาษี 200% (แบบ ยป.1 ยื่นล่วงหน้า 30 วันก่อนวันอบรม)",
    "ออกแบบเวิร์กโฟลว์โดยคำนึงถึงความเหมาะสมเชิงพาณิชย์และแนวทาง PDPA",
  ],
  ctaPrimaryLabel: `DM Instagram ${SITE_LINKS.instagramHandle}`,
  ctaSecondaryLabel: `โทรติดต่อ ${SITE_LINKS.phoneDisplay}`,
};

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "คอร์สนี้เรียนแบบออนไลน์หรือต้องเดินทางไปเรียนที่สถานที่?",
    answer:
      "ออนไลน์ 100% ทุกคอร์ส ไม่มีจัดเวิร์กช็อปออฟไลน์หรือต้องเดินทาง ผู้เรียนสามารถเข้าดูวิดีโอและดาวน์โหลดไฟล์ Template ออนไลน์ได้สะดวกจากทุกที่ในเวลาที่ต้องการ",
  },
  {
    question: "ไม่มีพื้นฐานด้านเทคนิคหรือ AI มาก่อนเลย จะเรียนทันไหม?",
    answer:
      "เรียนได้แน่นอน คอร์สออกแบบมาสำหรับคนไม่เก่งเทคโดยเฉพาะ เน้นสอนเป็นขั้นเป็นตอนสั้นกระชับ 45-60 นาที พร้อมชุด Prompt ภาษาไทยที่ก๊อปไปใช้งานได้ทันที",
  },
  {
    question: "Pre-Sell Guide #1 ราคา ฿790 ต่างจากราคาปกติอย่างไร?",
    answer:
      "ช่วง Pre-Sell เปิดให้จองสิทธิ์ในราคา Early Bird ฿790 (จากราคาปกติ ฿1,190) หรือเลือกแพ็ก All-in-One Bundle ราคา Early Access ฿2,490 เพื่อล็อกสิทธิ์ทั้ง Guide #1 และ Guide #2 ในราคาคุ้มที่สุด",
  },
  {
    question: "ซื้อแล้วมีบริการตอบแชทส่วนตัว 1-on-1 ตลอด 24 ชั่วโมงหรือไม่?",
    answer:
      "ไม่มีบริการแชทส่วนตัว 1-on-1 ตลอด 24 ชั่วโมง คอร์สเป็นรูปแบบ Self-Paced Online Guide ที่ออกแบบให้ดูจบและทำตามได้ด้วยตัวเองทันที หากติดปัญหาเรื่องลิงก์หรือการเข้าเรียนสามารถแจ้งแอดมินผ่านช่องทางติดต่อได้",
  },
  {
    question: "สำหรับบริษัทที่ต้องการจ้าง Gen.corp มีเอกสารภาษีรองรับไหม?",
    answer:
      "รองรับครบถ้วน ทั้งใบกำกับภาษีเต็มรูปแบบ หัก ณ ที่จ่าย 3% มัดจำ 50% และเอกสารสำหรับยื่นลดหย่อนภาษี 200% (แบบ ยป.1 ยื่นล่วงหน้า 30 วัน) สามารถติดต่อคุยรายละเอียดผ่าน IG @gensi.kub หรือโทร 06-1424-1493 (เควิน)",
  },
  {
    question: "ต้องใช้อุปกรณ์หรือโปรแกรม AI ราคาแพงในการทำตามคอร์สไหม?",
    answer:
      "ไม่ต้องลงทุนสตูดิโอหรืออุปกรณ์ราคาแพง แค่มีสมาร์ตโฟนหรือคอมพิวเตอร์และอินเทอร์เน็ตก็เริ่มทำตามได้ทันที ในคอร์สจะแนะนำเครื่องมือ AI ที่คุ้มค่าและเหมาะกับงานธุรกิจจริง",
  },
];
