export const cinematicShaderFragments = {
  grainVignette: `
    vec2 position = vUv - 0.5;
    float vignette = smoothstep(0.82, 0.18, dot(position, position));
    float grain = fract(sin(dot(vUv * uResolution + uTime, vec2(12.9898, 78.233))) * 43758.5453);
    color.rgb = mix(color.rgb, color.rgb + (grain - 0.5) * 0.08, 0.42);
    color.rgb *= vignette;
  `,
  nightVision: `
    float luminance = dot(color.rgb, vec3(0.299, 0.587, 0.114));
    color.rgb = vec3(luminance * 0.62, luminance * 1.15, luminance * 0.7);
  `,
  desertHaze: `
    color.rgb = mix(color.rgb, vec3(0.83, 0.61, 0.36), 0.18);
  `
} as const;
