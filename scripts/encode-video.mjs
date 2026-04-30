import path from 'node:path';
import { spawn } from 'node:child_process';

const fps = process.env.KIDAL_EXPORT_FPS ?? '60';
const framesDir = path.resolve(process.env.KIDAL_EXPORT_FRAMES_DIR ?? 'renders/frames');
const outputFile = path.resolve(process.env.KIDAL_EXPORT_OUTPUT ?? 'renders/kidal_2023_preview.mp4');
const inputPattern = path.join(framesDir, 'frame_%05d.png');
const frameCount = process.env.KIDAL_EXPORT_FRAME_COUNT;

const args = [
  '-y',
  '-framerate',
  fps,
  '-i',
  inputPattern,
  '-c:v',
  'libx264',
  '-crf',
  process.env.KIDAL_EXPORT_CRF ?? '15',
  '-preset',
  process.env.KIDAL_EXPORT_PRESET ?? 'slow',
  '-pix_fmt',
  'yuv420p',
  ...(frameCount ? ['-frames:v', frameCount] : []),
  outputFile
];

const ffmpeg = spawn('ffmpeg', args, { stdio: 'inherit', shell: false });

ffmpeg.on('exit', (code) => {
  process.exitCode = code ?? 1;
});
