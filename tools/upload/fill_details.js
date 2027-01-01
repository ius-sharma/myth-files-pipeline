async () => {
  const V = __VIDEO__; // filled in by upload_pack.py, straight from the upload pack
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const dlg = document.querySelector('ytcp-uploads-dialog');
  const norm = s => s.replace(/[\u200b\u00a0]/g, m => m === '\u00a0' ? ' ' : '').replace(/\n{2,}/g, '\n\n').trim();
  const out = {};
  const put = async (sel, text) => {
    const box = dlg.querySelector(sel);
    box.focus();
    document.execCommand('selectAll');
    document.execCommand('insertText', false, text);
    await wait(600);
    return { ok: norm(box.innerText) === norm(text), got: box.innerText };
  };
  out.title = await put('#title-textarea #textbox', V.title);
  out.desc = await put('#description-textarea #textbox', V.desc);
  const kids = dlg.querySelector('tp-yt-paper-radio-button[name=VIDEO_MADE_FOR_KIDS_NOT_MFK]');
  kids.click();
  await wait(300);
  out.notForKids = kids.getAttribute('aria-checked');
  if (!dlg.querySelector('#tags-container')?.offsetParent) dlg.querySelector('#toggle-button').click();
  await wait(1500);
  const chips = () => [...dlg.querySelectorAll('#tags-container ytcp-chip')].map(c => c.innerText.trim()).filter(Boolean);
  const tag = dlg.querySelector('#tags-container input');
  if (!chips().length) {
    tag.focus();
    document.execCommand('insertText', false, V.tags.join(',') + ',');
    await wait(800);
  }
  out.tags = { ok: JSON.stringify(chips()) === JSON.stringify(V.tags), got: chips() };
  out.category = dlg.querySelector('#category')?.innerText.trim();
  out.progress = dlg.querySelector('ytcp-video-upload-progress')?.innerText;
  out.link = dlg.querySelector('.video-url-fadeable a')?.href;
  if (out.title.ok) out.title.got = 'same';
  if (out.desc.ok) out.desc.got = 'same';
  return out;
}
