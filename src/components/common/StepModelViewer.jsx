import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import occtimportjs from 'occt-import-js';
import { RotateCw, Box, Download } from 'lucide-react';

/**
 * Interactive 3D STEP CAD Model Viewer using Three.js + occt-import-js
 */
export default function StepModelViewer({
  modelUrl = '/assets/models/Raymond Hammer Mill.STEP',
  title = 'Raymond Hammer Mill 3D CAD Model',
}) {
  const containerRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let animationFrameId;
    let renderer;
    let controls;
    let isMounted = true;

    const init = async () => {
      try {
        setLoading(true);
        setError(null);

        const width = container.clientWidth || 600;
        const height = container.clientHeight || 420;

        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0xf8fafc);

        const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 10000);

        renderer = new THREE.WebGLRenderer({ antialias: true });
        renderer.setSize(width, height);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        container.innerHTML = '';
        container.appendChild(renderer.domElement);

        controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.08;
        controls.autoRotate = true;
        controls.autoRotateSpeed = 1.2;

        // Lighting
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
        scene.add(ambientLight);

        const dirLight1 = new THREE.DirectionalLight(0xffffff, 1.1);
        dirLight1.position.set(100, 200, 150);
        scene.add(dirLight1);

        const dirLight2 = new THREE.DirectionalLight(0xffffff, 0.6);
        dirLight2.position.set(-150, -100, -100);
        scene.add(dirLight2);

        // Fetch STEP file
        const response = await fetch(encodeURI(modelUrl));
        if (!response.ok) {
          throw new Error(`Failed to load CAD file (${response.status})`);
        }
        const buffer = await response.arrayBuffer();
        const fileBuffer = new Uint8Array(buffer);

        // Parse STEP via occt-import-js
        const occt = await occtimportjs({
          locateFile: () => '/assets/wasm/occt-import-js.wasm',
        });
        const result = occt.ReadStepFile(fileBuffer, null);

        if (!isMounted) return;

        const group = new THREE.Group();
        for (const meshData of result.meshes) {
          const geometry = new THREE.BufferGeometry();
          geometry.setAttribute(
            'position',
            new THREE.Float32BufferAttribute(meshData.attributes.position.array, 3)
          );
          if (meshData.attributes.normal) {
            geometry.setAttribute(
              'normal',
              new THREE.Float32BufferAttribute(meshData.attributes.normal.array, 3)
            );
          }
          if (meshData.index) {
            geometry.setIndex(new THREE.BufferAttribute(new Uint32Array(meshData.index.array), 1));
          }

          const color = meshData.color
            ? new THREE.Color(meshData.color[0], meshData.color[1], meshData.color[2])
            : new THREE.Color(0x334155);

          const material = new THREE.MeshStandardMaterial({
            color,
            metalness: 0.45,
            roughness: 0.45,
          });

          const mesh = new THREE.Mesh(geometry, material);
          group.add(mesh);
        }

        // Center and fit camera to model
        const box = new THREE.Box3().setFromObject(group);
        const center = box.getCenter(new THREE.Vector3());
        const size = box.getSize(new THREE.Vector3());
        group.position.sub(center);
        scene.add(group);

        const maxDim = Math.max(size.x, size.y, size.z) || 100;
        const fov = camera.fov * (Math.PI / 180);
        const cameraZ = Math.abs(maxDim / (2 * Math.tan(fov / 2))) * 1.6;
        camera.position.set(cameraZ * 0.7, cameraZ * 0.5, cameraZ * 0.8);
        camera.lookAt(0, 0, 0);
        controls.update();

        setLoading(false);

        const animate = () => {
          animationFrameId = requestAnimationFrame(animate);
          controls.update();
          renderer.render(scene, camera);
        };
        animate();

        const handleResize = () => {
          if (!container || !renderer) return;
          const w = container.clientWidth;
          const h = container.clientHeight;
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        };
        window.addEventListener('resize', handleResize);

        return () => {
          window.removeEventListener('resize', handleResize);
        };
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Unable to render 3D STEP model.');
          setLoading(false);
        }
      }
    };

    init();

    return () => {
      isMounted = false;
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      if (controls) controls.dispose();
      if (renderer) renderer.dispose();
    };
  }, [modelUrl]);

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-black/10">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-[#FACC15] text-black">
            <Box className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-extrabold text-black uppercase">
              {title}
            </h4>
            <p className="text-xs text-black/70 font-medium">
              Drag to rotate • Scroll to zoom • Interactive 3D CAD Preview
            </p>
          </div>
        </div>

        <a
          href={encodeURI(modelUrl)}
          download
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FACC15] text-black text-xs font-bold hover:bg-black hover:text-white transition-colors shadow-sm"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Download STEP</span>
        </a>
      </div>

      <div className="relative w-full h-[320px] sm:h-[420px] bg-slate-50">
        {loading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-white/90 z-10">
            <RotateCw className="w-6 h-6 text-black animate-spin" />
            <span className="text-xs font-bold text-black">Loading 3D STEP Model...</span>
          </div>
        )}

        {error && (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-white z-10">
            <p className="text-sm font-bold text-black mb-2">{error}</p>
            <a
              href={encodeURI(modelUrl)}
              download
              className="text-xs font-bold underline text-black"
            >
              Download STEP File Directly
            </a>
          </div>
        )}

        <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
      </div>
    </div>
  );
}
