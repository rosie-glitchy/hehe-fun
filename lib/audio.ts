const activeAudios: HTMLAudioElement[] = [];

export function registerAudio(audio: HTMLAudioElement) {
  activeAudios.push(audio);
}

export function stopAllAudio() {
  activeAudios.forEach((audio) => {
    audio.pause();
    audio.currentTime = 0;
  });

  activeAudios.length = 0;
}