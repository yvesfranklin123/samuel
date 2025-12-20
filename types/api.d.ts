/**
 * ACROPOLE ECOMMERCE - TYPES DÉFINITIONS
 * Basé sur la spécification Swagger v1
 * Mise à jour : Typage strict (Suppression des 'any')
 */

// ==========================================
// --- SECTION : AUTHENTIFICATION & USERS ---
// ==========================================

export interface LoginDto {
  userName?: string;
  password?: string;
}

export interface RefreshTokenDto {
  refreshToken?: string;
}

export interface ResetPasswordDto {
  userId?: string; // Format UUID
  password?: string;
}

export interface User {
  id: string; // Format UUID
  firstName?: string;
  lastName?: string;
  email?: string;
  phoneNumber?: string;
  
  // Champs Démographiques & Préférences
  dateOfBirth?: string; // Format ISO Date (ex: 2005-12-09T11:54:45.723Z)
  gender?: string;      // 'M', 'F', etc.
  preferredLanguage?: string;
  
  // Consentement & Media
  consentPrivacyPolicy?: boolean;
  profilePicture?: string | null;
  
  // Infos systèmes & Relations
  // 'Record<string, unknown>' remplace 'any' pour un objet JSON générique sécurisé
  keycloakInfos?: Record<string, unknown> | null; 
  
  // On utilise les types déjà définis plus bas
  basketItems?: BasketItemDto[] | null;
  discountCode?: string | null;
  discount?: Discount | null;
  
  // Dates système
  createdAt?: string;
  updatedAt?: string;
}

/**
 * DTO pour la création (Inscription)
 * Omit<User, 'id'> signifie : "Prends tout ce qu'il y a dans User SAUF l'id et les champs systèmes"
 */
export interface CreateUserDto extends Omit<User, 'id' | 'createdAt' | 'updatedAt' | 'keycloakInfos' | 'basketItems' | 'discount'> {
  password?: string;
}

export interface UpdateUserDto {
  id?: string;
  firstName?: string;
  lastName?: string;
  dateOfBirth?: string;
  gender?: string;
  email?: string;
  preferredLanguage?: string;
  phoneNumber?: string;
  profilePicture?: string | null;
}

// ==========================================
// --- SECTION : CATALOGUE (PRODUCTS)     ---
// ==========================================

export interface Category {
  pictureUrl: any;
  productCount: number;
  id: number;
  name: string;
  description?: string;
  imageUrl?: string;
  isActive?: boolean;
}

export interface SubCategory extends Category {
  categoryId: number;
}

export interface Product {
  imageUrls: any;
  categoryName: ReactNode;
  oldPrice: any;
  id: string; // Format UUID
  name: string;
  description?: string;
  shortDescription?: string;
  price: number;
  isPublished: boolean;
  isAvailable: boolean;
  categoryId: number;
  subCategoryId?: number;
}

export interface ProductImage {
  id?: string;
  title?: string;
  url: string;
  isMain?: boolean;
  isActive?: boolean;
  productId?: string;
}

// ==========================================
// --- SECTION : PANIER & PROMOTIONS      ---
// ==========================================

export interface BasketItemDto {
  userId?: string;
  productId: string;
  quantity: number;
  // Ajout optionnel si l'API renvoie parfois les détails du produit imbriqués
  productDetails?: Product; 
}

export interface Discount {
  createdAt?: string;
  updatedAt?: string;
  code?: string;
  name?: string;
  description?: string;
  type?: string;
  amount: number;
  minimumOrderAmount: number;
  maximumOrderAmount: number;
  status?: string;
  startDate: string;
  endDate: string;
}

export interface DiscountDto {
  name?: string;
  description?: string;
  type?: string;
  amount: number;
  minimumOrderAmount: number;
  maximumOrderAmount: number;
  status?: string;
}

// ==========================================
// --- SECTION : ENGAGEMENT & FEEDBACK    ---
// ==========================================

export interface ProductReview {
  productId?: string;
  userId?: string;
  rate?: number;
  comment?: string;
}

export interface PollDto {
  title: string;
  description?: string;
  isPublished?: boolean;
}

export interface PollQuestionDto {
  pollId?: number;
  question: string;
  questionType: string;
  isRequired?: boolean;
  order?: number;
}

export interface PollAnswerDto {
  pollQuestionId?: number;
  answer: string;
  order?: number;
}

export interface PollUserParticipationDto {
  pollId?: number;
  userId?: string;
  completionDate?: string;
}

// ==========================================
// --- SECTION : CONFIGURATION (SETTINGS) ---
// ==========================================

export interface SettingDto {
  name: string;
  value?: string;
}

// ==========================================
// --- SECTION : RÉPONSES PAGINÉES        ---
// ==========================================

export interface PaginatedResponse<T> {
  index: number;
  size: number;
  count: number;
  data?: T[];
}

export interface ApiResponse {
  success: boolean;
  message?: string;
}