/**
 * animations.js
 * - registerAnimatedMesh(mesh) allows modelLoader to register a mesh for automatic simple motion
 * - tickAnimations(dt) called per-frame by main loop
 */

let animatedMesh = null;
let time = 0;

export function initAnimations() {
  // placeholder: could initialize shader uniforms or timeline here
}

export function registerAnimatedMesh(mesh) {
  animatedMesh = mesh;
}

export function tickAnimations(dt) {
  time += dt;
  if (animatedMesh) {
    animatedMesh.rotation.y += dt * 0.45;
    animatedMesh.rotation.x = 0.05 * Math.sin(time * 0.6);
  }
}
