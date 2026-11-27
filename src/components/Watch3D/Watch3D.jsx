import { useEffect, useRef } from "react";
import * as THREE from "three";
import "./Watch3D.css";

function Watch3D() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      32,
      container.clientWidth / container.clientHeight,
      0.1,
      100,
    );

    camera.position.set(0, 0, 12.5);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;

    container.appendChild(renderer.domElement);

    const watchGroup = new THREE.Group();
    const watchBody = new THREE.Group();

    scene.add(watchGroup);
    watchGroup.add(watchBody);

    const titanium = new THREE.MeshStandardMaterial({
      color: 0x9aabb9,
      metalness: 1,
      roughness: 0.2,
    });

    const darkTitanium = new THREE.MeshStandardMaterial({
      color: 0x263542,
      metalness: 0.95,
      roughness: 0.24,
    });

    const blackTitanium = new THREE.MeshStandardMaterial({
      color: 0x080f18,
      metalness: 0.85,
      roughness: 0.28,
    });

    const strapMaterial = new THREE.MeshStandardMaterial({
      color: 0x101a26,
      metalness: 0.48,
      roughness: 0.4,
    });

    const cyanMetal = new THREE.MeshStandardMaterial({
      color: 0x36dfff,
      emissive: 0x087baf,
      emissiveIntensity: 1.2,
      metalness: 0.8,
      roughness: 0.22,
    });

    const glassMaterial = new THREE.MeshBasicMaterial({
      color: 0x9deeff,
      transparent: true,
      opacity: 0.035,
      depthWrite: false,
      side: THREE.FrontSide,
    });

    const createRoundedShape = (width, height, radius) => {
      const shape = new THREE.Shape();
      const x = -width / 2;
      const y = -height / 2;

      shape.moveTo(x + radius, y);
      shape.lineTo(x + width - radius, y);
      shape.quadraticCurveTo(x + width, y, x + width, y + radius);
      shape.lineTo(x + width, y + height - radius);
      shape.quadraticCurveTo(
        x + width,
        y + height,
        x + width - radius,
        y + height,
      );
      shape.lineTo(x + radius, y + height);
      shape.quadraticCurveTo(x, y + height, x, y + height - radius);
      shape.lineTo(x, y + radius);
      shape.quadraticCurveTo(x, y, x + radius, y);

      return shape;
    };

    const createRoundedBox = (
      width,
      height,
      depth,
      radius,
      material,
      bevel = 0.06,
    ) => {
      const geometry = new THREE.ExtrudeGeometry(
        createRoundedShape(width, height, radius),
        {
          depth,
          bevelEnabled: true,
          bevelSegments: 5,
          steps: 1,
          bevelSize: bevel,
          bevelThickness: bevel,
          curveSegments: 16,
        },
      );

      geometry.center();

      const mesh = new THREE.Mesh(geometry, material);
      mesh.castShadow = true;
      mesh.receiveShadow = true;

      return mesh;
    };

    const addBox = (parent, size, position, material, radius = 0) => {
      const mesh = radius
        ? createRoundedBox(
            size[0],
            size[1],
            size[2],
            radius,
            material,
            Math.min(radius * 0.16, 0.045),
          )
        : new THREE.Mesh(new THREE.BoxGeometry(...size), material);

      mesh.position.set(...position);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      parent.add(mesh);

      return mesh;
    };

    const addCylinder = (
      parent,
      radius,
      depth,
      position,
      material,
      segments = 32,
    ) => {
      const mesh = new THREE.Mesh(
        new THREE.CylinderGeometry(radius, radius, depth, segments),
        material,
      );

      mesh.rotation.x = Math.PI / 2;
      mesh.position.set(...position);
      mesh.castShadow = true;
      parent.add(mesh);

      return mesh;
    };

    const createStrap = (positionY, isTop) => {
      const strap = new THREE.Group();
      strap.position.y = positionY;

      const base = createRoundedBox(
        1.3,
        2.05,
        0.24,
        0.38,
        strapMaterial,
        0.055,
      );

      strap.add(base);

      addBox(strap, [0.035, 1.65, 0.012], [0, 0, 0.132], darkTitanium);

      for (let i = 0; i < 7; i++) {
        const hole = new THREE.Mesh(
          new THREE.CylinderGeometry(0.065, 0.065, 0.018, 24),
          blackTitanium,
        );

        hole.rotation.x = Math.PI / 2;
        hole.position.set(0, (i - 3) * 0.22, 0.135);

        strap.add(hole);
      }

      const connector = createRoundedBox(1.45, 0.3, 0.32, 0.1, titanium, 0.035);

      connector.position.y = isTop ? -0.91 : 0.91;
      strap.add(connector);

      for (let i = 0; i < 3; i++) {
        addBox(
          strap,
          [0.82, 0.018, 0.018],
          [0, (i - 1) * 0.2, 0.14],
          darkTitanium,
        );
      }

      watchBody.add(strap);
    };

    createStrap(2.55, true);
    createStrap(-2.55, false);

    const outerCase = createRoundedBox(2.85, 3.35, 0.48, 0.68, titanium, 0.12);

    watchBody.add(outerCase);

    const middleCase = createRoundedBox(
      2.72,
      3.22,
      0.28,
      0.62,
      blackTitanium,
      0.065,
    );

    middleCase.position.z = 0.25;
    watchBody.add(middleCase);

    const innerBezel = createRoundedBox(
      2.52,
      3.02,
      0.16,
      0.55,
      darkTitanium,
      0.045,
    );

    innerBezel.position.z = 0.43;
    watchBody.add(innerBezel);

    const cyanEdge = createRoundedBox(2.42, 2.92, 0.07, 0.51, cyanMetal, 0.025);

    cyanEdge.position.z = 0.52;
    watchBody.add(cyanEdge);

    const screenFrame = createRoundedBox(
      2.34,
      2.84,
      0.08,
      0.49,
      blackTitanium,
      0.025,
    );

    screenFrame.position.z = 0.58;
    watchBody.add(screenFrame);

    const screen = createRoundedBox(
      2.19,
      2.69,
      0.025,
      0.43,
      blackTitanium,
      0.012,
    );

    screen.position.z = 0.64;
    watchBody.add(screen);

    const displayCanvas = document.createElement("canvas");
    displayCanvas.width = 512;
    displayCanvas.height = 640;

    const ctx = displayCanvas.getContext("2d");

    if (!ctx) return;

    const screenTexture = new THREE.CanvasTexture(displayCanvas);
    screenTexture.colorSpace = THREE.SRGBColorSpace;

    const updateWatchDisplay = () => {
      const now = new Date();

      const time = now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });

      const seconds = now.toLocaleTimeString([], {
        second: "2-digit",
      });

      const weekday = now
        .toLocaleDateString("en-US", {
          weekday: "short",
        })
        .toUpperCase();

      const month = now
        .toLocaleDateString("en-US", {
          month: "short",
        })
        .toUpperCase();

      const date = now.getDate();

      const background = ctx.createLinearGradient(0, 0, 512, 640);

      background.addColorStop(0, "#10283a");
      background.addColorStop(0.45, "#071522");
      background.addColorStop(1, "#02070d");

      ctx.clearRect(0, 0, 512, 640);
      ctx.fillStyle = background;
      ctx.fillRect(0, 0, 512, 640);

      const glow = ctx.createRadialGradient(256, 285, 10, 256, 285, 250);

      glow.addColorStop(0, "rgba(40, 205, 255, 0.19)");
      glow.addColorStop(1, "rgba(40, 205, 255, 0)");

      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, 512, 640);

      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      ctx.beginPath();
      ctx.arc(256, 292, 151, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(82, 229, 255, 0.10)";
      ctx.lineWidth = 12;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(
        256,
        292,
        151,
        -Math.PI / 2,
        -Math.PI / 2 + Math.PI * 2 * (now.getSeconds() / 60),
      );

      ctx.strokeStyle = "#52e5ff";
      ctx.lineWidth = 6;
      ctx.lineCap = "round";
      ctx.shadowColor = "#35dfff";
      ctx.shadowBlur = 17;
      ctx.stroke();
      ctx.shadowBlur = 0;

      ctx.beginPath();
      ctx.arc(256, 292, 126, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(82, 229, 255, 0.13)";
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.font = "300 84px Arial";
      ctx.fillStyle = "#f3fbff";
      ctx.fillText(time, 256, 288);

      ctx.font = "600 20px Arial";
      ctx.fillStyle = "#52e5ff";
      ctx.fillText(`${weekday}  ·  ${date} ${month}`, 256, 365);

      ctx.beginPath();
      ctx.moveTo(110, 455);
      ctx.lineTo(402, 455);
      ctx.strokeStyle = "rgba(82, 229, 255, 0.19)";
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.font = "500 17px Arial";
      ctx.fillStyle = "#8ba8b9";
      ctx.fillText("LOCAL TIME", 256, 492);

      ctx.font = "600 25px Arial";
      ctx.fillStyle = "#e9faff";
      ctx.fillText(seconds, 256, 532);

      ctx.beginPath();
      ctx.arc(205, 584, 5, 0, Math.PI * 2);
      ctx.fillStyle = "#52e5ff";
      ctx.shadowColor = "#52e5ff";
      ctx.shadowBlur = 12;
      ctx.fill();
      ctx.shadowBlur = 0;

      ctx.font = "500 16px Arial";
      ctx.fillStyle = "#52e5ff";
      ctx.fillText("SYSTEM ACTIVE", 275, 584);

      screenTexture.needsUpdate = true;
    };

    updateWatchDisplay();

    const displayInterval = window.setInterval(updateWatchDisplay, 1000);

    const displayMaterial = new THREE.MeshBasicMaterial({
      map: screenTexture,
      toneMapped: false,
    });

    const display = new THREE.Mesh(
      new THREE.PlaneGeometry(2.1, 2.58),
      displayMaterial,
    );

    display.position.z = 0.72;
    watchBody.add(display);

    const glass = new THREE.Mesh(
      new THREE.PlaneGeometry(2.13, 2.61),
      glassMaterial,
    );

    glass.position.z = 0.74;
    watchBody.add(glass);

    const reflection = new THREE.Mesh(
      new THREE.PlaneGeometry(0.48, 2.45),
      new THREE.MeshBasicMaterial({
        color: 0xb9f5ff,
        transparent: true,
        opacity: 0.055,
        depthWrite: false,
      }),
    );

    reflection.position.set(-0.75, 0, 0.75);
    reflection.rotation.z = -0.12;
    watchBody.add(reflection);

    const crownBase = addCylinder(
      watchBody,
      0.23,
      0.4,
      [1.52, 0.62, 0.04],
      darkTitanium,
    );

    const crown = addCylinder(
      watchBody,
      0.2,
      0.34,
      [1.59, 0.62, 0.07],
      titanium,
    );

    const crownRidges = [];

    for (let i = 0; i < 14; i++) {
      const angle = (i / 14) * Math.PI * 2;

      const ridge = new THREE.Mesh(
        new THREE.BoxGeometry(0.035, 0.23, 0.035),
        blackTitanium,
      );

      ridge.position.set(
        1.59 + Math.cos(angle) * 0.19,
        0.62 + Math.sin(angle) * 0.19,
        0.07,
      );

      watchBody.add(ridge);
      crownRidges.push(ridge);
    }

    const crownCenter = addCylinder(
      watchBody,
      0.105,
      0.36,
      [1.59, 0.62, 0.08],
      cyanMetal,
    );

    const sideButton = createRoundedBox(
      0.22,
      0.52,
      0.26,
      0.09,
      titanium,
      0.025,
    );

    sideButton.position.set(1.49, -0.3, 0.02);
    watchBody.add(sideButton);

    const lowerButton = createRoundedBox(
      0.19,
      0.3,
      0.22,
      0.07,
      darkTitanium,
      0.02,
    );

    lowerButton.position.set(1.47, -0.78, 0.02);
    watchBody.add(lowerButton);

    for (let i = 0; i < 5; i++) {
      addCylinder(
        watchBody,
        0.035,
        0.035,
        [-0.4 + i * 0.2, -1.69, 0.02],
        blackTitanium,
        16,
      );
    }

    for (const x of [-1.04, 1.04]) {
      for (const y of [-1.27, 1.27]) {
        addCylinder(watchBody, 0.045, 0.025, [x, y, 0.69], titanium, 16);

        const slot = addBox(
          watchBody,
          [0.045, 0.008, 0.008],
          [x, y, 0.71],
          blackTitanium,
        );

        slot.rotation.z = Math.PI / 4;
      }
    }

    const ambient = new THREE.AmbientLight(0xb9d9ec, 1.4);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 3.8);
    keyLight.position.set(4, 6, 8);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x7adfff, 2.4);
    fillLight.position.set(-5, 1, 5);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0x287bff, 3);
    rimLight.position.set(3, -4, -5);
    scene.add(rimLight);

    const cyanLight = new THREE.PointLight(0x35dcff, 35, 10);
    cyanLight.position.set(-3, 2, 4);
    scene.add(cyanLight);

    watchGroup.rotation.set(-0.28, -0.48, -0.16);
    watchGroup.scale.setScalar(0.88);

    let targetX = -0.28;
    let targetY = -0.48;
    let frameId;
    let isVisible = true;

    const handlePointerMove = (event) => {
      const rect = container.getBoundingClientRect();

      const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;

      const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;

      targetY = -0.48 + x * 0.38;
      targetX = -0.28 + y * 0.28;
    };

    const handlePointerLeave = () => {
      targetX = -0.28;
      targetY = -0.48;
    };

    container.addEventListener("pointermove", handlePointerMove);

    container.addEventListener("pointerleave", handlePointerLeave);

    const resizeObserver = new ResizeObserver(() => {
      const width = container.clientWidth;
      const height = container.clientHeight;

      if (!width || !height) return;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      renderer.setSize(width, height);

      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    });

    resizeObserver.observe(container);

    const visibilityObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
    });

    visibilityObserver.observe(container);

    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);

      if (!isVisible) return;

      const elapsed = clock.getElapsedTime();

      watchGroup.rotation.x += (targetX - watchGroup.rotation.x) * 0.035;

      watchGroup.rotation.y += (targetY - watchGroup.rotation.y) * 0.035;

      watchGroup.rotation.z = -0.16 + Math.sin(elapsed * 0.55) * 0.025;

      watchGroup.position.y = Math.sin(elapsed * 0.8) * 0.09;

      const crownRotation = elapsed * 0.25;

      crown.rotation.z = crownRotation;
      crownCenter.rotation.z = crownRotation;

      crownRidges.forEach((ridge) => {
        const x = ridge.position.x - 1.59;
        const y = ridge.position.y - 0.62;

        const angle = Math.atan2(y, x) + 0.0025;

        ridge.position.x = 1.59 + Math.cos(angle) * 0.19;
        ridge.position.y = 0.62 + Math.sin(angle) * 0.19;
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.clearInterval(displayInterval);

      container.removeEventListener("pointermove", handlePointerMove);

      container.removeEventListener("pointerleave", handlePointerLeave);

      resizeObserver.disconnect();
      visibilityObserver.disconnect();

      scene.traverse((object) => {
        if (object.geometry) {
          object.geometry.dispose();
        }

        if (object.material) {
          const materials = Array.isArray(object.material)
            ? object.material
            : [object.material];

          materials.forEach((material) => {
            if (material.map) {
              material.map.dispose();
            }

            material.dispose();
          });
        }
      });

      renderer.dispose();

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="watch3d-canvas" />;
}

export default Watch3D;
