// WebGL2/WebGL1 Fragment & Vertex Shaders for Future Software
// Dithered Computational Field Engine
// Features: Multi-scale domain warping, pseudo-normal relief shading,
// Bayer 8x8 screen-locked ordered dithering, 5-tone quantization,
// physical pointer wake, incommensurate breathing, and dither edge dissolve.

export const vertexShader = /* glsl */ `
  attribute vec2 a_position;
  varying vec2 v_uv;

  void main() {
    v_uv = (a_position + 1.0) * 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

export const fragmentShader = /* glsl */ `
  precision highp float;

  varying vec2 v_uv;

  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec2 u_pointer;
  uniform float u_pointer_active;
  uniform float u_pointer_vel;
  uniform float u_dpr;
  uniform int u_mode; // 0: hero, 1: subtle, 2: proof (dark), 3: footer, 4: accent

  // 8x8 Bayer matrix (normalized 0.0 to 63.0 / 64.0)
  float bayer8(vec2 pos) {
    int x = int(mod(pos.x, 8.0));
    int y = int(mod(pos.y, 8.0));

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

  // Smooth pseudo-random hash & value noise
  float hash(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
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

  // Fractional Brownian Motion (4 octaves for optimal performance & meso detail)
  float fbm(vec2 p) {
    float val = 0.0;
    float amp = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      val += amp * noise(p);
      p = rot * p * 2.02;
      amp *= 0.48;
    }
    return val;
  }

  // Continuous scalar field computation at position p
  float evaluateField(vec2 p, float t, vec2 pointerUV, float pActive, float pVel, vec2 aspect) {
    // Incommensurate time frequencies for non-repeating evolution
    float t1 = t * 0.041; // ~24s cycle
    float t2 = t * 0.027; // ~37s cycle
    float t3 = t * 0.015; // ~66s cycle

    // Macro breathing: subtle ±1.5% internal field deformation
    float breath = 1.0 + 0.015 * sin(t * 0.18) + 0.01 * cos(t * 0.09);
    p *= breath;

    // Stage 1: Primary domain warping
    vec2 q = vec2(
      fbm(p + vec2(t1, t2 * 0.5)),
      fbm(p + vec2(-t2 * 0.7, t1 * 0.8))
    );

    // Stage 2: Secondary domain warping (meso scale)
    vec2 r = vec2(
      fbm(p + 2.2 * q + vec2(1.7, 9.2) + vec2(t3, -t1)),
      fbm(p + 2.2 * q + vec2(8.3, 2.8) + vec2(-t2, t3 * 0.6))
    );

    // Base scalar luminance from warped coordinates
    float f = fbm(p + 1.6 * r);

    // Directional wave interference systems
    float wave1 = sin((p.x * 2.4 + p.y * 1.8) + t * 0.12);
    float wave2 = cos((p.x * 1.5 - p.y * 2.2) - t * 0.09);
    f = mix(f, f + 0.25 * (wave1 * wave2), 0.4);

    // Stage 3: Physical pointer deformation & wake
    if (pActive > 0.01) {
      vec2 dVec = (p / aspect) - (pointerUV);
      float d = length(dVec * aspect);
      
      // Radius of influence & falloff
      float radius = 0.45;
      if (d < radius) {
        float normD = d / radius;
        float falloff = (1.0 - normD) * (1.0 - normD);
        
        // Displacement wake
        float wakeAngle = d * 18.0 - t * 2.5;
        float wake = sin(wakeAngle) * exp(-normD * 3.0);
        
        // Velocity-dependent compression
        float velBonus = clamp(pVel * 0.003, 0.0, 0.6);
        float force = (0.16 + velBonus) * falloff * pActive;
        
        f += force * wake;
        f += force * 0.2 * (1.0 - normD);
      }
    }

    return f;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    vec2 aspect = vec2(u_resolution.x / u_resolution.y, 1.0);

    // Coordinate space centered and scaled based on mode
    float scale = 2.4;
    if (u_mode == 1) scale = 1.8;      // subtle
    else if (u_mode == 2) scale = 2.8; // proof
    else if (u_mode == 3) scale = 1.4; // footer
    else if (u_mode == 4) scale = 3.2; // accent

    vec2 p = (uv - 0.5) * aspect * scale;

    // Pointer UV normalized
    vec2 pointerUV = (u_pointer / u_resolution.xy - 0.5) * scale;
    pointerUV.y = -pointerUV.y; // invert Y for GL coordinates

    float t = u_time;
    if (u_mode == 3) t *= 0.5; // footer moves even slower and calmer

    // ─── Continuous Field & Normal Gradient (Pseudo-Normals) ───
    float baseF = evaluateField(p, t, pointerUV, u_pointer_active, u_pointer_vel, aspect);

    // Sample neighbors to calculate spatial derivatives
    float eps = 0.012;
    float f_R = evaluateField(p + vec2(eps, 0.0), t, pointerUV, u_pointer_active, u_pointer_vel, aspect);
    float f_L = evaluateField(p - vec2(eps, 0.0), t, pointerUV, u_pointer_active, u_pointer_vel, aspect);
    float f_T = evaluateField(p + vec2(0.0, eps), t, pointerUV, u_pointer_active, u_pointer_vel, aspect);
    float f_B = evaluateField(p - vec2(0.0, eps), t, pointerUV, u_pointer_active, u_pointer_vel, aspect);

    vec3 normal = normalize(vec3(-(f_R - f_L), -(f_T - f_B), eps * 3.5));
    
    // Directional relief shading (embossed print lighting)
    vec3 lightDir = normalize(vec3(-0.5, -0.6, 0.65));
    float relief = dot(normal, lightDir) * 0.5 + 0.5;

    // ─── Contours & Relief Blend ───
    // Subtle topographic contour modulation
    float contourFreq = 8.0;
    float contours = abs(fract(baseF * contourFreq) - 0.5) * 2.0;
    contours = smoothstep(0.05, 0.35, contours);

    // Merge continuous scalar luminance + relief + gentle contouring
    float luminance = baseF * 0.65 + relief * 0.35;
    luminance = mix(luminance, luminance * (0.85 + 0.15 * contours), 0.35);

    // Contrast shaping
    luminance = clamp((luminance - 0.2) / 0.65, 0.0, 1.0);

    // ─── Ordered Dithering (Bayer 8x8 Screen-Anchored) ───
    vec2 pixelPos = gl_FragCoord.xy / u_dpr;
    float threshold = bayer8(pixelPos);

    // 5 Tonal Quantization Levels (0, 0.25, 0.5, 0.75, 1.0)
    const float levels = 4.0;
    float scaledVal = luminance * levels;
    float baseBand = floor(scaledVal);
    float fracVal = fract(scaledVal);

    float ditherVal = baseBand / levels;
    if (fracVal > threshold) {
      ditherVal += (1.0 / levels);
    }
    ditherVal = clamp(ditherVal, 0.0, 1.0);

    // ─── Chromatic Print Palette Tokens ───
    const vec3 C_PAPER       = vec3(0.961, 0.949, 0.918); // #F5F2EA Warm paper
    const vec3 C_INK         = vec3(0.067, 0.067, 0.059); // #11110F Deep carbon ink
    const vec3 C_CHARCOAL    = vec3(0.220, 0.212, 0.200); // #383633 Warm charcoal
    const vec3 C_MID_STONE   = vec3(0.451, 0.435, 0.400); // #736F66 Mid stone
    const vec3 C_LIGHT_TONE  = vec3(0.761, 0.741, 0.698); // #C2BDB2 Soft shadow tone
    
    const vec3 C_RUST_DEEP   = vec3(0.443, 0.200, 0.157); // #713328 Deep rust
    const vec3 C_VERMILION   = vec3(0.910, 0.357, 0.247); // #E85B3F Pure vermilion
    const vec3 C_VERM_SOFT   = vec3(0.949, 0.639, 0.553); // #F2A38D Soft vermilion
    const vec3 C_ULTRAMARINE = vec3(0.325, 0.392, 0.910); // #5364E8 Restrained ultramarine

    // ─── Local Chromatic Excitation & Pointer Wake ───
    float pointerDist = length((p / aspect) - pointerUV);
    float pointerFalloff = smoothstep(0.48, 0.0, pointerDist);
    float pointerWakeExcitation = pointerFalloff * u_pointer_active * (1.0 + clamp(u_pointer_vel * 0.02, 0.0, 1.2));
    
    // Ambient fold tension (chroma creeps in the deepest domain folds)
    float foldTension = smoothstep(0.68, 0.95, baseF);

    vec3 col0, col1, col2, col3, col4;

    if (u_mode == 2) {
      // Production Proof (Dark inverted theme — strictly monochrome)
      col0 = vec3(0.067, 0.067, 0.059); // #11110F ink
      col1 = vec3(0.157, 0.153, 0.145); // deep graphite
      col2 = vec3(0.314, 0.306, 0.290); // mid stone
      col3 = vec3(0.588, 0.573, 0.549); // light tone
      col4 = vec3(0.961, 0.949, 0.918); // warm paper highlight
    } else if (u_mode == 1) {
      // Work Mode (Monochrome baseline with occasional ultramarine in tightest ridges)
      col0 = C_INK;
      col1 = mix(C_CHARCOAL, C_ULTRAMARINE, step(0.85, foldTension) * 0.4);
      col2 = C_MID_STONE;
      col3 = C_LIGHT_TONE;
      col4 = C_PAPER;
    } else if (u_mode == 3) {
      // Footer Mode (Extremely washed-out, calm vermilion rust)
      col0 = mix(C_INK, C_RUST_DEEP, 0.15);
      col1 = mix(C_CHARCOAL, C_RUST_DEEP, 0.25);
      col2 = mix(C_MID_STONE, C_VERM_SOFT, 0.12);
      col3 = C_LIGHT_TONE;
      col4 = C_PAPER;
    } else if (u_mode == 4) {
      // Accent Mode (Chromatic study)
      col0 = C_INK;
      col1 = C_RUST_DEEP;
      col2 = C_VERMILION;
      col3 = C_VERM_SOFT;
      col4 = C_PAPER;
    } else {
      // Hero Mode (Mode 0)
      // At idle: ~90% monochrome paper/ink with subtle rust creeping into the deepest folds.
      // Pointer deformation unearths buried vermilion in warped region; relaxes back cleanly.
      float chromaMix = clamp(foldTension * 0.35 + pointerWakeExcitation * 0.85, 0.0, 1.0);

      col0 = C_INK;
      col1 = mix(C_CHARCOAL, C_RUST_DEEP, chromaMix);
      col2 = mix(C_MID_STONE, C_VERMILION, chromaMix);
      col3 = mix(C_LIGHT_TONE, C_VERM_SOFT, chromaMix * 0.9);
      col4 = C_PAPER;

      // Rare conditional ultramarine trace on highest curvature ridge during active pointer sweep
      if (pointerWakeExcitation > 0.45 && relief > 0.72 && ditherVal > 0.48 && ditherVal < 0.76) {
        col2 = mix(col2, C_ULTRAMARINE, 0.45);
      }
    }

    int idx = int(ditherVal * levels + 0.5);
    vec3 color = col0;
    if (idx == 1) color = col1;
    else if (idx == 2) color = col2;
    else if (idx == 3) color = col3;
    else if (idx >= 4) color = col4;

    // ─── Signature Dither Edge Dissolve ───
    // Halftone pixel edge dissolution for print-like transition
    float edgeDistX = min(uv.x, 1.0 - uv.x);
    float edgeDistY = min(uv.y, 1.0 - uv.y);
    float edgeDist = min(edgeDistX * 3.0, edgeDistY * 2.0);
    
    float dissolve = smoothstep(0.0, 0.18, edgeDist);
    float alpha = 1.0;
    if (dissolve < 0.99) {
      if (dissolve < threshold) {
        alpha = 0.0;
      }
    }

    gl_FragColor = vec4(color, alpha);
  }
`;
