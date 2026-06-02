import { useRef, useEffect } from 'react';
import * as THREE from 'three';

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform sampler2D uTexture;
  uniform sampler2D uDisplacement;
  uniform vec2 uMouse;
  uniform float uHoverstate;
  uniform float uTime;
  varying vec2 vUv;

  vec2 getTextureDisplacement(vec2 uv, float time) {
    vec3 t = texture2D(uDisplacement, uv + time).rgb;
    vec3 displ = t / 0.3 - 1.0;
    return displ.rg * 0.045;
  }

  void main() {
    vec2 uv = vUv;
    float dist = distance(uv, uMouse);
    float m = smoothstep(0.4, 0.1, dist);

    // Time flows at constant rate; hover only affects displacement intensity
    float time = uTime * 0.2;
    vec2 textureDisplacement = getTextureDisplacement(vUv, time);
    vec2 textureDisplacement2 = getTextureDisplacement(vUv, time * 1.5 + 0.5);

    vec2 finalDisplacement = mix(textureDisplacement, textureDisplacement2, m);
    float hoverIntensity = smoothstep(0.0, 1.0, uHoverstate);

    // Clamp minimum to avoid micro-jitter when nearly inactive
    if (hoverIntensity < 0.005) {
      gl_FragColor = texture2D(uTexture, vUv);
      return;
    }

    uv = vUv + finalDisplacement * hoverIntensity;
    gl_FragColor = texture2D(uTexture, uv);
  }
`;

interface LiquidImageProps {
  imageSrc: string;
  className?: string;
}

export default function LiquidImage({ imageSrc, className = '' }: LiquidImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);
  const hoverStateRef = useRef(0);
  const timeRef = useRef(0);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });
  const targetHoverRef = useRef(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.offsetWidth;
    const height = container.offsetHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-0.5, 0.5, 0.5, -0.5, 0.1, 10);
    camera.position.z = 1;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const textureLoader = new THREE.TextureLoader();
    const mainTexture = textureLoader.load(imageSrc);
    mainTexture.minFilter = THREE.LinearFilter;
    mainTexture.magFilter = THREE.LinearFilter;

    const displacementTexture = textureLoader.load('/water-normal.jpg');
    displacementTexture.wrapS = THREE.RepeatWrapping;
    displacementTexture.wrapT = THREE.RepeatWrapping;

    const material = new THREE.ShaderMaterial({
      uniforms: {
        uTexture: { value: mainTexture },
        uDisplacement: { value: displacementTexture },
        uMouse: { value: new THREE.Vector2(0.5, 0.5) },
        uHoverstate: { value: 0 },
        uTime: { value: 0 },
      },
      vertexShader,
      fragmentShader,
      transparent: true,
    });

    const geometry = new THREE.PlaneGeometry(1, 1);
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // Handle resize
    const handleResize = () => {
      const w = container.offsetWidth;
      const h = container.offsetHeight;
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const animate = () => {
      timeRef.current += 0.016;

      // Smooth hover transition with faster lerp
      const diff = targetHoverRef.current - hoverStateRef.current;
      hoverStateRef.current += diff * 0.08;

      // Snap to zero when very close to avoid micro-jitter
      if (Math.abs(hoverStateRef.current) < 0.001) {
        hoverStateRef.current = 0;
      }
      // Snap to one when very close
      if (Math.abs(hoverStateRef.current - 1) < 0.001) {
        hoverStateRef.current = 1;
      }

      material.uniforms.uTime.value = timeRef.current;
      material.uniforms.uHoverstate.value = hoverStateRef.current;
      material.uniforms.uMouse.value.set(mouseRef.current.x, mouseRef.current.y);

      renderer.render(scene, camera);
      rafRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [imageSrc]);

  const handlePointerMove = (e: React.PointerEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseRef.current.x = (e.clientX - rect.left) / rect.width;
    mouseRef.current.y = 1.0 - (e.clientY - rect.top) / rect.height;
  };

  const handlePointerEnter = () => {
    targetHoverRef.current = 1;
  };

  const handlePointerLeave = () => {
    targetHoverRef.current = 0;
    mouseRef.current.x = 0.5;
    mouseRef.current.y = 0.5;
  };

  return (
    <div
      ref={containerRef}
      className={className}
      style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden' }}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
    />
  );
}
