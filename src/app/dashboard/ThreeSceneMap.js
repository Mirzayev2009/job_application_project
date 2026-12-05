"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import gsap from "gsap";

const UNIT = 0.18;
const world = (x, y) => new THREE.Vector3((x - 480) * UNIT, 0, (y - 290) * UNIT);
const colors = ["#9fb8a1", "#c8c9b7", "#a1b7aa", "#c5c9b4", "#d6d9c5", "#9ebaa3", "#bbc7ad"];
const routePaths = [
  { color: "#6e9e3d", points: [[286, 155], [303, 193], [355, 209], [421, 204], [478, 256], [555, 273], [635, 294], [711, 384]] },
  { color: "#dbac56", points: [[419, 423], [375, 386], [303, 402], [217, 280], [286, 155]] },
  { color: "#719bb1", points: [[772, 166], [724, 203], [635, 294], [558, 290], [478, 256]] },
];

function box(parent, size, position, material, id) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), material);
  mesh.position.set(...position);
  if (id) mesh.userData.selectId = id;
  parent.add(mesh);
  return mesh;
}

function addTruck(parent, vehicle, materials) {
  const p = world(vehicle.x, vehicle.y);
  const group = new THREE.Group();
  group.position.copy(p);
  group.rotation.y = vehicle.id === "TR-008" ? 1.35 : vehicle.id === "TR-021" ? -0.5 : 0.48;
  group.userData.selectId = vehicle.id;
  parent.add(group);
  box(group, [5.4, 2.8, 3], [-.6, 2.35, 0], materials.fleet);
  box(group, [2.2, 2.3, 3.1], [3, 2.05, 0], materials.cab);
  box(group, [1.6, .65, 2.85], [-1.3, 3.55, 0], vehicle.statusType === "amber" ? materials.amber : materials.lime);
  box(group, [.12, .95, 2.5], [4.12, 2.35, 0], materials.glass);
  for (const x of [-2.2, 2.8]) for (const z of [-1.7, 1.7]) {
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(.58, .58, .28, 10), materials.wheel);
    wheel.rotation.x = Math.PI / 2;
    wheel.position.set(x, .75, z);
    group.add(wheel);
  }
  const hit = new THREE.Mesh(new THREE.SphereGeometry(4.5, 8, 6), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }));
  hit.position.y = 2.3;
  hit.userData.selectId = vehicle.id;
  group.add(hit);
  return { group, hit, position: p };
}

function addCollectionPoint(parent, point, materials) {
  const p = world(point.x, point.y);
  const group = new THREE.Group();
  group.position.copy(p);
  group.userData.selectId = point.id;
  parent.add(group);
  if (point.icon === "facility") return { group, position: p };
  box(group, [4.4, .35, 4.4], [0, .23, 0], materials.pad);
  box(group, [2.7, 2.4, 2.2], [0, 1.65, 0], materials.bin);
  box(group, [3, .25, 2.5], [0, 2.95, 0], materials.lime);
  box(group, [.12, 1.4, 1.3], [1.4, 1.55, 0], materials.binDark);
  const hit = new THREE.Mesh(new THREE.SphereGeometry(3.6, 8, 6), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }));
  hit.position.y = 1.7;
  hit.userData.selectId = point.id;
  group.add(hit);
  return { group, hit, position: p };
}

function addFacility(parent, materials) {
  const p = world(478, 256);
  const group = new THREE.Group();
  group.position.copy(p);
  group.userData.selectId = "F-01";
  parent.add(group);
  box(group, [30, .7, 20], [0, .3, 0], materials.pad);
  box(group, [19, 9, 12], [-2, 5.1, 0], materials.fleet);
  box(group, [20, .6, 13], [-2, 9.85, 0], materials.roof);
  box(group, [8, 5, 8], [10.5, 3.1, 1], materials.cab);
  box(group, [8.5, .45, 8.5], [10.5, 5.8, 1], materials.roof);
  for (let i = 0; i < 3; i++) {
    box(group, [2.2, .08, 10], [-8 + i * 5, 10.2, 0], materials.glass);
    box(group, [1.2, 3 + i, 1.2], [-9 + i * 5, 11.5 + i / 2, -3], materials.steel);
  }
  for (let i = 0; i < 3; i++) box(group, [4, 4, .15], [-9 + i * 6, 3.8, 6.1], materials.door);
  const conveyor = box(group, [13, .6, 3], [13, 3.9, -6], materials.steel);
  conveyor.rotation.z = -.14;
  box(group, [4.5, 3.2, 3.5], [18, 1.9, -6], materials.bin);
  const hit = new THREE.Mesh(new THREE.BoxGeometry(32, 14, 24), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }));
  hit.position.y = 7;
  hit.userData.selectId = "F-01";
  group.add(hit);
  return { group, hit, position: p };
}

function addBuildings(scene, buildings) {
  const geometry = new THREE.BoxGeometry(1, 1, 1);
  const roofGeometry = new THREE.BoxGeometry(1, 1, 1);
  const body = new THREE.InstancedMesh(geometry, new THREE.MeshLambertMaterial({ color: "#ffffff" }), buildings.length);
  const roofs = new THREE.InstancedMesh(roofGeometry, new THREE.MeshLambertMaterial({ color: "#ffffff" }), buildings.length);
  const dummy = new THREE.Object3D();
  buildings.forEach((b, i) => {
    const width = b.w * UNIT, depth = b.h * UNIT, height = 3.1 + b.z * .5;
    const p = world(b.x + b.w / 2, b.y + b.h / 2);
    dummy.position.set(p.x, height / 2, p.z);
    dummy.scale.set(width, height, depth);
    dummy.updateMatrix();
    body.setMatrixAt(i, dummy.matrix);
    body.setColorAt(i, new THREE.Color(colors[b.tone]));
    dummy.position.set(p.x, height + .16, p.z);
    dummy.scale.set(width + .18, .32, depth + .18);
    dummy.updateMatrix();
    roofs.setMatrixAt(i, dummy.matrix);
    roofs.setColorAt(i, new THREE.Color(i % 4 === 0 ? "#dce4cd" : "#bfccb9"));
  });
  body.instanceMatrix.needsUpdate = true;
  roofs.instanceMatrix.needsUpdate = true;
  body.instanceColor.needsUpdate = true;
  roofs.instanceColor.needsUpdate = true;
  scene.add(body, roofs);
}

function addTrees(scene) {
  const count = 110;
  const trunks = new THREE.InstancedMesh(new THREE.CylinderGeometry(.19, .25, 1.9, 5), new THREE.MeshLambertMaterial({ color: "#6e8766" }), count);
  const crowns = new THREE.InstancedMesh(new THREE.ConeGeometry(1.1, 3.1, 6), new THREE.MeshLambertMaterial({ color: "#76a06d" }), count);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < count; i++) {
    const field = i < 65 ? 0 : 1;
    const x = field === 0 ? -72 + (i * 19) % 34 : -11 + (i * 23) % 35;
    const z = field === 0 ? 27 + (i * 13) % 29 : -19 + (i * 17) % 21;
    dummy.position.set(x, .95, z); dummy.scale.setScalar(1); dummy.updateMatrix(); trunks.setMatrixAt(i, dummy.matrix);
    dummy.position.y = 3.1; dummy.scale.setScalar(.75 + (i % 4) * .12); dummy.updateMatrix(); crowns.setMatrixAt(i, dummy.matrix);
    crowns.setColorAt(i, new THREE.Color(["#7da870", "#6e9968", "#8caf78", "#709e70"][i % 4]));
  }
  trunks.instanceMatrix.needsUpdate = true;
  crowns.instanceMatrix.needsUpdate = true;
  crowns.instanceColor.needsUpdate = true;
  scene.add(trunks, crowns);
}

function addRoads(scene, materials) {
  const base = box(scene, [190, 2, 118], [0, -1.3, 0], materials.ground);
  base.receiveShadow = false;
  for (const x of [87, 270, 457, 656, 833]) {
    const wx = world(x, 290).x;
    box(scene, [7.6, .07, 118], [wx, .04, 0], materials.sidewalk);
    box(scene, [5.4, .08, 118], [wx, .1, 0], materials.road);
  }
  for (const y of [70, 224, 390, 558]) {
    const wz = world(480, y).z;
    box(scene, [190, .07, 7.6], [0, .04, wz], materials.sidewalk);
    box(scene, [190, .08, 5.4], [0, .1, wz], materials.road);
  }
  const parkA = box(scene, [37, .14, 31], [-56, .12, 39], materials.park);
  parkA.rotation.y = .07;
  box(scene, [39, .13, 27], [-2, .12, -11], materials.park);
  const canalPoints = Array.from({ length: 17 }, (_, i) => new THREE.Vector3(-100 + i * 12.5, .17, 39 + 4 * Math.sin(i * .72)));
  const curve = new THREE.CatmullRomCurve3(canalPoints);
  scene.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 48, 3.5, 5, false), materials.water));
  const laneMarks = new THREE.InstancedMesh(new THREE.BoxGeometry(2, .03, .12), materials.marking, 86);
  const dummy = new THREE.Object3D();
  let n = 0;
  for (const y of [70, 224, 390]) for (let x = -86; x < 88; x += 7) {
    dummy.position.set(x, .16, world(480, y).z); dummy.rotation.y = 0; dummy.scale.setScalar(1); dummy.updateMatrix(); laneMarks.setMatrixAt(n++, dummy.matrix);
  }
  laneMarks.count = n;
  laneMarks.instanceMatrix.needsUpdate = true;
  scene.add(laneMarks);
}

function addRoutes(scene) {
  const routes = new THREE.Group();
  routePaths.forEach(({ color, points }) => {
    const vectors = points.map(([x, y]) => { const p = world(x, y); p.y = .28; return p; });
    const curve = new THREE.CatmullRomCurve3(vectors);
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 48, .4, 5, false), new THREE.MeshBasicMaterial({ color }));
    routes.add(tube);
    for (let i = 1; i < points.length - 1; i++) {
      const dot = new THREE.Mesh(new THREE.SphereGeometry(.72, 7, 5), new THREE.MeshBasicMaterial({ color: "#ffffff" }));
      dot.position.copy(vectors[i]); dot.position.y = .43; routes.add(dot);
    }
  });
  scene.add(routes);
  return routes;
}

function addDistrictLabels(scene) {
  for (const [label, x, y] of [["YUNUSOBOD", 155, 120], ["MIRZO ULUG‘BEK", 755, 92], ["CHILONZOR", 775, 510], ["SARALASH MARKAZI", 478, 360]]) {
    const canvas = document.createElement("canvas");
    canvas.width = 512; canvas.height = 96;
    const context = canvas.getContext("2d");
    context.fillStyle = "rgba(28, 65, 45, .82)";
    context.font = "700 30px Arial";
    context.textAlign = "center";
    context.fillText(label, 256, 57);
    const texture = new THREE.CanvasTexture(canvas);
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true, depthWrite: false }));
    const position = world(x, y);
    sprite.position.set(position.x, label === "SARALASH MARKAZI" ? 12 : 7, position.z);
    sprite.scale.set(label === "SARALASH MARKAZI" ? 30 : 25, 4.7, 1);
    scene.add(sprite);
  }
}

export default function ThreeSceneMap({ buildings, vehicles, points, layers, selected, tilted, zoom, setZoom, onSelect, onReady, demoTick = 0, resetView = 0, cameraCommand }) {
  const mount = useRef(null);
  const api = useRef(null);
  const latest = useRef({ onSelect, setZoom });
  const lastCameraCommand = useRef(null);

  useEffect(() => { latest.current = { onSelect, setZoom }; }, [onSelect, setZoom]);

  useEffect(() => {
    const host = mount.current;
    if (!host) return;
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "high-performance" }); }
    catch { return; }
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor("#dbe8d9");
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    renderer.domElement.style.cursor = "grab";
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#dbe8d9");
    scene.fog = new THREE.Fog("#dbe8d9", 210, 370);
    const camera = new THREE.PerspectiveCamera(39, 1, .1, 600);
    camera.position.set(88, 107, 140);
    camera.lookAt(0, -6, 15);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = false;
    controls.screenSpacePanning = true;
    controls.minDistance = 78;
    controls.maxDistance = 290;
    controls.minPolarAngle = .18;
    controls.maxPolarAngle = 1.25;
    controls.maxTargetRadius = 100;
    controls.target.set(0, -6, 15);
    controls.update();
    let updateHotspots = () => {};
    const render = () => { renderer.render(scene, camera); updateHotspots(); };
    controls.addEventListener("change", render);
    controls.addEventListener("start", () => { api.current?.animation?.kill(); renderer.domElement.style.cursor = "grabbing"; });
    controls.addEventListener("end", () => {
      renderer.domElement.style.cursor = "grab";
      const distance = camera.position.distanceTo(controls.target);
      const displayZoom = Math.max(.75, Math.min(2.4, Math.round((190 / distance) * 100) / 100));
      api.current.lastZoom = displayZoom;
      latest.current.setZoom(displayZoom);
    });

    scene.add(new THREE.HemisphereLight("#ffffff", "#93a38e", 1.25));
    const sun = new THREE.DirectionalLight("#fff6d5", 1.65);
    sun.position.set(-55, 120, 30);
    scene.add(sun);
    const materials = {
      ground: new THREE.MeshLambertMaterial({ color: "#cbdcc9" }),
      sidewalk: new THREE.MeshLambertMaterial({ color: "#b8cbb6" }),
      road: new THREE.MeshLambertMaterial({ color: "#eef0e4" }),
      marking: new THREE.MeshBasicMaterial({ color: "#d9e4d6" }),
      park: new THREE.MeshLambertMaterial({ color: "#bfd8ad" }),
      water: new THREE.MeshLambertMaterial({ color: "#a9cdd0" }),
      pad: new THREE.MeshLambertMaterial({ color: "#93ae8e" }),
      fleet: new THREE.MeshLambertMaterial({ color: "#285944" }),
      cab: new THREE.MeshLambertMaterial({ color: "#f2f5e9" }),
      lime: new THREE.MeshLambertMaterial({ color: "#d3ef70" }),
      amber: new THREE.MeshLambertMaterial({ color: "#e1b25e" }),
      glass: new THREE.MeshLambertMaterial({ color: "#a3c6bd" }),
      wheel: new THREE.MeshLambertMaterial({ color: "#263a35" }),
      bin: new THREE.MeshLambertMaterial({ color: "#60a262" }),
      binDark: new THREE.MeshLambertMaterial({ color: "#336d4e" }),
      roof: new THREE.MeshLambertMaterial({ color: "#dde8d7" }),
      steel: new THREE.MeshLambertMaterial({ color: "#91a49a" }),
      door: new THREE.MeshLambertMaterial({ color: "#b3d5b8" }),
    };
    addRoads(scene, materials);
    addBuildings(scene, buildings);
    addTrees(scene);
    addDistrictLabels(scene);
    const routeGroup = addRoutes(scene);
    const vehiclesGroup = new THREE.Group(), pointsGroup = new THREE.Group();
    scene.add(vehiclesGroup, pointsGroup);
    const items = new Map();
    vehicles.forEach(v => items.set(v.id, addTruck(vehiclesGroup, v, materials)));
    points.forEach(p => items.set(p.id, p.icon === "facility" ? addFacility(pointsGroup, materials) : addCollectionPoint(pointsGroup, p, materials)));
    const hotspotLayer = document.createElement("div");
    hotspotLayer.className = "map-hotspots";
    host.appendChild(hotspotLayer);
    const hotspots = new Map();
    for (const object of [...vehicles, ...points]) {
      const button = document.createElement("button");
      const isVehicle = object.id.startsWith("TR-");
      button.type = "button";
      button.className = `map-hotspot ${isVehicle ? "vehicle" : object.id === "F-01" ? "facility" : "point"}`;
      button.dataset.mapId = object.id;
      button.setAttribute("aria-label", isVehicle ? `${object.id} transportini xaritada tanlash` : `${object.name} nuqtasini xaritada tanlash`);
      const dot = document.createElement("span");
      dot.className = "map-hotspot-dot";
      const label = document.createElement("span");
      label.textContent = object.id === "F-01" ? "MAJMUA" : object.id;
      button.append(dot, label);
      button.addEventListener("click", () => latest.current.onSelect(object.id));
      hotspotLayer.appendChild(button);
      hotspots.set(object.id, button);
    }
    const projected = new THREE.Vector3();
    let viewportWidth = 1, viewportHeight = 1;
    updateHotspots = () => {
      const width = viewportWidth, height = viewportHeight;
      for (const [id, button] of hotspots) {
        const item = items.get(id);
        const visible = id.startsWith("TR-") ? vehiclesGroup.visible : pointsGroup.visible;
        if (!visible || !item) { button.hidden = true; continue; }
        projected.copy(item.group.position);
        projected.y += id === "F-01" ? 13 : id.startsWith("TR-") ? 5.5 : 4.5;
        projected.project(camera);
        button.hidden = projected.z < -1 || projected.z > 1 || Math.abs(projected.x) > 1.12 || Math.abs(projected.y) > 1.12;
        if (!button.hidden) {
          button.style.left = `${Math.max(42, Math.min(width - 42, (projected.x * .5 + .5) * width))}px`;
          button.style.top = `${Math.max(29, Math.min(height - 16, (-projected.y * .5 + .5) * height))}px`;
        }
      }
    };
    const ring = new THREE.Mesh(new THREE.TorusGeometry(4.5, .45, 6, 28), new THREE.MeshBasicMaterial({ color: "#c8f067" }));
    ring.rotation.x = Math.PI / 2;
    ring.position.y = .48;
    ring.visible = false;
    scene.add(ring);

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let down = null;
    function hitAt(event) {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1);
      raycaster.setFromCamera(pointer, camera);
      const pickables = [
        ...(vehiclesGroup.visible ? vehiclesGroup.children : []),
        ...(pointsGroup.visible ? pointsGroup.children : []),
      ];
      const hit = raycaster.intersectObjects(pickables, true)[0];
      if (!hit) return null;
      let object = hit.object;
      while (object && !object.userData.selectId) object = object.parent;
      return object?.userData.selectId || null;
    }
    function onDown(event) { down = { id: event.pointerId, x: event.clientX, y: event.clientY }; }
    function onMove(event) {
      if (down) {
        if (Math.hypot(event.clientX - down.x, event.clientY - down.y) > 6) renderer.domElement.style.cursor = "grabbing";
        return;
      }
      renderer.domElement.style.cursor = hitAt(event) ? "pointer" : "grab";
    }
    function onUp(event) {
      if (!down || down.id !== event.pointerId) return;
      const clicked = Math.hypot(event.clientX - down.x, event.clientY - down.y) <= 6;
      down = null;
      if (clicked) latest.current.onSelect(hitAt(event));
    }
    function onCancel() { down = null; renderer.domElement.style.cursor = "grab"; }
    renderer.domElement.addEventListener("pointerdown", onDown);
    renderer.domElement.addEventListener("pointermove", onMove);
    renderer.domElement.addEventListener("pointerup", onUp);
    renderer.domElement.addEventListener("pointercancel", onCancel);
    renderer.domElement.addEventListener("pointerleave", onCancel);

    const resize = () => {
      const { width, height } = host.getBoundingClientRect();
      viewportWidth = width;
      viewportHeight = height;
      const ratio = Math.min(window.devicePixelRatio || 1, width < 600 ? 1.25 : 1.5);
      renderer.setSize(Math.max(1, Math.floor(width * ratio)), Math.max(1, Math.floor(height * ratio)), false);
      camera.aspect = Math.max(1, width) / Math.max(1, height);
      camera.updateProjectionMatrix();
      render();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    resize();
    const intersect = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) render(); });
    intersect.observe(host);
    api.current = { scene, renderer, camera, controls, items, hotspots, routeGroup, vehiclesGroup, pointsGroup, ring, render, lastZoom: 1, animation: null, motionTweens: [] };
    onReady(true);
    return () => {
      onReady(false);
      observer.disconnect(); intersect.disconnect();
      renderer.domElement.removeEventListener("pointerdown", onDown);
      renderer.domElement.removeEventListener("pointermove", onMove);
      renderer.domElement.removeEventListener("pointerup", onUp);
      renderer.domElement.removeEventListener("pointercancel", onCancel);
      renderer.domElement.removeEventListener("pointerleave", onCancel);
      controls.dispose();
      api.current?.animation?.kill();
      api.current?.motionTweens.forEach(tween => tween.kill());
      const geometries = new Set(), allMaterials = new Set();
      scene.traverse(object => {
        if (object.geometry) geometries.add(object.geometry);
        if (object.material) (Array.isArray(object.material) ? object.material : [object.material]).forEach(m => allMaterials.add(m));
      });
      geometries.forEach(g => g.dispose());
      allMaterials.forEach(m => { m.map?.dispose(); m.dispose(); });
      renderer.dispose();
      renderer.domElement.remove();
      hotspotLayer.remove();
      api.current = null;
    };
  }, [buildings, vehicles, points, onReady]);

  useEffect(() => {
    const a = api.current;
    if (!a) return;
    a.routeGroup.visible = layers.routes;
    a.vehiclesGroup.visible = layers.vehicles;
    a.pointsGroup.visible = layers.points;
    if (selected) a.ring.visible = selected.startsWith("TR-") ? layers.vehicles : layers.points;
    a.render();
  }, [layers, selected]);

  useEffect(() => {
    const a = api.current;
    if (!a) return;
    const item = a.items.get(selected);
    a.hotspots.forEach((button, id) => button.classList.toggle("selected", id === selected));
    a.ring.visible = Boolean(item) && (selected?.startsWith("TR-") ? a.vehiclesGroup.visible : a.pointsGroup.visible);
    if (item) {
      a.ring.position.x = item.position.x;
      a.ring.position.z = item.position.z;
      a.ring.scale.setScalar(selected === "F-01" ? 2.7 : 1);
      const target = item.position;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const nextTarget = new THREE.Vector3(target.x, -6, target.z);
      const direction = a.camera.position.clone().sub(a.controls.target).normalize();
      const focusDistance = selected === "F-01" ? 142 : 122;
      const destination = nextTarget.clone().addScaledVector(direction, focusDistance);
      a.lastZoom = +(190 / focusDistance).toFixed(2);
      latest.current.setZoom(a.lastZoom);
      if (reduced) {
        a.controls.target.copy(nextTarget);
        a.camera.position.copy(destination);
        a.controls.update(); a.render();
      }
      else {
        a.animation?.kill();
        a.animation = gsap.timeline({ onUpdate: () => { a.controls.update(); a.render(); } })
          .to(a.controls.target, { x: nextTarget.x, y: nextTarget.y, z: nextTarget.z, duration: .65, ease: "power2.out" }, 0)
          .to(a.camera.position, { x: destination.x, y: destination.y, z: destination.z, duration: .65, ease: "power2.out" }, 0);
      }
    }
    a.render();
  }, [selected]);

  useEffect(() => {
    const a = api.current;
    if (!a) return;
    const target = a.controls.target;
    const destination = tilted ? { x: target.x + 88, y: target.y + 113, z: target.z + 125 } : { x: target.x, y: target.y + 190, z: target.z + .1 };
    a.controls.enableRotate = tilted;
    a.controls.minPolarAngle = 0;
    a.controls.maxPolarAngle = 1.25;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) { a.camera.position.set(destination.x, destination.y, destination.z); a.controls.update(); a.render(); }
    else {
      a.animation?.kill();
      a.animation = gsap.to(a.camera.position, { ...destination, duration: .8, ease: "power2.inOut", onUpdate: () => { a.controls.update(); a.render(); }, onComplete: () => { if (!tilted) a.controls.maxPolarAngle = .01; } });
    }
  }, [tilted]);

  useEffect(() => {
    const a = api.current;
    if (!a || a.lastZoom === zoom) return;
    a.lastZoom = zoom;
    const direction = a.camera.position.clone().sub(a.controls.target).normalize();
    const distance = 190 / zoom;
    const next = a.controls.target.clone().addScaledVector(direction, distance);
    a.animation?.kill();
    a.animation = gsap.to(a.camera.position, { x: next.x, y: next.y, z: next.z, duration: .4, ease: "power2.out", onUpdate: () => { a.controls.update(); a.render(); } });
  }, [zoom]);

  useEffect(() => {
    const a = api.current;
    if (!a || !cameraCommand || lastCameraCommand.current === cameraCommand.id) return;
    lastCameraCommand.current = cameraCommand.id;
    if (!tilted) return;
    const offset = a.camera.position.clone().sub(a.controls.target);
    offset.applyAxisAngle(new THREE.Vector3(0, 1, 0), cameraCommand.direction * Math.PI / 6);
    const destination = a.controls.target.clone().add(offset);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    a.animation?.kill();
    if (reduced) { a.camera.position.copy(destination); a.controls.update(); a.render(); }
    else a.animation = gsap.to(a.camera.position, {
      x: destination.x, y: destination.y, z: destination.z,
      duration: .55, ease: "power2.out",
      onUpdate: () => { a.controls.update(); a.render(); },
    });
  }, [cameraCommand, tilted]);

  useEffect(() => {
    const a = api.current;
    if (!a) return;
    a.animation?.kill();
    a.controls.enableRotate = true;
    a.controls.maxPolarAngle = 1.25;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      a.controls.target.set(0, -6, 15);
      a.camera.position.set(88, 107, 140);
      a.controls.update(); a.render();
    } else {
      a.animation = gsap.timeline({ onUpdate: () => { a.controls.update(); a.render(); } })
        .to(a.controls.target, { x: 0, y: -6, z: 15, duration: .65, ease: "power2.out" }, 0)
        .to(a.camera.position, { x: 88, y: 107, z: 140, duration: .65, ease: "power2.out" }, 0);
    }
  }, [resetView]);

  useEffect(() => {
    const a = api.current;
    if (!a) return;
    a.motionTweens.forEach(tween => tween.kill());
    a.motionTweens = [];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    vehicles.forEach((vehicle, index) => {
      const item = a.items.get(vehicle.id);
      if (!item) return;
      const base = world(vehicle.x, vehicle.y);
      const step = demoTick % 7;
      const next = { x: base.x + step * (index % 2 ? -1.1 : 1.2), z: base.z + step * (index % 2 ? .72 : -.7) };
      const update = () => {
        item.position.set(item.group.position.x, 0, item.group.position.z);
        if (selected === vehicle.id) { a.ring.position.x = item.position.x; a.ring.position.z = item.position.z; }
        a.render();
      };
      if (reduced) { item.group.position.x = next.x; item.group.position.z = next.z; update(); }
      else a.motionTweens.push(gsap.to(item.group.position, { ...next, duration: .72, ease: "power2.inOut", onUpdate: update }));
    });
  }, [demoTick, selected, vehicles]);

  return <div ref={mount} className="three-scene" aria-label="Interaktiv uch o‘lchamli operatsion xarita" role="region" />;
}
