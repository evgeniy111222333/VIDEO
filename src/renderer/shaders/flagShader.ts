export const flagVertexShader = `
uniform float uTime;
uniform float uAmplitude;
varying vec2 vUv;

void main() {
  vUv = uv;
  vec3 transformed = position;
  transformed.z += sin((uv.x * 8.0) + uTime * 4.0) * uAmplitude * uv.x;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(transformed, 1.0);
}
`;

export const flagFragmentShader = `
uniform vec3 uPrimary;
uniform vec3 uSecondary;
uniform vec3 uAccent;
varying vec2 vUv;

void main() {
  vec3 color = uPrimary;
  if (vUv.y > 0.66) {
    color = uAccent;
  } else if (vUv.y > 0.33) {
    color = uSecondary;
  }
  float cloth = 0.82 + 0.18 * sin(vUv.x * 38.0);
  gl_FragColor = vec4(color * cloth, 0.94);
}
`;
