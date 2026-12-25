// Slims the Meshy exports: 1024px WebP textures and only the clips the game plays.
// Meshy_models/ (the originals) is never modified.
import path from 'path';
import fs from 'fs';
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { textureCompress, resample, prune, dedup, quantize } from '@gltf-transform/functions';
import sharp from 'sharp';
const root = path.join(import.meta.dirname, '..'), io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const JOBS = {
  feetz: ['Meshy_AI_Cheerful_Explorer_20261225_animate_compressed.glb', ['Running', 'Walking', 'Pet_Animal', 'Carry_Heavy_Cannon_Forward', 'Cheer_with_Both_Hands', 'Jump_Over_Obstacle_2', 'Look_Around_Dumbfounded', 'Talk_Passionately', 'Talk_with_Right_Hand_Open']],
  professor: ['Meshy_AI_Junior_Safari_Explorer_20261225_animate_compressed.glb', ['Arise', 'BeHit_FlyUp_inplace', 'Charged_Ground_Slam', 'Female_Crouch_Pick_Throw_Forward', 'Idle_11', 'Walking']],
  pawz: ['Meshy_AI_Pixel_Shiba_Inu_20261225_animate_compressed.glb', ['dog_beifumo', 'dog_chigouliang', 'dog_dog_petting', 'dog_idle', 'dog_idle1', 'dog_run', 'dog_walk', 'dog_yaoweiba']],
};
fs.mkdirSync(`${root}/assets/characters`, { recursive: true });
for (const [name, [file, keep]] of Object.entries(JOBS)) {
  const doc = await io.read(`${root}/Meshy_models/${file}`);
  for (const a of doc.getRoot().listAnimations()) if (!keep.includes(a.getName())) { a.listSamplers().forEach((s) => s.dispose()); a.listChannels().forEach((c) => c.dispose()); a.dispose(); }
  await doc.transform(
    textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [1024, 1024], quality: 86 }),
    resample({ tolerance: 1e-4 }), dedup(), prune(),
    quantize({ pattern: /^(NORMAL|TEXCOORD_0|WEIGHTS_0)$/ }));
  const out = `${root}/assets/characters/${name}.glb`;
  await io.write(out, doc);
  console.log(name, (fs.statSync(out).size / 1024) | 0, 'KB', doc.getRoot().listAnimations().length, 'clips');
}
