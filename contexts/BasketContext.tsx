'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { BasketService } from '@/services/basket.service';
import { ShopService } from '@/services/shop.service'; // <--- AJOUT IMPORTANT
import { useAuth } from '@/contexts/AuthContext';

// Interface propre pour l'affichage
export interface CleanBasketItem {
    id: number;          // ID de la ligne panier
    productId: string;   // ID du produit
    name: string;
    price: number;
    quantity: number;
    image: string;
}

interface BasketContextType {
    basketItems: CleanBasketItem[];
    cartTotal: number;
    loading: boolean;
    refreshBasket: () => void;
    addToBasket: (product: any, quantity?: number) => Promise<void>;
    removeFromBasket: (itemId: number) => Promise<void>;
    updateQuantity: (itemId: number, quantity: number) => Promise<void>;
    clearCart: () => Promise<void>;
}

const BasketContext = createContext<BasketContextType | undefined>(undefined);

export function BasketProvider({ children }: { children: React.ReactNode }) {
    const { user, isAuthenticated } = useAuth();
    const [basketItems, setBasketItems] = useState<CleanBasketItem[]>([]);
    const [loading, setLoading] = useState(false);

    // --- C'EST ICI QUE LA MAGIE OPÈRE ---
    const refreshBasket = async () => {
        if (!isAuthenticated || !user?.id) {
            setBasketItems([]);
            return;
        }
        
        try {
            setLoading(true);
            
            // 1. On récupère les lignes du panier (IDs + Quantités)
            const basketData = await BasketService.getBasketItems(user.id);
            const rawItems = Array.isArray(basketData) ? basketData : [];

            // 2. On va chercher les détails complets pour chaque produit manquant
            // On utilise Promise.all pour charger tous les produits en parallèle (rapide)
            const fullItems = await Promise.all(rawItems.map(async (item: any) => {
                
                // Préparation des données de base
                let name = item.productName || item.ProductName || "Produit sans nom";
                let price = Number(item.unitPrice ?? item.UnitPrice ?? item.price ?? item.Price ?? 0);
                let image = item.pictureUrl || item.PictureUrl || "";

                // SI MANQUE D'INFOS : On appelle l'API Produit pour compléter
                if (name === "Produit sans nom" || price === 0) {
                    try {
                        const productDetails = await ShopService.getProductById(item.productId);
                        if (productDetails) {
                            name = productDetails.name || name;
                            price = Number(productDetails.price) || price;
                            image = productDetails.imageUrls?.[0] || productDetails.imageUrl || image;
                        }
                    } catch (err) {
                        console.warn(`Impossible de charger le produit ${item.productId}`);
                    }
                }

                return {
                    id: item.id || item.Id,
                    productId: item.productId,
                    name: name,
                    price: price,
                    quantity: Number(item.quantity ?? item.Quantity ?? 1),
                    image: image
                };
            }));

            console.log("Panier Complet (Fusionné):", fullItems);
            setBasketItems(fullItems);

        } catch (error) {
            console.error("Erreur chargement panier complet", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        refreshBasket();
    }, [isAuthenticated, user]);

    // Calcul du total
    const cartTotal = basketItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

    // --- ACTIONS ---

    const addToBasket = async (product: any, quantity = 1) => {
        if (!user) { alert("Connectez-vous !"); return; }

        try {
            const dto = {
                ProductId: product.id,
                ProductName: product.name,
                UnitPrice: Number(product.price),
                Quantity: Number(quantity),
                PictureUrl: product.imageUrls?.[0] || product.imageUrl,
                UserId: user.id
            };
            
            await BasketService.addToBasket(dto as any);
            // On recharge tout pour être sûr d'avoir les données à jour
            await refreshBasket();
        } catch (error) {
            console.error("Erreur ajout", error);
        }
    };

    const removeFromBasket = async (itemId: number) => {
        try {
            await BasketService.removeFromBasket(itemId);
            setBasketItems(prev => prev.filter(i => i.id !== itemId));
        } catch (error) {
            console.error("Erreur suppression", error);
        }
    };

    const updateQuantity = async (itemId: number, quantity: number) => {
        if (quantity < 1) return;
        try {
            // On retrouve l'élément actuel pour ne pas perdre les infos
            const currentItem = basketItems.find(i => i.id === itemId);
            if (!currentItem) return;

            const dto = {
                Id: itemId,
                ProductId: currentItem.productId,
                ProductName: currentItem.name,
                UnitPrice: currentItem.price,
                Quantity: quantity,
                PictureUrl: currentItem.image,
                UserId: user.id
            };

            await BasketService.updateBasketItem(itemId, dto as any);
            
            // Mise à jour locale immédiate pour fluidité
            setBasketItems(prev => prev.map(item => 
                item.id === itemId ? { ...item, quantity: quantity } : item
            ));
            
        } catch (error) {
            console.error("Erreur quantité", error);
            refreshBasket(); // En cas d'erreur, on recharge le vrai état
        }
    };

    const clearCart = async () => {
        try {
            await Promise.all(basketItems.map(item => BasketService.removeFromBasket(item.id)));
            setBasketItems([]);
        } catch (error) { console.error(error); }
    };

    return (
        <BasketContext.Provider value={{ 
            basketItems, cartTotal, loading, refreshBasket, addToBasket, removeFromBasket, updateQuantity, clearCart 
        }}>
            {children}
        </BasketContext.Provider>
    );
}

export const useBasket = () => {
    const context = useContext(BasketContext);
    if (!context) throw new Error("useBasket error");
    return context;
};