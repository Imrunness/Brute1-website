import create from 'zustand';

const defaultAvatarState = {
  skin: 'peachy',
  hair: 'short-messy',
  hairColor: '#8B4513',
  face: 'neutral',
  eyes: 'round',
  eyeColor: '#2C3E50',
  mouth: 'smile',
  clothing: 'hoodie',
  clothingColor: '#FF6B6B',
  accessories: [],
  background: '#E8F4F8',
};

export const useAvatarStore = create((set) => ({
  avatar: defaultAvatarState,
  
  updateAvatar: (updates) => {
    set((state) => ({
      avatar: { ...state.avatar, ...updates },
    }));
  },
  
  addAccessory: (accessory) => {
    set((state) => ({
      avatar: {
        ...state.avatar,
        accessories: [...state.avatar.accessories, accessory],
      },
    }));
  },
  
  removeAccessory: (index) => {
    set((state) => ({
      avatar: {
        ...state.avatar,
        accessories: state.avatar.accessories.filter((_, i) => i !== index),
      },
    }));
  },
  
  resetAvatar: () => {
    set({ avatar: defaultAvatarState });
  },
}));
