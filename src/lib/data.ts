export const siteConfig = {
  name: "Hatemoğlu İnşaat",
  tagline: "Mükəmməlliyin Memarlığı",
  description:
    "Premium tikinti, memarlıq və dizayn həlləri ilə gələcəyin məkanlarını bu gün inşa edirik.",
  phone: "+994 50 123 45 67",
  email: "info@hatemoglu.az",
  address: "Bakı şəhəri, Nəsimi rayonu, Nizami küçəsi 42",
  whatsapp: "https://wa.me/994501234567",
};

export const navLinks = [
  { label: "Ana Səhifə", href: "/" },
  { label: "Haqqımızda", href: "/#about" },
  { label: "Xidmətlər", href: "/#services" },
  { label: "Layihələr", href: "/projects" },
  { label: "Əlaqə", href: "/#contact" },
];

export const stats = [
  { value: 25, suffix: "+", label: "İllik Təcrübə" },
  { value: 350, suffix: "+", label: "Tamamlanmış Layihə" },
  { value: 98, suffix: "%", label: "Müştəri Məmnuniyyəti" },
  { value: 50, suffix: "+", label: "Peşəkar Komanda" },
];

export const services = [
  {
    id: "construction",
    title: "Tikinti",
    description:
      "Yüksək keyfiyyətli materiallar və müasir texnologiyalarla əsaslı tikinti işləri.",
    icon: "Building2",
  },
  {
    id: "renovation",
    title: "Təmir və Yenidənqurma",
    description:
      "Mövcud binaların tam təmiri, modernləşdirilməsi və yenidən qurulması.",
    icon: "Hammer",
  },
  {
    id: "architecture",
    title: "Memarlıq Dizaynı",
    description:
      "Funksional və estetik memarlıq həlləri, konseptual layihələndirmə.",
    icon: "Compass",
  },
  {
    id: "exterior",
    title: "Eksteryer Dizaynı",
    description:
      "Binaların xarici görünüşünün premium səviyyədə dizayn edilməsi.",
    icon: "Home",
  },
  {
    id: "interior",
    title: "İnteryer Dizaynı",
    description:
      "Müasir və lüks interyer həlləri, məkan planlaması və dekorasiya.",
    icon: "Palette",
  },
  {
    id: "landscape",
    title: "Landşaft Dizaynı",
    description: "Yaşıl sahələrin planlaşdırılması, bağ və park dizaynı.",
    icon: "Trees",
  },
  {
    id: "fibrobeton",
    title: "Fibrobeton İstehsalı",
    description:
      "Yüksək möhkəmlikli fibrobeton məhsullarının istehsalı və quraşdırılması.",
    icon: "Factory",
  },
  {
    id: "management",
    title: "Layihə İdarəetməsi",
    description:
      "Tikinti layihələrinin tam idarə olunması, vaxt və büdcə nəzarəti.",
    icon: "ClipboardCheck",
  },
];

export const processSteps = [
  {
    step: 1,
    title: "Konsultasiya",
    description:
      "Müştəri ilə ilkin görüş, ehtiyacların müəyyənləşdirilməsi və layihə məqsədlərinin təyin edilməsi.",
  },
  {
    step: 2,
    title: "Konsept Hazırlığı",
    description:
      "Yaradıcı konseptin işlənməsi, ilkin eskizlər və vizuallaşdırma.",
  },
  {
    step: 3,
    title: "Memarlıq Planlaması",
    description:
      "Ətraflı memarlıq planının hazırlanması, 3D modelləşdirmə və texniki sənədləşdirmə.",
  },
  {
    step: 4,
    title: "Mühəndislik Həlləri",
    description:
      "Konstruktiv hesablamalar, mühəndislik sistemlərinin layihələndirilməsi.",
  },
  {
    step: 5,
    title: "Tikinti İcra",
    description:
      "Peşəkar tikinti komandası ilə yüksək keyfiyyətli icra prosesi.",
  },
  {
    step: 6,
    title: "Layihənin Təhvili",
    description:
      "Keyfiyyət yoxlaması, son düzəlişlər və layihənin tam təhvil verilməsi.",
  },
];

export type ProjectCategory =
  | "villa"
  | "residential"
  | "commercial"
  | "exterior"
  | "interior"
  | "landscape"
  | "ongoing"
  | "completed"
  | "concept"
  | "video";

export const projectCategories: { id: ProjectCategory; label: string }[] = [
  { id: "villa", label: "Villalar" },
  { id: "residential", label: "Yaşayış Binaları" },
  { id: "commercial", label: "Kommersiya Layihələri" },
  { id: "exterior", label: "Eksteryer Dizaynı" },
  { id: "interior", label: "İnteryer Dizaynı" },
  { id: "landscape", label: "Landşaft Layihələri" },
  { id: "ongoing", label: "Davam Edən Layihələr" },
  { id: "completed", label: "Tamamlanmış Layihələr" },
  { id: "concept", label: "Konsept Renderlər" },
  { id: "video", label: "Tikinti Prosesi Videoları" },
];

export interface Project {
  slug: string;
  title: string;
  location: string;
  category: ProjectCategory[];
  year: string;
  description: string;
  concept: string;
  features: string[];
  scope: string;
  image: string;
  gallery: string[];
  featured: boolean;
}

export const projects: Project[] = [
  {
    slug: "azure-villa",
    title: "Azure Villa",
    location: "Mərdəkan, Bakı",
    category: ["villa", "completed", "exterior"],
    year: "2024",
    description:
      "Xəzər dənizi sahilində yerləşən bu lüks villa, müasir memarlıq üslubu ilə təbiətin harmoniyasını özündə birləşdirir. 800 m² ərazidə inşa edilmiş villa, premium materiallar və ağıllı ev texnologiyaları ilə təchiz olunmuşdur.",
    concept:
      "Dəniz ilə torpağın qovuşduğu nöqtədə, minimalist estetika ilə təbiətin gücünü birləşdirən bir yaşayış məkanı yaratmaq.",
    features: [
      "800 m² yaşayış sahəsi",
      "Panoramik dəniz mənzərəsi",
      "Ağıllı ev sistemi",
      "Hovuz və SPA zonası",
      "Landşaft dizaynı",
    ],
    scope: "Tam tikinti, interyer və eksteryer dizaynı, landşaft",
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=80",
    ],
    featured: true,
  },
  {
    slug: "crystal-towers",
    title: "Crystal Towers",
    location: "Nəsimi, Bakı",
    category: ["residential", "completed"],
    year: "2023",
    description:
      "35 mərtəbəli premium yaşayış kompleksi, şəhərin mərkəzində müasir həyat tərzi təklif edir. 200-dən çox mənzil, yeraltı qaraj və kommersiya sahələri ilə təchiz olunmuşdur.",
    concept:
      "Şəhər siluetinə yeni həyat verən, kristal kimi parlaq və şəffaf memarlıq konsepti.",
    features: [
      "35 mərtəbə",
      "200+ mənzil",
      "Yeraltı qaraj",
      "Fitness mərkəzi",
      "Uşaq oyun meydançası",
    ],
    scope: "Tam tikinti və layihə idarəetməsi",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80",
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80",
      "https://images.unsplash.com/photo-1460317442991-0ec209397118?w=1200&q=80",
    ],
    featured: true,
  },
  {
    slug: "panorama-business-center",
    title: "Panorama Business Center",
    location: "Yasamal, Bakı",
    category: ["commercial", "completed"],
    year: "2023",
    description:
      "A sinfli ofis binası, müasir iş mühiti üçün nəzərdə tutulmuş premium kommersiya mərkəzi. Enerji səmərəli dizayn və ağıllı bina idarəetmə sistemi ilə təchiz olunmuşdur.",
    concept:
      "İş dünyasının ritminə uyğun, funksional və prestijli bir iş məkanı yaratmaq.",
    features: [
      "25,000 m² ofis sahəsi",
      "Enerji səmərəli dizayn",
      "Ağıllı bina sistemi",
      "Konfrans zalları",
      "Restoran və kafe",
    ],
    scope: "Tam tikinti, interyer dizaynı, layihə idarəetməsi",
    image:
      "https://images.unsplash.com/photo-1554435493-93422e8220c8?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1554435493-93422e8220c8?w=1200&q=80",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200&q=80",
    ],
    featured: true,
  },
  {
    slug: "garden-residence",
    title: "Garden Residence",
    location: "Badamdar, Bakı",
    category: ["villa", "landscape", "completed"],
    year: "2024",
    description:
      "Təbiətlə iç-içə olan bu villa kompleksi, hər bir evin öz bağı və landşaft dizaynı ilə unikal yaşayış təcrübəsi təklif edir.",
    concept:
      "Şəhər həyatından uzaqlaşmadan təbiətin qoynunda yaşamaq konsepti.",
    features: [
      "12 müstəqil villa",
      "Fərdi bağ sahələri",
      "Ortaq park zonası",
      "Üzgüçülük hovuzu",
      "24/7 təhlükəsizlik",
    ],
    scope: "Tikinti, landşaft dizaynı, eksteryer",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753086-00f18d6885e7?w=1200&q=80",
      "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=1200&q=80",
    ],
    featured: true,
  },
  {
    slug: "modern-loft-interiors",
    title: "Modern Loft İnteryerləri",
    location: "İçərişəhər, Bakı",
    category: ["interior", "completed"],
    year: "2024",
    description:
      "Tarixi binanın müasir loft üslubunda tam yenidənqurması. Orijinal memarlıq elementləri qorunmaqla müasir dizayn həlləri tətbiq edilmişdir.",
    concept:
      "Keçmiş ilə gələcəyin harmoniyası — tarixi toxunuşlar və müasir estetika.",
    features: [
      "Tarixi elementlərin bərpası",
      "Açıq planlı məkan",
      "Premium materiallar",
      "Xüsusi işıqlandırma dizaynı",
    ],
    scope: "Yenidənqurma, interyer dizaynı",
    image:
      "https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?w=1200&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80",
    ],
    featured: true,
  },
  {
    slug: "seaside-concept",
    title: "Seaside Concept Villa",
    location: "Bilgəh, Bakı",
    category: ["villa", "concept", "exterior"],
    year: "2025",
    description:
      "Xəzər sahilində planlaşdırılan ultra-modern villa layihəsi. 3D render mərhələsində olan bu konsept, gələcəyin yaşayış standartlarını müəyyən edir.",
    concept:
      "Okean dalğalarından ilham alan, axıcı xətlərlə minimalist lüks yaşayış.",
    features: [
      "1200 m² yaşayış sahəsi",
      "Sonsuzluq hovuzu",
      "Şəxsi çimərlik",
      "Yer altı qaraj",
      "Yaşıl dam texnologiyası",
    ],
    scope: "Konsept dizayn, memarlıq planlaması",
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=80",
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1200&q=80",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&q=80",
    ],
    featured: true,
  },
];
