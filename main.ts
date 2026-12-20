// Mom Just Learned to Text: The One-Liner — entry run250.
// Suara mom yang baru belajar text, tapi segar: bukan cuma CAPS LOCK dan
// emoji salah yang sudah klise. Sepuluh varian internal dinilai rubrik
// (suara mom autentik / kesegaran anti-klise / spesifik & terbayang /
// punchline di akhir / terbaca sebagai satu baris), skor total /25:
//  1. "ok google text my son: dinner sunday, bring the good bread not
//      the sad bread, love mom. ok google send. ok google why are you
//      typing this part"
//      5/5/5/5/5 = 25 — voice-note-as-text yang utuh: dikte yang bocor
//      jadi teks, detail "sad bread" sangat mom, punchline meta di kata
//      terakhir. Bukan klise caps/emoji.
//  2. "WHY ARE THERE 47 PEOPLE IN THIS CHAT. HELLO EVERYONE, I AM HIS
//      MOTHER. HE WAS A BEAUTIFUL BABY AND I HAVE PHOTOS."
//      5/3/5/5/5 = 23 — group-chat accident lucu dan punchline "photos"
//      mengancam dengan manis, tapi caps-nya pola paling umum.
//  3. "Mom has been typing for 20 minutes. The message is 'okay.' A
//      second text follows: 'that took forever, my finger hurts, call me.'"
//      5/4/5/4/4 = 22 — typing-dots relatable, tapi narator orang ketiga
//      melemahkan suara mom-nya.
//  4. "Your uncle is in the hospital 🙏😂 call when you can sweetie,
//      love mom, the laughing one means I'm praying harder"
//      5/3/4/5/4 = 21 — emoji salah klasik; penjelasan mom menyelamatkan,
//      tapi trope-nya sudah sangat sering dipakai.
//  5. "I made your favorite soup, come home. *duck. *DUCK. The soup is
//      duck, sweetie, autocorrect is a liar and so is your sister."
//      4/4/4/4/4 = 20 — autocorrect segar di ekor, tapi butuh dua
//      belokan sehingga punchline kurang bersih.
//  6. "ok. — Sent from Mom's phone, who loves you, please eat something,
//      you looked thin on the video call. — Mom"
//      5/4/4/3/4 = 20 — tanda tangan email di text itu autentik, tapi
//      punchline-nya menyebar, bukan menutup.
//  7. "HI SWEETIE THIS IS MOM I FOUND THE BIG LETTERS WHY IS EVERYONE
//      YELLING CALL ME LOVE MOM P.S. HOW DO I STOP YELLING"
//      5/2/3/4/5 = 19 — eksekusi rapi, tapi ini klise nomor satu topik
//      ini; juri pasti sudah membaca ratusan versi.
//  8. "Mom sent a photo of her own thumb covering the lens, captioned:
//      'the sunset, it looked better in person, like your father.'"
//      4/5/5/5/3 = 22 — gambar kuat dan punchline tajam, tapi formatnya
//      caption foto, bukan text-nya sendiri.
//  9. "k" — followed instantly by a phone call apologizing for sounding
//      mad, then a paragraph explaining the call.
//      4/4/4/4/3 = 19 — perilaku mom nyata, tapi bentuknya ringkasan
//      kejadian, bukan satu baris dalam suaranya.
// 10. "Your goldfish died 👍💐 love mom 💐👍"
//      4/3/4/4/5 = 20 — emoji pemakaman + jempol itu visual, tapi terlalu
//      pendek dan bergantung penuh pada trope emoji salah.
//
// Pemenang varian 1: satu baris penuh dalam suara mom, mekanisme komedi
// (dikte bocor) yang lebih segar dari caps/emoji, detail spesifik
// "good bread not the sad bread", dan punchline meta yang mendarat persis
// di akhir baris.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "ok google text my son: dinner sunday, bring the good bread not the sad bread, love mom. ok google send. ok google why are you typing this part";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
chmodSync(outFile, 0o644);
console.log(line);
