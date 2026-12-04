/**
 * SETUP OTOMATIS SPREADSHEET UJIAN ONLINE 2.0
 * ==================================================
 *
 * Cara pakai:
 * 1. Buka spreadsheet Anda:
 *    https://docs.google.com/spreadsheets/d/1iYpk3zHnkkuB9zAyrkY6RaiJuXk0cNGRkEYZLfA1HIs/edit
 * 2. Menu: Extensions → Apps Script (atau Ekstensi → Apps Script)
 * 3. Hapus semua kode default di editor, paste SELURUH kode file ini.
 * 4. Klik tombol Save (ikon disket) — beri nama project "Setup Ujian".
 * 5. Pilih fungsi "setupSample" di dropdown di atas, lalu klik Run (▶).
 * 6. Saat diminta authorization:
 *      - Klik "Review permissions"
 *      - Pilih akun Google Anda
 *      - Klik "Advanced" → "Go to Setup Ujian (unsafe)"
 *      - Klik "Allow"
 * 7. Tunggu sampai muncul log "SETUP SELESAI" di bagian Execution log.
 * 8. (Opsional) Untuk copy data lengkap dari spreadsheet asli sekolah,
 *    jalankan fungsi "setupFromOriginal" sebagai gantinya.
 *
 * Setelah selesai:
 * - Buka ujian-online-app.html di editor teks
 * - Cari window.DEMO_MODE = true (bagian bawah)
 * - Ganti menjadi window.DEMO_MODE = false
 * - Aplikasi otomatis membaca dari spreadsheet Anda.
 */

var SPREADSHEET_ID = "1iYpk3zHnkkuB9zAyrkY6RaiJuXk0cNGRkEYZLfA1HIs";

// === DATA SAMPLE SISWA (11 siswa) ===
var SAMPLE_SISWA = [
  ["KELAS","NAMA","LEVEL","Password","Blokir","Agama Siswa","Bahasa Indonesia","Pendidikan Agama","IPA","PJOK","KKA","Informatika","Matematika","IPS","Pendidikan Pancasila","Bahasa Inggris","Pendidikan Anti Korupsi","Seni Budaya/Prakarya","Bahasa lampung"],
  ["71","Ahmad Zaki Pratama","10","01012010","","Islam",0,0,0,0,0,0,0,0,0,0,0,0,0],
  ["71","Siti Aminah Ramadhani","9","02022010","","Islam",0,0,0,0,0,0,0,0,0,0,0,0,0],
  ["71","Budi Santoso Wijaya","8","03032010","","Islam",0,0,0,0,0,0,0,0,0,0,0,0,0],
  ["72","Maria Goretti Putri","7","04042010","","Kristen",0,0,0,0,0,0,0,0,0,0,0,0,0],
  ["72","Putra Aditya Pratama","7","05052010","","Islam",0,0,0,0,0,0,0,0,0,0,0,0,0],
  ["81","Dewi Lestari Anggraini","7","06062010","","Hindu",0,0,0,0,0,0,0,0,0,0,0,0,0],
  ["81","Rangga Pratama Yusuf","7","07072010","","Islam",0,0,0,0,0,0,0,0,0,0,0,0,0],
  ["91","Ni Made Ayu Saraswati","7","08082010","","Hindu",0,0,0,0,0,0,0,0,0,0,0,0,0],
  ["91","Yohanes Kristoforus","7","09092010","","Kristen",0,0,0,0,0,0,0,0,0,0,0,0,0],
  ["84","Aisha Putri Maharani","7","10102010","","Islam",0,0,0,0,0,0,0,0,0,0,0,0,0],
  ["85","Bayu Setiawan Nugroho","7","11112010","","Islam",0,0,0,0,0,0,0,0,0,0,0,0,0]
];

// === DATA SAMPLE GURU (10 guru) ===
// Format: NAMA, MATA PELAJARAN, lalu kolom Kelas yang diampu (multi-kelas per guru).
// Password default guru (lihat KONFIGURASI_PORTAL di panel-guru.html): "123456"
var SAMPLE_GURU = [
  ["NAMA","MATA PELAJARAN","Kelas","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","",""],
  ["Ahmad Zaki, S.Pd.","Bahasa Indonesia","71","72","73","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","",""],
  ["Siti Aminah, S.Pd.","Matematika","71","72","81","82","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","",""],
  ["Budi Santoso, M.Pd.","Pendidikan Pancasila","71","72","73","74","81","82","84","85","91","92","","","","","","","","","","","","","","","","","","","","","","","","","",""],
  ["Maria Goretti, S.Pd.","IPA","71","72","73","74","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","",""],
  ["Putra Aditya, S.Ag","Pendidikan Agama","71","72","73","74","75","76","77","78","","","","","","","","","","","","","","","","","","","","","","","","","","","",""],
  ["Dewi Lestari, S.Pd.","Bahasa Inggris","71","72","81","82","84","85","91","92","","","","","","","","","","","","","","","","","","","","","","","","","","","",""],
  ["Rangga Pratama, S.Kom","Informatika","81","82","84","85","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","",""],
  ["Ni Made Ayu, S.Pd.","Seni Budaya/Prakarya","71","72","81","82","91","92","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","",""],
  ["Yohanes Kristoforus, S.Pd.","PJOK","84","85","91","92","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","",""],
  ["Aisha Putri, S.Pd.","IPS","71","72","81","82","84","85","91","92","","","","","","","","","","","","","","","","","","","","","","","","","","","",""]
];

// === DEFINISI 5 MAPEL CONTOH ===
// Setiap mapel punya sheet sendiri dengan format: 4 baris konfigurasi + tabel soal.
var SAMPLE_SUBJECTS = [
  {
    sheetName: "SOAL-B-INDO",
    mapel: "Bahasa Indonesia",
    kode: "INDO7",
    kelas: "7",
    soal: [
      ["1","Paragraf deskripsi bertujuan untuk ....","Menggambarkan objek secara mendetail sehingga pembaca seolah melihatnya","Menjelaskan langkah-langkah pembuatan barang","Menyampaikan fakta berita","Menceritakan urutan peristiwa rekaan","",""],
      ["2","Pengindraan dominan pada paragraf 'Pantai dengan pasir putih dan ombak jernih' adalah ....","Penglihatan dan pendengaran","Penciuman","Perabaan","Pengecapan","",""],
      ["3","Kalimat yang menggunakan majas personifikasi adalah ....","Angin sore berbisik lirih menyapa dedaunan","Angin bertiup kencang","Pohon tumbang","Hujan turun deras","",""],
      ["4","Sinonim kata 'indah' adalah ....","Cantik","Buruk","Jelek","Kotor","",""],
      ["5","Antonim kata 'pagi' adalah ....","Sore","Siang","Malam","Dini hari","",""]
    ]
  },
  {
    sheetName: "SOAL-MTK",
    mapel: "Matematika",
    kode: "MTK7",
    kelas: "7",
    soal: [
      ["1","Hasil dari 7 + 8 adalah ....","15","14","16","13","",""],
      ["2","Hasil dari 12 x 5 adalah ....","60","50","55","65","",""],
      ["3","Bilangan prima antara 1 dan 10 adalah ....","2, 3, 5, 7","1, 3, 5, 7","2, 4, 6, 8","1, 2, 3, 5","",""],
      ["4","Hasil dari 81 : 9 adalah ....","9","8","7","10","",""],
      ["5","Keliling persegi dengan sisi 6 cm adalah ....","24 cm","12 cm","36 cm","18 cm","",""]
    ]
  },
  {
    sheetName: "SOAL-PP",
    mapel: "Pendidikan Pancasila",
    kode: "PP7",
    kelas: "7",
    soal: [
      ["1","Pancasila terdiri dari .... sila","5","4","3","6","",""],
      ["2","Sila pertama Pancasila berbunyi ....","Ketuhanan Yang Maha Esa","Kemanusiaan yang adil dan beradab","Persatuan Indonesia","Kerakyatan yang dipimpin oleh hikmat","",""],
      ["3","Lambang sila ketiga adalah ....","Pohon beringin","Bintang","Rantai","Kepala banteng","",""],
      ["4","Semboyan Bhinneka Tunggal Ika berasal dari bahasa ....","Kawi","Sansekerta","Melayu","Jawa","",""],
      ["5","Bhinneka Tunggal Ika artinya ....","Berbeda-beda tetapi tetap satu","Bersatu kita teguh","Berjuang sampai akhir","Hidup serasi","",""]
    ]
  },
  {
    sheetName: "SOAL-IPA",
    mapel: "IPA",
    kode: "IPA7",
    kelas: "7",
    soal: [
      ["1","Tata surya kita terdiri dari .... planet","8","7","9","10","",""],
      ["2","Planet terdekat dengan matahari adalah ....","Merkurius","Venus","Bumi","Mars","",""],
      ["3","Gas yang dihasilkan tumbuhan saat fotosintesis adalah ....","Oksigen","Karbon dioksida","Nitrogen","Hidrogen","",""],
      ["4","Air mendidih pada suhu .... °C","100","50","75","120","",""],
      ["5","Satuan internasional untuk massa adalah ....","Kilogram","Meter","Sekon","Kelvin","",""]
    ]
  },
  {
    sheetName: "SOAL-AGAMA",
    mapel: "Pendidikan Agama",
    kode: "AGAMA7",
    kelas: "7",
    soal: [
      ["1","Kitab suci umat Islam adalah ....","Al-Quran","Injil","Taurat","Zabur","",""],
      ["2","Jumlah rukun Islam ada ....","5","4","6","3","",""],
      ["3","Sholat wajib dalam sehari semalam ada .... waktu","5","3","4","6","",""],
      ["4","Berpuasa pada bulan ....","Ramadhan","Syawal","Muharram","Rajab","",""],
      ["5","Nabi terakhir dalam Islam adalah ....","Muhammad SAW","Isa AS","Musa AS","Ibrahim AS","",""]
    ]
  }
];

// === FUNGSI UTAMA: SETUP DENGAN DATA SAMPLE ===
function setupSample() {
  var ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  Logger.log("Mulai setup sample di spreadsheet: " + ss.getName());

  // 1. Hapus semua sheet yang ada
  var existing = ss.getSheets();
  for (var i = existing.length - 1; i >= 0; i--) {
    try { ss.deleteSheet(existing[i]); } catch(e) { Logger.log("Tidak bisa hapus sheet: " + e.message); }
  }

  // 2. Buat sheet SISWA
  var siswaSheet = ss.insertSheet("SISWA");
  siswaSheet.getRange(1, 1, SAMPLE_SISWA.length, SAMPLE_SISWA[0].length).setValues(SAMPLE_SISWA);
  siswaSheet.getRange(1, 1, 1, SAMPLE_SISWA[0].length).setFontWeight("bold");
  siswaSheet.setFrozenRows(1);
  Logger.log("✓ Sheet SISWA dibuat dengan " + (SAMPLE_SISWA.length - 1) + " siswa");

  // 2b. Buat sheet GURU (untuk Portal Dewan Guru)
  var guruSheet = ss.insertSheet("GURU");
  guruSheet.getRange(1, 1, SAMPLE_GURU.length, SAMPLE_GURU[0].length).setValues(SAMPLE_GURU);
  guruSheet.getRange(1, 1, 1, SAMPLE_GURU[0].length).setFontWeight("bold");
  guruSheet.setFrozenRows(1);
  Logger.log("✓ Sheet GURU dibuat dengan " + (SAMPLE_GURU.length - 1) + " guru (password default: 123456)");

  // 3. Buat sheet SOAL (Link menggunakan format &sheet=NAME)
  var soalSheet = ss.insertSheet("SOAL");
  var soalHeader = ["No","Mata Pelajaran","Kode","Link","Kelas"];
  var soalData = [soalHeader];
  SAMPLE_SUBJECTS.forEach(function(s, i) {
    var link = "https://docs.google.com/spreadsheets/d/" + SPREADSHEET_ID +
               "/gviz/tq?tqx=out:csv&sheet=" + s.sheetName;
    soalData.push([
      (i + 1).toString(),
      s.mapel,
      "Buka",
      link,
      s.kelas
    ]);
  });
  soalSheet.getRange(1, 1, soalData.length, soalHeader.length).setValues(soalData);
  soalSheet.getRange(1, 1, 1, soalHeader.length).setFontWeight("bold");
  soalSheet.setFrozenRows(1);
  Logger.log("✓ Sheet SOAL dibuat dengan " + SAMPLE_SUBJECTS.length + " mapel");

  // 4. Buat sheet soal per mapel
  SAMPLE_SUBJECTS.forEach(function(s) {
    var sheet = ss.insertSheet(s.sheetName);
    // Baris 1-4: konfigurasi
    sheet.getRange("A1").setValue("Judul");
    sheet.getRange("B1").setValue(s.kode);
    sheet.getRange("A2").setValue("Waktu Kirim");
    sheet.getRange("B2").setValue("ON");
    sheet.getRange("A3").setValue("LEVEL");
    sheet.getRange("B3").setValue("1");
    sheet.getRange("A4").setValue("DELAY");
    sheet.getRange("B4").setValue("15");
    // Baris 5: header tabel soal
    var soalHeader = ["No","Pertanyaan","Kunci Jawaban","Opsi 1","Opsi 2","Opsi 3","Link Gambar","BACAAN"];
    sheet.getRange(5, 1, 1, soalHeader.length).setValues([soalHeader]).setFontWeight("bold");
    // Baris 6+: data soal
    if (s.soal.length > 0) {
      sheet.getRange(6, 1, s.soal.length, s.soal[0].length).setValues(s.soal);
    }
    sheet.setFrozenRows(5);
    Logger.log("✓ Sheet " + s.sheetName + " dibuat (" + s.soal.length + " soal)");
  });

  // 5. Aktifkan sheet SISWA sebagai default
  ss.setActiveSheet(siswaSheet);

  Logger.log("\n========================================");
  Logger.log("SETUP SELESAI!");
  Logger.log("========================================");
  Logger.log("Total sheet dibuat: " + ss.getSheets().length);
  Logger.log("Daftar sheet: " + ss.getSheets().map(function(s){return s.getName();}).join(", "));
  Logger.log("\nLANGKAH SELANJUTNYA:");
  Logger.log("1. Buka ujian-online-app.html di editor teks");
  Logger.log("2. Cari: window.DEMO_MODE = true");
  Logger.log("3. Ganti jadi: window.DEMO_MODE = false");
  Logger.log("4. Buka panel-guru.html di editor teks");
  Logger.log("5. Cari: window.DEMO_MODE_PORTAL = true");
  Logger.log("6. Ganti jadi: window.DEMO_MODE_PORTAL = false");
  Logger.log("7. Simpan kedua file. App ujian & panel guru otomatis baca dari spreadsheet ini.");
}

// === FUNGSI ALTERNATIF: COPY DATA LENGKAP DARI SPREADSHEET ASLI ===
// Mengambil 706 siswa + 48 mapel dari spreadsheet smpn6-metro aslinya.
// Lebih lama (~30 detik). Hanya jalankan jika ingin copy persis data aslinya.
function setupFromOriginal() {
  var ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  Logger.log("Mulai setup dari spreadsheet asli...");

  var SISWA_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRhgjJqagUeRBbalhKud5slHo1p8Z-EH3yC0d3enZ3Zbq7Gw6gedKDxquWOqagNzLO33QaWjHNP30rD/pub?gid=808993383&single=true&output=csv";
  var SOAL_URL  = "https://docs.google.com/spreadsheets/d/e/2PACX-1vS9lYki6AK0Soy6W2WEk-ePjHio1weRhLIKTCEVC-MZHMLkTMedTvjwyLRd7sbT8Vb5heC0bv4W9FfY/pub?gid=0&single=true&output=csv";

  // 1. Hapus semua sheet
  var existing = ss.getSheets();
  for (var i = existing.length - 1; i >= 0; i--) {
    try { ss.deleteSheet(existing[i]); } catch(e) {}
  }

  // 2. Fetch & parse SISWA CSV
  Logger.log("Mengambil data siswa...");
  var siswaText = UrlFetchApp.fetch(SISWA_URL).getContentText();
  var siswaRows = parseCSV(siswaText);
  var siswaSheet = ss.insertSheet("SISWA");
  if (siswaRows.length > 0) {
    siswaSheet.getRange(1, 1, siswaRows.length, siswaRows[0].length).setValues(siswaRows);
    siswaSheet.getRange(1, 1, 1, siswaRows[0].length).setFontWeight("bold");
    siswaSheet.setFrozenRows(1);
  }
  Logger.log("✓ SISWA: " + siswaRows.length + " baris");

  // 3. Fetch & parse SOAL CSV
  Logger.log("Mengambil data daftar soal...");
  var soalText = UrlFetchApp.fetch(SOAL_URL).getContentText();
  var soalRows = parseCSV(soalText);
  // Update Link column untuk point ke spreadsheet kita sendiri
  // Format asli: pub?gid=XXX — kita konversi ke gviz?sheet=NAME
  // Namun karena kita tidak tahu sheet name per mapel di spreadsheet aslinya,
  // kita gunakan link asli dulu. User bisa edit nanti.
  var soalSheet = ss.insertSheet("SOAL");
  if (soalRows.length > 0) {
    soalSheet.getRange(1, 1, soalRows.length, soalRows[0].length).setValues(soalRows);
    soalSheet.getRange(1, 1, 1, soalRows[0].length).setFontWeight("bold");
    soalSheet.setFrozenRows(1);
  }
  Logger.log("✓ SOAL: " + soalRows.length + " baris");

  Logger.log("\n========================================");
  Logger.log("SETUP DARI ORIGINAL SELESAI!");
  Logger.log("========================================");
  Logger.log("Note: Link per mapel di sheet SOAL masih mengarah ke spreadsheet asli.");
  Logger.log("Untuk membuat sheet soal lokal per mapel, jalankan setupSample() atau buat manual.");
}

// === HELPER: PARSE CSV SEDERHANA ===
function parseCSV(text) {
  var rows = [];
  var lines = text.split(/\r?\n/);
  for (var i = 0; i < lines.length; i++) {
    if (!lines[i]) continue;
    // Parse CSV sederhana dengan regex (handle quoted values with commas)
    var row = [];
    var field = "";
    var inQuotes = false;
    for (var j = 0; j < lines[i].length; j++) {
      var c = lines[i][j];
      if (c === '"') {
        if (inQuotes && lines[i][j+1] === '"') { field += '"'; j++; }
        else { inQuotes = !inQuotes; }
      } else if (c === ',' && !inQuotes) {
        row.push(field);
        field = "";
      } else { field += c; }
    }
    row.push(field);
    rows.push(row);
  }
  return rows;
}

// === FUNGSI TEST: cek apakah spreadsheet bisa diakses ===
function testAccess() {
  var ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  Logger.log("Spreadsheet: " + ss.getName());
  Logger.log("Jumlah sheet saat ini: " + ss.getSheets().length);
  ss.getSheets().forEach(function(s) {
    Logger.log("  - " + s.getName() + " (gid=" + s.getSheetId() + ", " + s.getLastRow() + " baris)");
  });
}
