![React Native](https://img.shields.io/badge/React%20Native-0.84-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-Enabled-blue)
![Platform](https://img.shields.io/badge/Platform-Android%20%7C%20iOS-green)
![License](https://img.shields.io/badge/License-MIT-orange)

# WallSpace 🌌

A **modern wallpaper app** built with React Native — fast, smooth, and designed for a premium browsing experience.

🔥 Discover high-quality wallpapers  
⚡ Smooth animations & performance  
📱 Built for modern mobile devices  

🚧 Actively developed and improving based on user feedback.

## 📥 Try the App

Currently available via **Google Play Closed Testing**:

👉 https://play.google.com/apps/testing/com.parag.wallspace

> Note: Access requires joining the tester program.

## ✨ Features

- **Infinite Browsing**: Explore a vast collection of high-resolution wallpapers.
- **Categorized Search**: Find exactly what you're looking for with intuitive categories and advanced search.
- **Preview & Set**: Preview wallpapers in full-screen mode and set them directly to your home or lock screen.
- **Personalized Favourites**: Save your favorite wallpapers locally for quick access anytime.
- **Offline Ready**: Robust caching and network state management ensure a smooth experience even with spotty connectivity.
- **Modern UI/UX**: Clean design with smooth animations, haptic feedback, and intuitive navigation.

## 📸 Screenshots

| 🏠 Home Screen | 🔍 Search Screen | 🖼️ Viewer Screen |
| :---: | :---: | :---: |
| <img src="./assets/screenshots/HomeScreen.jpg" width="60%" /> | <img src="./assets/screenshots/SearchScreen.jpg" width="60%" /> | <img src="./assets/screenshots/ViewerScreen.jpg" width="60%" /> |

| 📁 Categories | ❤️ Favourites |
| :---: | :---: |
| <img src="./assets/screenshots/CategoriesScreen.jpg" width="50%" /> | <img src="./assets/screenshots/FavouritesScreen.jpg" width="50%" /> |

## 🎥 Demo

| 🏠 Home Experience | 🔍 Search & Discovery |
| :---: | :---: |
| <img src="./assets/demos/HomeScreen.gif" width="60%"/> | <img src="./assets/demos/SearchScreen.gif" width="60%"/> |

| 🖼️ Wallpaper Viewer | ❤️ Favourites & About |
| :---: | :---: |
| <img src="./assets/demos/ViewerScreen.gif" width="60%"/> | <img src="./assets/demos/Favourites&AboutScreen.gif" width="60%"/> |

## 🛠️ Tech Stack

- React Native (v0.84), TypeScript  
- Redux Toolkit & Redux Persist  
- TanStack Query  
- React Navigation  
- Reanimated & Vector Icons  
- Haptic Feedback  
- NetInfo

## 📂 Project Structure

```text
src/
├── api/            # API service layers (Pexels integration)
├── components/     # Reusable UI components
├── hooks/          # Custom hooks (network, store, etc.)
├── navigation/     # Navigation configuration (Root, BottomTabs)
├── screens/        # Main application screens
│   ├── BottomTabScreens/  # Home, Favourites, Categories, Profile
│   └── ...         # Viewer, Search, Splash
├── store/          # Redux store, slices, and persistence config
├── types/          # TypeScript definitions
└── utils/          # Helper functions and constants
```

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (>= 22.11.0)
- [React Native Environment Setup](https://reactnative.dev/docs/set-up-your-environment)
- Pexels API Key

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd WallSpace
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install CocoaPods (iOS only)**
   ```bash
   cd ios && pod install && cd ..
   ```

### Environment Variables

Create a `.env` file in the root directory and add your Pexels API credentials:

```env
API_KEY=your_pexels_api_key_here
BASE_URL=https://api.pexels.com/v1
```

## 📱 Running the App

### Android
```bash
npm run android
```

### iOS
```bash
npm run ios
```

### Metro Bundler
```bash
npm start
```

---

Built with ❤️ using React Native.
