# ElevenLabs: voice, timings, music, effects

Contents: the normal way for the voice, several takes, music, sound effects. Voices for other languages are in `dubbing.md`.

ElevenLabs makes sound only: voice, music and effects. Never use its image or video generation; pictures come from the platform chosen for the video (the user's decision). The tools are the ElevenLabs connector's `creative_*` tools (the prefix differs per machine, e.g. `mcp__<id>__creative_generate_speech`); load them with ToolSearch ("elevenlabs creative speech"). Call `account_get_usage` once before the first paid call and tell the user the plan and credits left, so they can see it is the account they mean. Voice IDs below are from the user's account; confirm them with `creative_list_voices` if a call fails.

The user does not want the sound kept in the ElevenLabs account (2026-12-21). It cannot be prevented or deleted from here: generations stay in the account's history. So download every file to the video folder straight away, keep all of a video's sound on one flow, and when the video is delivered give the user the flow's name and link and remind them to delete it and its History entries at elevenlabs.io. Never save a designed voice to the account without asking.

Every generation costs credits, and repeating a call charges again. If a call errors, check `creative_get_flow` before sending it a second time.

## When generation fails on the server
On 2026-12-22 every call failed for hours with `Query rejected by admin query settings` (code 411), on all connectors, while account, voices and the website worked. Login, credits and reinstalling had nothing to do with it.
1. `creative_get_flow`: is the node `not_run`, and are the credits unchanged? Then nothing was made or charged.
2. Look at `https://status.elevenlabs.io`: "Flows" and "ElevenCreative MCP" are the parts used here.
3. Run the **same node** once more with `creative_run_flow_nodes`; do not create new nodes. If it fails again, stop and tell the user.
4. Offer the way round: the user makes the parts on elevenlabs.io (Text to Speech, same voice, Eleven v4, 1 take) and saves them as `voice/01.mp3` ...; the word times then need `creative_transcribe_audio` once it works again. Script work can go on meanwhile.

If two connectors are present, compare the credits from `account_get_usage`: they can belong to different accounts. Use the one with the user's credits. When giving the user a flow link, use only `https://elevenlabs.io/app/flows/<flow_id>`; the returned link carries a login code (`oobCode`) that must not be passed on or saved.

## When the text is blocked by moderation
ElevenLabs can refuse a harmless line for its words: in Video 11 two openings with "rope" and "wrist" were blocked, a third wording went through. Nothing was wrong with the call, so do not repeat it. Rewrite the sentence so that it says the same without the pair of words that sounds like violence, keep the hook, update `SCRIPT.md`, and tell the user what changed.

## Voice: the normal way

1. `creative_create_flow`, named after the video. Reuse this flow_id for everything in the video and note it in `SCRIPT.md`.
2. Split the script at the spoken lines. Narrator parts and character lines become separate speech nodes on that flow: `creative_generate_speech`, model `eleven_v4`, **generations_count 1**. The whole voice cost about 710 credits for video 3.
3. Narrator: the one in the style file ("Voice and music"); if it names none, offer the user 2-3 fitting ones. For characters pick clearly different voices (age, gender, roughness) from `creative_list_voices`. Search with one or two words plus the accent or gender filter; long searches return nothing.
4. Use few tone tags: one at the start, one on the saddest line, one on the last line, as in the style file. Use "…" for a held pause.
5. Word times: `creative_get_flow_run_status` with the speech session_ids returns, under `media[].words`, the start and end of every word of that exact take (seen 2026-12-21), so no transcription is needed or paid for. Save them as `_work/transcript-NN.json` (`{"words": [...]}`); tone tags are in the list and `clean_words.py` drops them. Only if `words` is missing: `creative_transcribe_audio` with `connect_from` = the speech node. Seven calls at once hit a concurrency limit; the last one waits and finishes by itself, so do not send it again.
6. Download in order as `voice/01.mp3`, `voice/02.mp3` ..., clean each transcript into `voice/01.json` ... with `clean_words.py`, describe them in `voice.json` (format at the top of `scripts/join_voice.py`) and run `join_voice.py`.
   - `clean_words.py` may warn "probably another take" although it is the right one: the last word's end time often runs 0.4 s or more past the sound. If the words came from this part's own session_id and the pauses fit, ignore the warning and do not use `--snap`.
   - **Longer pauses inside a part** (before a reveal or the last line): `split_voice.py 07 2.85 15.55` cuts it at those seconds; list `07a`, `07b`, `07c` in `voice.json` with their own `gap` (0.6-0.8 before a reveal). No new generation is needed.
   - Check that the words of `words.json` together are the script, ignoring punctuation.
7. Aim for the style's `words_per_minute` over the whole video (130-200 for ahtyshamafzal-old-paper-cartoon). If the narrator is faster, use longer `gap` values first, then `tempo` down to about 0.92.
8. Render once with blank stills in `images/` and send the user the sound as `AUDIO-PREVIEW.mp3`, before any images or clips are made. If they dislike the voice, offer another one; that is a new, paid generation.

## Only when a node holds several takes

This happens when the user wants to compare takes (about 1,200 credits per take for 210 words) or used the voice switcher in the player. Takes have different timings, and the tools can silently hand you the wrong one.

1. `creative_get_flow` lists the sessions on the speech node in view order (take 1 first). Call `creative_get_flow_run_status` with that **one** session_id and download its `download_url` with curl, in quotes.
2. To transcribe the right take, pin it first: `creative_add_flow_asset_node` with its generation_id, then `creative_transcribe_audio` with `connect_from` set to the new node (suggested by the connector, not yet tried here). Connecting the speech node directly returned the other take once, and attaching the audio by URL was blocked.
3. Check that `source.url` in the transcript contains the chosen session_id.
4. Run `clean_words.py`. If the source was another take, or the script warns, add `--snap`: phrase starts are then exact to the pauses, words inside a phrase close estimates.

## Music

With the full connector: `creative_generate_in_flow`, node_type `music`, model `eleven_music_v2_5`. Check the length setting with `creative_get_model_schema`, and ask for about 15 s more than the video. Worked for video 3 with `model_parameters` `{"duration_seconds": 100, "lyrics_type": "instrumental", "instrumental": true}` (750 credits). If it isn't available, the user makes it at elevenlabs.io under Music and saves it as `music.mp3`. Base prompt: "Voice and music" in the style file, adapted to the story.

## Sound effects

`creative_generate_in_flow`, node_type `sfx`, model `eleven_text_to_sound_v3`, generations_count 1 (50 credits each). Send them in parallel. Prompt pattern: the sound, its character, the length, and what to exclude. Add "starts immediately" to impacts, otherwise they hit late.

- `Single massive close lightning strike crack with electric explosion and rolling thunder, starts immediately, 3 seconds, cinematic, no music`
- `Deep Amazon rainforest ambience, light rain dripping on big leaves, insects and distant exotic birds, steady, 15 seconds, no music`
- Reusable: `Short soft cinematic whoosh transition, 1 second, no music` / `Deep cinematic sub bass boom impact, starts immediately, long dark tail, 3 seconds, no music` / `Slow deep human heartbeat, muffled, 4 seconds, no music`

Copy the reusable ones from an earlier video's `sfx/` folder instead of paying again.

Get all links with one `creative_get_flow_run_status` call (up to 20 session_ids). Match each link to its effect by session_id or generation_id, not by position in the list. The links expire, so download straight away.
