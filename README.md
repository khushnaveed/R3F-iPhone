# R3F iPhone - 3D iPhone Viewer

An interactive 3D iPhone viewer built with React Three Fiber, featuring real-time controls and responsive design. Showcase the iPhone 17 Pro model with smooth camera controls and adjustable parameters.

![React Three Fiber](https://img.shields.io/badge/React%20Three%20Fiber-9.4.2-000000?logo=react)
![Vite](https://img.shields.io/badge/Vite-7.2.4-646CFF?logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4.1.18-38B2AC?logo=tailwind-css)

## ✨ Features

- 🎮 **Interactive 3D Model** - View and interact with a high-quality iPhone 17 Pro 3D model
- 🎛️ **Real-time Controls** - Adjust rotation and scale using Leva GUI controls
- 📱 **Responsive Design** - Automatically adapts to mobile and desktop viewports
- 🎥 **Camera Controls** - Orbit, zoom, and pan around the 3D model
- 💡 **Dynamic Lighting** - Multiple light sources for realistic rendering
- ⚡ **Fast Performance** - Built with Vite for lightning-fast development and builds

## 🛠️ Tech Stack

- **React 19.2.0** - UI library
- **React Three Fiber 9.4.2** - React renderer for Three.js
- **React Three Drei 10.7.7** - Useful helpers and abstractions
- **Three.js 0.182.0** - 3D graphics library
- **Leva 0.10.1** - GUI controls for parameter tweaking
- **Vite 7.2.4** - Build tool and dev server
- **Tailwind CSS 4.1.18** - Utility-first CSS framework
- **React Responsive 10.0.1** - Media query hooks

## 🛠️ Live Preview

https://github.com/user-attachments/assets/bcb874fa-a1eb-4301-a9c4-adc1aeac6203


## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd R3F-iPhone
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` (or the port shown in your terminal)

## 🚀 Usage

### Development

```bash
npm run dev
```

Starts the Vite development server with hot module replacement.

### Build

```bash
npm run build
```

Creates an optimized production build in the `dist` directory.

### Preview

```bash
npm run preview
```

Preview the production build locally.

### Lint

```bash
npm run lint
```

Run ESLint to check for code quality issues.

## 🎮 Controls

### Leva GUI Panel

The Leva control panel (visible on the left side) allows you to adjust:

- **Rotation X** - Rotate around the X-axis (0 to 360°)
- **Rotation Y** - Rotate around the Y-axis (0 to 360°, default: ~213°)
- **Rotation Z** - Rotate around the Z-axis (0 to 360°)
- **Scale** - Adjust model size (0.1x to 2x, default: 0.89x)

### Mouse/Touch Controls

- **Left Click + Drag** - Rotate the camera around the model
- **Right Click + Drag** - Pan the camera
- **Scroll/Pinch** - Zoom in and out

## 📁 Project Structure

```
R3F-iPhone/
├── public/
│   └── models/
│       └── iphone_17_pro.glb    # 3D model file
├── src/
│   ├── components/
│   │   └── Iphone.jsx           # iPhone 3D model component
│   ├── App.jsx                   # Main application component
│   ├── main.jsx                  # Application entry point
│   └── index.css                 # Global styles (Tailwind)
├── index.html                    # HTML template
├── vite.config.js                # Vite configuration
├── package.json                  # Dependencies and scripts
└── README.md                     # This file
```

## 🎨 Customization

### Adjusting Camera Position

Edit the camera position in `src/App.jsx`:

```jsx
<perspectiveCamera makeDefault position={[0, 0, 30]}/>
```

### Modifying Lighting

Adjust light intensities and positions:

```jsx
<ambientLight intensity={1} />
<directionalLight position={[10, 10, 10]} intensity={0.5}/>
<pointLight position={[10, 10, 10]} />
```

### Changing Mobile Breakpoint

Modify the responsive breakpoint:

```jsx
const isMobile = useMediaQuery({maxWidth: 768}) // Change 768 to your desired breakpoint
```

### Replacing the 3D Model

1. Place your `.glb` or `.gltf` file in `public/models/`
2. Update the import path in `src/components/Iphone.jsx`:

```jsx
const { nodes, materials } = useGLTF('/models/your-model.glb')
```

## 📝 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## 🎯 Features in Detail

### Real-time Parameter Control
The Leva GUI provides an intuitive interface to tweak model parameters in real-time, perfect for finding the perfect angle and scale.

### Responsive Scaling
The iPhone model automatically scales down on mobile devices (≤768px width) to ensure optimal viewing experience on smaller screens.

### Multiple Light Sources
- **Ambient Light**: Provides soft, uniform lighting
- **Directional Light**: Simulates sunlight for realistic shadows
- **Point Light**: Adds depth and dimension to the model

### Smooth Camera Controls
OrbitControls enable smooth camera movement, allowing users to explore the model from any angle.

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Credits

### 3D Model
- **Model**: iPhone 17 Pro
- **Author**: Ibrahim.Bhl
- **Source**: [Sketchfab](https://sketchfab.com/3d-models/iphone-17-pro-4aeeeb41f9d14f96bb3f2589edc3edac)
- **License**: CC-BY-4.0

### Libraries
- [React Three Fiber](https://github.com/pmndrs/react-three-fiber)
- [React Three Drei](https://github.com/pmndrs/drei)
- [Leva](https://github.com/pmndrs/leva)
- [Vite](https://vitejs.dev/)

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

## 📧 Contact

For questions or suggestions, please open an issue on GitHub.

---

Made with ❤️ using React Three Fiber

