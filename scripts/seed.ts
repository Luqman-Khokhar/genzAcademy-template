/**
 * Seeds courses, two sample diplomas and the first admin account.
 * Safe to re-run: existing records are left untouched.
 *
 *   npm run seed
 */
import { randomBytes } from "node:crypto";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { Course } from "../src/lib/models/Course";
import { Diploma } from "../src/lib/models/Diploma";
import { Admin } from "../src/lib/models/Admin";

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/genz_academy";

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const D = "[Duration]";
const F = "[Fee]";

type Seed = {
  code: string; title: string; kind: string; color: string; description: string;
  duration?: string; fee?: string; students?: number; live?: boolean;
  modules?: { title: string; meta?: string; topics?: string[] }[];
  overview?: string; faqs?: { question: string; answer: string }[];
};

const courses: Seed[] = [
  {
    code: "DIT", title: "Diploma in Information Technology", kind: "Diploma", color: "#2B1B6B",
    description: "Computer fundamentals, MS Office, internet, basic programming and databases in one complete diploma.",
    duration: "1 Year", fee: "30,000", students: 64,
    modules: [{ title: "Computer fundamentals" }, { title: "MS Office" }, { title: "Programming basics" }, { title: "Databases" }],
  },
  {
    code: "CIT", title: "Certificate in Information Technology", kind: "Certificate", color: "#1E6FB8",
    description: "A shorter route through core computer skills for students and working professionals.",
    duration: "6 Months", fee: "18,000", students: 38,
    modules: [{ title: "Computer basics" }, { title: "Office tools" }, { title: "Internet and email" }],
  },
  {
    code: "WEB", title: "Web Development", kind: "Professional", color: "#C2410C",
    description: "HTML, CSS, JavaScript and modern frameworks. Build and publish real websites.",
    overview: "HTML, CSS, JavaScript and modern frameworks. Build and publish real websites, and finish with a portfolio you can show clients and employers.",
    duration: "6 Months", fee: "28,000", students: 29,
    modules: [
      { title: "HTML and CSS", meta: "[Weeks] · Foundations", topics: ["Page structure and semantic HTML", "Styling, colors and typography", "Flexbox and grid layouts", "Responsive design for phones"] },
      { title: "JavaScript", meta: "[Weeks] · Making pages interactive", topics: ["Variables, functions and logic", "Working with the DOM", "Forms and validation", "Fetching data from APIs"] },
      { title: "React basics", meta: "[Weeks] · Modern frameworks", topics: ["Components and props", "State and events", "Routing between pages", "Deploying a React app"] },
      { title: "Final project", meta: "[Weeks] · Portfolio", topics: ["Plan and design a full website", "Build it with guidance", "Publish it online", "Present it to the class"] },
    ],
  },
  {
    code: "GD", title: "Graphic Design", kind: "Professional", color: "#8A1F6A",
    description: "Photoshop, Illustrator and design basics for social media, print and branding.",
    duration: "6 Months", fee: "25,000", students: 33,
    modules: [{ title: "Design principles" }, { title: "Photoshop" }, { title: "Illustrator" }],
  },
  { code: "DM", title: "Digital Marketing", kind: "Professional", color: "#17578F", description: "Social media, ads and SEO to grow a business or start freelancing online." },
  { code: "VE", title: "Video Editing", kind: "Professional", color: "#6E1854", description: "Edit reels, YouTube videos and ads with Premiere Pro and CapCut." },
  { code: "FL", title: "Freelancing", kind: "Professional", color: "#9A330B", description: "Set up Fiverr and Upwork profiles, win your first clients and get paid." },
  {
    code: "MS", title: "MS Office", kind: "Short course", color: "#2F7A3A",
    description: "Word, Excel and PowerPoint for office work, assignments and everyday tasks.",
    duration: "2 Months", fee: "8,000", students: 51,
    modules: [{ title: "Word" }, { title: "Excel" }, { title: "PowerPoint" }],
  },
  {
    code: "PY", title: "Python Programming", kind: "Short course", color: "#3D2A8F",
    description: "Start coding from zero with problem solving, small projects and logic building.",
    duration: "3 Months", fee: "12,000", students: 0,
    modules: [{ title: "Python basics" }, { title: "Logic building" }, { title: "Mini projects" }],
  },
  { code: "XL", title: "Advanced Excel", kind: "Short course", color: "#1F5A28", description: "Formulas, pivot tables and dashboards for office and accounts jobs." },
  { code: "APP", title: "Mobile App Development", kind: "Professional", color: "#2B1B6B", description: "Build Android and iOS apps with React Native, from first screen to app store." },
  { code: "CAD", title: "AutoCAD", kind: "Professional", color: "#1E6FB8", description: "2D drafting and 3D basics for civil, architecture and mechanical work." },
  { code: "EC", title: "E-commerce", kind: "Professional", color: "#C2410C", description: "Set up and run an online store on Shopify or Daraz, from listings to orders." },
  { code: "CS", title: "Cyber Security Basics", kind: "Professional", color: "#8A1F6A", description: "Protect accounts, networks and data, and learn how common attacks work." },
  { code: "CB", title: "Computer Basics", kind: "Short course", color: "#2F7A3A", description: "Your first steps: using Windows, files, the internet and email with confidence." },
  { code: "IP", title: "Urdu InPage and Typing", kind: "Short course", color: "#3D2A8F", description: "Fast English and Urdu typing, plus InPage for composing documents." },
];

const defaultFaqs = [
  { question: "Do I need any computer experience?", answer: "No. The first module starts from the basics, so complete beginners can join. Knowing how to use a computer and the internet helps." },
  { question: "Do I need my own laptop?", answer: "Not for classes, as every student gets a system in the lab. A laptop at home helps you practise between classes." },
  { question: "Can I pay the fee in installments?", answer: "[Explain the installment plan, for example how many parts and when each is due.]" },
  { question: "What happens if I miss a class?", answer: "[Explain the make-up or recorded-class policy.]" },
];

const diplomas = [
  { regNo: "1200-142", studentName: "Ayesha Siddiqui", fatherName: "Muhammad Siddiqui", course: "Information Technology", duration: "1 Year", grade: "A+", obtainedMarks: 455, totalMarks: 500, issuedAt: new Date(Date.UTC(2026, 9, 15)) },
  { regNo: "1200-087", studentName: "Hamza Ali", fatherName: "Ali Raza", course: "Web Development", duration: "6 Months", grade: "A", obtainedMarks: 420, totalMarks: 500, issuedAt: new Date(Date.UTC(2026, 8, 2)) },
  ...[
    ["Bilal Ahmed", "Ahmed Khan"], ["Sana Tariq", "Tariq Mehmood"], ["Usama Javed", "Javed Iqbal"], ["Hira Nadeem", "Nadeem Akhtar"],
    ["Fahad Raza", "Raza Hussain"], ["Maryam Aslam", "Muhammad Aslam"], ["Zain Abbas", "Abbas Ali"], ["Iqra Shahid", "Shahid Anwar"],
  ].map(([studentName, fatherName], i) => ({
    regNo: `1200-${201 + i}`, studentName, fatherName, course: ["Information Technology", "Web Development"][i % 2], duration: i % 2 ? "6 Months" : "1 Year",
    grade: ["A+", "A", "B+"][i % 3], obtainedMarks: 380 + i * 12, totalMarks: 500, issuedAt: new Date(Date.UTC(2026, 9, 1 + i)),
  })),
];

async function main() {
  await mongoose.connect(MONGODB_URI);
  console.log(`Connected to ${MONGODB_URI.replace(/\/\/.*@/, "//***@")}`);
  await Promise.all([Course.syncIndexes(), Diploma.syncIndexes(), Admin.syncIndexes()]);

  // `npm run seed -- --reset` wipes and reseeds a demo database that visitors have edited.
  if (process.argv.includes("--reset")) {
    if (process.env.DEMO_MODE !== "true") throw new Error("--reset only runs with DEMO_MODE=true");
    await Promise.all([Course.deleteMany({}), Diploma.deleteMany({}), Admin.deleteMany({})]);
    console.log("Demo data cleared");
  }

  let added = 0;
  for (const [i, c] of courses.entries()) {
    const s = slug(c.title);
    const res = await Course.updateOne(
      { slug: s, deletedAt: null },
      {
        $setOnInsert: {
          slug: s, code: c.code, title: c.title, kind: c.kind, color: c.color,
          description: c.description, overview: c.overview ?? "",
          duration: c.duration ?? D, fee: c.fee ?? F, students: c.students ?? 0,
          live: c.live ?? c.code !== "PY",
          nextBatch: "[Start date]", classSize: "[XX] students", timings: "Morning · Evening",
          modules: (c.modules ?? []).map((m) => ({ title: m.title, meta: m.meta ?? "", topics: m.topics ?? [] })),
          faqs: c.faqs ?? defaultFaqs, sortOrder: i + 1, deletedAt: null,
        },
      },
      { upsert: true },
    );
    added += res.upsertedCount;
  }
  console.log(`Courses: ${added} added, ${courses.length - added} already present`);

  let dAdded = 0;
  for (const d of diplomas) {
    const res = await Diploma.updateOne(
      { regNo: d.regNo, deletedAt: null },
      { $setOnInsert: { ...d, award: "Diploma", source: "excel", deletedAt: null } },
      { upsert: true },
    );
    dAdded += res.upsertedCount;
  }
  console.log(`Sample diplomas: ${dAdded} added`);

  if ((await Admin.countDocuments({ deletedAt: null })) === 0) {
    const email = (process.env.ADMIN_EMAIL || "admin@example.com").trim().toLowerCase();
    const name = process.env.ADMIN_NAME?.trim() || "Administrator";
    const generated = !process.env.ADMIN_PASSWORD;
    const password = process.env.ADMIN_PASSWORD || randomBytes(9).toString("base64url");
    await Admin.create({ name, email, role: "admin", passwordHash: await bcrypt.hash(password, 12) });
    console.log(`Admin created: ${email}`);
    if (generated) console.log(`Generated password (shown once, change it in Settings): ${password}`);
  } else {
    console.log("Admin account already exists — skipped");
  }

  await mongoose.disconnect();
}

main().catch(async (err) => {
  console.error(err);
  await mongoose.disconnect();
  process.exit(1);
});
