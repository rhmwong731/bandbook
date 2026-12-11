// The user manual. Plain data, so it works offline and ships with the features it describes.
// In steps, **words** are the names of buttons as they appear on screen.

export const HELP = [
  { title: 'Get set up', items: [
    { q: 'Install the app', steps: [
      'iPhone or iPad: open the band address in Safari, tap the Share button, then **Add to Home Screen**.',
      'Android: open it in Chrome, tap the menu, then **Install app** or **Add to Home screen**.',
      'Computer: open it in Chrome and use the install icon in the address bar.',
      'Open BandBook from the new icon and join there. The icon and the browser can each keep their own saved data, so stick to one.',
    ] },
    { q: 'Join the band', steps: [
      'Ask whoever set up the band for the invite code.',
      'Open **Settings**, type the invite code and your name, and tap **Join band**.',
      'Tap **Sync** to get the band\'s songs.',
    ] },
    { q: 'Add your second device (phone and tablet)', steps: [
      'On the device already joined: **Settings**, **Link another device**. A code appears.',
      'On the new device: **Settings**, **Already joined on another device?**, type the code, **Link this device**, then **Sync**.',
      'Link rather than join again. Joining twice makes a second member, without your annotations.',
    ] },
  ] },
  { title: 'Before a gig', gig: true, items: [
    { q: 'Check each device', steps: [
      'On wifi, open **Settings** and tap **Update the app now**.',
      'Tap **Sync**.',
      'Open tonight\'s set once and look through the songs.',
      'If the song list shows an offline status, tap it and fix anything marked.',
      'Turn off auto-lock and notifications in the device settings.',
      'Charge the device and pack the charger.',
    ] },
    { q: 'If you play with a click', steps: [
      'Pack the adapter, the Y-cable and any spare cables.',
      'Start one song and check the click reaches your ears and not the audience.',
    ] },
  ] },
  { title: 'On stage', items: [
    { q: 'Use Stage view', steps: [
      'Open a song and tap **Stage** (top right). The screen stays awake where the device allows it.',
      'In a set, swipe left or right, or use the arrows, to change songs. A keyboard or pedal that sends left and right arrow keys works too.',
      'Under **More**: **Dark**, **Night** (dim red) and **Lock**.',
      '**Exit** leaves Stage view.',
    ] },
    { q: 'Stop accidental touches', steps: [
      'In Stage view tap **More**, then **Lock**.',
      'Hold **Hold to unlock** to get control back.',
    ] },
    { q: 'Scroll automatically', steps: [
      'Tap **Scroll** to start and again to stop. Touching the chart also stops it.',
      'Change the speed with the slider in the toolbar, or with **−** and **+** in Stage view.',
    ] },
  ] },
  { title: 'Set lists', items: [
    { q: 'Build a set', steps: [
      'In the song list tap **Sets**, then **+ Set**, and name it.',
      'Tap **⋯**, then **Add songs**.',
      'Drag the handle to change the order. **×** removes a song, with an Undo.',
      '**⋯**, **Gap between songs** adds changeover time to the set length. Songs need a length in Song info.',
      '**⋯**, **Share with the band** gives it to everyone at the next Sync.',
    ] },
    { q: 'Play a set', steps: ['Open the set and tap **Start set**. In Stage view the next song is named at the top.'] },
  ] },
  { title: 'Songs and charts', items: [
    { q: 'Add a song', steps: [
      'Tap **+ Song** to type a chart, or **Import** for chart, text, PDF or picture files.',
      'Put chords in square brackets before the word: [G]Amazing [C]grace. If you pasted chords on their own lines, tap **Convert chords-over-lyrics** in Edit.',
      'To give it to the band: **More**, **Share with the band**, then **Sync**.',
    ] },
    { q: 'Edit a chart', steps: [
      'Tap **Edit**. The buttons above the text add Verse, Chorus and other sections.',
      'Tap **Play** to go back, then **Sync** to send your changes. On a phone these are under **Tools**.',
    ] },
    { q: 'Change key or capo', steps: [
      'Use **−** and **+** next to the number to transpose. This is only for you.',
      'Use the capo **−** and **+** to see the shapes to play with your capo. This is also only for you.',
      '**Diagrams** shows how to finger each chord. The shape you pick is saved in the song for everyone.',
    ] },
    { q: 'Write on a chart', steps: [
      'Tap **Pen**, **Highlight** or **Note** (on a phone, tap **Annotate** first).',
      '**Stylus only** is on at first, so fingers scroll. Untick it to draw with a finger.',
      'Tap **View** when you finish. Your annotations are private and follow you to your linked devices.',
    ] },
    { q: 'Tempo and metronome', steps: [
      'Tap **Metronome**, set the tempo or **Tap** along, then **Start**.',
      'Under **Options**, **Save to song** gives the whole band that tempo.',
    ] },
    { q: 'Organise songs', steps: [
      'Tap **+ Folder**, then drag songs into it, or use **More**, **Move to folder**.',
      '**More**, **Remove from this device** keeps the band\'s copy. **Delete for everyone** does not, and cannot be undone.',
    ] },
  ] },
  { title: 'Click and backing track', items: [
    { q: 'Set up a song', steps: [
      'In **More**, **Song info**, attach the track (20 MB or less to share it) and enter the tempo. Save.',
      'Tap **Click** on the audio bar, then **Find first sound**.',
      'Tap **Start with click**. If the click is early or late, stop, nudge **Beat 1** and try again. If the track has its own count-in, set Beat 1 to where the song starts.',
      'Tap **Sync**, then Sync the other devices.',
    ] },
    { q: 'Wire it for playing live', steps: [
      'Keep **Click left, track right** on.',
      'Run a stereo-to-two-mono Y-cable from the device (use an adapter if it has no headphone socket).',
      'Left is the click: send it only to your in-ears or monitors. Right is the track, in mono: send it to the PA.',
      'Play it from one device, with a cable. Bluetooth adds delay.',
      'The track needs one steady tempo, or the click will drift from it.',
    ] },
  ] },
  { title: 'Something is wrong', items: [
    { q: 'A change is missing on the other device', steps: [
      'Tap **Sync** on the device where you made it, then on the other one.',
      'A song marked **local** has not been shared yet: **More**, **Share with the band**.',
      'Check both devices are up to date: **Settings**, **App version**.',
    ] },
    { q: 'A song says conflict', steps: ['Two people changed the same lines. Open it and choose **Use mine**, **Use the band\'s** or **Keep both**.'] },
    { q: 'I want an earlier version of a chart', steps: ['**More**, **Version history**, then **Restore**.'] },
    { q: 'It keeps signing me out', steps: [
      'Chrome may be set to delete site data when it closes. Go to chrome://settings/content/siteData and add the band address under **Allowed to save data on your device**.',
      'Also check for cleaner or privacy extensions. Then link the device again.',
    ] },
    { q: 'I lost my phone, or no device is signed in', steps: [
      'Ask your band admin for a recovery code.',
      '**Settings**, **Already joined on another device? Or have a recovery code?**, type it, then **Sync**. Annotations you had synced come back.',
    ] },
    { q: 'Keep a backup', steps: ['**Settings**, **Download backup**. It holds songs, PDFs, annotations and set lists from this device.'] },
  ] },
  { title: 'For the band admin', items: [
    { q: 'Recovery codes and removing members', steps: [
      '**Settings**, **Members**, and enter the admin code.',
      '**Recovery code** next to a name makes a code that works once, for 30 minutes. Give it only to that person. Tick the lost or stolen box to sign out their old devices.',
      '**Remove** locks that person out of the band.',
    ] },
  ] },
];

const plain = (s) => s.replace(/\*\*/g, '');

// sections and items that contain every word of the search
export function searchHelp(query, help = HELP) {
  const words = String(query || '').toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return help;
  return help.map((sec) => ({ ...sec, items: sec.items.filter((it) => {
    const hay = plain([sec.title, it.q, ...it.steps].join(' ')).toLowerCase();
    return words.every((w) => hay.includes(w));
  }) })).filter((sec) => sec.items.length);
}

function stepEl(text) {
  const li = document.createElement('li');
  text.split('**').forEach((part, i) => {
    if (i % 2) { const b = document.createElement('b'); b.textContent = part; li.append(b); }
    else li.append(part);
  });
  return li;
}

// open: show the steps without a tap (search results and the printed sheet)
export function renderHelp(box, sections, { open = false } = {}) {
  box.textContent = '';
  for (const sec of sections) {
    const h = document.createElement('h3');
    h.textContent = sec.title;
    box.append(h);
    for (const it of sec.items) {
      const d = document.createElement('details');
      d.open = open;
      const s = document.createElement('summary');
      s.textContent = it.q;
      const ol = document.createElement('ol');
      ol.append(...it.steps.map(stepEl));
      d.append(s, ol);
      box.append(d);
    }
  }
  if (!sections.length) box.textContent = 'Nothing found. Try one word, such as sync or capo.';
}
