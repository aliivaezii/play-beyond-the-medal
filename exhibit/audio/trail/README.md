# Beyond the Medal · Trail voices

See [translated voices and licences](DUBS.md) for Persian, French, German, Spanish, Dutch, Mandarin Chinese and Turkish. The notes below cover English and Italian.

Mira and Niko are fictional museum characters. The game plays locally generated synthetic speech from MP3 files. Each historical reading uses a present-day voice. The Italian readings translate the printed words.

| Speaker | English presets | Italian presets | Speed EN / IT |
| --- | --- | --- | --- |
| Niko | `bm_fable` | 45% `im_nicola` and 55% `if_sara` | 1.025 / 1.025 |
| Mira | `bf_emma` | `if_sara` | 0.97 / 0.96 |
| Charlotte Brontë | `bf_alice` | 79% `if_sara` and 21% `bf_alice` | 1.04 / 1.00 |
| Philip Pusey | `bm_george` | 65% `im_nicola`, 15% `if_sara` and 20% `bm_george` | 0.95 / 0.93 |
| Cyrus McCormick | `am_echo` | 82% `im_nicola` and 18% `am_echo` | 0.95 / 0.96 |
| Obed Hussey | `am_michael` | 77% `im_nicola` and 23% `am_michael` | 0.98 / 0.99 |

Niko and Mira each use one British voice. The English guide recordings use eSpeak NG’s Received Pronunciation setting (`en-gb-x-rp`). Brontë and Pusey use `en-gb`. McCormick and Hussey use American English (`en-us`). The Italian edition uses Italian pronunciation throughout. See the [earlier cast notes](../README.md) for additional recordings in the album.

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

