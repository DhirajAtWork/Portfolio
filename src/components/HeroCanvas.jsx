import { useEffect, useRef } from 'react';
import { Application, Filter, GlProgram, Graphics } from 'pixi.js';

const VERTEX_SHADER = `
  in vec2 aPosition;
  out vec2 vTextureCoord;

  uniform vec4 uInputSize;
  uniform vec4 uOutputFrame;
  uniform vec4 uOutputTexture;

  vec4 filterVertexPosition(void) {
    vec2 position = aPosition * uOutputFrame.zw + uOutputFrame.xy;
    position.x = position.x * (2.0 / uOutputTexture.x) - 1.0;
    position.y = position.y * (2.0 * uOutputTexture.z / uOutputTexture.y) - uOutputTexture.z;
    return vec4(position, 0.0, 1.0);
  }

  vec2 filterTextureCoord(void) {
    return aPosition * (uOutputFrame.zw * uInputSize.zw);
  }

  void main(void) {
    gl_Position = filterVertexPosition();
    vTextureCoord = filterTextureCoord();
  }
`;

const FRAGMENT_SHADER = `
  in vec2 vTextureCoord;
  out vec4 finalColor;

  uniform float uTime;
  uniform float uLightMode;
  uniform vec2 uMouse;
  uniform vec2 uResolution;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amp = 0.5;
    for (int i = 0; i < 4; i++) {
      value += amp * noise(p);
      p *= 2.02;
      amp *= 0.5;
    }
    return value;
  }

  void main(void) {
    vec2 uv = gl_FragCoord.xy / max(uResolution, vec2(1.0));
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);
    vec2 mouseOffset = vec2((uMouse.x - 0.5) * aspect, (1.0 - uMouse.y) - 0.5);

    float t = uTime * 0.14;
    vec2 warp = vec2(
      fbm(p * 1.6 + vec2(t, -t * 0.7)),
      fbm(p * 1.6 + vec2(-t * 0.6, t * 0.8) + 3.1)
    );

    float field = fbm(p * 1.35 + warp * 0.95 - mouseOffset * 0.35);

    // Cursor-reactive subtle crimson ember pull
    float distToMouse = length(p - mouseOffset);
    float cursorGlow = smoothstep(0.68, 0.0, distToMouse) * 0.42;

    // Dark palette: #070708 obsidian + #4D0613 / #240208
    vec3 darkBase = vec3(0.027, 0.027, 0.031);
    vec3 darkCrimson = vec3(0.302, 0.024, 0.075);
    vec3 darkDeep = vec3(0.14, 0.01, 0.032);

    // Light palette: #F5F1EA warm paper + soft #4D0613 wash
    vec3 lightBase = vec3(0.961, 0.945, 0.918);
    vec3 lightCrimson = vec3(0.84, 0.72, 0.73);
    vec3 lightDeep = vec3(0.91, 0.85, 0.84);

    vec3 baseCol = mix(darkBase, lightBase, uLightMode);
    vec3 crimsonCol = mix(darkCrimson, lightCrimson, uLightMode);
    vec3 deepCol = mix(darkDeep, lightDeep, uLightMode);

    float ribbon = smoothstep(0.38, 0.82, field);
    vec3 color = mix(baseCol, deepCol, ribbon * 0.75);
    color = mix(color, crimsonCol, smoothstep(0.62, 0.92, field) * 0.85 + cursorGlow * ribbon);

    // Subtle vignette to keep edges grounded in base background
    float vignette = smoothstep(1.15, 0.25, length(p * vec2(0.85, 1.0)));
    color = mix(baseCol, color, vignette);

    // Fine analog grain to eliminate banding
    float grain = (hash(gl_FragCoord.xy + fract(uTime) * 100.0) - 0.5) * 0.03;
    color += grain;

    finalColor = vec4(clamp(color, 0.0, 1.0), 1.0);
  }
`;

export default function HeroCanvas() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;
    let app = null;

    const targetMouse = { x: 0.65, y: 0.45 };
    const currentMouse = { x: 0.65, y: 0.45 };

    let targetLight = document.documentElement.getAttribute('data-theme') === 'light' ? 1 : 0;
    let currentLight = targetLight;

    const themeObserver = new MutationObserver(() => {
      targetLight = document.documentElement.getAttribute('data-theme') === 'light' ? 1 : 0;
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    const handlePointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetMouse.x = (e.clientX - rect.left) / rect.width;
      targetMouse.y = (e.clientY - rect.top) / rect.height;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    async function initPixi() {
      const pixiApp = new Application();
      await pixiApp.init({
        resizeTo: container,
        backgroundColor: 0x070708,
        antialias: false,
        resolution: Math.min(window.devicePixelRatio || 1, 2),
        autoDensity: true,
      });

      if (cancelled) {
        pixiApp.destroy(true, { children: true });
        return;
      }

      app = pixiApp;
      container.appendChild(app.canvas);
      app.canvas.style.display = 'block';
      app.canvas.style.width = '100%';
      app.canvas.style.height = '100%';

      const filter = new Filter({
        glProgram: new GlProgram({
          vertex: VERTEX_SHADER,
          fragment: FRAGMENT_SHADER,
        }),
        resources: {
          shaderUniforms: {
            uTime: { value: 0, type: 'f32' },
            uLightMode: { value: currentLight, type: 'f32' },
            uMouse: { value: [currentMouse.x, currentMouse.y], type: 'vec2<f32>' },
            uResolution: { value: [app.screen.width, app.screen.height], type: 'vec2<f32>' },
          },
        },
      });

      const stageQuad = new Graphics();
      const drawQuad = () => {
        stageQuad.clear();
        stageQuad.rect(0, 0, app.screen.width, app.screen.height);
        stageQuad.fill(0x070708);
      };
      drawQuad();
      stageQuad.filters = [filter];
      app.stage.addChild(stageQuad);

      const handleResize = () => {
        drawQuad();
        filter.resources.shaderUniforms.uniforms.uResolution = [
          app.screen.width,
          app.screen.height,
        ];
      };
      app.renderer.on('resize', handleResize);

      app.ticker.add((ticker) => {
        const uniforms = filter.resources.shaderUniforms.uniforms;
        uniforms.uTime += ticker.deltaMS * 0.001;

        currentLight += (targetLight - currentLight) * 0.08;
        uniforms.uLightMode = currentLight;

        currentMouse.x += (targetLight * 0.0 + targetMouse.x - currentMouse.x) * 0.045;
        currentMouse.y += (targetMouse.y - currentMouse.y) * 0.045;
        uniforms.uMouse = [currentMouse.x, currentMouse.y];
      });
    }

    initPixi();

    return () => {
      cancelled = true;
      themeObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      if (app) {
        app.destroy(true, { children: true });
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    />
  );
}
