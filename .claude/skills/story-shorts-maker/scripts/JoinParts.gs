// Joins video.part00, video.part01 ... in each YT_Queue package into video.mp4.
// Run joinVideoParts() by hand, before READY.txt is added. It never touches YouTube,
// never deletes anything, and skips a package that already has video.mp4 or READY.txt.
// Every part except the last must be a multiple of 256 KB.

function joinVideoParts() {
  const queueId = PropertiesService.getScriptProperties().getProperty('QUEUE_FOLDER_ID');
  if (!queueId) throw new Error('Run setup() first.');
  const folders = DriveApp.getFolderById(queueId).getFolders();
  while (folders.hasNext()) joinPackage_(folders.next());
}

function joinPackage_(pkg) {
  if (pkg.getFilesByName('video.mp4').hasNext() || pkg.getFilesByName('READY.txt').hasNext()) return;
  const parts = [];
  const files = pkg.getFiles();
  while (files.hasNext()) {
    const f = files.next();
    const m = f.getName().match(/^video\.part(\d+)$/);
    if (m) parts.push({ n: Number(m[1]), id: f.getId(), size: f.getSize() });
  }
  if (!parts.length) return;
  parts.sort(function (a, b) { return a.n - b.n; });
  parts.forEach(function (p, i) {
    if (p.n !== i) throw new Error(pkg.getName() + ': part ' + i + ' is missing or doubled.');
    if (i < parts.length - 1 && p.size % 262144) throw new Error('Part ' + i + ' has a wrong size.');
  });
  const total = parts.reduce(function (sum, p) { return sum + p.size; }, 0);
  const auth = { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() };

  const open = UrlFetchApp.fetch(
    'https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable', {
      method: 'post',
      contentType: 'application/json; charset=UTF-8',
      headers: Object.assign({ 'X-Upload-Content-Type': 'video/mp4', 'X-Upload-Content-Length': String(total) }, auth),
      payload: JSON.stringify({ name: 'video.mp4', parents: [pkg.getId()] }),
      muteHttpExceptions: true
    });
  if (open.getResponseCode() !== 200) throw new Error('Drive refused: ' + open.getContentText());
  const url = header_(open, 'location');

  let offset = 0;
  parts.forEach(function (p, i) {
    const got = UrlFetchApp.fetch('https://www.googleapis.com/drive/v3/files/' + p.id + '?alt=media',
      { headers: auth, muteHttpExceptions: true });
    const bytes = got.getContent();
    if (got.getResponseCode() !== 200 || bytes.length !== p.size) throw new Error('Could not read part ' + i + '.');
    const end = offset + p.size - 1;
    const res = UrlFetchApp.fetch(url, {
      method: 'put', contentType: 'video/mp4', payload: bytes,
      headers: { 'Content-Range': 'bytes ' + offset + '-' + end + '/' + total },
      muteHttpExceptions: true, followRedirects: false
    });
    const code = res.getResponseCode();
    const last = i === parts.length - 1;
    if (last ? (code !== 200 && code !== 201) : (code !== 308 || nextOffset_(res) !== end + 1)) {
      throw new Error('Part ' + i + ' failed (' + code + '): ' + res.getContentText());
    }
    offset = end + 1;
    Logger.log('Joined ' + (i + 1) + ' of ' + parts.length);
    if (last) {
      const id = JSON.parse(res.getContentText()).id;
      const info = UrlFetchApp.fetch('https://www.googleapis.com/drive/v3/files/' + id + '?fields=size,md5Checksum',
        { headers: auth });
      Logger.log('video.mp4 ready in ' + pkg.getName() + ': ' + info.getContentText());
    }
  });
}
