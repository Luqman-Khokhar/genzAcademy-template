/** Public, non-secret site configuration shared by server and client code. */
export const site = {
  name: "GenZ Academy",
  shortName: "GenZ",
  tagline: "Practical computer education with diplomas you can verify online.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  phone: {
    display: "0300 0000000",
    international: "+92 300 0000000",
    tel: "+923000000000",
    whatsapp: "https://wa.me/923000000000",
  },
  email: "hello@example.com",
  address: {
    line1: "123 Main Street, City Centre",
    line2: "Your City, District, Pakistan",
    short: "123 Main Street, City Centre, Your City",
    full: "GenZ Academy, 123 Main Street, City Centre, Your City, Your Region, Pakistan",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=GenZ+Academy",
  },
  city: "Your City",
  // Placeholders from the design — replace with real values.
  nextBatch: "[NEXT BATCH DATE]",
  established: "[YEAR]",
  // Founder photos go in public/founders/; set `image` once they arrive.
  founders: [
    { name: "[Founder name]", role: "Co-founder", image: null },
    { name: "[Founder name]", role: "Co-founder", image: null },
  ] as { name: string; role: string; image: string | null }[],
  stats: [
    { value: 10, suffix: "+", label: "Years of teaching" },
    { value: 5000, suffix: "+", label: "Students trained" },
    { value: 24, suffix: "", label: "Courses offered" },
    { value: 32, suffix: "", label: "Computer systems in labs" },
  ],
  timings: [
    { days: "Monday – Saturday", hours: "[9:00 am – 8:00 pm]" },
    { days: "Sunday", hours: "[Closed]" },
  ],
} as const;

export const diplomaVerifyUrl = (regNo: string) =>
  `${site.url}/diploma?id=${encodeURIComponent(regNo)}`;
