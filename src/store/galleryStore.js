import create from 'zustand';

export const useGalleryStore = create((set) => ({
  banners: [],
  
  addBanner: (image) => {
    set((state) => ({
      banners: [...state.banners, image],
    }));
  },
  
  removeBanner: (index) => {
    set((state) => ({
      banners: state.banners.filter((_, i) => i !== index),
    }));
  },
  
  reorderBanners: (newOrder) => {
    set({ banners: newOrder });
  },
}));
