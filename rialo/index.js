// Menu interaktif: pilih salah satu dari 3 logo ASCII dan tampilkan di terminal.
// Warna hijau matrix + center otomatis.

import fs from "fs";
import readline from "readline";
import chalk from "chalk";

// ====== KONFIGURASI CEPAT (bisa ganti via ENV) ======
const FILES = {
  "1": "./ascii/rialo1.txt",
  "2": "./ascii/rialo2.txt",
  "3": "./ascii/rialo3.txt",
};

const COLOR_HEX = process.env.COLOR_HEX || "#00ff55"; // warna teks
const CENTER = (process.env.CENTER || "1") !== "0";   // CENTER=0 untuk matikan center
const PAD_TOP = Number(process.env.PAD_TOP || 1);
const PAD_BOT = Number(process.env.PAD_BOT || 1);
// =====================================================

const GREEN = (s) => chalk.hex(COLOR_HEX)(s);
const stripAnsi = (s) => s.replace(/\x1b\[[0-9;]*m/g, "");
const centerLine = (line) => {
  if (!CENTER) return GREEN(line);
  const width = process.stdout.columns || 80;
  const len = stripAnsi(line).length;
  const pad = Math.max(0, Math.floor((width - len) / 2));
  return " ".repeat(pad) + GREEN(line);
};

function clear() {
  process.stdout.write("\x1b[2J\x1b[H");
}

function loadBanner(path) {
  try {
    return fs.readFileSync(path, "utf8").replace(/\r\n/g, "\n").trimEnd();
  } catch (e) {
    return `File tidak ditemukan: ${path}\n\nPastikan kamu sudah membuat file ASCII sesuai struktur folder.`;
  }
}

function renderBanner(text) {
  clear();
  console.log("\n".repeat(PAD_TOP));
  for (const line of text.split("\n")) {
    console.log(centerLine(line));
  }
  console.log("\n".repeat(PAD_BOT));
}

function showMenu() {
  clear();
  console.log("");
  console.log(centerLine(chalk.bold("Pilih Logo Rialo")));
  console.log(centerLine("1) Logo Rialo 1"));
  console.log(centerLine("2) Logo Rialo 2"));
  console.log(centerLine("3) Logo Rialo 3"));
  console.log(centerLine("q) Keluar"));
  console.log("");
}

async function main() {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

  const ask = (q) => new Promise((res) => rl.question(q, res));

  while (true) {
    showMenu();
    const ans = (await ask(GREEN("> Pilih [1/2/3/q]: "))).trim().toLowerCase();

    if (ans === "q") break;
    if (!["1", "2", "3"].includes(ans)) continue;

    const banner = loadBanner(FILES[ans]);
    renderBanner(banner);

    const back = (await ask(GREEN("> Tekan [Enter] untuk kembali ke menu, atau [q] untuk keluar: "))).trim().toLowerCase();
    if (back === "q") break;
  }

  rl.close();
  clear();
  console.log(centerLine(chalk.bold("Sampai jumpa 👋")));
}

main();
