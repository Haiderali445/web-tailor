import { initializeApp } from "firebase/app";
import { getFirestore, collection, getDocs, deleteDoc, doc, addDoc, serverTimestamp } from "firebase/firestore";
import * as fs from "fs";
import * as path from "path";

// Simple robust helper to parse and load .env file variables in a Node runtime
function loadEnv() {
  const envPath = path.resolve(process.cwd(), ".env");
  if (!fs.existsSync(envPath)) {
    console.error("Warning: No .env file found at " + envPath);
    return;
  }
  const content = fs.readFileSync(envPath, "utf-8");
  for (const line of content.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const match = trimmed.match(/^([^=]+)=(.*)$/);
    if (match) {
      const key = match[1].trim();
      let val = match[2].trim();
      // Strip surrounding quotes
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      process.env[key] = val;
    }
  }
}

// Load configurations
loadEnv();

const firebaseConfig = {
  apiKey: process.env.VITE_FIREBASE_API_KEY,
  authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.VITE_FIREBASE_APP_ID,
};

// Validate that essential keys are present
if (!firebaseConfig.apiKey || !firebaseConfig.projectId) {
  console.error("Error: Firebase credentials are missing in your .env file.");
  console.error("Please copy .env.example to .env and populate it with your project settings.");
  process.exit(1);
}

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const ladiesDarziProducts = [
  {
    title: "Classic Embroidered Lawn Kameez Shalwar",
    description: "Everyday summer elegance. Custom stitched 3-piece lawn suit featuring neckline embroidery, stylized daman lace work, and a matching dyed shalwar or izaar.",
    estimatedDays: 5,
    images: [],
    sizes: [
      { size: "Small", price: 2500 },
      { size: "Medium", price: 2500 },
      { size: "Large", price: 2800 },
      { size: "Custom Measurements", price: 3000 },
    ],
  },
  {
    title: "Chiffon Festive Peplum & Sharara",
    description: "Stunning formal wear for dholkis and weddings. Short heavily-embellished peplum kameez paired with a flowing flared sharara and finished organza dupatta.",
    estimatedDays: 10,
    images: [],
    sizes: [
      { size: "Small", price: 6500 },
      { size: "Medium", price: 7000 },
      { size: "Large", price: 7500 },
      { size: "Custom Measurements", price: 8000 },
    ],
  },
  {
    title: "Designer Cut-Work Cotton Net Suit",
    description: "Sophisticated formal cotton net kameez with intricate laser cut-work borders, pearl dori detailing, and raw silk trouser styling.",
    estimatedDays: 7,
    images: [],
    sizes: [
      { size: "Small", price: 4000 },
      { size: "Medium", price: 4200 },
      { size: "Large", price: 4500 },
      { size: "Custom Measurements", price: 4800 },
    ],
  },
  {
    title: "Casual Daily Wear Printed Kurti & Pants",
    description: "Comfortable and neat office/college wear stitched kurti with trendy straight cigarette pants or traditional loose shalwar options.",
    estimatedDays: 4,
    images: [],
    sizes: [
      { size: "Small", price: 1500 },
      { size: "Medium", price: 1500 },
      { size: "Large", price: 1800 },
      { size: "Custom Measurements", price: 2000 },
    ],
  },
  {
    title: "Bridal Walima Maxi & Heavy Dupatta",
    description: "Masterfully crafted custom bridal gown featuring intricate dabka, tilla, and stone handwork from top to bottom with a heavy trailing border.",
    estimatedDays: 20,
    images: [],
    sizes: [
      { size: "Standard Fitting", price: 35000 },
      { size: "Custom Measurements", price: 40000 },
    ],
  },
  {
    title: "Velvet Shawl & Winter Karandi Suit",
    description: "Cozy winter wear featuring thick karandi fabric kameez paired with an embroidered shawl and warm trouser styling.",
    estimatedDays: 6,
    images: [],
    sizes: [
      { size: "Small", price: 3500 },
      { size: "Medium", price: 3800 },
      { size: "Large", price: 4000 },
      { size: "Custom Measurements", price: 4300 },
    ],
  },
];

async function clearAndSeedDarzi() {
  try {
    console.log("Clearing old catalog items...");
    const querySnapshot = await getDocs(collection(db, "products"));
    const deletePromises = querySnapshot.docs.map((productDoc) =>
      deleteDoc(doc(db, "products", productDoc.id))
    );
    await Promise.all(deletePromises);
    console.log(`Removed ${querySnapshot.size} old product(s).`);

    console.log("Seeding Catalog collection...");
    for (const product of ladiesDarziProducts) {
      await addDoc(collection(db, "products"), {
        ...product,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      console.log(`Stitched & Listed: ${product.title}`);
    }
    console.log("Catalog successfully updated to local styles!");
  } catch (err: unknown) {
    const errorMessage = err instanceof Error ? err.message : String(err);
    console.error("Failed to seed items:", errorMessage);
  }
}

clearAndSeedDarzi();