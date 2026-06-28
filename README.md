# Avatar Creator App 🎨

An interactive avatar creation application with authentication, profile setup, gallery management, and a customizable 2D cartoon character editor.

## Features

### 🔐 Authentication
- Email and password login system
- Profile setup with name and username

### 📸 Gallery Management
- Permission-based gallery access
- Upload up to 3 banner images
- Drag-and-drop support
- Slider view with navigation

### 🎨 Avatar Customizer

Create and customize your unique 2D cartoon character with:

#### Appearance Options
- **Skin Tones**: Fair, Peachy, Tan, Brown, Dark
- **Hair Styles**: Short Messy, Long Straight, Curly, Spiky, Punk, Wavy, Bald, Braids
- **Hair Colors**: 8 different color options
- **Eyes**: Round, Almond, Cat, Anime, Sleepy
- **Eye Colors**: Multiple color choices
- **Face Expressions**: Neutral, Happy, Cool, Goofy, Mischievous, Confused
- **Mouth Styles**: Smile, Big Smile, Open, Open Happy, Duck, Smirk, Tongue Out
- **Clothing**: Hoodie, T-Shirt, Tank Top, Jacket, Sweater, Dress, Suit
- **Clothing Colors**: 8 vibrant color options
- **Accessories**: Glasses, Sunglasses, Hat, Beanie, Crown, Headphones, Scarf, Bow Tie, Necklace, Rings, Bracelets, Earrings

## Project Structure

```
src/
├── components/
│   ├── avatar/
│   │   ├── AvatarCanvas.jsx
│   │   ├── AvatarCustomizer.jsx
│   │   └── customizers/
│   │       ├── SkinSelector.jsx
│   │       ├── HairCustomizer.jsx
│   │       ├── FaceCustomizer.jsx
│   │       ├── ClothingCustomizer.jsx
│   │       └── AccessoriesCustomizer.jsx
│   └── gallery/
│       ├── GalleryUploader.jsx
│       └── BannerSlider.jsx
├── pages/
│   ├── auth/
│   │   ├── LoginPage.jsx
│   │   └── ProfileSetupPage.jsx
│   ├── gallery/
│   │   └── GalleryPage.jsx
│   └── avatar/
│       └── AvatarEditorPage.jsx
├── store/
│   ├── authStore.js
│   ├── avatarStore.js
│   └── galleryStore.js
├── styles/
│   └── [All CSS files]
├── utils/
│   └── avatarRenderer.js
└── App.jsx
```

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone https://github.com/Imrunness/Brute1-website.git
cd Brute1-website
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm start
```

The app will open at `http://localhost:3000`

## Usage Flow

1. **Login Page** → Enter email and password
2. **Profile Setup** → Complete name and username
3. **Gallery Page** → Grant permission and upload 1-3 banner images
4. **Avatar Editor** → Customize your character

## Technology Stack

- **React 18** - UI framework
- **React Router v6** - Navigation
- **Zustand** - State management
- **Canvas API** - Avatar rendering
- **React Dropzone** - File upload
- **CSS3** - Styling

## Features Implemented

✅ Multi-step authentication flow
✅ Profile completion required
✅ Gallery with drag-and-drop uploads
✅ Permission-based access system
✅ Interactive avatar customizer
✅ Real-time avatar preview
✅ Local storage for avatar data
✅ Responsive design
✅ Beautiful gradient UI
✅ Smooth animations and transitions

## Future Enhancements

- Backend API integration
- User account persistence
- Avatar export (PNG, SVG)
- Social sharing features
- More customization options
- Animation support

## License

MIT License
