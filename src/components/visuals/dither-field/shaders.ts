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

    // ─── Palette Mapping ───
    vec3 col0, col1, col2, col3, col4;

    if (u_mode == 2) {
      // Production Proof (Dark inverted theme)
      col0 = vec3(0.078, 0.078, 0.075); // background ink
      col1 = vec3(0.160, 0.155, 0.148); // deep charcoal
      col2 = vec3(0.320, 0.310, 0.295); // mid graphite
      col3 = vec3(0.580, 0.565, 0.540); // light warm gray
      col4 = vec3(0.920, 0.915, 0.905); // near-white highlight
    } else {
      // Standard Editorial Warm Monochromatic (Matches Site Tokens)
      col0 = vec3(0.078, 0.078, 0.075); // #141413 (--dither-0)
      col1 = vec3(0.239, 0.235, 0.224); // #3d3c39 (--dither-1)
      col2 = vec3(0.471, 0.459, 0.435); // #78756f (--dither-2)
      col3 = vec3(0.769, 0.757, 0.729); // #c4c1ba (--dither-3)
      col4 = vec3(0.941, 0.937, 0.929); // #f0efed (--dither-4)
    }

    int idx = int(ditherVal * levels + 0.5);
    vec3 color = col0;
    if (idx == 1) color = col1;
    else if (idx == 2) color = col2;
    else if (idx == 3) color = col3;
    else if (idx >= 4) color = col4;

    // ─── Signature Dither Edge Dissolve ───
    // Softly dissolve the boundary into halftone pixels rather than a hard rectangle crop
    float edgeDistX = min(uv.x, 1.0 - uv.x);
    float edgeDistY = min(uv.y, 1.0 - uv.y);
    float edgeDist = min(edgeDistX * 3.0, edgeDistY * 2.0); // dissolve primarily on vertical/horizontal borders
    
    // Dissolve factor: 0.0 at edge, 1.0 inside
    float dissolve = smoothstep(0.0, 0.18, edgeDist);
    
    // Dithered alpha threshold
    float alpha = 1.0;
    if (dissolve < 0.99) {
      if (dissolve < threshold) {
        alpha = 0.0;
      }
    }

    gl_FragColor = vec4(color, alpha);
  }
`;
