import {
  Link as LinkIcon, FileText, Wifi, Mail, Phone, MessageSquare,
  Contact, MessageCircle, MapPin, Music, Youtube, Instagram, Facebook, Send, type LucideIcon,
} from "lucide-react";

export type FieldType = "text" | "textarea" | "select" | "tel" | "email" | "url";

export interface QrField {
  id: string;
  label: string;
  type: FieldType;
  placeholder?: string;
  options?: { value: string; label: string }[];
  required?: boolean;
}

export interface QrTypeDef {
  id: string;
  label: string;
  icon: LucideIcon;
  color: string; // tailwind text color
  description: string;
  fields: QrField[];
  encode: (values: Record<string, string>) => string;
  defaults?: Record<string, string>;
}

export const QR_TYPES: QrTypeDef[] = [
  {
    id: "url",
    label: "Website",
    icon: LinkIcon,
    color: "text-violet-500",
    description: "Link to any website or landing page",
    fields: [{ id: "url", label: "Website URL", type: "url", placeholder: "https://example.com", required: true }],
    defaults: { url: "https://qr-kadombini.app" },
    encode: (v) => v.url || "https://example.com",
  },
  {
    id: "text",
    label: "Text",
    icon: FileText,
    color: "text-sky-500",
    description: "Plain text message",
    fields: [{ id: "text", label: "Your Text", type: "textarea", placeholder: "Type anything...", required: true }],
    defaults: { text: "Hello from QR Kadombini" },
    encode: (v) => v.text || "Hello",
  },
  {
    id: "wifi",
    label: "Wi-Fi",
    icon: Wifi,
    color: "text-emerald-500",
    description: "Auto-connect to your network",
    fields: [
      { id: "ssid", label: "Network Name (SSID)", type: "text", placeholder: "MyWiFi", required: true },
      { id: "password", label: "Password", type: "text", placeholder: "••••••••" },
      {
        id: "encryption",
        label: "Security",
        type: "select",
        options: [
          { value: "WPA", label: "WPA / WPA2 / WPA3" },
          { value: "WEP", label: "WEP" },
          { value: "nopass", label: "Open / No Password" },
        ],
      },
    ],
    defaults: { ssid: "MyNetwork", password: "password123", encryption: "WPA" },
    encode: (v) => `WIFI:T:${v.encryption || "WPA"};S:${v.ssid || ""};P:${v.password || ""};;`,
  },
  {
    id: "email",
    label: "Email",
    icon: Mail,
    color: "text-rose-500",
    description: "Open mail app with prefilled message",
    fields: [
      { id: "to", label: "Email Address", type: "email", placeholder: "hello@example.com", required: true },
      { id: "subject", label: "Subject", type: "text", placeholder: "Hello!" },
      { id: "body", label: "Message", type: "textarea", placeholder: "Your message..." },
    ],
    defaults: { to: "hello@example.com", subject: "Hi there!", body: "" },
    encode: (v) =>
      `mailto:${v.to || ""}?subject=${encodeURIComponent(v.subject || "")}&body=${encodeURIComponent(v.body || "")}`,
  },
  {
    id: "phone",
    label: "Phone",
    icon: Phone,
    color: "text-amber-500",
    description: "Tap to call number",
    fields: [{ id: "phone", label: "Phone Number", type: "tel", placeholder: "+1 234 567 890", required: true }],
    defaults: { phone: "+1234567890" },
    encode: (v) => `tel:${v.phone || ""}`,
  },
  {
    id: "sms",
    label: "SMS",
    icon: MessageSquare,
    color: "text-cyan-500",
    description: "Pre-filled SMS message",
    fields: [
      { id: "phone", label: "Phone Number", type: "tel", placeholder: "+1 234 567 890", required: true },
      { id: "message", label: "Message", type: "textarea", placeholder: "Your message..." },
    ],
    defaults: { phone: "+1234567890", message: "Hello!" },
    encode: (v) => `sms:${v.phone || ""}${v.message ? "?body=" + encodeURIComponent(v.message) : ""}`,
  },
  {
    id: "vcard",
    label: "vCard",
    icon: Contact,
    color: "text-indigo-500",
    description: "Share full contact card",
    fields: [
      { id: "firstname", label: "First Name", type: "text", placeholder: "John", required: true },
      { id: "lastname", label: "Last Name", type: "text", placeholder: "Doe" },
      { id: "phone", label: "Phone", type: "tel", placeholder: "+1234567890" },
      { id: "email", label: "Email", type: "email", placeholder: "john@example.com" },
      { id: "company", label: "Company", type: "text", placeholder: "ACME Corp" },
      { id: "title", label: "Job Title", type: "text", placeholder: "CEO" },
      { id: "website", label: "Website", type: "url", placeholder: "https://example.com" },
    ],
    defaults: { firstname: "John", lastname: "Doe", phone: "+1234567890", email: "john@example.com" },
    encode: (v) =>
      `BEGIN:VCARD\nVERSION:3.0\nN:${v.lastname || ""};${v.firstname || ""}\nFN:${v.firstname || ""} ${v.lastname || ""}\nTEL:${v.phone || ""}\nEMAIL:${v.email || ""}\nORG:${v.company || ""}\nTITLE:${v.title || ""}\nURL:${v.website || ""}\nEND:VCARD`,
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    icon: MessageCircle,
    color: "text-green-500",
    description: "Open WhatsApp chat with prefilled message",
    fields: [
      { id: "phone", label: "Phone (with country code)", type: "tel", placeholder: "+1234567890", required: true },
      { id: "message", label: "Message", type: "textarea", placeholder: "Hello!" },
    ],
    defaults: { phone: "1234567890", message: "Hi!" },
    encode: (v) => {
      const num = (v.phone || "").replace(/\D/g, "");
      const msg = encodeURIComponent(v.message || "");
      return `https://wa.me/${num}${msg ? "?text=" + msg : ""}`;
    },
  },
  {
    id: "location",
    label: "Location",
    icon: MapPin,
    color: "text-red-500",
    description: "Open in maps with coordinates",
    fields: [
      { id: "lat", label: "Latitude", type: "text", placeholder: "40.7128", required: true },
      { id: "lng", label: "Longitude", type: "text", placeholder: "-74.0060", required: true },
    ],
    defaults: { lat: "40.7128", lng: "-74.0060" },
    encode: (v) => `geo:${v.lat || "0"},${v.lng || "0"}`,
  },
  {
    id: "youtube",
    label: "YouTube",
    icon: Youtube,
    color: "text-red-600",
    description: "Link to YouTube video or channel",
    fields: [{ id: "url", label: "YouTube URL", type: "url", placeholder: "https://youtube.com/watch?v=...", required: true }],
    defaults: { url: "https://youtube.com" },
    encode: (v) => v.url || "https://youtube.com",
  },
  {
    id: "instagram",
    label: "Instagram",
    icon: Instagram,
    color: "text-pink-500",
    description: "Link to Instagram profile",
    fields: [{ id: "username", label: "Username", type: "text", placeholder: "username", required: true }],
    defaults: { username: "instagram" },
    encode: (v) => `https://instagram.com/${(v.username || "").replace(/^@/, "")}`,
  },
  {
    id: "facebook",
    label: "Facebook",
    icon: Facebook,
    color: "text-blue-600",
    description: "Link to Facebook page",
    fields: [{ id: "url", label: "Facebook URL", type: "url", placeholder: "https://facebook.com/page", required: true }],
    defaults: { url: "https://facebook.com" },
    encode: (v) => v.url || "https://facebook.com",
  },
  {
    id: "telegram",
    label: "Telegram",
    icon: Send,
    color: "text-sky-500",
    description: "Open Telegram chat",
    fields: [{ id: "username", label: "Username", type: "text", placeholder: "username", required: true }],
    defaults: { username: "telegram" },
    encode: (v) => `https://t.me/${(v.username || "").replace(/^@/, "")}`,
  },
  {
    id: "audio",
    label: "Audio",
    icon: Music,
    color: "text-purple-500",
    description: "Link to audio file or playlist",
    fields: [{ id: "url", label: "Audio URL", type: "url", placeholder: "https://example.com/song.mp3", required: true }],
    defaults: { url: "https://example.com/audio.mp3" },
    encode: (v) => v.url || "",
  },
];

export const getQrType = (id: string): QrTypeDef => QR_TYPES.find((t) => t.id === id) || QR_TYPES[0];
