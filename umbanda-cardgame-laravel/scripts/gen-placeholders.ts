import * as fs from 'fs';
import * as path from 'path';

// Generates a trivial glTF placeholder (a single triangle) for demo purposes.
const gltf = {
  asset: { version: '2.0' },
  scenes: [{ nodes: [0] }],
  nodes: [{ mesh: 0 }],
  meshes: [{ primitives: [{ attributes: { POSITION: 0 }, indices: 1 }] }],
  buffers: [
    { byteLength: 36 },
    { byteLength: 12 }
  ],
  bufferViews: [
    { buffer: 0, byteOffset: 0, byteLength: 36 },
    { buffer: 1, byteOffset: 0, byteLength: 12 }
  ],
  accessors: [
    { bufferView: 0, componentType: 5126, count: 3, type: 'VEC3' },
    { bufferView: 1, componentType: 5123, count: 3, type: 'SCALAR' }
  ]
};

const outDir = path.join(process.cwd(), 'umbanda-cardgame-laravel', 'assets', 'models');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'placeholder.gltf'), JSON.stringify(gltf, null, 2));
console.log('Placeholder glTF written to assets/models/placeholder.gltf');

