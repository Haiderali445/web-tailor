import { initializeApp } from "firebase/app";
import { getFirestore, collection, getDocs, deleteDoc, doc, addDoc, serverTimestamp } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyB4PWTqnPvdrnZ5HTYO56xoXmKCqdLjvzE",
  authDomain: "web-tailor.firebaseapp.com",
  projectId: "web-tailor",
  storageBucket: "web-tailor.firebasestorage.app",
  messagingSenderId: "921361772972",
  appId: "1:921361772972:web:81c7f2416dea8302040a09",
};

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

    console.log("Seeding Maham's Home Darzi collection...");
    for (const product of ladiesDarziProducts) {
      await addDoc(collection(db, "products"), {
        ...product,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      console.log(`Stitched & Listed: ${product.title}`);
    }
    console.log("Catalog successfully updated to local female home darzi styles!");
  } catch (err: unknown) {
    const errorMessage = err instanceof Error ? err.message : String(err);
    console.error("Failed to seed darzi items:", errorMessage);
  }
}

clearAndSeedDarzi();