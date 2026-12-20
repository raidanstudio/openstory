# Arabic localization glossary / معجم التعريب السينمائي

Phase 1: navigation, public composer headings and selected controls; language selection is opt-in, stored locally. English remains the initial language for SSR. This is not complete Arabic support and is not ready to merge before visual and build tests. Do not translate model identifiers, API payloads, URLs, file paths, or alter user-authored scripts.

| English | العربية | Context |
| --- | --- | --- |
| Sequence | تسلسل مشاهد | A production unit containing scenes; not a TV series |
| Scene | مشهد | Dramatic unit at a place/time |
| Shot | لقطة | Continuous camera view; not مشهد |
| Frame | إطار | One frame of video |
| Still / reference still | صورة ثابتة / صورة مرجعية | Generated shot image |
| Clip | مقطع فيديو | Generated video segment |
| Storyboard | لوحة القصة المصوّرة | Shot planning |
| Animatic | نسخة متحركة أولية من لوحة القصة | Timed storyboard preview |
| Script / Screenplay | السيناريو | Not نص برمجي |
| Script breakdown | تفريغ السيناريو | Production planning |
| Cast | الشخصيات / طاقم التمثيل | Characters vs performers; context decides |
| Character | شخصية | Fictional character |
| Speaker | المتحدث | Dialogue/speaker attribution; never مكبّر الصوت here |
| Speaker (hardware) | مكبّر صوت | Only physical playback device |
| Voiceover | التعليق الصوتي | Off-screen narration/voice |
| Dialogue | الحوار | Spoken lines |
| Lip sync | مزامنة حركة الشفاه | Match speech to mouth movement |
| Location | موقع الأحداث | Not geographic user location |
| Look | إطلالة الشخصية | Wardrobe and character appearance |
| Visual style | النمط البصري | Overall aesthetic |
| Prompt | وصف التوليد | Not the screenplay |
| Motion prompt | وصف الحركة | Directions for video generation |
| Framing | تأطير اللقطة | Camera composition |
| Close-up | لقطة مقرّبة | Shot size |
| Wide shot | لقطة واسعة | Shot size |
| Establishing shot | لقطة تأسيسية | Introduces the setting |
| Cut | قطع / نسخة مونتاج | Editing action vs edited version |
| Timeline | الخط الزمني | Editing timeline; do not mirror playback chronology |
| Render | تصيير | Technical output; التوليد for AI generation |
| Score | الموسيقى التصويرية | Original music for a film |
| Asset | أصل إنتاجي | Reusable media/design asset |
| Export | تصدير | Deliver media |

## Phase 2

Localize the sequence, character and location landing pages, script blocks, scene rail, shot inspector tabs and selected prompt controls, shot specification fields and camera vocabulary display, character/location creation and export menu. Preset labels are localized only for display; selecting one still stores the original vocabulary token. A keyframe here describes a timed stage of a shot, not an animation rig keyframe. Timeline playback, full generation dialogs and remaining controls still require an audit.

## Review before merge

- Check Arabic and English at desktop/mobile widths, collapsed navigation, dialogs, and text sizes.
- Keep timeline direction and playback controls semantically chronological; audit physical left/right styles before relying on global RTL.
- Verify Arabic script editing, mixed Arabic/Latin names, subtitles and speech separately. Do not spend generation credits without approval.
- Expand the catalog to the full production editor, billing, settings, errors and accessibility labels. Review all labels against real component meaning.
