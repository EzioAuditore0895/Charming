export interface PortfolioItem {
  id: string;
  title: string;
  category: 'Tazas' | 'Textil' | 'Papelería' | 'Regalos';
  image: string;
  imageAlt: string;
  shape: 'portrait' | 'landscape' | 'square';
}
