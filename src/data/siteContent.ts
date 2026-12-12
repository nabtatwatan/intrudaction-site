import { Wheat, type LucideIcon } from "lucide-react";

/**
 * Single source of truth for all site copy and media.
 * Only facts confirmed by the client appear here. See README → "Pending client confirmation".
 */

export type PhotoSource = {
  /** File base name in /public/images, e.g. "peppers" → peppers-288.webp / peppers-576.webp */
  name: string;
  alt: string;
  width: number;
  height: number;
};

export type Category = {
  id: string;
  title: string;
  description: string;
  /** null → a designed icon tile is shown until a real photograph is supplied */
  photo: PhotoSource | null;
  icon: LucideIcon;
};

export type GalleryPhoto = { photo: PhotoSource; caption: string };

const photo = (name: string, alt: string, width = 576, height = 432): PhotoSource => ({
  name,
  alt,
  width,
  height,
});

export const brand = {
  nameAr: "مؤسسة نبتة وطن",
  nameEn: "Nabtat Watan Est.",
  adName: "أسواق ومخابز نبتة وطن",
  /**
   * Original logo files. Drop the approved logo into /public/brand and set the paths here,
   * e.g. onLight: "/brand/logo-color.svg", onDark: "/brand/logo-light.svg".
   * While null, a plain typographic wordmark is shown (it is NOT the logo).
   */
  logo: { onLight: null as string | null, onDark: null as string | null },
};

export const contact = {
  phoneDisplay: "0507397695",
  phoneHref: "tel:+966507397695",
  whatsappHref: `https://wa.me/966507397695?text=${encodeURIComponent(
    "السلام عليكم، أودّ الاستفسار عن منتجات مؤسسة نبتة وطن.",
  )}`,
  location: "الرياض – حي السويدي",
};

export const navItems = [
  { id: "home", label: "الرئيسية" },
  { id: "about", label: "من نحن" },
  { id: "products", label: "منتجاتنا" },
  { id: "gallery", label: "معرض الصور" },
  { id: "contact", label: "تواصل معنا" },
] as const;

export const hero = {
  title: "نبتة وطن",
  tagline: "خير الغذاء يبدأ من اختياره",
  text: "مؤسسة نبتة وطن لتجارة المواد الغذائية، نعرّفكم على نشاطنا ومنتجاتنا في عالم الخضروات والفواكه والمواد الغذائية.",
  photos: [
    photo("peppers", "فلفل أخضر معروض في أحد أقسام الخضروات"),
    photo("chilies", "فلفل أحمر حار معروض للبيع"),
    photo("onions", "بصل أحمر معروض في صناديق"),
  ] as const,
};

export const about = {
  title: "من نحن",
  paragraphs: [
    "مؤسسة نبتة وطن مؤسسة تعمل في تجارة المواد الغذائية بالجملة، ويتجلّى نشاطها في الخضروات والفواكه إلى جانب المواد الغذائية الأخرى.",
    "كما تظهر في موادنا التعريفية أسواق ومخابز نبتة وطن. ونتوجّه بنشاطنا إلى التجار والأفراد، ومقرّنا في الرياض – حي السويدي.",
  ],
  photo: photo("store", "واجهة محل الخضار والفواكه في حي السويدي بالرياض", 576, 340),
  facts: [
    { label: "النشاط", value: "تجارة المواد الغذائية بالجملة" },
    { label: "نخدم", value: "التجار والأفراد" },
    { label: "الموقع", value: "الرياض – حي السويدي" },
    { label: "الفئات", value: "خضروات · فواكه · مواد غذائية · مخبوزات", wide: true },
  ] as { label: string; value: string; wide?: boolean }[],
};

export const categories: Category[] = [
  {
    id: "vegetables",
    title: "الخضروات",
    description: "تشكيلة من الخضروات، من الخيار والفلفل إلى البصل والزنجبيل والقرنبيط.",
    photo: photo("green-chilies", "فلفل أخضر حار معروض بكميات"),
    icon: Wheat,
  },
  {
    id: "fruits",
    title: "الفواكه",
    description: "التمور بتعبئاتها المختلفة، إلى جانب الفواكه.",
    photo: photo("dates-box", "علبة تمور مرتبة"),
    icon: Wheat,
  },
  {
    id: "food",
    title: "المواد الغذائية",
    description: "معلبات وصلصات وزيوت وعسل وغيرها من المواد الغذائية.",
    photo: photo("sauces", "رفوف تضم أنواعًا من الصلصات والمواد الغذائية"),
    icon: Wheat,
  },
  {
    id: "bakery",
    title: "المخبوزات",
    description: "المخبوزات ضمن نشاط أسواق ومخابز نبتة وطن.",
    photo: null,
    icon: Wheat,
  },
];

export const gallery = {
  title: "من واقع نبتة وطن",
  description: "لقطات من الأقسام والمعروضات في نبتة وطن.",
  items: [
    { caption: "تمور", photo: photo("dates-box-2", "علبة تمور بحجم كبير") },
    { caption: "فاصوليا خضراء", photo: photo("green-beans", "فاصوليا خضراء معروضة") },
    { caption: "زنجبيل", photo: photo("ginger", "زنجبيل معروض في صندوق") },
    { caption: "قرنبيط", photo: photo("cauliflower", "رأس قرنبيط أبيض") },
    { caption: "قرع", photo: photo("squash", "ثمرتا قرع معروضتان") },
    { caption: "معلبات ومواد غذائية", photo: photo("canned", "رفوف معلبات ومواد غذائية") },
    { caption: "معجون طماطم", photo: photo("tomato-paste", "علب معجون الطماطم مرصوفة") },
    { caption: "زيوت طعام", photo: photo("oils", "رفوف زيوت الطعام") },
  ] satisfies GalleryPhoto[],
};

export const contactSection = {
  title: "يسعدنا تواصلكم",
  text: "للاستفسار عن منتجاتنا ونشاطنا، يسعدنا تواصلكم معنا عبر الاتصال الهاتفي أو واتساب.",
};

export const footerText = "مؤسسة نبتة وطن لتجارة المواد الغذائية بالجملة.";
