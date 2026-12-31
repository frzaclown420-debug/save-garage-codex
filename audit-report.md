# Image and content audit

## Scope

`SaveGarage-Codex-v1.4.zip` and a full original Codex source archive were not present in the checkout. The available `Codex-GitHub-Pages.zip` is a prior GitHub Pages export (78 top-level entries, with five nested save ZIPs); it contains the prior website and local image set, not the original Discord message export/attachments. It is preserved unchanged (SHA-256: `9a7d50824ffd992aec0fcf850902c18da4ac22c037e23288d821aeba5cb0bc82`). The supplied `Codex-Patch-under-25MB.zip` was used for the remaining updates. It adds 16 prepared preview images and one GTA 6 generic save-cover fallback. The Mandy archive is absent from both the patch and existing download files, so Mandy remains review-only with no download link. The two patch save archives whose filenames end in `2` hash-identically to their existing downloads and were not duplicated.

The prior Page export contains 61 WebP gallery images and two PNG save-bundle icons. The updated catalog has 78 WebP media assets (including the generic cover) and 82 cards. Existing article image links and the patch manifest are treated as association evidence; no nearby file was guessed onto a different card. Patch screenshots were merged into the existing Cal & Andy and Modded Alien cards; new cards were added for Chrome Heart, Skeleton, N.O.O.S.E., Mandy, and the nine vehicle entries. Generic cover art is labeled as such and is not represented as a gameplay screenshot. The original images remain in their galleries and use the full-resolution multi-image viewer.

Official code validation used `NotHGM/save-garage` at revision `4113549e9ddccd00e7b3485b0cc9c280ce18aa3a`: SGV2 via `engine/vehicleshare.py`, SG2 via `engine/outfitshare.py`. Decoder-valid does not mean tested in-game. Story save binaries are not share-code formats and are not decoder-validated.

## Summary

- Cards audited: 82 (vehicles, outfits, story saves).
- Image references: 78 distinct WebP paths; broken local image/download references: 0.
- Decoder-valid codes: 12 SGV2 vehicle, 3 SG2 outfit; rejected: 0.
- Officially valid vehicle JSON exports: 5.
- No code was fabricated or reconstructed from a screenshot during this pass.
- Live Pages/CDN checks are blocked in this environment: `frzaclown420-debug.github.io` fails DNS resolution. Although the GitHub repository API lists the referenced media/files, HTTP 200 responses from the deployed site could not be verified.

## Update pack reconciliation

- Added three new downloadable saves: Chrome Heart, Modded Skeleton, and N.O.O.S.E. Outfit — Chapter 3. The RAR contents and save compatibility remain unverified.
- Added four save cards total, including Mandy as review-only with no archive or fabricated download link. The generic GTA 6 fallback is used for all six saves without a genuine matching preview; it is visibly identified as generic cover art.
- Added nine vehicle cards: Coquette 64 Air Ride, Intruder VIP, Sandking Roadtruck v1.0, Big Gun Caracara 4x4, Tow Truck Marshal, Greta, Tipper Truck, Stanced Coquette, and Silver Spritz. Screenshot-derived codes remain unvalidated; incomplete or retracted code is not published as downloadable content. Silver Spritz remains review-only because no matching vehicle preview was supplied.
- The Cal & Andy and Modded Alien patch archives have identical SHA-256 hashes to their existing downloads. Their patch previews were added to the existing cards without duplicate archive links.

## Prior page export per-entry findings (69 cards)

| # | Entry | Type / current state | Assigned image(s) | Download | Original source | Code validation | Unresolved issues |
|---:|---|---|---|---|---|---|---|
| 1 | 80 Impaler CH9 14B | vehicle / Download included | — | files/80-Impaler-CH9-14B.sgvehicle.json (official vehicle JSON valid, 1 vehicle) | — | — | No matching image found in supplied files. |
| 2 | Cavalcade XL | vehicle / Download included | — | files/Cavalcade-XL.sgvehicle.json (official vehicle JSON valid, 1 vehicle) | — | — | No matching image found in supplied files. |
| 3 | Gauntlet Hellfire | vehicle / Download included | — | files/Gauntlet-Hellfire.sgvehicle.json (official vehicle JSON valid, 1 vehicle) | — | — | No matching image found in supplied files. |
| 4 | Rebla GTS HC5 40Z | vehicle / Download included | — | files/Rebla-GTS-HC5-40Z.sgvehicle.json (official vehicle JSON valid, 1 vehicle) | — | — | No matching image found in supplied files. |
| 5 | V STR SAV GAR | vehicle / Download included | — | files/V-STR-SAV-GAR.sgvehicle_1.json (official vehicle JSON valid, 1 vehicle) | — | — | No matching image found in supplied files. |
| 6 | Clean Chapter 2 start — What's in the Bag | save / Download included | — | files/Chapter-2-whats-in-the-bag.zip (file present; game compatibility not validated) | https://discord.com/channels/1577318281344323727/1584655543275098265/1585200440570814464 | — | No matching image found in supplied files.; Download retained; provide a matching original screenshot/attachment.; Source link available; matching screenshot/attachment not in supplied archive. |
| 7 | Mr. Mangrove — 100% $2B | save / Download included | — | files/Mr-Mangrove-100pct-SARC0014 (file present; game compatibility not validated) | https://discord.com/channels/1577318281344323727/1583489767864008744 | — | No matching image found in supplied files.; Download retained; provide a matching original screenshot/attachment.; Source link available; matching screenshot/attachment not in supplied archive. |
| 8 | Normal Alien — 100% $2B | save / Download included | — | files/Alien-100pct-SARC0016 (file present; game compatibility not validated) | https://discord.com/channels/1577318281344323727/1583489767864008744 | — | No matching image found in supplied files.; Download retained; provide a matching original screenshot/attachment.; Source link available; matching screenshot/attachment not in supplied archive. |
| 9 | Demon Lord & Demon Girl — $1B | save / Download included | — | files/Demon-Lord-Demon-Girl-SARC0013 (file present; game compatibility not validated) | https://discord.com/channels/1577318281344323727/1582110160548139161 | — | No matching image found in supplied files.; Download retained; provide a matching original screenshot/attachment.; Source link available; matching screenshot/attachment not in supplied archive. |
| 10 | Mysteriouso | vehicle / Reference only | media/9-0.webp (present) | — | https://whipsandfits.com/b/mysteriouso-c64895 | — | Reference-only; no compatible code or download. |
| 11 | Divorce Settlement | vehicle / Reference only | media/10-0.webp (present) | — | https://whipsandfits.com/b/divorce-settlement-329d54 | — | Reference-only; no compatible code or download. |
| 12 | Sultan of Slide | vehicle / Reference only | media/11-0.webp (present) | — | https://whipsandfits.com/b/sultan-of-slide-f09585 | — | Reference-only; no compatible code or download. |
| 13 | Ultraviolent | vehicle / Reference only | media/12-0.webp (present) | — | https://whipsandfits.com/b/ultraviolent-32fad2 | — | Reference-only; no compatible code or download. |
| 14 | Field Withdrawal | vehicle / Reference only | media/13-0.webp (present) | — | https://whipsandfits.com/b/field-withdrawal-683b4e | — | Reference-only; no compatible code or download. |
| 15 | Business Baddie | outfit / Reference only | media/14-0.webp (present) | — | https://whipsandfits.com/b/tucci-black-blazer-shorts-986227 | — | Reference-only; no compatible code or download.; No import code/file. |
| 16 | Vape Shop Manager | outfit / Reference only | media/15-0.webp (present) | — | https://whipsandfits.com/b/vape-shop-manager-72113f | — | Reference-only; no compatible code or download.; No import code/file. |
| 17 | Twin Tigers | outfit / Reference only | media/16-0.webp (present) | — | https://whipsandfits.com/b/twin-tigers-e6a185 | — | Reference-only; no compatible code or download.; No import code/file. |
| 18 | Andrew Node's Thrax | vehicle / Reference only | media/17-0.webp (present) | — | https://viceandseek.com/inspiration/look-jq2rvx5 | — | Reference-only; no compatible code or download. |
| 19 | Dragon Gate Furia | vehicle / Reference only | media/18-0.webp (present) | — | https://viceandseek.com/inspiration/look-bj4d6t4 | — | Reference-only; no compatible code or download. |
| 20 | Drifter Elegy | vehicle / Reference only | media/19-0.webp (present) | — | https://viceandseek.com/inspiration/look-becrwrf | — | Reference-only; no compatible code or download. |
| 21 | Modern Street | outfit / Reference only | media/20-0.webp (present) | — | https://viceandseek.com/inspiration/look-cyk6jvb | — | Reference-only; no compatible code or download.; No import code/file. |
| 22 | Vice City Retro | outfit / Reference only | media/21-0.webp (present) | — | https://viceandseek.com/inspiration/look-t82fn4t | — | Reference-only; no compatible code or download.; No import code/file. |
| 23 | Mr Leonida | outfit / Reference only | media/22-0.webp (present) | — | https://viceandseek.com/inspiration/look-h7eap6z | — | Reference-only; no compatible code or download.; No import code/file. |
| 24 | Little Friend | outfit / Reference only | media/23-0.webp (present) | — | https://viceandseek.com/inspiration/look-gb6rg9d | — | Reference-only; no compatible code or download.; No import code/file. |
| 25 | Sauvage | outfit / Reference only | media/24-0.webp (present) | — | https://viceandseek.com/inspiration/look-6ayq6ha | — | Reference-only; no compatible code or download.; No import code/file. |
| 26 | Vice Lady | outfit / Reference only | media/25-0.webp (present) | — | https://viceandseek.com/inspiration/look-3ddy98z | — | Reference-only; no compatible code or download.; No import code/file. |
| 27 | Your Choice | outfit / Reference only | media/26-0.webp (present) | — | https://viceandseek.com/inspiration/look-nvwrssf | — | Reference-only; no compatible code or download.; No import code/file. |
| 28 | Pink Sunday | outfit / Reference only | media/27-0.webp (present) | — | https://viceandseek.com/inspiration/look-2v5hrej | — | Reference-only; no compatible code or download.; No import code/file. |
| 29 | Beach day grunge | outfit / Reference only | media/28-0.webp (present) | — | https://viceandseek.com/inspiration/look-y8rhz79 | — | Reference-only; no compatible code or download.; No import code/file. |
| 30 | Sea Sparrow | vehicle / Reference only | media/29-0.webp (present) | — | https://viceandseek.com/inspiration/look-shdddyc | — | Reference-only; no compatible code or download. |
| 31 | Bloodbath Phoenix | vehicle / Reference only | media/30-0.webp (present) | — | https://viceandseek.com/inspiration/look-whxze3g | — | Reference-only; no compatible code or download. |
| 32 | Brown & Green | outfit / Reference only | media/31-0.webp (present) | — | https://viceandseek.com/inspiration/look-sqfdwee | — | Reference-only; no compatible code or download.; No import code/file. |
| 33 | Spider hat | outfit / Reference only | media/32-0.webp (present) | — | https://viceandseek.com/inspiration/look-hmwqpum | — | Reference-only; no compatible code or download.; No import code/file. |
| 34 | TIMBS FIT | outfit / Reference only | media/33-0.webp (present) | — | https://viceandseek.com/inspiration/look-rmn5qfu | — | Reference-only; no compatible code or download.; No import code/file. |
| 35 | Zorrusso | vehicle / Reference only | media/34-0.webp (present) | — | https://viceandseek.com/inspiration/look-mvpspwa | — | Reference-only; no compatible code or download. |
| 36 | Sentinel '85 | vehicle / Reference only | media/35-0.webp (present) | — | https://viceandseek.com/inspiration/look-np8svt8 | — | Reference-only; no compatible code or download. |
| 37 | Tempesta | vehicle / Reference only | media/36-0.webp (present) | — | https://viceandseek.com/inspiration/look-r6vprjx | — | Reference-only; no compatible code or download. |
| 38 | DeVanity '59 | vehicle / Reference only | media/37-0.webp (present) | — | https://viceandseek.com/inspiration/look-wfqsx2d | — | Reference-only; no compatible code or download. |
| 39 | Vamos '74 | vehicle / Reference only | media/38-0.webp (present) | — | https://viceandseek.com/inspiration/look-9cnxbyy | — | Reference-only; no compatible code or download. |
| 40 | Revenant Gauntlet | vehicle / Reference only | media/39-0.webp (present) | — | https://viceandseek.com/inspiration/revenant-gauntlet-ozykor | — | Reference-only; no compatible code or download. |
| 41 | Jason outfit — may not work | outfit / Code unvalidated | media/40-0.webp (present) | — | https://discord.com/channels/1577318281344323727/1580115286193868940 | SG2 decoder valid (jason); in-game test not performed | No missing image/file path detected; only the decoder result is not proof of in-game behavior. |
| 42 | Bison 1800 — lifted off-road truck | vehicle / Code unvalidated | media/41-0.webp (present); media/41-1.webp (present); media/41-2.webp (present) | — | https://discord.com/channels/1577318281344323727/1586313453784670269/1588064529181573222 | SGV2 decoder valid (Bison 1800); in-game test not performed | No missing image/file path detected; only the decoder result is not proof of in-game behavior. |
| 43 | Jason — black turtleneck | outfit / Code unvalidated | media/42-0.webp (present) | — | https://discord.com/channels/1577318281344323727/1580115286193868940 | SG2 decoder valid (jason); in-game test not performed | No missing image/file path detected; only the decoder result is not proof of in-game behavior. |
| 44 | Pink lowered flatbed truck | vehicle / Code unvalidated | media/43-0.webp (present) | — | — | SGV2 decoder valid (Tipper); in-game test not performed | Source message URL absent from card. |
| 45 | Lucia — shorts | outfit / Code unvalidated | media/44-0.webp (present) | — | https://discord.com/channels/1577318281344323727/1580115286193868940 | SG2 decoder valid (lucia); in-game test not performed | No missing image/file path detected; only the decoder result is not proof of in-game behavior. |
| 46 | Purple-neon lifted pickup — Fumzy | vehicle / Code unvalidated | media/45-0.webp (present) | — | https://discord.com/channels/1577318281344323727/1586313453784670269/1587867624904335392 | SGV2 decoder valid (Caracara 4x4); in-game test not performed | No missing image/file path detected; only the decoder result is not proof of in-game behavior. |
| 47 | Track-Spec Cypher | vehicle / Code unvalidated | media/46-0.webp (present) | — | — | SGV2 decoder valid (Cypher); in-game test not performed | Source message URL absent from card. |
| 48 | Dubsta — dark widebody trail 4x4 | vehicle / Code unvalidated | media/47-0.webp (present) | — | https://discord.com/channels/1577318281344323727/1586313453784670269/1586552265857302621 | SGV2 decoder valid (Contender); in-game test not performed | Title/code model mismatch: decoder identifies Contender. |
| 49 | Caracara — red lifted pickup with green whips | vehicle / Code unvalidated | media/48-0.webp (present) | — | https://discord.com/channels/1577318281344323727/1586313453784670269/1586552265857302621 | SGV2 decoder valid (Caracara 4x4); in-game test not performed | No missing image/file path detected; only the decoder result is not proof of in-game behavior. |
| 50 | Bison — slammed black dually | vehicle / Code unvalidated | media/49-0.webp (present) | — | https://discord.com/channels/1577318281344323727/1586313453784670269/1586552265857302621 | SGV2 decoder valid (Bison 3800); in-game test not performed | No missing image/file path detected; only the decoder result is not proof of in-game behavior. |
| 51 | Sandking XT — yellow lifted dually | vehicle / Code unvalidated | media/50-0.webp (present) | — | https://discord.com/channels/1577318281344323727/1586313453784670269/1586552265857302621 | SGV2 decoder valid (Sandking XT); in-game test not performed | No missing image/file path detected; only the decoder result is not proof of in-game behavior. |
| 52 | Montagne XL — lifted monster 4x4 | vehicle / Code unvalidated | media/51-0.webp (present) | — | https://discord.com/channels/1577318281344323727/1586313453784670269/1586550752976052285 | SGV2 decoder valid (Montagne XL); in-game test not performed | No missing image/file path detected; only the decoder result is not proof of in-game behavior. |
| 53 | V1 Caracara — red lifted pickup | vehicle / Code unvalidated | media/52-0.webp (present) | — | https://discord.com/channels/1577318281344323727/1586313453784670269/1586374814401298455 | SGV2 decoder valid (Caracara 4x4); in-game test not performed | No missing image/file path detected; only the decoder result is not proof of in-game behavior. |
| 54 | V1 Contender — white lifted trail pickup | vehicle / Code unvalidated | media/53-0.webp (present) | — | https://discord.com/channels/1577318281344323727/1586313453784670269/1586313646022336522 | SGV2 decoder valid (Contender); in-game test not performed | No missing image/file path detected; only the decoder result is not proof of in-game behavior. |
| 55 | Tan extreme rock crawler — model unconfirmed | vehicle / Code unvalidated | media/54-0.webp (present) | — | https://discord.com/channels/1577318281344323727/1586313453784670269/1586313510403440690 | SGV2 decoder valid ('95 Hellion); in-game test not performed | No missing image/file path detected; only the decoder result is not proof of in-game behavior. |
| 56 | Kodak Black & Roxy — 100% story | save / Download included | media/55-0.webp (present) | files/Modded Kodak Black und Roxy Save by Saliival.zip (file present; game compatibility not validated) | — | — | Screenshot is in the existing card but message URL is not included. |
| 57 | Cal & Andy — 100% | save / Download included | media/56-0.webp, media/cal-andy-1.webp (present) | files/Modded Cal und Andy by Saliival.zip (file present; game compatibility not validated) | — | — | Source message URL is not included. |
| 58 | Red Hulk & Vicky — 100% | save / Download included | media/57-0.webp (present) | files/Red Hulk und Vicky by Saliival.zip (file present; game compatibility not validated) | — | — | Screenshot is in the existing card but message URL is not included. |
| 59 | Modded Alien — Jason & Lucia | save / Download included | media/58-0.webp, media/alien-1.webp (present) | files/Modded Alien by Saliival.zip (file present; game compatibility not validated) | — | — | Source message URL is not included. |
| 60 | Saliival’s Modded Save — completed story | save / Download included | — | files/sdimg_SAVEDATASARC0002 (1) (file present; game compatibility not validated) | — | — | No matching image found in supplied files.; Download retained; provide a matching original screenshot/attachment. |
| 61 | Advan rusted street sedan | vehicle / Preview only • code unavailable | media/60-0.webp (present) | — | — | — | Reference-only; no compatible code or download. |
| 62 | Zurrusso off-road | vehicle / Preview only • code unavailable | media/61-0.webp (present) | — | — | — | Reference-only; no compatible code or download. |
| 63 | Yann’s black lowered sedan | vehicle / Preview only • code unavailable | media/62-0.webp (present) | — | — | — | Reference-only; no compatible code or download. |
| 64 | '32 Golfer — blue flame hot rod | vehicle / Preview only • code unavailable | media/63-0.webp (present) | — | — | — | Reference-only; no compatible code or download. |
| 65 | White Body — Lucia | outfit / Preview only • code unavailable | media/64-0.webp (present) | — | — | — | Reference-only; no compatible code or download.; No import code/file. |
| 66 | Black Satin — Lucia | outfit / Preview only • code unavailable | media/65-0.webp (present) | — | — | — | Reference-only; no compatible code or download.; No import code/file. |
| 67 | White Minirock — Lucia | outfit / Preview only • code unavailable | media/66-0.webp (present) | — | — | — | Reference-only; no compatible code or download.; No import code/file. |
| 68 | Jason Bodybuilder — body preset | outfit / Preview only • code unavailable | media/67-0.webp (present) | — | — | — | Reference-only; no compatible code or download.; No import code/file. |
| 69 | Jason Muskel Body — muscular preset | outfit / Preview only • code unavailable | media/68-0.webp (present) | — | — | — | Reference-only; no compatible code or download.; No import code/file. |

## Images still needed

The fallback covers below are generic art, not matching gameplay/build screenshots. No matching screenshot is present for these cards:

- Vehicles: 80 Impaler CH9 14B, Cavalcade XL, Gauntlet Hellfire, Rebla GTS HC5 40Z, and V-STR SAV GAR. Please provide the original vehicle screenshots and their source-message/attachment context for each build.
- Story saves: Clean Chapter 2 start — What’s in the Bag (linked message `1585200440570814464`), Mr. Mangrove — 100% and Normal Alien — 100% (linked channel `1583489767864008744`; exact post/attachment IDs needed), Demon Lord & Demon Girl (linked channel `1582110160548139161`; exact post/attachment ID needed), and Saliival’s Modded Save — completed story (no message URL in the card). Please provide each original save preview screenshot or Discord attachment, ideally with the matching post link.
- Mandy remains held for review: provide its omitted save archive and any matching preview/completion information before publishing a download.
- Silver Spritz has no matching vehicle preview; its SGV1 text remains unvalidated and is not downloadable.
- The four Saliival story cards that already have matching images are not missing image files: Kodak Black & Roxy (`media/55-0.webp`), Cal & Andy (`media/56-0.webp`), Red Hulk & Vicky (`media/57-0.webp`), Modded Alien (`media/58-0.webp`). Their source message IDs were not included with those card records; supply the original posts if provenance needs exact message-level links.

For the two `.zip` save bundles that contain `sce_sys/icon0.png`, the embedded image is generic GTA promotional splash art, not a save screenshot. It is deliberately excluded. No screenshot panels were split; all available screenshots remain whole and uncropped.
