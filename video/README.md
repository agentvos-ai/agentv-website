# AgentV 30-Second Intro Video Pipeline

Programmatic Remotion 4.x video project driven by live revalidation UI captures from `harness-enterprise`.

## Deliverables

All three compositions share the exact 30.0-second (`900` frames @ `30 fps`) timeline synchronized to `public/audio/AgentV_30s_Voiceover.wav`:

| Composition ID | Resolution | Audio | Captions | Output Path |
| :--- | :--- | :--- | :--- | :--- |
| `AgentVIntroWebsite` | `1920x1080` | Muted | Yes | `out/agentv-intro-website-1080p-muted.mp4` |
| `AgentVIntroInvestor` | `1920x1080` | Voiceover | No | `out/agentv-intro-investor-1080p-narrated.mp4` |
| `AgentVIntroLinkedIn` | `1080x1350` | Voiceover | Yes | `out/agentv-intro-linkedin-1080x1350.mp4` |

## 1. Refresh Live Revalidation Footage

From the `harness-enterprise` repo root:

```powershell
.\.venv\Scripts\python.exe enterprise/scripts/validation/capture_intro_video_footage.py
```

This boots temporary non-destructive Control Plane + Visual Console servers backed by copies of the sealed `r8b` (Wire Transfer SSD) and `r8` (Enterprise Operational Revalidation) databases, records 5 real UI sequences, trims startup loading frames, and writes `public/footage/seq01..seq05.mp4`, keyframes, and `capture-manifest.json`.

## 2. Preview in Remotion Studio

```powershell
npm run dev
```

## 3. Render Deliverables

```powershell
npm run render:all
```

### Optional Separate Ambient Track

`AgentVIntroInvestor` and `AgentVIntroLinkedIn` mix `public/audio/AgentV_30s_Ambient_Tech.wav` separately in Remotion at `ambientVolume: 0.24` (preserving its built-in dynamic build while keeping narration dominant), while `AgentV_30s_Voiceover.wav` remains untouched as the voiceover-only master.

To adjust the ambient level or disable it:

```powershell
npx remotion render src/index.ts AgentVIntroInvestor out/agentv-intro-investor-1080p-narrated.mp4 --props='{"ambientVolume":0.10}'
npx remotion render src/index.ts AgentVIntroInvestor out/agentv-intro-investor-1080p-narrated.mp4 --props='{"ambientSrc":null}'
```
