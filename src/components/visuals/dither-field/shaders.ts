// Ordered Bayer dithering fragment shader
// Implements real 8x8 Bayer matrix dithering with color quantization,
// flowing topology, and pointer influence.

export const vertexShader = /* glsl */ `
  attribute vec2 a_position;
  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

export const fragmentShader = /* glsl */ `
  precision mediump float;

  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec2 u_pointer;
  uniform float u_pointer_active;
  uniform float u_dpr;

  // 8x8 Bayer matrix (normalized 0–1)
  float bayer8(vec2 pos) {
    int x = int(mod(pos.x, 8.0));
    int y = int(mod(pos.y, 8.0));

    // 4x4 base
    int b4;
    int bx = int(mod(float(x), 4.0));
    int by = int(mod(float(y), 4.0));

    if (by == 0) {
      if (bx == 0) b4 = 0;
      else if (bx == 1) b4 = 8;
      else if (bx == 2) b4 = 2;
      else b4 = 10;
    } else if (by == 1) {
      if (bx == 0) b4 = 12;
      else if (bx == 1) b4 = 4;
      else if (bx == 2) b4 = 14;
      else b4 = 6;
    } else if (by == 2) {
      if (bx == 0) b4 = 3;
      else if (bx == 1) b4 = 11;
      else if (bx == 2) b4 = 1;
      else b4 = 9;
    } else {
      if (bx == 0) b4 = 15;
      else if (bx == 1) b4 = 7;
      else if (bx == 2) b4 = 13;
      else b4 = 5;
    }

    // Extend to 8x8
    int quadrant = 0;
    if (x >= 4) quadrant += 1;
    if (y >= 4) quadrant += 2;

    int val;
    if (quadrant == 0) val = 4 * b4;
    else if (quadrant == 1) val = 4 * b4 + 2;
    else if (quadrant == 2) val = 4 * b4 + 3;
    else val = 4 * b4 + 1;

    return float(val) / 64.0;
  }

  // Smooth value noise
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);

    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));

    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float val = 0.0;
    float amp = 0.5;
    for (int i = 0; i < 5; i++) {
      val += amp * noise(p);
      p *= 2.0;
      amp *= 0.5;
    }
    return val;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution;
    vec2 aspect = vec2(u_resolution.x / u_resolution.y, 1.0);

    // Slow time evolution
    float t = u_time * 0.08;

    // Create flowing topographic field
    vec2 p = uv * aspect * 3.0;

    // Layered waves creating interference
    float field = 0.0;
    field += fbm(p + vec2(t * 0.3, t * 0.1));
    field += 0.5 * fbm(p * 1.5 + vec2(-t * 0.2, t * 0.4));
    field += 0.25 * sin(p.x * 2.0 + t) * cos(p.y * 3.0 - t * 0.5);
    field = field / 1.75;

    // Pointer influence — gentle disturbance
    vec2 pointerUV = u_pointer / u_resolution;
    pointerUV.y = 1.0 - pointerUV.y;
    float pointerDist = length((uv - pointerUV) * aspect);
    float pointerInfluence = smoothstep(0.35, 0.0, pointerDist) * u_pointer_active;
    field += pointerInfluence * 0.15 * sin(pointerDist * 20.0 - u_time * 2.0);

    // Topographic contour lines
    float contours = abs(fract(field * 6.0) - 0.5) * 2.0;
    contours = smoothstep(0.0, 0.15, contours);

    // Combine field with contours
    float value = mix(field, field * contours, 0.4);
    value = clamp(value, 0.0, 1.0);

    // Color quantization — 5 tones
    float quantized = floor(value * 4.99) / 4.0;

    // Apply ordered dithering
    vec2 pixelPos = gl_FragCoord.xy / u_dpr;
    float threshold = bayer8(pixelPos);

    // Dithering between quantization levels
    float step_size = 0.25;
    float level_value = fract(value * 4.0);
    float dithered = quantized;
    if (level_value > threshold) {
      dithered = min(dithered + step_size, 1.0);
    }

    // Map to palette: near-monochrome warm tones
    vec3 palette[5];
    palette[0] = vec3(0.078, 0.078, 0.075); // ink
    palette[1] = vec3(0.239, 0.235, 0.224); // dark
    palette[2] = vec3(0.471, 0.459, 0.435); // mid
    palette[3] = vec3(0.769, 0.757, 0.729); // light
    palette[4] = vec3(0.941, 0.937, 0.929); // near-white

    int idx = int(dithered * 4.0);
    vec3 color;
    if (idx <= 0) color = palette[0];
    else if (idx == 1) color = palette[1];
    else if (idx == 2) color = palette[2];
    else if (idx == 3) color = palette[3];
    else color = palette[4];

    gl_FragColor = vec4(color, 1.0);
  }
`;
