export interface BraindumpItem {
  type: 'image' | 'video';
  src: string;
  width: number;
  height: number;
  label?: string;
  date?: string; // YYYY-MM
}

export const BRAINDUMP_DATA: Record<string, BraindumpItem[]> = {
  '2026': [
    { type: 'video', src: '/braindump/2026/flower.mp4', width: 640, height: 480 },
    { type: 'video', src: '/braindump/2026/flowerLights.mp4', width: 640, height: 480 },
    { type: 'video', src: '/braindump/2026/night.mp4', width: 480, height: 270, label: 'japan in may' },
    { type: 'video', src: '/braindump/2026/sign.mp4', width: 640, height: 480 },
    { type: 'video', src: '/braindump/2026/taxi.mp4', width: 640, height: 480 },
    { type: 'video', src: '/braindump/2026/Foggy.MP4', width: 720, height: 406 },
    { type: 'video', src: '/braindump/2026/tree.MP4', width: 720, height: 406, label: 'sister & tree' },
  ],
};

// newest first
export const BRAINDUMP_YEARS = Object.keys(BRAINDUMP_DATA).sort().reverse();
