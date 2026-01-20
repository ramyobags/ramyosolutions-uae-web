export const siteConfig = {
  name: "Ramyo Labs",
  legalName: "Ramyo Labs L.L.C-FZ",
  description:
    "Dubai-based blockchain consulting and smart contract development on Solana. Made by Austrians, operating in the UAE, serving US clients.",
  email: "ramyoholdings@gmail.com",
  phoneE164: "+971552029551",
  address: {
    streetAddress:
      "Meydan Grandstand, 6th floor, Meydan Road, Nad Al Sheba",
    addressLocality: "Dubai",
    addressCountry: "AE",
  },
} as const

export function getSiteUrl(): string {
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL
  if (envUrl) return envUrl.replace(/\/+$/, "")

  const vercel = process.env.VERCEL_URL
  if (vercel) return `https://${vercel}`

  return "http://localhost:3000"
}
