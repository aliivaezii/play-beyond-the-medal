# Beyond the Medal · Trail voices

See [translated voices and licences](DUBS.md) for Persian, French, German, Spanish, Dutch, Mandarin Chinese and Turkish. The notes below cover English and Italian.

Mira and Niko are fictional museum characters. The game plays locally generated synthetic speech from MP3 files. Each historical reading uses a present-day voice. The Italian readings translate the printed words.

| Speaker | English presets | Italian presets | Speed EN / IT |
| --- | --- | --- | --- |
| Niko | `bm_fable` | 45% `im_nicola` and 55% `if_sara` | 1.025 / 1.025 |
| Mira | `bf_emma` | `if_sara` | 0.97 / 0.96 |
| Charlotte Brontë | `bf_alice` | 84% `if_sara` and 16% `im_nicola` | 1.04 / 1.00 |
| Philip Pusey | `bm_george` | 80% `im_nicola` and 20% `if_sara` | 0.95 / 0.93 |
| Cyrus McCormick | `bm_daniel` | `im_nicola` | 0.95 / 0.96 |
| Obed Hussey | `bm_lewis` | 90% `im_nicola` and 10% `if_sara` | 0.98 / 0.99 |

The English edition uses British English throughout. Niko and Mira use eSpeak NG’s Received Pronunciation setting (`en-gb-x-rp`). The four historical readers use `en-gb`. These accents are a production choice for the London setting. The Italian edition uses only Italian presets and Italian pronunciation, with individual pronunciation guides for historical names.

## Cinema

The 2:05 film contains thirty spoken lines in seven chapters. The [timed text](../../trail-cinema-lines.js) supplies the same words to the phone captions and the narrated pages. The [language menu](../../trail-language.js) also changes the voice speed. The film uses the original cast with timing adapted to each shot. The English performance uses speed factors 0.974 for Niko, 0.96 for Mira, 0.94 for Hussey and 0.935 for Pusey. English narration introduces the paper and the field in British English. The historical quotations have present-day synthetic readers. Hussey’s statement comes from page 48 and Pusey’s assessment from page 232.

## Readings in the game and film

The [script](../../trail-film-lines.js) pairs each English extract with its Italian translation. The album holds the corresponding pages.

| Speaker | Where to check the words |
| --- | --- |
| Charlotte Brontë | Letter to her father, 7 June 1851, printed in Clement Shorter's *Charlotte Brontë and Her Circle*, p. 425. She describes the Crystal Palace. |
| Philip Pusey | *Reports by the Juries*, Class IX, 1852, p. 232, left column. Pusey assesses the two reapers. |
| Cyrus McCormick | Statement quoted by Pusey in *Reports by the Juries*, Class IX, 1852, p. 231, right column. McCormick describes his early losses. |
| Obed Hussey | *A Brief Narrative of the Invention of Reaping Machines*, 1897 reprint, p. 48. Hussey describes the weather and offers his explanation for the jam. His account is dated 1 January 1852 on p. 49. |

The film leaves a question for the audience. The pages shown do not include the workers' own accounts.

The renderer combines stock [Kokoro presets](https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md) before synthesis. No child's voice was sampled or cloned. The engine supplies all pitch and inflection. The builder balances levels across phrases and adds 45 ms of silence before each clip and 70 ms after it. The pronunciation file supplies phonemes for historical names.

