# Glass Teapot Ray Tracer

A TypeScript ray tracer that renders the classic Utah teapot with glass material.

Built autonomously by the AutoDev system using Claude Code + Google Jules.

## Features

- Vector math library
- Sphere, plane, triangle intersection
- Materials: Lambertian (diffuse), Metal, Dielectric (glass)
- BVH acceleration structure
- OBJ file loading
- Anti-aliasing
- Gamma correction

## Usage

```bash
npm install
npm run build
npm start -- --width 1920 --height 1080 --samples 500
```

## Output

![Glass Teapot](teapot.png)

## Built With

- TypeScript
- Node.js
- pngjs (PNG output)

## License

MIT
