import { MercatorCoordinate, type CustomLayerInterface, type Map, type MapMouseEvent } from 'maplibre-gl';
import { AmbientLight, BufferAttribute, Camera, Color, DirectionalLight, EdgesGeometry, LineBasicMaterial, LineSegments, Matrix4, Mesh, MeshBasicMaterial, Raycaster, Scene, Vector3, WebGLRenderer, type BufferGeometry, type Material, type Object3D } from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import config from '../../data/illustrated-config.json';

/**
 * Illustrated style, applied at load time so the Blender geometry stays the
 * source of truth: flat unlit colors with one tone per face direction (light
 * roof, a lit side and a shaded side) plus thin outlines, in the manner of
 * isometric campus illustrations. Colors are chosen per Blender material.
 */
const WALL_COLORS: Record<string, string> = {
  'Campus brick': '#d98a62',
  'STEM pale brick': '#efc79a',
  'Limestone trim': '#f6eedb',
  'Muted blue glazing': '#86b6cc',
};
const DEFAULT_WALL = '#e2d6c4';
const ROOF_COLOR = '#f1eee7';
const OUTLINE_COLOR = '#4d3a2c';
/** glTF axes: X east, Y up, Z south. Light the west and south walls; shade the rest. */
const LIGHT = new Vector3(-0.8, 0, 0.6).normalize();

function faceColor(normal: Vector3, base: Color, roof: Color): Color {
  if (normal.y > 0.6) return roof;
  if (normal.y < -0.6) return base.clone().multiplyScalar(0.6);
  const d = normal.x * LIGHT.x + normal.z * LIGHT.z;
  return base.clone().multiplyScalar(d > 0.2 ? 1 : d > -0.3 ? 0.86 : 0.7);
}

function stylizeMesh(mesh: Mesh) {
  const material = (Array.isArray(mesh.material) ? mesh.material[0] : mesh.material) as Material;
  const isRoofMesh = /-roof$/.test(mesh.name);
  const isGlazing = material.name === 'Muted blue glazing';
  const base = new Color(isRoofMesh ? ROOF_COLOR : (WALL_COLORS[material.name] ?? DEFAULT_WALL));
  const top = isRoofMesh || isGlazing ? base : new Color(ROOF_COLOR);
  const source = mesh.geometry as BufferGeometry;
  const geometry = source.index ? source.toNonIndexed() : source.clone();
  const pos = geometry.getAttribute('position');
  const colors = new Float32Array(pos.count * 3);
  const a = new Vector3(), b = new Vector3(), c = new Vector3(), n = new Vector3();
  for (let i = 0; i + 2 < pos.count; i += 3) {
    a.fromBufferAttribute(pos, i); b.fromBufferAttribute(pos, i + 1); c.fromBufferAttribute(pos, i + 2);
    n.subVectors(b, a).cross(c.sub(a)).normalize();
    if (Number.isNaN(n.x)) n.set(0, 1, 0);
    const color = faceColor(n, base, top);
    for (let k = 0; k < 3; k++) colors.set([color.r, color.g, color.b], (i + k) * 3);
  }
  geometry.setAttribute('color', new BufferAttribute(colors, 3));
  source.dispose();
  for (const m of Array.isArray(mesh.material) ? mesh.material : [mesh.material]) m.dispose();
  mesh.geometry = geometry;
  mesh.material = new MeshBasicMaterial({ vertexColors: true });
  if (!isGlazing) {
    const edges = new LineSegments(new EdgesGeometry(geometry, 25), new LineBasicMaterial({ color: OUTLINE_COLOR, transparent: true, opacity: 0.5 }));
    edges.raycast = () => {};
    mesh.add(edges);
  }
}

/** Illustration-only height exaggeration so low campus buildings read as volumes at an angle. */
export const HEIGHT_EXAGGERATION = 1.6;

export function stylizeIllustration(root: Object3D) {
  root.scale.y *= HEIGHT_EXAGGERATION;
  const meshes: Mesh[] = [];
  root.traverse(object => { if (object instanceof Mesh) meshes.push(object); });
  meshes.forEach(stylizeMesh);
}

/** Blender exports X east, Y up, Z south. This transform is exact in Mercator. */
export function createIllustratedLayer(onReady: () => void, onFailure: () => void, onSelect: (id: string) => void, onDetailFailure: () => void): CustomLayerInterface {
  const scene = new Scene();
  const camera = new Camera();
  let renderer: WebGLRenderer;
  let map: Map;
  let disposed = false;
  let loaded = false;
  let detailRequested = false;
  let detailScene: Object3D | undefined;
  let renderFailed = false;
  const controller = new AbortController();
  const raycaster = new Raycaster();
  function selectModel(e: MapMouseEvent) {
    if (!loaded || disposed || map.queryRenderedFeatures(e.point, { layers: ['pins-layer', 'pins-layer-secondary', 'pins-layer-selected'] }).length) return;
    const x = e.point.x / map.getCanvas().clientWidth * 2 - 1;
    const y = 1 - e.point.y / map.getCanvas().clientHeight * 2;
    const inverse = camera.projectionMatrix.clone().invert();
    const near = new Vector3(x,y,-1).applyMatrix4(inverse);
    const far = new Vector3(x,y,1).applyMatrix4(inverse);
    raycaster.set(near, far.sub(near).normalize());
    const hit = raycaster.intersectObjects(scene.children, true).find(candidate => {
      let object: Object3D | null = candidate.object;
      while (object) {
        if (!object.visible) return false;
        object = object.parent;
      }
      return true;
    });
    let object: Object3D | undefined = hit?.object;
    while (object && !object.userData.placeId) object = object.parent ?? undefined;
    if (object?.userData.placeId) {
      map.getContainer().dataset.lastModelSelection = String(object.userData.placeId);
      onSelect(String(object.userData.placeId));
    }
  }
  async function loadAsset(url: string) {
    const request = new AbortController();
    const abort = () => request.abort();
    controller.signal.addEventListener('abort', abort, { once: true });
    const timeout = setTimeout(abort, 15000);
    return fetch(url, { signal: request.signal })
      .then(r => { if (!r.ok) throw new Error('Model unavailable'); return r.arrayBuffer(); })
      .then(buffer => new GLTFLoader().parseAsync(buffer, '/illustrated/'))
      .then(gltf => {
        stylizeIllustration(gltf.scene);
        scene.add(gltf.scene);
        if (disposed) { disposeScene(); return; }
        map.triggerRepaint();
        return gltf.scene;
      }).finally(() => {
        clearTimeout(timeout);
        controller.signal.removeEventListener('abort', abort);
      });
  }
  function loadDetail() {
    if (!loaded || detailRequested || map.getZoom() < config.detailMinZoom) return;
    detailRequested = true;
    map.getContainer().dataset.modelDetail = 'loading';
    void loadAsset(config.detailAsset).then(root => {
      if (disposed) return;
      detailScene = root;
      map.getContainer().dataset.modelDetail = 'ready';
      syncDetailVisibility();
    }).catch(() => { if (!disposed) {
      map.getContainer().dataset.modelDetail = 'error';
      onDetailFailure();
    } });
  }
  function syncDetailVisibility() {
    if (!detailScene) return;
    detailScene.visible = map.getZoom() >= config.detailMinZoom;
    map.getContainer().dataset.modelDetailVisible = String(detailScene.visible);
  }
  const origin = MercatorCoordinate.fromLngLat(config.origin as [number, number]);
  const s = origin.meterInMercatorCoordinateUnits();
  const transform = new Matrix4().makeTranslation(origin.x, origin.y, 0)
    .multiply(new Matrix4().makeScale(s, -s, s))
    .multiply(new Matrix4().makeRotationAxis(new Vector3(1, 0, 0), Math.PI / 2));
  function disposeScene() {
    scene.traverse((object) => {
      if (object instanceof Mesh || object instanceof LineSegments) {
        object.geometry.dispose();
        for (const material of Array.isArray(object.material) ? object.material : [object.material]) material.dispose();
      }
    });
    scene.clear();
  }
  return {
    id: 'illustrated-buildings', type: 'custom', renderingMode: '3d',
    onAdd(host, gl) {
      map = host;
      renderer = new WebGLRenderer({ canvas: map.getCanvas(), context: gl as WebGL2RenderingContext, antialias: true });
      renderer.autoClear = false;
      scene.add(new AmbientLight(0xffffff, 1.6));
      const sun = new DirectionalLight(0xfff3d6, 1.8);
      sun.position.set(-300, 500, 200);
      scene.add(sun);
      map.on('zoomend', loadDetail);
      map.on('zoom', syncDetailVisibility);
      map.on('click', selectModel);
      map.getContainer().dataset.models = 'loading';
      void loadAsset(config.asset)
        .then(() => {
          if (disposed) return;
          loaded = true;
          map.getContainer().dataset.models = 'ready';
          onReady();
          map.triggerRepaint();
          loadDetail();
        })
        .catch(() => { if (!disposed) onFailure(); });
    },
    render(_gl, { defaultProjectionData }) {
      if (!loaded || disposed || renderFailed) return;
      try {
        camera.projectionMatrix.fromArray(defaultProjectionData.mainMatrix).multiply(transform);
        renderer.resetState();
        renderer.render(scene, camera);
      } catch {
        renderFailed = true;
        queueMicrotask(() => { if (!disposed) onFailure(); });
      } finally { renderer.resetState(); }
    },
    onRemove() {
      disposed = true;
      controller.abort();
      map.off('zoomend', loadDetail);
      map.off('zoom', syncDetailVisibility);
      map.off('click', selectModel);
      delete map.getContainer().dataset.models;
      delete map.getContainer().dataset.modelDetail;
      delete map.getContainer().dataset.modelDetailVisible;
      disposeScene();
      renderer?.dispose();
    },
  };
}
