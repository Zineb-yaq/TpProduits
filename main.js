import { PRODUCTS } from "./data/products.js";

console.log("\n=== ÉTAPE 7 : AJOUT D'UN NOUVEAU PRODUIT ===");



const delay = (ms) => new Promise(res => setTimeout(res, ms));


const addProduct = async (list, newP) => {
    await delay(300);
    const id = Math.max(...list.map(p => p.id)) + 1;
    return [...list, { id, ...newP }];
};

const mainAsync = async () => {
    try {
        const newList = await addProduct(PRODUCTS, {
            name: "Savon",
            category: "Hygiene",
            price: 5,
            currency: "MAD",
            quantity: 10,
            expiryDate: "2026-01-01",
            tags: ["hygiene"]
        });

        console.log("Après ajout :", newList.length, "produits");
        
        
        console.log("\n=== LISTE COMPLÈTE AVEC LE NOUVEAU PRODUIT ===");
        newList.forEach(p => console.log(`${p.id}. ${p.name} - ${p.price}${p.currency}`));
        
    } catch (error) {
        console.error("Erreur lors de l'ajout :", error);
    }
};


mainAsync();