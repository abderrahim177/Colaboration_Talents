import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

/**
 * A collaboration network in 3D: three clusters of skill nodes that belong to
 * separate disciplines, joined by a few bridges between them. The bridges are
 * the point - they are the collaborations the platform exists to create.
 */
const CLUSTERS = [
  { anchor: [-1.75, 0.6, 0.15], color: "#CFF55F", count: 8 },
  { anchor: [0.15, -1.0, -0.45], color: "#EAF3DF", count: 8 },
  { anchor: [1.85, 0.75, 0.25], color: "#9BC96B", count: 8 },
];

function seededRandom(seed) {
  let value = seed;
  return () => {
    value = (value * 9301 + 49297) % 233280;
    return value / 233280;
  };
}

export default function CollabScene() {
  const mountRef = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let renderer;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setFailed(true);
      return;
    }

    const width = mount.clientWidth || 600;
    const height = mount.clientHeight || 520;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 6.6);

    scene.add(new THREE.AmbientLight(0xffffff, 0.75));

    const key = new THREE.DirectionalLight(0xffffff, 1.5);
    key.position.set(-3, 4, 5);
    scene.add(key);

    const glow = new THREE.PointLight(0xcff55f, 22, 12);
    glow.position.set(2.2, 1.4, 3);
    scene.add(glow);

    const rim = new THREE.PointLight(0x6f8cff, 8, 14);
    rim.position.set(-3.4, -2.2, -2.5);
    scene.add(rim);

    const root = new THREE.Group();
    scene.add(root);

    // --- nodes -------------------------------------------------------------
    const random = seededRandom(20260101);
    const nodes = [];

    CLUSTERS.forEach((cluster, clusterIndex) => {
      for (let i = 0; i < cluster.count; i += 1) {
        const theta = random() * Math.PI * 2;
        const phi = Math.acos(2 * random() - 1);
        const radius = 0.35 + random() * 0.75;

        nodes.push({
          cluster: clusterIndex,
          base: new THREE.Vector3(
            cluster.anchor[0] + radius * Math.sin(phi) * Math.cos(theta),
            cluster.anchor[1] + radius * Math.sin(phi) * Math.sin(theta) * 0.8,
            cluster.anchor[2] + radius * Math.cos(phi) * 0.7
          ),
          size: 0.055 + random() * 0.075,
          phase: random() * Math.PI * 2,
          speed: 0.25 + random() * 0.5,
          color: new THREE.Color(cluster.color),
        });
      }
    });

    const nodeGeometry = new THREE.IcosahedronGeometry(1, 1);
    const nodeMaterial = new THREE.MeshStandardMaterial({
      roughness: 0.35,
      metalness: 0.15,
    });
    const nodeMesh = new THREE.InstancedMesh(
      nodeGeometry,
      nodeMaterial,
      nodes.length
    );
    nodeMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);

    nodes.forEach((node, index) => {
      nodeMesh.setColorAt(index, node.color);
    });
    if (nodeMesh.instanceColor) nodeMesh.instanceColor.needsUpdate = true;

    root.add(nodeMesh);

    // --- edges -------------------------------------------------------------
    const pairs = [];
    const byCluster = [[], [], []];

    nodes.forEach((node, index) => byCluster[node.cluster].push(index));

    byCluster.forEach((group) => {
      group.forEach((index) => {
        const others = group
          .filter((other) => other !== index)
          .sort(
            (a, b) =>
              nodes[index].base.distanceTo(nodes[a].base) -
              nodes[index].base.distanceTo(nodes[b].base)
          )
          .slice(0, 2);

        others.forEach((other) => {
          const key = index < other ? `${index}-${other}` : `${other}-${index}`;
          if (!pairs.some((pair) => pair.key === key)) {
            pairs.push({ key, a: Math.min(index, other), b: Math.max(index, other) });
          }
        });
      });
    });

    // Bridges between disciplines
    const bridges = [
      [byCluster[0][1], byCluster[1][4]],
      [byCluster[1][6], byCluster[2][2]],
      [byCluster[0][6], byCluster[2][5]],
      [byCluster[1][0], byCluster[2][7]],
    ];

    bridges.forEach(([a, b]) => {
      pairs.push({ key: `${a}-${b}-bridge`, a, b, bridge: true });
    });

    const linePositions = new Float32Array(pairs.length * 6);
    const lineColors = new Float32Array(pairs.length * 6);

    pairs.forEach((pair, index) => {
      const color = pair.bridge
        ? new THREE.Color("#CFF55F")
        : new THREE.Color("#7E8C7A");

      for (let corner = 0; corner < 2; corner += 1) {
        lineColors[index * 6 + corner * 3] = color.r;
        lineColors[index * 6 + corner * 3 + 1] = color.g;
        lineColors[index * 6 + corner * 3 + 2] = color.b;
      }
    });

    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(linePositions, 3)
    );
    lineGeometry.setAttribute("color", new THREE.BufferAttribute(lineColors, 3));

    const lineMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const lines = new THREE.LineSegments(lineGeometry, lineMaterial);
    root.add(lines);

    // --- platform shell ----------------------------------------------------
    const shell = new THREE.Mesh(
      new THREE.IcosahedronGeometry(2.9, 1),
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        wireframe: true,
        transparent: true,
        opacity: 0.055,
      })
    );
    root.add(shell);

    // --- interaction -------------------------------------------------------
    const pointer = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    let hovered = false;

    const onPointerMove = (event) => {
      const rect = mount.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      hovered = true;
    };

    const onPointerLeave = () => {
      hovered = false;
      pointer.x = 0;
      pointer.y = 0;
    };

    mount.addEventListener("pointermove", onPointerMove);
    mount.addEventListener("pointerleave", onPointerLeave);

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const dummy = new THREE.Object3D();
    const clock = new THREE.Clock();
    let frame = 0;
    let visible = true;

    const render = () => {
      const elapsed = clock.getElapsedTime();

      nodes.forEach((node, index) => {
        const drift = reduceMotion ? 0 : 1;
        const wobble = elapsed * node.speed + node.phase;

        dummy.position.set(
          node.base.x + Math.sin(wobble) * 0.075 * drift,
          node.base.y + Math.cos(wobble * 1.2) * 0.085 * drift,
          node.base.z + Math.sin(wobble * 0.8) * 0.075 * drift
        );
        dummy.scale.setScalar(node.size);
        dummy.updateMatrix();
        nodeMesh.setMatrixAt(index, dummy.matrix);

        node.live = node.live || new THREE.Vector3();
        node.live.copy(dummy.position);
      });

      nodeMesh.instanceMatrix.needsUpdate = true;

      const positions = lineGeometry.attributes.position.array;

      pairs.forEach((pair, index) => {
        const a = nodes[pair.a].live;
        const b = nodes[pair.b].live;

        positions[index * 6] = a.x;
        positions[index * 6 + 1] = a.y;
        positions[index * 6 + 2] = a.z;
        positions[index * 6 + 3] = b.x;
        positions[index * 6 + 4] = b.y;
        positions[index * 6 + 5] = b.z;
      });

      lineGeometry.attributes.position.needsUpdate = true;

      if (!reduceMotion) {
        root.rotation.y = elapsed * 0.12;
        shell.rotation.y = -elapsed * 0.06;
        shell.rotation.x = elapsed * 0.03;
      }

      target.x = hovered ? pointer.y * 0.16 : 0;
      target.y = hovered ? pointer.x * 0.28 : 0;

      root.rotation.x += (target.x - root.rotation.x) * 0.05;
      shell.rotation.z += (target.y * 0.4 - shell.rotation.z) * 0.03;
      camera.position.x += (pointer.x * 0.28 - camera.position.x) * 0.04;
      camera.position.y += (-pointer.y * 0.18 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);

      if (!reduceMotion && visible) {
        frame = requestAnimationFrame(render);
      }
    };

    render();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visible = entry.isIntersecting;

          if (visible && !reduceMotion) {
            cancelAnimationFrame(frame);
            render();
          }
        });
      },
      { threshold: 0.05 }
    );
    observer.observe(mount);

    const onResize = () => {
      const nextWidth = mount.clientWidth || width;
      const nextHeight = mount.clientHeight || height;
      renderer.setSize(nextWidth, nextHeight);
      camera.aspect = nextWidth / nextHeight;
      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
    };

    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(mount);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resizeObserver.disconnect();
      mount.removeEventListener("pointermove", onPointerMove);
      mount.removeEventListener("pointerleave", onPointerLeave);
      nodeGeometry.dispose();
      nodeMaterial.dispose();
      lineGeometry.dispose();
      lineMaterial.dispose();
      shell.geometry.dispose();
      shell.material.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (failed) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <div className="size-56 rounded-full bg-[radial-gradient(circle_at_35%_30%,#CFF55F_0%,transparent_65%)] opacity-70 blur-2xl" />
      </div>
    );
  }

  return <div ref={mountRef} className="h-full w-full" aria-hidden="true" />;
}
