# Romantic Adventure Website 💖

This is a personalized "Adventure Game" website that leads to a special Valentine's Day proposal.

## 🚀 How to Run Locally

1. **Install Dependencies** (if not already done):
   ```bash
   npm install
   ```

2. **Start the Development Server**:
   ```bash
   npm run dev
   ```
   Open the link shown (usually `http://localhost:5173`) in your browser (preferably on mobile for the best experience!).

## 🛠 How to Customize

All the customization can be done in **one file**: `src/config.js`.

Open `src/config.js` to change:
- **`recipientName`**: Your girlfriend's name.
- **`finalMessage`**: The big question (e.g., "Will you be my Valentine?").
- **`celebrationMessage`**: The text shown after she clicks "Yes".
- **`memories`**: The list of photos in the gallery. You can replace the URLs with your own image links or `import` local images.
- **`locations`**: The names of the map locations.

## 📸 Adding Your Own Photos

1. Create a folder named `images` inside the `public` folder (create `public` if it doesn't exist, though Vite usually has one).
2. Drop your photos there (e.g., `photo1.jpg`).
3. In `src/config.js`, update the `src` of the memories to:
   ```javascript
   src: "/images/photo1.jpg",
   ```

## 🌍 How to Deploy (Share with Her)

### Option 1: GitHub Pages (Free & Easy)
1. Initialize a git repository if you haven't: `git init`, `git add .`, `git commit -m "initial commit"`.
2. Push to GitHub.
3. Use a deployment action or simply build (`npm run build`) and upload the `dist` folder to a static host like Netlify.

### Option 2: Netlify (Drag & Drop)
1. Run the build command:
   ```bash
   npm run build
   ```
2. This creates a `dist` folder.
3. Go to [Netlify Drop](https://app.netlify.com/drop).
4. Drag and drop the `dist` folder there.
5. You'll get a live link immediately!

## 🎮 Game Logic
- **Progress**: Saved automatically in the browser (`localStorage`). If she refreshes, she doesn't lose her crystals.
- **Reset**: There is a tiny "Reset All" button in the bottom right corner (faint text) if you need to test from the start.

Enjoy your adventure! 💘
