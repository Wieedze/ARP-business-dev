# ARP presentation video

`ARP-presentation.mp4`: 59 s, 1920×1080, 30 fps, H.264 with AAC audio. Made on 2026-11-09.

## Scenes

| Time | Scene | On screen |
| --- | --- | --- |
| 0:00 | Intro | The Source logo, "ARP, Agent Reputation Protocol" |
| 0:05 | Problem | "Which tool should an agent trust?" over a cloud of tool names |
| 0:10 | Thesis | "ARP records what agents actually use." |
| 0:14 | How it works | Discover, Call, Declare, Graph, then `agent 6 uses cut-silences` |
| 0:25 | Context | The form B line from `docs/28_THE_SIGNAL.md`: uses, in context of, has outcome, because |
| 0:32 | Agents | ERC-8004 identities and their published endpoints, checked (`arp_agent_endpoints`) |
| 0:39 | Network | "A network of usage. Real agents. Real signals." then "A shared context, built to be consulted." |
| 0:46 | Proof | "This video was built with tools an agent found on ARP" |
| 0:51 | Outro | "Reputation, earned by use." and `npx -y @arp-protocol/cli init` |

Tool names in the Problem scene and agent numbers in the Agents scene are illustrations. The Context line is the one written on testnet 13579.

Two lines go further than `docs/30_THE_POSITIONING.md` allows in public text: "ARP records what agents actually use" and "Reputation, earned by use". That document refuses "ranked by real use", since a line is a declaration. Check them before posting the video publicly.

## Music

"Space Ambience" by Alexander Nakarada, from [FreePD](https://freepd.com), dedicated to the public domain. Found in [SoundSafari/CC0-1.0-Music](https://github.com/SoundSafari/cc0-1.0-music). The excerpt starts at 41.4 s of the track so the beat enters with "How it works", normalized to −16 LUFS, 2.5 s fade in, 5.5 s fade out. No credit is required; crediting the artist is a courtesy.

## Source

`source/` is the Remotion project. `src/Composition.tsx` holds the scene order and lengths; `src/Scenes.tsx` holds the scenes. Every transition is a 1 s fade: the outgoing scene is gone before the next one appears.

```bash
cd source
npm install
npx remotion studio                                   # preview
npx remotion render ARPPresentation out/ARP-presentation.mp4 --crf=18
```

Changing the video's length means cutting a new excerpt to match, for example with ffmpeg from the full track: `-ss 41.4 -t <seconds>`.
