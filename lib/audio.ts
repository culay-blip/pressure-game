let volume = 0.5;

if (typeof window !== "undefined") {
  const v = localStorage.getItem("volume");
  if (v) volume = Number(v);
}

export function setVolume(v: number) {
  volume = v;
  localStorage.setItem("volume", String(v));
}

export function playSound(src: string) {
  if (typeof window === "undefined") return;
  const audio = new Audio(src);
  audio.volume = volume;
  audio.play();
}