export interface Producto {
  id: number;
  name: string;
  price: number;
  imageUrl: string;
  category: string;
  description: string;
  inStock: string; // ← debe ser string, no boolean, porque el backend manda "true"/"false"
}