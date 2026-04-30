import { spawn } from 'node:child_process';

const node = process.execPath;
const fps = Number(process.env.KIDAL_EXPORT_FPS ?? 60);
const seconds = Number(process.env.KIDAL_SLICE_SECONDS ?? 20);
const start = Number(process.env.KIDAL_SLICE_START ?? 930);
const frameCount = String(Math.ceil(fps * seconds));

const env = {
  ...process.env,
  KIDAL_EXPORT_START: String(start),
  KIDAL_EXPORT_SECONDS: String(seconds),
  KIDAL_EXPORT_FRAMES_DIR: process.env.KIDAL_EXPORT_FRAMES_DIR ?? 'renders/slice-frames',
  KIDAL_EXPORT_OUTPUT: process.env.KIDAL_EXPORT_OUTPUT ?? 'renders/kidal_2023_slice.mp4',
  KIDAL_EXPORT_FRAME_COUNT: frameCount
};

await run(node, ['scripts/export-frames.mjs'], env);
await run(node, ['scripts/encode-video.mjs'], env);

function run(command, args, childEnv) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { stdio: 'inherit', env: childEnv, shell: false });
    child.on('exit', (code) => {
      if (code === 0) {
        resolve();
      } else {
        reject(new Error(`${command} ${args.join(' ')} exited with code ${code}`));
      }
    });
  });
}
