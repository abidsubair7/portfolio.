import * as THREE from 'three';

const CLOTH_WIDTH = 2.04;
const CLOTH_HEIGHT = 2.38;
const COLS = 26;
const ROWS = 30;
const SOLVER_ITERATIONS = 9;
const DAMPING = 0.955;
const GRAVITY = -0.00048;
const BACKDROP_Z = -0.18;
const WALL_MIN_Z = -0.05;
const FIXED_STEP = 1 / 60;
const GUST_DURATION = 1.55;

function createConstraint(a, b, restDist, stiffness) {
  return { a, b, restDist, stiffness };
}

export function mountClothPhoto({
  container,
  imageUrl,
  onReady,
  onError,
  onDragChange,
  onHoverChange,
}) {
  let disposed = false;
  let rafId = 0;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
  } catch {
    onError?.();
    return { destroy: () => {}, reset: () => {} };
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.domElement.className = 'cloth-photo-canvas';
  renderer.domElement.style.touchAction = 'none';
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();

  const initialWidth = Math.max(container.clientWidth, 1);
  const initialHeight = Math.max(container.clientHeight, 1);
  const camera = new THREE.PerspectiveCamera(34, initialWidth / initialHeight, 0.1, 30);
  camera.position.set(0, 0, 5.75);
  camera.lookAt(0, 0, 0);

  const updateViewport = () => {
    const w = Math.max(container.clientWidth, 1);
    const h = Math.max(container.clientHeight, 1);
    const aspect = w / h;
    camera.aspect = aspect;
    // Keep the portrait framed comfortably inside narrow and wide viewports
    const targetDist = aspect < 0.9 ? 5.75 / Math.max(aspect / 0.9, 0.68) : 5.75;
    camera.position.z = targetDist;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  };
  updateViewport();

  // Neutral calibrated lighting so rest pose reproduces exact original photo colors (1.0x)
  // while bent folds receive crisp, natural directional shading without specular washout.
  const keyPosition = new THREE.Vector3(-1.35, 1.85, 4.6);
  const keyDir = keyPosition.clone().normalize();
  const keyIntensity = 1.05;
  const ambientIntensity = Math.PI - keyIntensity * keyDir.z;

  const ambientLight = new THREE.AmbientLight(0xffffff, ambientIntensity);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight(0xffffff, keyIntensity);
  keyLight.position.copy(keyPosition);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 0.5;
  keyLight.shadow.camera.far = 12;
  keyLight.shadow.camera.left = -2.8;
  keyLight.shadow.camera.right = 2.8;
  keyLight.shadow.camera.top = 2.8;
  keyLight.shadow.camera.bottom = -2.8;
  keyLight.shadow.bias = -0.0012;
  keyLight.shadow.radius = 5;
  scene.add(keyLight);

  // Invisible shadow-receiving backdrop so soft cloth shadows project onto dark UI
  const backdropGeo = new THREE.PlaneGeometry(8, 8);
  const backdropMat = new THREE.ShadowMaterial({
    color: 0x000000,
    opacity: 0.62,
    transparent: true,
  });
  const backdropMesh = new THREE.Mesh(backdropGeo, backdropMat);
  backdropMesh.position.z = BACKDROP_Z;
  backdropMesh.receiveShadow = true;
  scene.add(backdropMesh);

  // Build particle grid
  const particles = [];
  const stride = COLS + 1;
  const totalVerts = (COLS + 1) * (ROWS + 1);
  const positions = new Float32Array(totalVerts * 3);
  const uvs = new Float32Array(totalVerts * 2);
  const indices = [];

  for (let iy = 0; iy <= ROWS; iy += 1) {
    const vNorm = iy / ROWS;
    for (let ix = 0; ix <= COLS; ix += 1) {
      const uNorm = ix / COLS;
      const idx = iy * stride + ix;

      const rx = (uNorm - 0.5) * CLOTH_WIDTH;
      const ry = (0.5 - vNorm) * CLOTH_HEIGHT;
      const rz = 0;

      // Top-left corner stays pinned like a mounted photograph while the rest bends freely
      const isHardPinned = iy === 0 && ix <= 2;

      particles.push({
        x: rx,
        y: ry,
        z: rz,
        oldX: rx,
        oldY: ry,
        oldZ: rz,
        restX: rx,
        restY: ry,
        restZ: rz,
        uNorm,
        vNorm,
        invMass: isHardPinned ? 0 : 1,
        isTopEdge: iy === 0 && !isHardPinned,
        isUpperEdge: iy === 1 && ix > 2,
      });

      positions[idx * 3] = rx;
      positions[idx * 3 + 1] = ry;
      positions[idx * 3 + 2] = rz;

      uvs[idx * 2] = uNorm;
      uvs[idx * 2 + 1] = 1 - vNorm;
    }
  }

  for (let iy = 0; iy < ROWS; iy += 1) {
    for (let ix = 0; ix < COLS; ix += 1) {
      const a = iy * stride + ix;
      const b = a + 1;
      const c = (iy + 1) * stride + ix;
      const d = c + 1;
      indices.push(a, c, b);
      indices.push(b, c, d);
    }
  }

  // Structural, shear, and 2-hop bending constraints for smooth fabric folds
  const constraints = [];
  const idxAt = (ix, iy) => iy * stride + ix;
  const restDistBetween = (ia, ib) => {
    const pa = particles[ia];
    const pb = particles[ib];
    return Math.hypot(pa.restX - pb.restX, pa.restY - pb.restY, pa.restZ - pb.restZ);
  };

  for (let iy = 0; iy <= ROWS; iy += 1) {
    for (let ix = 0; ix <= COLS; ix += 1) {
      const a = idxAt(ix, iy);
      if (ix < COLS) {
        const b = idxAt(ix + 1, iy);
        constraints.push(createConstraint(a, b, restDistBetween(a, b), 0.96));
      }
      if (iy < ROWS) {
        const c = idxAt(ix, iy + 1);
        constraints.push(createConstraint(a, c, restDistBetween(a, c), 0.96));
      }
      if (ix < COLS && iy < ROWS) {
        const d = idxAt(ix + 1, iy + 1);
        constraints.push(createConstraint(a, d, restDistBetween(a, d), 0.65));
      }
      if (ix > 0 && iy < ROWS) {
        const e = idxAt(ix - 1, iy + 1);
        constraints.push(createConstraint(a, e, restDistBetween(a, e), 0.65));
      }
      if (ix + 2 <= COLS) {
        const f = idxAt(ix + 2, iy);
        constraints.push(createConstraint(a, f, restDistBetween(a, f), 0.36));
      }
      if (iy + 2 <= ROWS) {
        const g = idxAt(ix, iy + 2);
        constraints.push(createConstraint(a, g, restDistBetween(a, g), 0.36));
      }
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();

  const frontMat = new THREE.MeshLambertMaterial({
    color: 0xffffff,
    side: THREE.FrontSide,
    shadowSide: THREE.DoubleSide,
  });

  const backMat = new THREE.MeshLambertMaterial({
    color: 0xeaeaed,
    side: THREE.BackSide,
  });

  const frontMesh = new THREE.Mesh(geometry, frontMat);
  frontMesh.castShadow = true;
  frontMesh.receiveShadow = false;
  scene.add(frontMesh);

  const backMesh = new THREE.Mesh(geometry, backMat);
  backMesh.castShadow = false;
  backMesh.receiveShadow = false;
  scene.add(backMesh);

  // Load texture with object-fit: cover + object-position: 50% 18% UV mapping
  let loadedTexture = null;
  const loader = new THREE.TextureLoader();
  loader.load(
    imageUrl,
    (texture) => {
      if (disposed) {
        texture.dispose();
        return;
      }
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.wrapS = THREE.ClampToEdgeWrapping;
      texture.wrapT = THREE.ClampToEdgeWrapping;
      texture.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);

      const img = texture.image;
      if (img && img.width && img.height) {
        const imgAspect = img.width / img.height;
        const planeAspect = CLOTH_WIDTH / CLOTH_HEIGHT;
        if (imgAspect > planeAspect) {
          const rx = planeAspect / imgAspect;
          texture.repeat.set(rx, 1);
          texture.offset.set((1 - rx) * 0.5, 0);
        } else if (imgAspect < planeAspect) {
          const ry = imgAspect / planeAspect;
          texture.repeat.set(1, ry);
          texture.offset.set(0, (1 - ry) * 0.82);
        }
      }

      loadedTexture = texture;
      frontMat.map = texture;
      frontMat.needsUpdate = true;
      gustActive = true;
      gustElapsed = 0;
      onReady?.();
    },
    undefined,
    () => {
      if (!disposed) {
        onError?.();
      }
    },
  );

  // Pointer raycast & drag state
  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2();
  const dragPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
  const dragIntersect = new THREE.Vector3();

  let isDragging = false;
  let activePointerId = null;
  let grabCluster = [];
  let grabStartWorld = new THREE.Vector3();
  let grabTargetWorld = new THREE.Vector3();
  let lastHoverState = false;
  let activeTiltX = 0;
  let activeTiltY = 0;
  let targetTiltX = 0;
  let targetTiltY = 0;
  let gustActive = false;
  let gustElapsed = 0;

  const updatePointerNdc = (clientX, clientY) => {
    const rect = renderer.domElement.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
  };

  const setHovered = (nextHovered) => {
    if (nextHovered !== lastHoverState) {
      lastHoverState = nextHovered;
      onHoverChange?.(nextHovered);
    }
  };

  const findHit = () => {
    raycaster.setFromCamera(pointerNdc, camera);
    const hits = raycaster.intersectObjects([frontMesh, backMesh], false);
    return hits.length > 0 ? hits[0] : null;
  };

  const handlePointerDown = (event) => {
    if (event.button !== undefined && event.button !== 0 && event.pointerType === 'mouse') {
      return;
    }
    updatePointerNdc(event.clientX, event.clientY);
    const hit = findHit();
    if (!hit || !hit.face) return;

    const candidateIndices = [hit.face.a, hit.face.b, hit.face.c];
    let bestIdx = candidateIndices[0];
    let bestDist = Infinity;
    for (const idx of candidateIndices) {
      const p = particles[idx];
      const d = Math.hypot(p.x - hit.point.x, p.y - hit.point.y, p.z - hit.point.z);
      if (d < bestDist) {
        bestDist = d;
        bestIdx = idx;
      }
    }

    const centerIx = bestIdx % stride;
    const centerIy = Math.floor(bestIdx / stride);
    grabCluster = [];
    for (let iy = Math.max(0, centerIy - 4); iy <= Math.min(ROWS, centerIy + 4); iy += 1) {
      for (let ix = Math.max(0, centerIx - 4); ix <= Math.min(COLS, centerIx + 4); ix += 1) {
        const idx = idxAt(ix, iy);
        const p = particles[idx];
        if (p.invMass === 0) continue;
        const gridDistSq = (ix - centerIx) ** 2 + (iy - centerIy) ** 2;
        if (gridDistSq <= 16) {
          grabCluster.push({
            idx,
            weight: Math.exp(-gridDistSq / 4.8),
            offsetX: p.x - hit.point.x,
            offsetY: p.y - hit.point.y,
            offsetZ: p.z - hit.point.z,
          });
        }
      }
    }

    if (grabCluster.length === 0) return;

    isDragging = true;
    gustActive = false;
    activePointerId = event.pointerId;
    grabStartWorld.copy(hit.point);
    grabTargetWorld.copy(hit.point);
    dragPlane.setFromNormalAndCoplanarPoint(new THREE.Vector3(0, 0, 1), hit.point);

    try {
      renderer.domElement.setPointerCapture(event.pointerId);
    } catch {
      // Ignore synthetic events where pointer capture isn't active
    }
    setHovered(true);
    onDragChange?.(true);
  };

  const handlePointerMove = (event) => {
    updatePointerNdc(event.clientX, event.clientY);

    if (isDragging && (activePointerId === null || event.pointerId === activePointerId)) {
      raycaster.setFromCamera(pointerNdc, camera);
      if (raycaster.ray.intersectPlane(dragPlane, dragIntersect)) {
        grabTargetWorld.copy(dragIntersect);
      }
      return;
    }

    const hit = findHit();
    setHovered(Boolean(hit));
    if (hit) {
      targetTiltX = pointerNdc.x * 0.04;
      targetTiltY = pointerNdc.y * 0.04;
    } else {
      targetTiltX = 0;
      targetTiltY = 0;
    }
  };

  const releaseDrag = (event) => {
    if (!isDragging) return;
    if (
      event &&
      activePointerId !== null &&
      event.pointerId !== undefined &&
      event.pointerId !== activePointerId
    ) {
      return;
    }
    isDragging = false;
    activePointerId = null;
    grabCluster = [];
    onDragChange?.(false);
    if (event) {
      try {
        renderer.domElement.releasePointerCapture(event.pointerId);
      } catch {
        // Ignore if already released
      }
    }
  };

  const handlePointerLeave = () => {
    if (!isDragging) {
      setHovered(false);
      targetTiltX = 0;
      targetTiltY = 0;
    }
  };

  renderer.domElement.addEventListener('pointerdown', handlePointerDown);
  window.addEventListener('pointermove', handlePointerMove);
  window.addEventListener('pointerup', releaseDrag);
  window.addEventListener('pointercancel', releaseDrag);
  renderer.domElement.addEventListener('pointerleave', handlePointerLeave);

  const resizeObserver = new ResizeObserver(() => {
    if (!disposed) {
      updateViewport();
    }
  });
  resizeObserver.observe(container);

  const reset = () => {
    isDragging = false;
    gustActive = false;
    gustElapsed = 0;
    grabCluster = [];
    for (let i = 0; i < particles.length; i += 1) {
      const p = particles[i];
      p.x = p.restX;
      p.y = p.restY;
      p.z = p.restZ;
      p.oldX = p.restX;
      p.oldY = p.restY;
      p.oldZ = p.restZ;
    }
  };

  // Simulation loop
  const stepPhysics = (dtSec) => {
    activeTiltX += (targetTiltX - activeTiltX) * 0.08;
    activeTiltY += (targetTiltY - activeTiltY) * 0.08;

    let gustEnv = 0;
    if (gustActive && !isDragging) {
      gustElapsed += dtSec;
      const gustT = gustElapsed / GUST_DURATION;
      if (gustT >= 1) {
        gustActive = false;
      } else {
        gustEnv = Math.pow(Math.sin(Math.PI * gustT), 1.25);
      }
    }

    const dragDist = isDragging ? grabTargetWorld.distanceTo(grabStartWorld) : 0;
    const forwardLift = isDragging ? Math.min(0.62, 0.14 + dragDist * 0.36) : 0;

    for (let i = 0; i < particles.length; i += 1) {
      const p = particles[i];
      if (p.invMass === 0) continue;

      const vx = (p.x - p.oldX) * DAMPING;
      const vy = (p.y - p.oldY) * DAMPING;
      const vz = (p.z - p.oldZ) * DAMPING;

      p.oldX = p.x;
      p.oldY = p.y;
      p.oldZ = p.z;

      // Soft restorative tether keeps top-right level at rest yet yields cleanly on drag
      const springK = p.isTopEdge ? 0.036 : p.isUpperEdge ? 0.018 : 0.0052;
      const sx = (p.restX - p.x) * springK;
      const sy = (p.restY - p.y) * springK;
      const sz = (p.restZ - p.z) * (p.isTopEdge ? 0.04 : 0.007);

      // Gentle hover tilt breeze
      const hoverZ = !isDragging ? (p.restX * activeTiltX + p.restY * activeTiltY) * 0.015 : 0;

      let gustFx = 0;
      let gustFy = 0;
      let gustFz = 0;
      if (gustEnv > 0) {
        const mobility = (0.18 + 0.82 * p.vNorm) * (0.28 + 0.72 * p.uNorm);
        const phase = gustElapsed * 5.8 - p.uNorm * 2.5 - p.vNorm * 1.9;
        const cornerWeight = Math.max(0, p.uNorm * 0.85 + p.vNorm - 0.95);
        gustFx =
          gustEnv *
          (mobility * (-0.002 + 0.003 * Math.cos(phase * 0.85)) - cornerWeight * 0.0042);
        gustFy =
          gustEnv *
          (mobility * (0.0014 * Math.sin(phase + 0.8)) + cornerWeight * 0.0032);
        gustFz =
          gustEnv *
          (mobility * (0.0048 + 0.0038 * Math.sin(phase)) + cornerWeight * 0.0062);
      }

      p.x += vx + sx + gustFx;
      p.y += vy + sy + GRAVITY + gustFy;
      p.z += vz + sz + hoverZ + gustFz;
    }

    for (let iter = 0; iter < SOLVER_ITERATIONS; iter += 1) {
      if (isDragging && grabCluster.length > 0) {
        for (let i = 0; i < grabCluster.length; i += 1) {
          const item = grabCluster[i];
          const p = particles[item.idx];
          const tx = grabTargetWorld.x + item.offsetX * 0.55;
          const ty = grabTargetWorld.y + item.offsetY * 0.55;
          const tz = Math.max(WALL_MIN_Z + 0.04, grabTargetWorld.z + forwardLift + item.offsetZ * 0.4);
          const pull = 0.48 * item.weight;
          p.x += (tx - p.x) * pull;
          p.y += (ty - p.y) * pull;
          p.z += (tz - p.z) * pull;
        }
      }

      for (let c = 0; c < constraints.length; c += 1) {
        const con = constraints[c];
        const pa = particles[con.a];
        const pb = particles[con.b];
        const wSum = pa.invMass + pb.invMass;
        if (wSum === 0) continue;

        const dx = pb.x - pa.x;
        const dy = pb.y - pa.y;
        const dz = pb.z - pa.z;
        const dist = Math.hypot(dx, dy, dz);
        if (dist < 1e-6) continue;

        const diff = ((dist - con.restDist) / dist) * con.stiffness;
        const invSum = 1 / wSum;
        const corrX = dx * diff;
        const corrY = dy * diff;
        const corrZ = dz * diff;

        if (pa.invMass > 0) {
          const wa = pa.invMass * invSum;
          pa.x += corrX * wa;
          pa.y += corrY * wa;
          pa.z += corrZ * wa;
        }
        if (pb.invMass > 0) {
          const wb = pb.invMass * invSum;
          pb.x -= corrX * wb;
          pb.y -= corrY * wb;
          pb.z -= corrZ * wb;
        }
      }

      // Wall barrier prevents clipping backward and encourages forward corner curls
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        if (p.invMass === 0) {
          p.x = p.restX;
          p.y = p.restY;
          p.z = p.restZ;
        } else if (p.z < WALL_MIN_Z) {
          p.z = WALL_MIN_Z;
        }
      }
    }

    const posArr = geometry.attributes.position.array;
    for (let i = 0; i < particles.length; i += 1) {
      const p = particles[i];
      posArr[i * 3] = p.x;
      posArr[i * 3 + 1] = p.y;
      posArr[i * 3 + 2] = p.z;
    }
    geometry.attributes.position.needsUpdate = true;
    geometry.computeVertexNormals();
  };

  let lastFrameTime = performance.now();
  let accumulator = 0;

  const animate = (now) => {
    if (disposed) return;
    const frameDt = Math.min((now - lastFrameTime) / 1000, 0.05);
    lastFrameTime = now;
    accumulator += frameDt;

    let steps = 0;
    while (accumulator >= FIXED_STEP && steps < 2) {
      stepPhysics(FIXED_STEP);
      accumulator -= FIXED_STEP;
      steps += 1;
    }

    renderer.render(scene, camera);
    rafId = window.requestAnimationFrame(animate);
  };
  rafId = window.requestAnimationFrame(animate);

  const destroy = () => {
    disposed = true;
    if (rafId) {
      window.cancelAnimationFrame(rafId);
    }
    resizeObserver.disconnect();
    renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
    window.removeEventListener('pointermove', handlePointerMove);
    window.removeEventListener('pointerup', releaseDrag);
    window.removeEventListener('pointercancel', releaseDrag);
    renderer.domElement.removeEventListener('pointerleave', handlePointerLeave);

    geometry.dispose();
    frontMat.dispose();
    backMat.dispose();
    backdropGeo.dispose();
    backdropMat.dispose();
    if (loadedTexture) {
      loadedTexture.dispose();
    }
    renderer.dispose();
    if (renderer.domElement.parentNode === container) {
      container.removeChild(renderer.domElement);
    }
  };

  return { destroy, reset };
}
