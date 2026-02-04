# Glass Teapot Ray Tracer

Build a ray tracer from scratch that renders the Utah teapot with glass material.

**Language:** TypeScript (Node.js)
**Output:** PNG image file

---

## Tier 1: Foundation
Priority: HIGH | Build the math and basic infrastructure

### M-001: Project setup
- **Status:** [ ]
- **Files:** `package.json`, `tsconfig.json`, `src/index.ts`
- **Task:** Initialize TypeScript Node.js project with PNG output capability (use pngjs library)
- **Acceptance:** `npm run build` works, can output a test PNG

### M-002: Vector3 class
- **Status:** [ ]
- **Files:** `src/math/Vector3.ts`
- **Task:** Implement Vector3 class with add, subtract, multiply, divide, dot, cross, normalize, length, lerp
- **Acceptance:** All vector operations work correctly, unit tests pass

### M-003: Ray class
- **Status:** [ ]
- **Files:** `src/core/Ray.ts`
- **Task:** Implement Ray class with origin (Vector3) and direction (Vector3), plus pointAt(t) method
- **Acceptance:** Can create rays and get points along them

### M-004: Camera class
- **Status:** [ ]
- **Files:** `src/core/Camera.ts`
- **Task:** Implement Camera with position, lookAt, up, FOV. Generate rays for each pixel
- **Acceptance:** Camera generates correct rays for a 800x600 image

### M-005: Basic render loop
- **Status:** [ ]
- **Files:** `src/render/Renderer.ts`, `src/index.ts`
- **Task:** Implement render loop that shoots rays from camera and outputs gradient sky
- **Acceptance:** Running `npm start` outputs gradient.png showing blue-to-white sky gradient

---

## Tier 2: Geometry
Priority: HIGH | Add shapes to trace against

### M-010: Sphere intersection
- **Status:** [ ]
- **Files:** `src/geometry/Sphere.ts`, `src/core/Hittable.ts`
- **Task:** Implement Sphere class with ray intersection (quadratic formula). Create Hittable interface
- **Acceptance:** Can detect ray-sphere intersections with correct t values

### M-011: Hit record
- **Status:** [ ]
- **Files:** `src/core/HitRecord.ts`
- **Task:** Implement HitRecord storing t, point, normal, material, front_face
- **Acceptance:** Hit records properly store intersection data

### M-012: Render sphere
- **Status:** [ ]
- **Files:** `src/index.ts`
- **Task:** Render a single sphere in center of scene, color by normal
- **Acceptance:** Output shows sphere colored by surface normal (RGB = XYZ)

### M-013: Scene/World class
- **Status:** [ ]
- **Files:** `src/core/Scene.ts`
- **Task:** Implement Scene class holding list of Hittables, with hit() method finding closest intersection
- **Acceptance:** Can add multiple spheres, renderer finds closest hit

### M-014: Plane intersection
- **Status:** [ ]
- **Files:** `src/geometry/Plane.ts`
- **Task:** Implement infinite Plane with ray intersection
- **Acceptance:** Can render ground plane under spheres

---

## Tier 3: Materials
Priority: HIGH | Make things look real

### M-020: Material interface
- **Status:** [ ]
- **Files:** `src/materials/Material.ts`
- **Task:** Create Material interface with scatter(ray, hit) returning {scattered: Ray, attenuation: Color}
- **Acceptance:** Interface defined, can be implemented by materials

### M-021: Lambertian (diffuse) material
- **Status:** [ ]
- **Files:** `src/materials/Lambertian.ts`
- **Task:** Implement diffuse material that scatters rays randomly in hemisphere
- **Acceptance:** Matte spheres render with soft shadows

### M-022: Metal material
- **Status:** [ ]
- **Files:** `src/materials/Metal.ts`
- **Task:** Implement reflective metal with configurable fuzz
- **Acceptance:** Shiny metal spheres show reflections

### M-023: Recursive ray tracing
- **Status:** [ ]
- **Files:** `src/render/Renderer.ts`
- **Task:** Implement recursive rayColor() that bounces rays off materials (max depth 50)
- **Acceptance:** Reflections work, multiple bounces visible

### M-024: Dielectric (glass) material
- **Status:** [ ]
- **Files:** `src/materials/Dielectric.ts`
- **Task:** Implement glass with refraction (Snell's law) and Schlick's approximation for fresnel
- **Acceptance:** Glass sphere shows refraction and internal reflections

---

## Tier 4: Quality
Priority: MEDIUM | Make it look good

### M-030: Anti-aliasing
- **Status:** [ ]
- **Files:** `src/render/Renderer.ts`
- **Task:** Implement multi-sample anti-aliasing (100 samples per pixel)
- **Acceptance:** Edges are smooth, no jaggies

### M-031: Gamma correction
- **Status:** [ ]
- **Files:** `src/render/Renderer.ts`
- **Task:** Apply gamma 2.0 correction to output
- **Acceptance:** Image has correct brightness, not washed out

### M-032: Progress indicator
- **Status:** [ ]
- **Files:** `src/render/Renderer.ts`
- **Task:** Print progress percentage during render
- **Acceptance:** Console shows "Rendering: 45%..." style output

### M-033: Configurable resolution
- **Status:** [ ]
- **Files:** `src/index.ts`
- **Task:** Accept command line args for width, height, samples
- **Acceptance:** `npm start -- --width 1920 --height 1080 --samples 500` works

---

## Tier 5: The Teapot
Priority: HIGH | The grand finale

### M-040: Triangle intersection
- **Status:** [ ]
- **Files:** `src/geometry/Triangle.ts`
- **Task:** Implement triangle ray intersection (Möller–Trumbore algorithm)
- **Acceptance:** Can render single triangles

### M-041: OBJ file loader
- **Status:** [ ]
- **Files:** `src/loaders/ObjLoader.ts`
- **Task:** Parse simple OBJ files (vertices, faces). Download Utah teapot OBJ
- **Acceptance:** Can load teapot.obj into array of triangles

### M-042: Triangle mesh class
- **Status:** [ ]
- **Files:** `src/geometry/TriangleMesh.ts`
- **Task:** Implement TriangleMesh holding triangles, with combined hit() method
- **Acceptance:** Mesh intersection works (slow is ok for now)

### M-043: BVH acceleration
- **Status:** [ ]
- **Files:** `src/acceleration/BVH.ts`, `src/geometry/AABB.ts`
- **Task:** Implement Bounding Volume Hierarchy for fast mesh intersection
- **Acceptance:** Teapot renders in <1 minute instead of hours

### M-044: Glass teapot scene
- **Status:** [ ]
- **Files:** `src/scenes/teapot.ts`, `src/index.ts`
- **Task:** Create final scene: glass teapot on plane, with background spheres for reflections
- **Acceptance:** Beautiful glass teapot render output as teapot.png

### M-045: Final polish
- **Status:** [ ]
- **Files:** Various
- **Task:** Adjust camera angle, lighting, add subtle environment. Make it beautiful
- **Acceptance:** Portfolio-worthy glass teapot image
- **Flag:** HUMAN_REQUIRED

---

## Blocked

None yet.
