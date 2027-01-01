async () => {
  // Opens the Schedule box and its date field, with the date text selected, ready for typing.
  const wait = ms => new Promise(r => setTimeout(r, ms));
  document.querySelector('ytcp-uploads-dialog #second-container-expand-button').click();
  await wait(1500);
  document.querySelector('#datepicker-trigger').click();
  await wait(1000);
  const i = [...document.querySelectorAll('ytcp-date-picker input')].find(x => x.offsetParent);
  i.focus(); i.select();
  return { date: i.value, browserTimeZone: Intl.DateTimeFormat().resolvedOptions().timeZone };
}
