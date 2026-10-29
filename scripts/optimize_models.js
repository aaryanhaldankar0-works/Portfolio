import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { NodeIO } from '@gltf-transform/core';
import { KHRMeshQuantization, EXTMeshoptCompression } from '@gltf-transform/extensions';
import {
  weld,
  dedup,
  prune,
  resample,
  simplify,
  quantize,
  meshopt,
  reorder
} from '@gltf-transform/functions';
import sharp from 'sharp';
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');

async function optimizeGlb({
  relativePath,
  outputRelativePath,
  maxTextureSize = 2048,
  simplifyRatio = 0.35,
  simplifyError = 0.0005
}) {
  const inputPath = path.resolve(projectRoot, relativePath);
  const outputPath = path.resolve(projectRoot, outputRelativePath);

  console.log(`\n==================================================`);
  console.log(`Processing: ${path.basename(inputPath)}`);
  const initialStat = fs.statSync(inputPath);
  console.log(`Initial Size: ${(initialStat.size / 1024 / 1024).toFixed(2)} MB (${initialStat.size.toLocaleString()} bytes)`);

  const io = new NodeIO()
    .registerExtensions([KHRMeshQuantization, EXTMeshoptCompression])
    .registerDependencies({
      'meshopt.decoder': MeshoptDecoder,
      'meshopt.encoder': MeshoptEncoder
    });

  const document = await io.read(inputPath);
  const root = document.getRoot();

  // 1. Texture Optimization with sharp
  console.log(`-> Optimizing Textures (max resolution: ${maxTextureSize}px)...`);
  const textures = root.listTextures();

  for (const texture of textures) {
    const origBytes = texture.getImage();
    if (!origBytes) continue;

    const mime = texture.getMimeType();
    const isNormal = (texture.getName() || '').toLowerCase().includes('normal');
    const image = sharp(Buffer.from(origBytes));
    const metadata = await image.metadata();

    let targetWidth = metadata.width;
    let targetHeight = metadata.height;

    if (targetWidth > maxTextureSize || targetHeight > maxTextureSize) {
      if (targetWidth >= targetHeight) {
        targetHeight = Math.round((targetHeight / targetWidth) * maxTextureSize);
        targetWidth = maxTextureSize;
      } else {
        targetWidth = Math.round((targetWidth / targetHeight) * maxTextureSize);
        targetHeight = maxTextureSize;
      }
    }

    let pipeline = sharp(Buffer.from(origBytes)).resize(targetWidth, targetHeight, {
      fit: 'inside',
      kernel: sharp.kernel.lanczos3
    });

    let optimizedBuf;
    let newMime = 'image/jpeg';
    if (metadata.hasAlpha) {
      optimizedBuf = await pipeline.webp({ quality: 90, lossless: false }).toBuffer();
      newMime = 'image/webp';
    } else {
      optimizedBuf = await pipeline.jpeg({ quality: isNormal ? 92 : 88, mozjpeg: true }).toBuffer();
      newMime = 'image/jpeg';
    }

    console.log(`   Texture "${texture.getName() || 'unnamed'}": ${metadata.width}x${metadata.height} (${mime}) -> ${targetWidth}x${targetHeight} (${newMime}), ${(origBytes.length / 1024).toFixed(1)} KB -> ${(optimizedBuf.length / 1024).toFixed(1)} KB`);

    texture.setImage(new Uint8Array(optimizedBuf));
    texture.setMimeType(newMime);
  }

  // 2. Geometry Optimization Pipeline
  console.log(`-> Running geometry optimizations (prune, dedup, resample, weld)...`);
  await document.transform(
    prune(),
    dedup(),
    resample(),
    weld({ tolerance: 0.0001 })
  );

  // 3. Conservative Simplification if requested
  if (simplifyRatio < 1.0) {
    console.log(`-> Conservative mesh simplification (ratio: ${simplifyRatio}, error: ${simplifyError})...`);
    await document.transform(
      simplify({
        simplifier: MeshoptSimplifier,
        ratio: simplifyRatio,
        error: simplifyError
      })
    );
  }

  // 4. Mesh Reorder & Quantization & Meshopt compression
  console.log(`-> Applying vertex cache reordering, quantization, and Meshopt compression...`);
  await document.transform(
    reorder({ encoder: MeshoptEncoder }),
    quantize({
      quantizePosition: 14,
      quantizeTexcoord: 12,
      quantizeNormal: 10,
      quantizeColor: 8
    }),
    meshopt({ encoder: MeshoptEncoder, level: 'medium' })
  );

  // Ensure output directory exists
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  await io.write(outputPath, document);

  const finalStat = fs.statSync(outputPath);
  const reduction = ((1 - finalStat.size / initialStat.size) * 100).toFixed(1);
  console.log(`Output: ${outputPath}`);
  console.log(`Final Size: ${(finalStat.size / 1024 / 1024).toFixed(2)} MB (${finalStat.size.toLocaleString()} bytes)`);
  console.log(`REDUCTION: ${reduction}% reduction!`);
  console.log(`==================================================\n`);
  return {
    name: path.basename(inputPath),
    initialMB: (initialStat.size / 1024 / 1024).toFixed(2),
    finalMB: (finalStat.size / 1024 / 1024).toFixed(2),
    reduction: `${reduction}%`
  };
}

async function run() {
  await MeshoptDecoder.ready;

  const results = [];

  // Project 1: Bharat Mobility Pod (Original: 56.28 MB, 1.97M triangles)
  // Conservative ratio 0.28 (~550,000 triangles) preserves all exterior body curves, wheel hub details, and glass shapes
  results.push(await optimizeGlb({
    relativePath: 'assets/Project_1/3D Models/Detailed Sharp V2 · Highest 3D model.glb',
    outputRelativePath: 'assets/Project_1/3D Models/Detailed Sharp V2 · Highest 3D model.optimized.glb',
    maxTextureSize: 2048,
    simplifyRatio: 0.28,
    simplifyError: 0.0005
  }));

  // Project 2: EBS Guardian Hardware (Original: 55.19 MB, 500K triangles, 40MB raw PNGs)
  // Conservative ratio 0.50 (~250,000 triangles) preserves knobs, switches, antenna, and bezels
  results.push(await optimizeGlb({
    relativePath: 'assets/Project_2/3D Models/Max · Highest 3D model.glb',
    outputRelativePath: 'assets/Project_2/3D Models/Max · Highest 3D model.optimized.glb',
    maxTextureSize: 2048,
    simplifyRatio: 0.50,
    simplifyError: 0.0005
  }));

  // Project 2: Segmented Model (Original: 11.08 MB, 498K triangles across 9 segmented meshes)
  // Ratio 0.60 to preserve all separated segmented hierarchy meshes
  results.push(await optimizeGlb({
    relativePath: 'assets/Project_2/3D Models/Segmented 3D model_ Max · Balanced 3D model.glb',
    outputRelativePath: 'assets/Project_2/3D Models/Segmented 3D model_ Max · Balanced 3D model.optimized.glb',
    maxTextureSize: 2048,
    simplifyRatio: 0.60,
    simplifyError: 0.0005
  }));

  console.log('\nFINAL OPTIMIZATION SUMMARY:');
  console.table(results);
}

run().catch(err => {
  console.error('Optimization error:', err);
  process.exit(1);
});
