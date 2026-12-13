/**
 * Surface images for the textured body spheres, shared by the /<body>/
 * and /<body>/trajectory/ templates -- see textures/README.md for
 * sources. All images are equirectangular, east longitude increasing to
 * the right with longitude 0 at the centre; bodies without an entry stay
 * flat-colored. Orientation comes
 * from bodyOrientation.js's IAU pole/prime-meridian model.
 */
import * as THREE from 'three';
import { INERTIAL_FRAME } from './constants.js';
import { bodyFixedToInertial } from './bodyOrientation.js';

// Keyed by SPICE body id; resolved against this module, not the page, since
// the two templates live at different depths (/earth/ vs /earth/trajectory/).
const SURFACE_TEXTURES = Object.fromEntries(Object.entries({
  199: 'mercury', 299: 'venus', 399: 'earth', 301: 'moon', 499: 'mars',
  599: 'jupiter', 501: 'io', 502: 'europa', 503: 'ganymede', 504: 'callisto',
  699: 'saturn',
  602: 'enceladus', 603: 'tethys', 604: 'dione', 605: 'rhea', 606: 'titan', 608: 'iapetus',
  799: 'uranus', 899: 'neptune', 801: 'triton', 901: 'charon', 999: 'pluto',
  2000001: 'ceres',
}).map(([id, name]) => [id, new URL(`../../textures/${name}.jpg`, import.meta.url).href]));
const textureLoader = new THREE.TextureLoader();

/**
 * Body-fixed -> three.js local axes for a SphereGeometry: its poles are on
 * +Y and u = 0.5 (image centre, longitude 0) is on +X, with longitude
 * increasing toward -Z. So body x -> X, body z (north pole) -> Y,
 * body y (90 degrees E) -> -Z. The same Y/Z swap scale.js's
 * scaleLinearPosition() applies to positions also takes the page's
 * inertial frame (INERTIAL_FRAME) -> scene.
 */
const BODY_TO_SPHERE = new THREE.Matrix4().set(
  1, 0, 0, 0,
  0, 0, 1, 0,
  0, -1, 0, 0,
  0, 0, 0, 1,
);
const SPHERE_TO_BODY = BODY_TO_SPHERE.clone().invert();
const INERTIAL_TO_SCENE = BODY_TO_SPHERE;

export function hasSurfaceTexture(b) {
  return b.bodyId in SURFACE_TEXTURES;
}

let dotMask = null;
/** A white disc on transparent, shared by every dot. */
function roundDotMask() {
  if (!dotMask) {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const g = c.getContext('2d');
    g.beginPath();
    g.arc(32, 32, 30, 0, 2 * Math.PI);
    g.fillStyle = '#fff';
    g.fill();
    dotMask = new THREE.CanvasTexture(c);
  }
  return dotMask;
}

/** Screen-space dot size (px) and the apparent sphere radius (px) below which it replaces the sphere. */
const MIN_DOT_PX = 7;
const MIN_SPHERE_RADIUS_PX = 3;

/**
 * The sphere + material for one body's marker -- textured if it has an image,
 * else the flat emissive color -- with a small fixed-size dot attached. At true
 * scale a moon is often well under a pixel across, so updateMarkerDots() shows
 * the dot instead of the sphere whenever the sphere is too small to see.
 */
export function makeMarkerMesh(b, radius, isCentral, renderer) {
  const mesh = makeSphere(b, radius, isCentral, renderer);
  const dot = new THREE.Points(
    new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0], 3)),
    // GL points are squares; the round alpha mask (cut out with alphaTest) makes it a disc.
    new THREE.PointsMaterial({ color: b.color, size: MIN_DOT_PX, sizeAttenuation: false, map: roundDotMask(), alphaTest: 0.5 }),
  );
  dot.visible = false;
  dot.frustumCulled = false;
  mesh.add(dot);
  mesh.userData.dot = dot;
  mesh.userData.radius = radius;
  return mesh;
}

function makeSphere(b, radius, isCentral, renderer) {
  if (!hasSurfaceTexture(b)) {
    return new THREE.Mesh(
      new THREE.SphereGeometry(radius, 20, 16),
      new THREE.MeshStandardMaterial({ color: b.color, emissive: b.color, emissiveIntensity: isCentral ? 1.2 : 0.15 }),
    );
  }
  const map = textureLoader.load(SURFACE_TEXTURES[b.bodyId]);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = renderer.capabilities.getMaxAnisotropy();
  // Mostly self-lit (the scene's lights are just a viewer-side point light
  // and ambient fill, not the Sun), so the image reads at any angle.
  return new THREE.Mesh(
    new THREE.SphereGeometry(radius, 96, 48),
    new THREE.MeshStandardMaterial({
      map, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: isCentral ? 0.5 : 0.35, roughness: 1, metalness: 0,
    }),
  );
}

/**
 * Spins a textured body's marker to its real orientation at `et` (no-op
 * for untextured bodies). Throws if the PCK lacks the body's pole.
 */
export function orientMarker(b, et, pool) {
  if (!hasSurfaceTexture(b)) return;
  const r = bodyFixedToInertial(b.bodyId, et, pool, INERTIAL_FRAME);
  const rot = new THREE.Matrix4().set(
    r[0][0], r[0][1], r[0][2], 0,
    r[1][0], r[1][1], r[1][2], 0,
    r[2][0], r[2][1], r[2][2], 0,
    0, 0, 0, 1,
  );
  b.marker.quaternion.setFromRotationMatrix(INERTIAL_TO_SCENE.clone().multiply(rot).multiply(SPHERE_TO_BODY));
}

/**
 * Call each frame: shows a body's dot (and hides its sphere) when the sphere
 * would be under MIN_SPHERE_RADIUS_PX across on screen, so a true-scale moon is
 * still findable. `viewportHeightPx` is the rendered canvas height.
 */
export function updateMarkerDots(bodies, camera, viewportHeightPx) {
  const pxPerUnit = viewportHeightPx / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2));
  for (const b of bodies) {
    const m = b.marker;
    const dot = m?.userData.dot;
    if (!dot) continue;
    const dist = camera.position.distanceTo(m.position);
    const tooSmall = (m.userData.radius / dist) * pxPerUnit < MIN_SPHERE_RADIUS_PX;
    dot.visible = tooSmall;
    m.material.visible = !tooSmall;
  }
}

/** Recolors a body's dot (the color picker calls this alongside its other recoloring). */
export function setMarkerDotColor(marker, hex) {
  marker?.userData.dot?.material.color.setHex(hex);
}
