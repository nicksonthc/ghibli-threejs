import { clamp, seededRandom } from './story-core.mjs';

// Inject the host's Three.js namespace. This kit never creates a second copy.
export function createTextileKit(T) {
  const resources = new Set();
  const keep = item => (resources.add(item), item);
  const rng = seededRandom(408);
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const c = canvas.getContext('2d');
  c.fillStyle = '#dcd8cd'; c.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 128; i += 4) {
    c.strokeStyle = i % 8 ? '#e9e5dc' : '#b8b4aa';
    c.lineWidth = 1.5;
    c.beginPath(); c.moveTo(i, 0); c.lineTo(i, 128); c.stroke();
    c.strokeStyle = i % 8 ? '#c9c5ba' : '#f0ece1';
    c.beginPath(); c.moveTo(0, i); c.lineTo(128, i); c.stroke();
  }
  for (let i = 0; i < 1300; i++) {
    c.fillStyle = rng() > .5 ? 'rgba(255,255,255,.14)' : 'rgba(50,35,15,.08)';
    c.fillRect(rng() * 128, rng() * 128, 1, 1);
  }
  const weave = keep(new T.CanvasTexture(canvas));
  weave.wrapS = weave.wrapT = T.RepeatWrapping;
  weave.colorSpace = T.SRGBColorSpace;

  function cloth(color, repeat = 3, extra = {}) {
    const map = keep(weave.clone());
    map.repeat.set(repeat, repeat);
    const bumpMap = keep(map.clone());
    bumpMap.colorSpace = T.NoColorSpace;
    return keep(new T.MeshStandardMaterial({
      color, map, bumpMap, bumpScale: .014, roughness: .94,
      metalness: 0, ...extra,
    }));
  }
  const seamMat = cloth('#e6c995', 1);
  const sphere = keep(new T.SphereGeometry(1, 28, 20));
  const stitchGeo = keep(new T.CylinderGeometry(1, 1, 1, 6));
  const yAxis = new T.Vector3(0, 1, 0);
  function mesh(geometry, material, parent) {
    keep(geometry);
    const object = new T.Mesh(geometry, material);
    object.castShadow = object.receiveShadow = true;
    if (parent) parent.add(object);
    return object;
  }
  function puff(parent, material, position, scale) {
    const p = mesh(sphere, material, parent);
    p.position.set(...position); p.scale.set(...scale);
    return p;
  }
  function stitches(curve, count = 50, radius = .013, material = seamMat) {
    if (!Number.isInteger(count) || count < 1 || radius <= 0) {
      throw new Error('Positive stitch count and radius required');
    }
    const object = new T.InstancedMesh(stitchGeo, material, count);
    const dummy = new T.Object3D(), dir = new T.Vector3();
    for (let i = 0; i < count; i++) {
      const a = curve.getPointAt((i + .12) / count);
      const b = curve.getPointAt((i + .72) / count);
      dir.subVectors(b, a);
      dummy.position.copy(a).add(b).multiplyScalar(.5);
      dummy.quaternion.setFromUnitVectors(yAxis, dir.clone().normalize());
      dummy.scale.set(radius, Math.max(.0001, dir.length()), radius);
      dummy.updateMatrix(); object.setMatrixAt(i, dummy.matrix);
    }
    object.instanceMatrix.needsUpdate = true;
    object.castShadow = true; object.receiveShadow = true;
    object.computeBoundingSphere();
    return object;
  }
  function curve(points, closed = false) {
    return new T.CatmullRomCurve3(points.map(p => new T.Vector3(...p)), closed, 'centripetal');
  }
  function yarn(path, radius, material) {
    return mesh(new T.TubeGeometry(path, 72, radius, 6, false), material);
  }
  function leaf(color = '#587d64', size = 1) {
    const group = new T.Group();
    const shape = new T.Shape();
    shape.moveTo(0, 0);
    shape.bezierCurveTo(-.42, .25, -.36, .7, 0, 1);
    shape.bezierCurveTo(.4, .66, .4, .25, 0, 0);
    mesh(new T.ExtrudeGeometry(shape, {
      depth: .045, bevelEnabled: true, bevelSize: .018,
      bevelThickness: .014, bevelSegments: 2, steps: 1, curveSegments: 10,
    }), cloth(color, 2), group);
    group.add(stitches(curve([[0, .07, .065], [.02, .45, .065], [0, .88, .065]]), 10, .009));
    group.scale.setScalar(size);
    return group;
  }
  function quilt(width = 16, depth = 14) {
    const height = (x, z) => -.2 + .22 * Math.cos(x * .38) * Math.sin(z * .5)
      + .11 * Math.sin(x * Math.PI / 2) ** 2 * Math.sin(z * Math.PI / 2) ** 2;
    const ground = new T.Group();
    const geometry = new T.PlaneGeometry(width, depth, 96, 84);
    geometry.rotateX(-Math.PI / 2);
    const pos = geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) pos.setY(i, height(pos.getX(i), pos.getZ(i)));
    geometry.computeVertexNormals();
    mesh(geometry, cloth('#72856d', 15), ground);
    const seamCurve = points => curve(points.map(([x, z]) => [x, height(x, z) + .025, z]));
    for (let x = -width / 2 + 2; x < width / 2; x += 2) {
      ground.add(stitches(seamCurve(Array.from({length: 40}, (_, i) => [x, -depth / 2 + i / 39 * depth])), 90, .016));
    }
    for (let z = -depth / 2 + 2; z < depth / 2; z += 2) {
      ground.add(stitches(seamCurve(Array.from({length: 40}, (_, i) => [-width / 2 + i / 39 * width, z])), 90, .016));
    }
    return { group: ground, height };
  }
  function tree(seed = 2) {
    const random = seededRandom(seed), group = new T.Group();
    const bark = cloth('#79664d', 4), foliage = new T.Group();
    for (let strand = 0; strand < 3; strand++) {
      const points = Array.from({length: 45}, (_, i) => {
        const t = i / 44, angle = t * Math.PI * 7 + strand * Math.PI * 2 / 3;
        return [.09 * Math.cos(angle) + .13 * t * t, t * 2.8, .09 * Math.sin(angle)];
      });
      group.add(yarn(curve(points), .1, bark));
    }
    for (let i = 0; i < 18; i++) {
      const item = leaf(['#587c66', '#6f8e68', '#87966e'][i % 3], .65 + random() * .6);
      const angle = i * 2.399;
      item.position.set(Math.cos(angle) * (.4 + random() * .65), 1.65 + random() * 1.2, Math.sin(angle) * .7);
      item.rotation.set(-.15 + random() * .3, angle * .35, Math.cos(angle) * -.8);
      foliage.add(item);
    }
    group.add(foliage);
    return group;
  }
  function fox() {
    const group = new T.Group(), head = new T.Group();
    const rust = cloth('#b96036', 4), cream = cloth('#e3cfaa', 3);
    const teal = cloth('#315f59', 4), dark = keep(new T.MeshStandardMaterial({
      color: '#161b19', roughness: .23, metalness: 0,
    }));
    const body = puff(group, rust, [0, .72, 0], [.42, .64, .31]);
    puff(group, cream, [0, .75, .247], [.29, .44, .11]);
    for (const side of [-1, 1]) {
      puff(group, rust, [side * .24, .16, .05], [.16, .18, .25]);
      const arm = puff(group, rust, [side * .4, .83, .06], [.14, .4, .14]);
      arm.rotation.z = side * .28;
    }
    head.position.y = 1.44; group.add(head);
    puff(head, rust, [0, .1, 0], [.48, .43, .35]);
    puff(head, cream, [0, -.03, .27], [.35, .22, .2]);
    puff(head, dark, [0, .045, .453], [.075, .055, .045]);
    const eyes = [];
    for (const side of [-1, 1]) {
      eyes.push(puff(head, dark, [side * .235, .17, .305], [.048, .065, .04]));
      const ear = new T.Group();
      const s = new T.Shape();
      s.moveTo(-.16, 0); s.quadraticCurveTo(-.16, .3, 0, .5);
      s.quadraticCurveTo(.18, .28, .16, 0); s.closePath();
      mesh(new T.ExtrudeGeometry(s, {depth:.08, bevelEnabled:true, bevelSize:.025,
        bevelThickness:.025, bevelSegments:2, curveSegments:10}), rust, ear);
      puff(ear, cream, [0, .2, .1], [.085, .17, .035]);
      ear.position.set(side * .28, .32, -.03); ear.rotation.z = side * -.23;
      head.add(ear);
    }
    const collar = mesh(new T.TorusGeometry(.34, .105, 8, 40), teal, group);
    collar.rotation.x = Math.PI / 2; collar.position.y = 1.2;
    const scarf = yarn(curve([[.15, 1.18, -.06], [.47, 1.07, -.18], [.86, 1.02, -.38], [1.18, .85, -.48]]), .105, teal);
    group.add(scarf);
    const tail = new T.Group(); tail.position.set(-.25, .36, -.15);
    const tailBody = puff(tail, rust, [-.38, .13, -.2], [.55, .22, .24]);
    tailBody.rotation.z = -.3;
    puff(tail, cream, [-.79, .21, -.25], [.23, .18, .2]); group.add(tail);
    const faceSeam = curve(Array.from({length: 21}, (_, i) => {
      const a = Math.PI * i / 20;
      return [.42 * Math.cos(a), 1.44 - .25 * Math.sin(a), .28 + .08 * Math.sin(a)];
    }));
    group.add(stitches(faceSeam, 20, .012));
    const bellySeam = curve(Array.from({length:33},(_,i)=>{
      const a=i/32*Math.PI*2; return [.29*Math.cos(a),.75+.44*Math.sin(a),.34];
    }), true);
    group.add(stitches(bellySeam, 28, .011));
    return { group, head, eyes, body, scarf, tail };
  }
  function thread(points, radius = .025, color = '#f6bd55') {
    const path = curve(points);
    const material = cloth(color, 6, { emissive: color, emissiveIntensity: .8, roughness: .6 });
    const segments = 240, geometry = keep(new T.TubeGeometry(path, segments, radius, 7, false));
    const object = mesh(geometry, material);
    const ringIndices = 7 * 6;
    const setProgress = progress => {
      const p = clamp(progress);
      geometry.setDrawRange(0, Math.floor(p * segments) * ringIndices);
      object.visible = p > 0;
      return path.getPointAt(p);
    };
    setProgress(0);
    return { object, path, setProgress };
  }
  return {
    cloth, stitches, curve, yarn, leaf, quilt, tree, fox, thread, puff,
    dispose() { resources.forEach(resource => resource.dispose()); resources.clear(); },
  };
}
