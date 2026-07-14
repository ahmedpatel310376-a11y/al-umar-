import {
  Anchor,
  Award,
  BadgeCheck,
  Boxes,
  Building2,
  CircleDollarSign,
  ClipboardCheck,
  Container,
  Factory,
  FileCheck2,
  Globe2,
  Handshake,
  Leaf,
  MapPin,
  PackageCheck,
  Recycle,
  Scale,
  ShieldCheck,
  Ship,
  Timer,
  Truck,
  Zap
} from "lucide-react";

export const siteConfig = {
  name: "Al Umar Trading",
  description:
    "International scrap trading and recycling company connecting suppliers, recyclers, and manufacturers through responsible global trade.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://alumartrading.com",
  email: "info@alumartrading.com",
  phone: "+971 00 000 0000",
  whatsapp: "971000000000"
};

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Our Services", href: "#services" },
  { label: "Industries", href: "#industries" },
  { label: "Global Presence", href: "#global" },
  { label: "Contact", href: "#contact" }
];

export const trustItems = [
  { label: "International Trading", icon: Globe2 },
  { label: "Global Export Network", icon: Ship },
  { label: "Trusted Business Partner", icon: Handshake },
  { label: "Sustainable Recycling", icon: Recycle }
];

export const processSteps = [
  {
    title: "Procurement",
    text: "We source scrap from trusted suppliers.",
    icon: Handshake
  },
  { title: "Inspection", text: "Quality verification.", icon: ClipboardCheck },
  {
    title: "Processing",
    text: "Material is recycled and converted.",
    icon: Recycle
  },
  { title: "Export", text: "Materials shipped worldwide.", icon: Container },
  {
    title: "Delivery",
    text: "Delivered to industries and manufacturers.",
    icon: PackageCheck
  }
];

export const materials = [
  {
    title: "Ferrous Scrap",
    icon: Factory,
    image:
      "https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Non-Ferrous Scrap",
    icon: Scale,
    image:
      "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Aluminium Scrap",
    icon: Boxes,
    image:
      "https://images.unsplash.com/photo-1581092921461-39b9d08a9b21?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Copper Scrap",
    icon: Zap,
    image:
      "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Brass Scrap",
    icon: CircleDollarSign,
    image:
      "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Stainless Steel Scrap",
    icon: ShieldCheck,
    image:
      "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Electronic Scrap",
    icon: FileCheck2,
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Industrial Scrap",
    icon: Building2,
    image:
      "https://images.unsplash.com/photo-1518709268805-4e9042af2176?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Plastic Scrap",
    icon: Recycle,
    image:
      "https://images.unsplash.com/photo-1605600659873-d808a13e4d2a?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Paper Scrap",
    icon: PackageCheck,
    image:
      "https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&w=900&q=80"
  }
];

export const reasons = [
  { title: "Reliable Trading Partner", icon: BadgeCheck },
  { title: "Transparent Business", icon: FileCheck2 },
  { title: "Competitive Pricing", icon: CircleDollarSign },
  { title: "Worldwide Network", icon: Globe2 },
  { title: "Ethical Sourcing", icon: Leaf },
  { title: "Fast Documentation", icon: Timer },
  { title: "Export Expertise", icon: Ship },
  { title: "Quality Assurance", icon: ShieldCheck }
];

export const industries = [
  "Metal Manufacturers",
  "Steel Plants",
  "Foundries",
  "Recycling Plants",
  "Construction Industry",
  "Automotive Industry",
  "Industrial Manufacturers",
  "Export Houses"
];

export const offices = [
  {
    key: "dubai",
    city: "Dubai Office",
    country: "United Arab Emirates",
    address: "Office address placeholder, Dubai, UAE",
    phone: "+971 00 000 0000",
    email: "dubai@alumartrading.com",
    map: "https://www.google.com/maps/search/?api=1&query=Dubai%20UAE",
    icon: MapPin
  },
  {
    key: "mumbai",
    city: "Mumbai Office",
    country: "India",
    address: "Office address placeholder, Mumbai, India",
    phone: "+91 00000 00000",
    email: "mumbai@alumartrading.com",
    map: "https://www.google.com/maps/search/?api=1&query=Mumbai%20India",
    icon: MapPin
  },
  {
    key: "usa",
    city: "USA Office",
    country: "United States of America",
    address: "Office address placeholder, United States",
    phone: "+1 000 000 0000",
    email: "usa@alumartrading.com",
    map: "https://www.google.com/maps/search/?api=1&query=United%20States",
    icon: MapPin
  }
];

export const stats = [
  { value: 500, suffix: "+", label: "Business Partners" },
  { value: 20, suffix: "+", label: "Countries Served" },
  { value: 10000, suffix: "+", label: "MT Material Handled" },
  { value: 15, suffix: "+", label: "Years Combined Experience" }
];

export const workMetrics = [
  { label: "Response Time", value: "24h", icon: Timer },
  { label: "Compliance Standards", value: "Export Ready", icon: FileCheck2 },
  { label: "Logistics Capability", value: "Global", icon: Truck },
  { label: "Trading Expertise", value: "Multi-Market", icon: Anchor }
];

export const testimonials = [
  {
    quote:
      "Al Umar Trading communicates clearly, documents shipments professionally, and understands international scrap trading requirements.",
    name: "Procurement Director",
    company: "Steel Manufacturing Group"
  },
  {
    quote:
      "Their team helped us connect surplus material with reliable buyers while keeping inspection and logistics transparent.",
    name: "Operations Manager",
    company: "Industrial Supplier"
  },
  {
    quote:
      "A responsive partner for export documentation, material coordination, and long-term recycling supply relationships.",
    name: "Managing Partner",
    company: "Recycling Company"
  }
];

export const certifications = [
  { title: "ISO", detail: "Placeholder certification", icon: Award },
  { title: "Import Export License", detail: "Placeholder license", icon: FileCheck2 },
  { title: "GST", detail: "Placeholder registration", icon: BadgeCheck },
  { title: "Trade Licenses", detail: "Placeholder documents", icon: ShieldCheck }
];

export const downloads = [
  { title: "Company Profile", href: "/downloads/company-profile.pdf" },
  { title: "Certifications", href: "/downloads/certifications.pdf" },
  { title: "Brochure", href: "/downloads/brochure.pdf" }
];

export const faqs = [
  {
    question: "How can I sell scrap to Al Umar Trading?",
    answer:
      "Share your material type, quantity, photos, location, and expected timeline through the inquiry form or WhatsApp. Our team will review and respond with the next steps."
  },
  {
    question: "Which countries do you export to?",
    answer:
      "We support international trade routes through partners across Asia, the Middle East, Africa, and other global markets depending on material, documentation, and buyer requirements."
  },
  {
    question: "What materials do you purchase?",
    answer:
      "We handle ferrous and non-ferrous metals, aluminium, copper, brass, stainless steel, electronic scrap, industrial scrap, plastic scrap, and paper scrap."
  },
  {
    question: "How do I request a quotation?",
    answer:
      "Choose the inquiry type, add your company details, material specification, estimated quantity, and destination or pickup country. We will contact you shortly."
  }
];
