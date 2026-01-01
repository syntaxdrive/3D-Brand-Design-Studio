# BrandForge 3D

## 📁 Directory Organization

```
brandforge-3d/
├── public/                 # Static assets (served as-is)
│   ├── models/            # 3D models (.gltf, .glb files)
│   └── textures/          # Texture images for materials
│
├── src/                   # Source code
│   ├── lib/               # Utility libraries
│   │   ├── supabase.js   # Supabase client setup
│   │   └── icons.js      # Icon initialization
│   ├── pages/             # Page-specific JavaScript modules
│   ├── assets/            # Images, SVGs, fonts
│   ├── main.js           # Main entry point
│   └── style.css         # Global styles
│
├── index.html            # Home page (Vite entry point)
├── about.html            # About page
├── studio.html           # 3D Studio page
├── login.html            # Login page
│
├── vite.config.js        # Vite configuration
├── tailwind.config.js    # Tailwind CSS configuration
└── package.json          # Dependencies
```

## 🎯 File Placement Guidelines

### HTML Files

- Keep at root level (Vite uses them as entry points)
- Each HTML file represents a separate page/route

### JavaScript

- `src/lib/` - Reusable utilities and libraries
- `src/pages/` - Page-specific logic (e.g., `studio-logic.js`)
- `src/main.js` - Shared initialization code

### Assets

- `src/assets/` - Images, SVGs imported in JS/CSS
- `public/models/` - 3D model files (GLTF/GLB)
- `public/textures/` - Texture images for 3D materials

### Styles

- `src/style.css` - Global styles and Tailwind directives

## 🚀 Development

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

---

## 📦 Project Overview

**BrandForge 3D** is a professional-grade, browser-based studio designed to streamline the visualization of brand identity systems. It bridges the gap between 2D graphic design and 3D product visualization, allowing designers to mockup logos and patterns on realistic merchandise in real-time—without needing complex software like Blender or Cinema 4D.

### 🎯 The Core Mission

To democratize high-end 3D product rendering. Traditional mockups are static PSD files that are hard to customize. BrandForge turns the browser into a live 3D compositing engine where a user can compose an entire scene (e.g., a hoodie next to a coffee mug), apply a single brand identity to all of them instantly, and export 4K studio shots.

---

### ✨ Key Features

#### 1. Real-Time Scene Composition

Unlike standard mockup sites that limit you to one item at a time, BrandForge features a **"Scene Composer"** architecture.

- **Toggle System:** Users can actively switch assets on/off (e.g., place a Business Card next to a Shipping Box).
- **Smart Layout:** Assets appear in pre-configured, aesthetic positions to ensure a balanced composition automatically.

#### 2. The "Smart Decal" Engine

The platform utilizes a custom projection algorithm (Three.js DecalGeometry) to wrap flat 2D assets onto complex 3D topography.

- **Texture Mapping:** Automatically handles transparency (PNGs) and blends them with the object's surface material.
- **Material Awareness:** A logo on a "Rough Cardboard" box looks matte, while the same logo on a "Glossy Soda Can" retains the metallic reflections of the can beneath it.

#### 3. Professional Asset Library

The studio includes a curated suite of industry-standard branding items, divided into three categories:

- **Packaging:** Shipping Boxes, Soda Cans.
- **Apparel:** Heavyweight T-Shirts, Streetwear Hoodies.
- **Stationery & Tech:** Moleskine Notebooks, Ceramic Mugs, iPhones, and Technical Pens.

#### 4. The "Material Lab"

Users have granular control over the physical properties of the objects.

- **Base Material:** Change the color of the object body without affecting the screen (on phones) or the label area.
- **Finish Control:** Sliders for `Roughness` (Matte vs. Glossy) and `Metalness` (Plastic vs. Chrome) allow for creating diverse textures like kraft paper, silk, or aluminum.

#### 5. Client-Side 4K Export

The application runs entirely in the browser using WebGL. It captures the raw canvas buffer at a high pixel ratio (DPR 2.0+), allowing users to download **print-ready PNGs** instantly without waiting for a server-side render farm.

---

### 🛠️ Technical Stack

- **Core Engine:** Three.js (WebGL)
- **Asset Management:** GLTFLoader (for complex meshes) & Primitive Builders (for procedurally generated boxes/cards).
- **Lighting:** Physically Based Rendering (PBR) with Environment Mapping (`RoomEnvironment`) for photorealistic reflections.
- **Performance:**
- **Smart Traverse:** The engine scans loaded 3D models to identify "Main Body" meshes versus "Glass/Screen" meshes, ensuring colors are only applied where they make sense.
- **Grid-Lock UI:** A CSS Grid-based layout ensures the interface remains stable and responsive across mobile and desktop devices.

- **Hosting/Backend:** Static HTML/JS (can be hosted on Vercel/Netlify) + Supabase (optional integration for user authentication).

---

### 🚀 Use Cases

1. **Brand Identity Presentations:** A graphic designer presenting a new logo to a client can show it live on a Hoodie, Mug, and Box simultaneously to prove the versatility of the brand mark.
2. **E-Commerce Pre-Visualization:** Merch store owners can generate product photos for their online store before physically manufacturing the items.
3. **Portfolio Building:** Designers can create "Awwwards-style" 3D case study images for their portfolios without learning 3D modeling.

### 🔮 Future Roadmap

- **Drag-and-Drop Positioning:** Allowing users to drag the logo to specific spots on the model.
- **Custom Backgrounds:** Uploading custom backdrops or HDRI environments.
- **Cloud Save:** Saving "Projects" to Supabase so users can return to their scene later.
