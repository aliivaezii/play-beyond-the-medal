# Beyond the Medal · Translated voices

The project team used [Piper 1.9.1](https://github.com/OHF-Voice/piper1-gpl) to produce the dialogue, album readings and film narration in seven languages. [English and Italian](README.md) use Kokoro. These are modern performances of the [historical passages](README.md#readings-in-the-game-and-film).

## Voices and source recordings

The Iranian Persian cast uses the same two voices as the first Persian edition. Amir plays Niko and Ganji reads Mira’s guide lines. Ganji opens the film with the place and year. Amir takes over for Niko’s headline. Ganji reads the date of the harvest photo. The script gives vowels, word links (ezafe), historical names and dates explicit pronunciations.

The Piper links below lead to the voice model cards. The licences listed for source recordings apply to the datasets. When two voices appear, the first reads Mira and Charlotte Brontë and the second reads the other roles.

| Language | Voice models | Source recordings and terms |
| --- | --- | --- |
| Persian | [Ganji](https://huggingface.co/rhasspy/piper-voices/blob/main/fa/fa_IR/ganji/medium/MODEL_CARD) and [Amir](https://huggingface.co/rhasspy/piper-voices/blob/main/fa/fa_IR/amir/medium/MODEL_CARD) | Datacula [Ganji](https://tts.datacula.com/) and [Amir](https://datacula.com/tts-databases) · [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| French | [SIWIS](https://huggingface.co/rhasspy/piper-voices/blob/main/fr/fr_FR/siwis/medium/MODEL_CARD) | Junichi Yamagishi, Pierre-Edouard Honnet, Philip Garner and Alexandros Lazaridis, [The SIWIS French Speech Synthesis Database](https://doi.org/10.7488/ds/1705), University of Edinburgh, 2017 · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| German | [Kerstin](https://huggingface.co/rhasspy/piper-voices/blob/main/de/de_DE/kerstin/medium/MODEL_CARD) and [Thorsten](https://huggingface.co/rhasspy/piper-voices/blob/main/de/de_DE/thorsten/high/MODEL_CARD) | [OHF Voice](https://github.com/OHF-Voice/voice-datasets) and [Thorsten Müller](https://github.com/thorstenMueller/Thorsten-Voice) · [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| Spanish | [Sharvard](https://huggingface.co/rhasspy/piper-voices/blob/main/es/es_ES/sharvard/medium/MODEL_CARD), speakers 1 and 0 | Vincent Aubanel, Maria Luisa García Lecumberri and Martin Cooke, [Sharvard_IJA](https://doi.org/10.7488/ds/75), LISTA Consortium, 2014 · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| Dutch | [Ronnie](https://huggingface.co/rhasspy/piper-voices/blob/main/nl/nl_NL/ronnie/medium/MODEL_CARD) and [Pim](https://huggingface.co/rhasspy/piper-voices/blob/main/nl/nl_NL/pim/medium/MODEL_CARD) | [OHF Voice](https://github.com/OHF-Voice/voice-datasets) · [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| Mandarin Chinese | [Chaowen 超文](https://huggingface.co/rhasspy/piper-voices/blob/main/zh/zh_CN/chaowen/medium/MODEL_CARD) | [OHF Voice](https://github.com/OHF-Voice/voice-datasets) · [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| Turkish | [DFKI](https://huggingface.co/rhasspy/piper-voices/blob/main/tr/tr_TR/dfki/medium/MODEL_CARD) | [DFKI OT Data](https://github.com/marytts/dfki-ot-data), © 2009 DFKI GmbH, via MaryTTS · [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) |

## Adaptation and reuse

We translated the script and adjusted pronunciation and pacing. Each voice keeps its own pitch. We trimmed silence, balanced volume and timed the narration to the film. The [voice index](dubs.js) connects each line to a local MP3. The game contains rendered speech and no model weights or training datasets.

The Beyond the Medal team offers its **Turkish spoken audio adaptation**, including the narration heard in the film, under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). For noncommercial reuse, credit DFKI GmbH and the Beyond the Medal team, link the licence, describe any changes and share adaptations under the same terms. This offer covers the Turkish speech only. The music, images, software and other materials retain their own terms.
