# Upload folder and upload (steps 11 and 12)

Tested from start to end with Video 10 on 27 December 2026: Drive folder, automatic upload, thumbnail, subtitles, going public on time, and the rest in Studio.

The chain: `Drive-Upload/` on this computer > folder in Google Drive `YT_Queue` > Google Apps Script `YT_Auto_Uploader` > YouTube channel **Until He Did**. The script belongs to the project `Youtube Automation Setup` (`apps_script/Code.gs`, on the user's Desktop); read it there when its behaviour is in question. Someone without that setup uploads with the SEO file and Claude in Chrome (`seo.md`).

## Step 11: make the folder, for every video, without being asked
After SEO and dubs, in the video folder:

```bash
<py> <skill>/scripts/upload_folder.py --at "2026-12-31 17:12"
```

- **Time**: the one the user gave. Otherwise propose one: a random minute in the user's window, a day with no other video in that window, at least 2 hours away, and say it clearly in the message. The user can change it by naming another. Without `--at` the video stays Private.
- It takes every text, the category and the playlist from the SEO file, the languages from `dubs/<code>/` (Hindi gets the Urdu files if it has none of its own), and shrinks the thumbnail under YouTube's 2 MB. A picture the user puts into the package as `thumbnail.jpeg` or `.png` wins over the drawn one; `--thumb` wins over both.
- Fix every FIX line and run it again. Look at `thumbnail.jpg`. The time passed, or a text changed? Run it again **before** the folder goes to Drive.

```
Drive-Upload/
  Video_N_Short_Name/   video.mp4  thumbnail.jpg  metadata.json  subtitles/<code>.srt  audio/<code>.mp3
  READY.txt             goes into the Drive folder last: it starts the upload
  UPLOAD-GUIDE.md       steps for the user, with the pinned comment
```

Then stop and offer both ways: the user uploads with `UPLOAD-GUIDE.md`, or says "upload kro" and Claude does step 12. **Never upload without being told to.**

## Step 12: Claude uploads ("is video ko upload kro", "YouTube par laga do")
That request covers this one video at the time given: the upload, all settings below, the audio tracks, and posting and pinning the comment. Show the time and the exact comment text in chat before it starts. Anything else on the channel (another video's time, deleting, replacing) needs its own word from the user. A video goes up **once**: first look in Studio's Content list and in `YT_Queue` and `YT_Uploaded` that it is not there already.

Use the built-in browser pane, signed in to Drive and Studio by the user.

### 12a. Drive
1. Open `YT_Queue` in Drive. The browser tool takes files up to 10 MB, so **the user drags the package folder in** (open it for them in Finder) and says when it is done.
2. Check in Drive: `video.mp4` with its full size, `metadata.json` with the right `publishAt`, `thumbnail.jpg`, `subtitles`, `audio`.
3. Only then put `READY.txt` inside that folder, at least 1 hour before the public time.
4. The script wakes every 15 minutes, works about 4 minutes and goes on in the next run: 98 MB needed two runs. "Paused, will resume next run" is normal. It sets the thumbnail only after YouTube has processed the video, sometimes one run later. Do not poll; wait with a background timer until just after the next run. Log: Apps Script > Executions.
5. Finished: the folder is in `YT_Uploaded` and an email came. Failed: `READY.txt` is now `ERROR.txt` and the email says why; fix it, rename it back.

### 12b. Studio, before the video goes public
**Open the video from the Content > Shorts list of Until He Did.** With a direct link Studio can open under the user's other channel (the picture at the top right shows which one): the page looks normal, but Related video finds nothing.

1. Compare title, description, thumbnail and the scheduled time (hover over Visibility in the list) with `metadata.json`.
2. Show more > **AI use: Yes**.
3. **Related video**: the newest *public* video of the channel (the user's choice, 27 December 2026). Scheduled videos are not offered.
4. **Playlist**: the one in `UPLOAD-GUIDE.md`; a name may be longer in Studio ("True Stories, Animated").
5. **Save**, wait for "Changes saved", reload, read the values again.
6. **Languages** > click the name of the language (the arrow at the end of the row is only a Delete menu) > Audio > **Add** > file > **Publish** > **Update**. First Urdu, then Hindi. The file input is the one inside `YTGN-AUDIO-UPLOAD-DIALOG`; find it again for each language. "Processing" took between 7 and 35 minutes and does not hold up the public time.

### 12c. After the public time
1. Content list: **Public**. Tell the user with the link `https://youtube.com/shorts/<id>`.
2. Comments: post the pinned comment from `UPLOAD-GUIDE.md` word for word, then its menu > **Pin** > Pin.
3. Languages: every audio "Published". Ask the user to listen once on the phone.

### Changing a time in Studio
Visibility > Schedule. In the time field `cmd+a` does not select: End, then Backspace and Delete until it is empty, type `17:02`, check there is no "Invalid time", then **Done** and **Save**. Reload and hover over Visibility to confirm.

If a page looks different from this, trust the page and correct this file.
