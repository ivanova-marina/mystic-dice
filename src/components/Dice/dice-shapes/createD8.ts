import * as THREE from 'three';

export function createD8() {
  const geometry = new THREE.OctahedronGeometry(1, 0);
  const materials = [];

  for (let i = 1; i <= 8; i++) {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const context = canvas.getContext('2d');
    if (context) {
      context.fillStyle = 'white';
      context?.fillRect(0, 0, canvas.width, canvas.height);
      context.fillStyle = 'black';
      context.font = 'bold 128px Arial';
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.fillText(i.toString(), canvas.width / 2, canvas.height / 2);
    }
    const texture = new THREE.CanvasTexture(canvas);
    materials.push(new THREE.MeshBasicMaterial({ map: texture }));
  }
  if (!geometry.index) {
    geometry.setIndex([...Array(geometry.attributes.position.count).keys()]);
  }

  const uvAttribute = new Float32Array(geometry.attributes.position.count * 2);
  for (let i = 0; i < geometry.attributes.position.count; i++) {
    const vertex = new THREE.Vector3(
      geometry.attributes.position.getX(i),
      geometry.attributes.position.getY(i),
      geometry.attributes.position.getZ(i)
    ).normalize();

    uvAttribute[i * 2] = 0.5 + Math.atan2(vertex.z, vertex.x) / (2 * Math.PI);
    uvAttribute[i * 2 + 1] = 0.5 - Math.asin(vertex.y) / Math.PI;
  }
  geometry.setAttribute('uv', new THREE.BufferAttribute(uvAttribute, 2));

  geometry.clearGroups();
  for (let i = 0; i < geometry.index!.count / 3; i++) {
    geometry.addGroup(i * 3, 3, i);
  }
  const die = new THREE.Mesh(geometry, materials);

  return die;
}
