import { mkdirSync, writeFileSync } from "node:fs";

// Cerita Pendek Terbaik untuk Animasi AI — entry for
// u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6.
// The program writes one short story (Bahasa Indonesia, <= 1000 characters)
// to /output/entry.txt, exactly as the competition's gate expects.

const paragraphs: string[] = [
  "Setiap senja, Pak Rami memanjat 99 anak tangga menara lentera di ujung dermaga. Semua lampu kota menyala sendiri; hanya lenteranya yang menuntut korek api dan tangan manusia.",
  "Di tangga ketujuh, Nara, gadis penjual ikan asin berumur sembilan tahun, menunggunya dengan segelas teh. \"Kelak aku yang naik,\" katanya. Pak Rami tertawa. \"Tanganmu masih gemetar memegang gelas.\"",
  "Malam badai itu, listrik kota padam. Kapal-kapal membunyikan klakson di laut gelap, kehilangan arah. Pak Rami memanjat lebih lambat dari biasanya, dan di tangga terakhir korek apinya jatuh ke laut.",
  "Lalu terdengar langkah kecil menaiki tangga. Nara datang membawa lilin ulang tahunnya, menyala di dalam stoples kaca. Tangannya tidak gemetar.",
  "Lentera tua itu menyala. Satu per satu, kapal-kapal menjawab dengan lampu mereka, dan laut yang gelap berubah menjadi kota kedua yang terapung.",
  "Keesokan senjanya, Pak Rami menunggu di tangga ketujuh\u2014membawa dua gelas teh.",
];

const story = paragraphs.join("\n\n") + "\n";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", story, "utf8");
process.stdout.write(story);
