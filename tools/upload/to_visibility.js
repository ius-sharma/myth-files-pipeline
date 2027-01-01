async () => {
  // Next until the Visibility page, then select Public. Never presses Publish.
  // For a scheduled video, run open_schedule.js afterwards.
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const d = document.querySelector('ytcp-uploads-dialog');
  const chips = [...d.querySelectorAll('#tags-container ytcp-chip')].map(c => c.innerText.trim());
  const pub = () => { const e = d.querySelector('tp-yt-paper-radio-button[name=PUBLIC]'); return e && e.offsetParent ? e : null; };
  for (let i = 0; i < 4 && !pub(); i++) {
    d.querySelector('#next-button button, #next-button').click();
    await wait(2000);
  }
  pub()?.click();
  await wait(1000);
  return { chips, public: pub()?.getAttribute('aria-checked'), button: d.querySelector('#done-button')?.innerText.trim(),
    link: [...d.querySelectorAll('a')].map(a => a.href).filter(h => /youtu.*(shorts\/|\.be\/)/.test(h))[0],
    progress: d.querySelector('ytcp-video-upload-progress')?.innerText };
}
