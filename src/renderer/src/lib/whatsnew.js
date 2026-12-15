import { cmpVer } from './util'

/* What's new — one block per app version. Add a new `{ id, version, items }`
   whenever package.json is bumped. Each item: kicker (mono, accent), title,
   body. Shown until "Got it"; ids already in whatsNewAck are skipped, and only
   the newest unseen block is shown (older ones are acked with it). */
export const WHATS_NEW = [
  { id: '2.3.2-soundcloud', version: '2.3.0', items: [
    { kicker: 'SOUNDCLOUD', title: 'SoundCloud', body: 'Paste a SoundCloud track or playlist in the same field as YouTube.' },
    { kicker: 'NAME', title: 'New name', body: 'The app is now EvroHQ Downloader — same app, YouTube plus SoundCloud.' }
  ] },
  { id: '2.3.4', version: '2.3.4', items: [
    { kicker: 'WINDOW', title: 'Compact window', body: 'Switch between the default and the compact window.' },
    { kicker: 'RIGHT-CLICK', title: 'Right-click', body: 'Right-click the URL field for Cut, Copy, Paste and Select all.' }
  ] },
  { id: '2.3.5', version: '2.3.5', items: [
    { kicker: 'TRIM', title: 'Smarter trim', body: 'A trim range past the end of the video is caught before downloading.' }
  ] },
  { id: '2.4.0', version: '2.4.0', items: [
    { kicker: 'QUEUE', title: 'Download queue', body: 'Add more videos or playlists while a download is running.' }
  ] },
  { id: '2.4.1', version: '2.4.1', items: [
    { kicker: 'FIX', title: 'What’s new fix', body: 'This window now fits any screen, so it can always be closed.' }
  ] },
  { id: '2.5.0', version: '2.5.0', items: [
    { kicker: 'PROXY', title: 'Proxy', body: 'Route downloads through a SOCKS5, SOCKS4 or HTTP proxy.' }
  ] },
  { id: '2.5.1', version: '2.5.1', items: [
    { kicker: 'SPEED', title: 'Faster downloads', body: 'Videos sent in fragments now download about 4× faster.' }
  ] },
  // Design spec §5.8, plus a welcome note for the redesign and support links.
  { id: '2.6.0', version: '2.6.0',
    welcome: {
      lead: 'Welcome to the new',
      name: 'EvroHQ Downloader',
      // Strings, plus { link, text } for the clickable parts.
      body: [
        'Version 2.6 is a complete redesign. I reworked the whole experience to make every download simpler, while keeping everything you already used. The app is free, open source and made by one person. If it saves you time, ',
        { link: 'star', text: 'a star on GitHub' },
        ' or ',
        { link: 'coffee', text: 'a coffee' },
        ' really helps keep it going.'
      ]
    },
    items: [
    { kicker: 'DESIGN', title: 'One sentence sets up your download', body: 'Paste a link, then click any highlighted word to change the format, quality or folder.' },
    { kicker: 'YT-DLP', title: 'The download engine updates itself', body: 'yt-dlp now updates in the background, so you no longer have to stop and update it by hand.' },
    { kicker: 'SOUNDCLOUD', title: 'Clearer SoundCloud sets', body: 'Tracks that can’t be saved (Go+ previews, blocked in your country) are marked in the list instead of failing during the download.' }
  ] },
  { id: '2.6.1', version: '2.6.1', items: [
    { kicker: 'FIX', title: 'Download even when YouTube blocks the preview', body: 'If YouTube’s bot check stops the preview, the video still opens and can be downloaded, as before 2.6.' }
  ] },
  { id: '2.6.2', version: '2.6.2', items: [
    { kicker: 'ANTIVIRUS', title: 'yt-dlp comes back on its own', body: 'If an antivirus removes yt-dlp, the app downloads it again. If it gets removed again, the app shows which folder to allow instead of failing.' }
  ] }
]

// The newest unseen block for this version, plus every pending id to ack.
export function pendingWhatsNew(ackIds, current) {
  if (!current) return null
  const seen = new Set(Array.isArray(ackIds) ? ackIds : [])
  const pending = WHATS_NEW.filter((n) => !seen.has(n.id) && cmpVer(current, n.version) >= 0)
  if (!pending.length) return null
  const latest = pending.reduce((a, b) => (cmpVer(b.version, a.version) > 0 ? b : a))
  const ids = pending.map((n) => n.id)
  // Skipped a version with a welcome note (e.g. 2.5 → 2.6.1)? Show that welcome,
  // with the newer items first, so the redesign note isn't lost.
  const welcomed = !latest.welcome && pending.filter((n) => n.welcome).sort((a, b) => cmpVer(b.version, a.version))[0]
  if (welcomed) return { ...welcomed, version: latest.version, items: [...latest.items, ...welcomed.items], ids }
  return { ...latest, ids }
}
