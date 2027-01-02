//Jasa Fireproofing
// ═════════════════════════════════════════════════════════════════════
// 📂 PARENT: jasa-fireproofing (Money-Master / Pricing Hub)
// ➔ CHILD: Money-Page (9 URL)
// ═════════════════════════════════════════════════════════════════════
const urlMappingJasaFireproofingFromMoneyMasterToMoneyPage = {
  
  // 1. Berdasarkan Target Material
  "https://www.betonjayareadymix.com/p/jasa-fireproofing-baja.html": "Jasa Fireproofing Baja",
  "https://www.betonjayareadymix.com/p/jasa-fireproofing-beton.html": "Jasa Fireproofing Beton",
  "https://www.betonjayareadymix.com/p/jasa-fireproofing-kayu.html": "Jasa Fireproofing Kayu",
  
  // 2. Berdasarkan Metode Aplikasi
  "https://www.betonjayareadymix.com/p/jasa-spray-fireproofing.html": "Jasa Spray Fireproofing",
  "https://www.betonjayareadymix.com/p/jasa-pengecatan-intumescent.html": "Jasa Pengecatan Intumescent",
  "https://www.betonjayareadymix.com/p/jasa-pemasangan-fireproof-board.html": "Jasa Pemasangan Fireproof Board",
  
  // 3. Berdasarkan Aplikasi Spesifik
  "https://www.betonjayareadymix.com/p/jasa-fireproofing-kabel.html": "Jasa Fireproofing Kabel",
  "https://www.betonjayareadymix.com/p/jasa-fireproofing-ducting.html": "Jasa Fireproofing Ducting",
  
  // 4. Pricing Hub Nasional (Fokus HARGA)
  "https://www.betonjayareadymix.com/p/harga-jasa-fireproofing.html": "Harga Jasa Fireproofing"
};
// ============================================================
// 🔍 ENTITY TYPE: JASA (Pondasi & Perkuatan Tanah)
// ATURAN: JASA TIDAK BOLEH MENGGUNAKAN MONEY_MASTER
// ✅ Gunakan: SUB2 (Informasional 60%) atau MONEY_PAGE (Komersial+Transaksional)
// ✅ Gunakan: VARIANT (Komersial 80%) UNTUK SPESIFIKASI TEKNIS YANG SANGAT DETAIL
const urlMappingJasaPondasiFromMoneyMasterMoneyPage = {
  "https://www.betonjayareadymix.com/p/harga-jasa-pondasi.html": "Harga Jasa Pondasi",
  //JASA PONDASI CAKAR AYAM KONTEN GABUNG
  "https://www.betonjayareadymix.com/p/jasa-pondasi-cakar-ayam.html": "Jasa Pondasi Cakar Ayam",
  //"https://www.betonjayareadymix.com/p/harga-jasa-pondasi-cakar-ayam.html": "Harga Jasa Pondasi Cakar Ayam",
  //JASA SHEET PILE KNTEN GABUNG
  "https://www.betonjayareadymix.com/p/jasa-sheet-pile.html": "Jasa Sheet Pile",
  //"https://www.betonjayareadymix.com/p/harga-jasa-sheet-pile.html": "Harga Jasa Sheet Pile",
   // ─── Modifier Komersial (Konsolidasi) ───
  "https://www.betonjayareadymix.com/p/jasa-borongan-pondasi.html": "Jasa Borongan Pondasi", 
  "https://www.betonjayareadymix.com/p/jasa-persiapan-pondasi.html": "Jasa Persiapan Pondasi"
};
// ═════════════════════════════════════════════════════════════════════
// CLUSTER 1: VARIANTS DIBAWAH MM "JASA PONDASI"
// ═════════════════════════════════════════════════════════════════════
const urlMappingJasaPondasiFromMoneyMasterVariant = {
  // ─── Jenis Pondasi Dasar (Variant) ───
  "https://www.betonjayareadymix.com/p/jasa-pondasi-tapak.html": "Jasa Pondasi Tapak",
  "https://www.betonjayareadymix.com/p/jasa-pondasi-sumuran.html": "Jasa Pondasi Sumuran",
  
  // ─── Variant Spesifikasi (Per Meter) ───
  "https://www.betonjayareadymix.com/p/jasa-pondasi-tapak-per-meter.html": "Jasa Pondasi Tapak Per Meter",
  "https://www.betonjayareadymix.com/p/jasa-pondasi-sumuran-per-meter.html": "Jasa Pondasi Sumuran Per Meter"
	
};
/*
const urlMappingJasaPondasiFromMoneyMasterMoneyPage = {
"https://www.betonjayareadymix.com/p/jasa-pondasi-tapak.html": "Jasa Pondasi Tapak",
"https://www.betonjayareadymix.com/p/jasa-pondasi-sumuran.html": "Jasa Pondasi Sumuran",
"https://www.betonjayareadymix.com/p/jasa-pondasi-tanah.html": "Jasa Pondasi Tanah",  
"https://www.betonjayareadymix.com/p/jasa-borongan-pondasi-tanah.html": "Jasa Borongan Pondasi Tanah",
"https://www.betonjayareadymix.com/p/jasa-pondasi-bangunan.html": "Jasa Pondasi Bangunan",
"https://www.betonjayareadymix.com/p/jasa-pondasi-bangunan-rumah.html": "Jasa Pondasi Bangunan Rumah"

};
*/

//khusus tiang pancang nanti money child nya terpisah fokus konten nya
// ═════════════════════════════════════════════════════════════════════
// 📂 PARENT: jasa-tiang-pancang (Money-Master) 
// ➔ CHILD: Money-Page (9 URL Optimal, Bebas Kanibalisasi)
// ═════════════════════════════════════════════════════════════════════


// ═════════════════════════════════════════════════════════════════════
// CLUSTER 2: VARIANTS & MPs DIBAWAH CO-MM "JASA TIANG PANCANG"
// ═════════════════════════════════════════════════════════════════════
const urlMappingJasaTiangPancangFromMoneyMasterMoneyPage = {
 //redirect "https://www.betonjayareadymix.com/p/jasa-pancang.html": "Jasa Pancang",
  "https://www.betonjayareadymix.com/p/harga-jasa-tiang-pancang.html": "Harga Jasa Tiang Pancang",
 "https://www.betonjayareadymix.com/p/jasa-pancang-spun-pile.html": "Jasa Pancang Spun Pile",
 "https://www.betonjayareadymix.com/p/harga-jasa-pancang-spun-pile.html": "Harga Jasa Pancang Spun Pile",
  "https://www.betonjayareadymix.com/p/jasa-pancang-mini-pile.html": "Jasa Pancang Mini Pile",
  "https://www.betonjayareadymix.com/p/harga-jasa-pancang-mini-pile.html": "Harga Jasa Pancang Mini Pile",
 //KONTEN GABUNG MP JASA JACKING PILE
 "https://www.betonjayareadymix.com/p/jasa-jacking-pile.html": "Jasa Jacking Pile"
 //ini di hapus sengaja mau buat konten gabun buat MP
// "https://www.betonjayareadymix.com/p/harga-jasa-jacking-pile.html": "Harga Jasa Jacking Pile"
	
};
// ═════════════════════════════════════════════════════════════════════
// 📂 PARENT: jasa-pancang (Money-Page / Service Hub Umum)
// ➔ CHILD: Variant (Hanya yang TIDAK punya anak sendiri)
// ═════════════════════════════════════════════════════════════════════
const urlMappingJasaTiangPancangFromMoneyMasterToVariant = {
   // ─── Berdasarkan Material (Variant) ───
  "https://www.betonjayareadymix.com/p/jasa-pemancangan-tiang-pancang-baja.html": "Jasa Pemancangan Tiang Pancang Baja",
  "https://www.betonjayareadymix.com/p/jasa-pemancangan-tiang-pancang-beton.html": "Jasa Pemancangan Tiang Pancang Beton",
  
  // ─── Berdasarkan Metode (Variant) ───
  "https://www.betonjayareadymix.com/p/jasa-pancang-hidrolik.html": "Jasa Pancang Hidrolik",
  "https://www.betonjayareadymix.com/p/jasa-pancang-drop-hammer.html": "Jasa Pancang Drop Hammer",
  
  // ─── Modifier Komersial (Konsolidasi) ───
  "https://www.betonjayareadymix.com/p/jasa-tiang-pancang-murah.html": "Jasa Tiang Pancang Murah"

	  
  // ─── HEAD TERM ALTERNATIF (Long-tail / Sinonim) ───
 //redirect "https://www.betonjayareadymix.com/p/jasa-pondasi-tiang-pancang.html": "Jasa Pondasi Tiang Pancang",
  
  // ─── MODIFIER KOMERSIAL ───
  // redirect "https://www.betonjayareadymix.com/p/jasa-pondasi-tiang-pancang-murah.html": "Jasa Pondasi Tiang Pancang Murah",
	
    // ❌ DIHAPUS DARI SINI:
  // - jasa-pancang-spun-pile (Ini Money Page, punya const sendiri)
  // - jasa-pancang-mini-pile (Ini Money Page, punya const sendiri)
  // - jasa-jacking-pile (Ini Money Page, sejajar dengan jasa-pancang)
};

// ═════════════════════════════════════════════════════════════════════
// 📂 PARENT: jasa-sheet-pile (Money-Master) 
// ➔ CHILD: Money-Page (7)
// ═════════════════════════════════════════════════════════════════════
const urlMappingJasaSheetPileFromMoneyMasterToMoneyPage = {
  // Berdasarkan Material
  "https://www.betonjayareadymix.com/p/jasa-pemasangan-sheet-pile-baja.html": "Jasa Pemasangan Sheet Pile Baja",
  "https://www.betonjayareadymix.com/p/jasa-pemasangan-sheet-pile-beton.html": "Jasa Pemasangan Sheet Pile Beton",
  "https://www.betonjayareadymix.com/p/jasa-pemasangan-sheet-pile-vinyl.html": "Jasa Pemasangan Sheet Pile Vinyl",
  
  // Berdasarkan Aplikasi Khusus
  "https://www.betonjayareadymix.com/p/jasa-turap-sheet-pile-basement.html": "Jasa Turap Sheet Pile Basement",
  "https://www.betonjayareadymix.com/p/jasa-cofferdam-sheet-pile.html": "Jasa Cofferdam Sheet Pile",
  
  // Layanan Pasca-Pemasangan
  "https://www.betonjayareadymix.com/p/jasa-pencabutan-sheet-pile.html": "Jasa Pencabutan Sheet Pile",
  
  // Pricing (Nasional)
  "https://www.betonjayareadymix.com/p/harga-jasa-pemasangan-sheet-pile.html": "Harga Jasa Pemasangan Sheet Pile"
};
/*
const urlMappingHargaJasaTiangPancangFromMoneyMasterMoneyPage = {
"https://www.betonjayareadymix.com/p/harga-jasa-pondasi-tiang-pancang.html": "Harga Jasa Pondasi Tiang Pancang"
};
*/

// ═════════════════════════════════════════════════════════════════════
// CLUSTER: VARIANTS SPESIFIK CAKAR AYAM
// (Berada di bawah Money Page: jasa-pondasi-cakar-ayam)
// ═════════════════════════════════════════════════════════════════════
const urlMappingJasaPondasiCakarAyamFromMoneyPageVariant = {
  // ─── Modifier Harga & Spesifikasi ───
  "https://www.betonjayareadymix.com/p/jasa-pondasi-cakar-ayam-per-meter.html": "Jasa Pondasi Cakar Ayam Per Meter",
  
  // ─── Tambahkan variant lain jika ada di masa depan, misal: ───
  // "https://www.betonjayareadymix.com/p/jasa-pondasi-cakar-ayam-murah.html": "Jasa Pondasi Cakar Ayam Murah",
  // "https://www.betonjayareadymix.com/p/jasa-pondasi-cakar-ayam-rumah-tinggal.html": "Jasa Pondasi Cakar Ayam Rumah Tinggal"
};
const urlMappingJasaPersiapanPondasiFromMoneyMasterMoneyPage = {
	  // ─── Pemadatan & Uji Tanah (Konsolidasi) ───
  "https://www.betonjayareadymix.com/p/jasa-pemadatan-pondasi.html": "Jasa Pemadatan Pondasi", // ✅ Pertahankan yang ini
  "https://www.betonjayareadymix.com/p/jasa-uji-kepadatan-tanah-pondasi.html": "Jasa Uji Kepadatan Tanah Pondasi",
  
  // ─── Pekerjaan Lahan (Cut & Fill, Leveling, Cleaning) ───
  "https://www.betonjayareadymix.com/p/jasa-cut-and-fill-pondasi.html": "Jasa Cut and Fill Pondasi",
  "https://www.betonjayareadymix.com/p/jasa-leveling-tanah-proyek.html": "Jasa Leveling Tanah Proyek",
  "https://www.betonjayareadymix.com/p/jasa-pembersihan-lahan-konstruksi.html": "Jasa Pembersihan Lahan Konstruksi"
	   
};
//AKHIR JASA PONDASI

const urlMappingJasaPerkuatanTanahFromMoneyMasterMoneyPage = {
  "https://www.betonjayareadymix.com/p/jasa-perkuatan-tanah-longsor.html": "Jasa Perkuatan Tanah Longsor" 
};
const urlMappingPerkuatanTanahLongsorFromMoneyPageMoneyPage1 = {
  "https://www.betonjayareadymix.com/p/jasa-bronjong-penahan-longsor.html": "Jasa Bronjong Penahan Longsor",  
  "https://www.betonjayareadymix.com/p/jasa-soil-nailing-tebing.html": "Jasa Soil Nailing Tebing",  
  "https://www.betonjayareadymix.com/p/jasa-dinding-penahan-tanah-longsor.html": "Jasa Dinding Penahan Tanah Longsor",  
  "https://www.betonjayareadymix.com/p/jasa-geotextile-perkuatan-lereng.html": "Jasa Geotextile Perkuatan Lereng",  
  "https://www.betonjayareadymix.com/p/jasa-sheet-pile-penahan-longsor.html": "Jasa Sheet Pile Penahan Longsor",  
  "https://www.betonjayareadymix.com/p/jasa-stabilisasi-tanah-labil.html": "Jasa Stabilisasi Tanah Labil",  
  "https://www.betonjayareadymix.com/p/jasa-perkuatan-tanah-longsor-rumah.html": "Jasa Perkuatan Tanah Longsor Rumah",  
  "https://www.betonjayareadymix.com/p/jasa-perkuatan-tebing-jalan.html": "Jasa Perkuatan Tebing Jalan",  
  "https://www.betonjayareadymix.com/p/jasa-perkuatan-longsor-perkebunan.html": "Jasa Perkuatan Longsor Perkebunan",  
  "https://www.betonjayareadymix.com/p/jasa-drainase-anti-longsor.html": "Jasa Drainase Anti Longsor"  
};

const urlMappingJasaPerkuatanTanahFromMoneyMasterMoneyMaster1 = {
 "https://www.betonjayareadymix.com/p/jasa-soil-improvement.html": "Jasa Soil Improvement",
 "https://www.betonjayareadymix.com/p/jasa-retrofitting-pondasi.html": "Jasa Retrofitting Pondasi",
  "https://www.betonjayareadymix.com/p/jasa-perbaikan-tanah.html": "Jasa Perbaikan Tanah", 
  "https://www.betonjayareadymix.com/p/jasa-geotextile.html": "Jasa Geotextile", 
  "https://www.betonjayareadymix.com/p/jasa-stone-column.html": "Jasa Stone Column", 
  "https://www.betonjayareadymix.com/p/jasa-vertical-drain.html": "Jasa Vertical Drain",  
  "https://www.betonjayareadymix.com/p/jasa-soil-nailing.html": "Jasa Soil Nailing" 
};

const urlMappingJasaRetrofittingPondasiFromMoneyMaster1MoneyPage = {
  "https://www.betonjayareadymix.com/p/jasa-perkuatan-pondasi-bangunan-lama.html": "Jasa Perkuatan Pondasi Bangunan Lama",  
  "https://www.betonjayareadymix.com/p/jasa-pondasi-untuk-penurunan-tanah.html": "Jasa Pondasi Untuk Penurunan Tanah",  
  "https://www.betonjayareadymix.com/p/jasa-perbaikan-pondasi-penurunan-tanah.html": "Jasa Perbaikan Pondasi Penurunan Tanah",  

  // ============================================================
  "https://www.betonjayareadymix.com/p/retrofitting-pondasi-penambahan-lantai.html": "Retrofitting Pondasi Penambahan Lantai", 
  "https://www.betonjayareadymix.com/p/jasa-underpinning-pondasi-bangunan.html": "Jasa Underpinning Pondasi Bangunan",  
  "https://www.betonjayareadymix.com/p/jasa-grouting-pondasi-beton.html": "Jasa Grouting Pondasi Beton"  
};

// ============================================================
// 📁 LEVEL 5 - MONEY_PAGE (Harga Jasa) - BRIDGE antara SUB2 dan VARIANT
// 🧠 TYPE: MONEY_PAGE (Komersial 60% + Transaksional 40%)
// 🟡 STATUS: SEMUA URL BELUM AKTIF (404 atau perlu dibuat)
// ============================================================

const urlMappingHargaPondasiFromSub2MoneyPage = {
  // ============================================================
  // [MONEY_PAGE] - HARGA PONDASI CAKAR AYAM
  // 🟡 STATUS: PERLU DIBUAT KONTEN
  // ============================================================
  // "https://www.betonjayareadymix.com/2019/08/harga-pondasi-cakar-ayam.html": "Harga Pondasi Cakar Ayam",  
  
  // ============================================================
  // [MONEY_PAGE] - HARGA PONDASI TAPAK
  // ============================================================
  // "https://www.betonjayareadymix.com/2019/08/harga-pondasi-tapak.html": "Harga Pondasi Tapak",  
  
  // ============================================================
  // [MONEY_PAGE] - HARGA TIANG PANCANG
  // ============================================================
  // "https://www.betonjayareadymix.com/2019/08/harga-tiang-pancang.html": "Harga Tiang Pancang",  
  
  // ============================================================
  // [MONEY_PAGE] - HARGA PEMADATAN TANAH
  // ============================================================
  // "https://www.betonjayareadymix.com/2019/08/harga-pemadatan-tanah.html": "Harga Pemadatan Tanah",  
  
  // ============================================================
  // [MONEY_PAGE] - HARGA SOIL IMPROVEMENT
  // ============================================================
  // "https://www.betonjayareadymix.com/2019/08/harga-soil-improvement.html": "Harga Soil Improvement",  
  
  // ============================================================
  // [MONEY_PAGE] - HARGA STONE COLUMN
  // ============================================================
  // "https://www.betonjayareadymix.com/2019/08/harga-stone-column.html": "Harga Stone Column",  
  
  // ============================================================
  // [MONEY_PAGE] - HARGA RETROFITTING PONDASI
  // ⚠️ STATUS: URL 404 - PERLU DIBUAT KONTEN (jika diperlukan)
  // ============================================================
  // "https://www.betonjayareadymix.com/2019/08/harga-retrofitting-pondasi.html": "Harga Retrofitting Pondasi",   (URL 404)
  
  // ============================================================
  // [MONEY_PAGE] - HARGA UNDERPINNING PONDASI
  // ⚠️ STATUS: URL 404 - PERLU DIBUAT KONTEN (jika diperlukan)
  // ============================================================
  // "https://www.betonjayareadymix.com/2019/08/harga-underpinning-pondasi.html": "Harga Underpinning Pondasi",   (URL 404)
  
  // ============================================================
  // [MONEY_PAGE] - HARGA GROUTING PONDASI
  // ⚠️ STATUS: URL 404 - PERLU DIBUAT KONTEN (jika diperlukan)
  // ============================================================
  // "https://www.betonjayareadymix.com/2019/08/harga-grouting-pondasi.html": "Harga Grouting Pondasi",   (URL 404)
};

// ============================================================
// 📁 LEVEL 7 - VARIANT (Spesifikasi Teknis Detail)
// 🧠 TYPE: VARIANT (Komersial 80%)
// ⚠️ HANYA untuk halaman dengan SPESIFIKASI TEKNIS YANG SANGAT DETAIL
// Contoh: "Spesifikasi Pondasi Cakar Ayam untuk Rumah 2 Lantai" (VARIANT)
// ============================================================

const urlMappingPondasiVariantFromMoneyPageVariant = {
  // 🟡 SARAN ITEM VARIANT (jika diperlukan - BELUM AKTIF)
  // "https://www.betonjayareadymix.com/p/spesifikasi-pondasi-cakar-ayam-2-lantai.html": "Spesifikasi Pondasi Cakar Ayam untuk Rumah 2 Lantai",  // TYPE: VARIANT
  // "https://www.betonjayareadymix.com/p/metode-soil-improvement-vacuum-consolidation.html": "Metode Soil Improvement Vacuum Consolidation",  // TYPE: VARIANT
};


// ═══════════════════════════════════════════════════════════
// [BAGIAN 2] EARLY EXIT v2.0.0 — PENDEKATAN C
// ═══════════════════════════════════════════════════════════

(function() {
    'use strict';
    
    var cleanUrl = window.location.href.split(/[?#]/)[0];
    console.log('[jasa-pondasi-perkuatan-tanah] 🔍 Check URL: ' + cleanUrl);
    
    // Kumpulkan SEMUA mapping ke array
    var ALL_MAPPINGS = [
		urlMappingJasaFireproofingFromMoneyMasterToMoneyPage,
        urlMappingJasaPondasiFromMoneyMasterMoneyPage,
		urlMappingJasaPondasiFromMoneyMasterVariant,
        urlMappingJasaPondasiCakarAyamFromMoneyPageVariant,
        urlMappingJasaTiangPancangFromMoneyMasterMoneyPage,
		urlMappingJasaTiangPancangFromMoneyMasterToVariant,
		
		urlMappingJasaSheetPileFromMoneyMasterToMoneyPage,
		
        urlMappingJasaPersiapanPondasiFromMoneyMasterMoneyPage,
        urlMappingJasaPerkuatanTanahFromMoneyMasterMoneyPage,
        urlMappingPerkuatanTanahLongsorFromMoneyPageMoneyPage1,
        urlMappingJasaPerkuatanTanahFromMoneyMasterMoneyMaster1,
        urlMappingJasaRetrofittingPondasiFromMoneyMaster1MoneyPage
    ];
    
    // ✅ PENDEKATAN C: Loop + foundIndex + foundMappingName + break
    var foundIndex = -1;
    var foundMappingName = '';
    
    for (var i = 0; i < ALL_MAPPINGS.length; i++) {
        if (!ALL_MAPPINGS[i] || typeof ALL_MAPPINGS[i] !== 'object') {
            console.warn('[jasa-pondasi-perkuatan-tanah] ⚠️ Mapping #' + (i + 1) + ' bukan object — skip');
            continue;
        }
        if (ALL_MAPPINGS[i][cleanUrl]) {
            foundIndex = i;
            foundMappingName = ALL_MAPPINGS[i][cleanUrl];
            break;
        }
    }
    
    if (foundIndex === -1) {
        console.log('[jasa-pondasi-perkuatan-tanah] ⏭️ SKIP — URL tidak cocok di semua cluster');
        window.__jasaPondasiPerkuatanTanahActive = false;
        return;
    }
    
    window.__jasaPondasiPerkuatanTanahActive = true;
    window.__jasaPondasiPerkuatanTanahMatchIndex = foundIndex;
    window.__jasaPondasiPerkuatanTanahMatchMappingName = foundMappingName;
    window.__jasaPondasiPerkuatanTanahMappings = ALL_MAPPINGS;
    
    console.log(
        '[jasa-pondasi-perkuatan-tanah] ✅ Match di mapping #' + (foundIndex + 1) +
        ' — Label: "' + foundMappingName + '"' +
        ' — EXECUTE flag set'
    );
})();

// ═══════════════════════════════════════════════════════════
// [BAGIAN 3] FUNGSI UTAMA — Semua logic breadcrumb
// ═══════════════════════════════════════════════════════════

function initJasaPondasiPerkuatanTanah() {
    // ⚡ Guard flag
    if (!window.__jasaPondasiPerkuatanTanahActive) {
        console.log('[jasa-pondasi-perkuatan-tanah] ⏭️ Execute SKIP — URL tidak cocok');
        return;
    }
    
    console.log('[jasa-pondasi-perkuatan-tanah] 🚀 Execute — URL cocok');
    
    var cleanUrlJasaPondasiPerkuatanTanahKons = window.location.href.split(/[?#]/)[0];
    
    // ✅ Guard elemen DOM
    var JasaKonsPondasiTanah = document.getElementById("JasaKonsPondasiTanah");
    if (!JasaKonsPondasiTanah) {
        console.error("[jasa-pondasi-perkuatan-tanah] ❌ elemen Id JasaKonsPondasiTanah kondisi terhapus");
        return;
    }

    // ═══════════════════════════════════════════════════════
    // [BLOK 1] JASA PERKUATAN TANAH
    // ═══════════════════════════════════════════════════════
	
    if (urlMappingJasaPerkuatanTanahFromMoneyMasterMoneyPage[cleanUrlJasaPondasiPerkuatanTanahKons]) {
        generateBreadcrumbShared(
            urlMappingJasaPerkuatanTanahFromMoneyMasterMoneyPage,
            cleanUrlJasaPondasiPerkuatanTanahKons,
            [
                { name: 'Jasa Konstruksi', url: 'https://www.betonjayareadymix.com/p/jasa-konstruksi.html' },
                { name: 'Daftar Jasa Perkuatan Tanah', url: 'https://www.betonjayareadymix.com/p/daftar-jasa-perkuatan-tanah.html' },
                { name: 'Perbandingan Jasa Perkuatan Tanah', url: 'https://www.betonjayareadymix.com/p/perbandingan-jasa-perkuatan-tanah.html' },
                { name: 'Jasa Perkuatan Tanah', url: 'https://www.betonjayareadymix.com/p/jasa-perkuatan-tanah.html' }
            ],
            'JASA_KONSTRUKSI'
        );
    }

    // ═══════════════════════════════════════════════════════
    // [BLOK 2] PERKUATAN TANAH LONGSOR
    // ═══════════════════════════════════════════════════════
	
    if (urlMappingPerkuatanTanahLongsorFromMoneyPageMoneyPage1[cleanUrlJasaPondasiPerkuatanTanahKons]) {
        generateBreadcrumbShared(
            urlMappingPerkuatanTanahLongsorFromMoneyPageMoneyPage1,
            cleanUrlJasaPondasiPerkuatanTanahKons,
            [
                { name: 'Jasa Konstruksi', url: 'https://www.betonjayareadymix.com/p/jasa-konstruksi.html' },
                { name: 'Daftar Jasa Perkuatan Tanah', url: 'https://www.betonjayareadymix.com/p/daftar-jasa-perkuatan-tanah.html' },
                { name: 'Perbandingan Jasa Perkuatan Tanah', url: 'https://www.betonjayareadymix.com/p/perbandingan-jasa-perkuatan-tanah.html' },
                { name: 'Jasa Perkuatan Tanah', url: 'https://www.betonjayareadymix.com/p/jasa-perkuatan-tanah.html' },
                { name: 'Jasa Perkuatan Tanah Longsor', url: 'https://www.betonjayareadymix.com/p/jasa-perkuatan-tanah-longsor.html' }
            ],
            'JASA_KONSTRUKSI'
        );
    }

    // ═══════════════════════════════════════════════════════
    // [BLOK 3] JASA PERKUATAN TANAH (MM)
    // ═══════════════════════════════════════════════════════
	
    if (urlMappingJasaPerkuatanTanahFromMoneyMasterMoneyMaster1[cleanUrlJasaPondasiPerkuatanTanahKons]) {
        generateBreadcrumbShared(
            urlMappingJasaPerkuatanTanahFromMoneyMasterMoneyMaster1,
            cleanUrlJasaPondasiPerkuatanTanahKons,
            [
                { name: 'Jasa Konstruksi', url: 'https://www.betonjayareadymix.com/p/jasa-konstruksi.html' },
                { name: 'Daftar Jasa Perkuatan Tanah', url: 'https://www.betonjayareadymix.com/p/daftar-jasa-perkuatan-tanah.html' },
                { name: 'Perbandingan Jasa Perkuatan Tanah', url: 'https://www.betonjayareadymix.com/p/perbandingan-jasa-perkuatan-tanah.html' },
                { name: 'Jasa Perkuatan Tanah', url: 'https://www.betonjayareadymix.com/p/jasa-perkuatan-tanah.html' }
            ],
            'JASA_KONSTRUKSI'
        );
    }

    // ═══════════════════════════════════════════════════════
    // [BLOK 4] JASA RETROFITTING PONDASI
    // ═══════════════════════════════════════════════════════
	
    if (urlMappingJasaRetrofittingPondasiFromMoneyMaster1MoneyPage[cleanUrlJasaPondasiPerkuatanTanahKons]) {
        generateBreadcrumbShared(
            urlMappingJasaRetrofittingPondasiFromMoneyMaster1MoneyPage,
            cleanUrlJasaPondasiPerkuatanTanahKons,
            [
                { name: 'Jasa Konstruksi', url: 'https://www.betonjayareadymix.com/p/jasa-konstruksi.html' },
                { name: 'Daftar Jasa Perkuatan Tanah', url: 'https://www.betonjayareadymix.com/p/daftar-jasa-perkuatan-tanah.html' },
                { name: 'Perbandingan Jasa Perkuatan Tanah', url: 'https://www.betonjayareadymix.com/p/perbandingan-jasa-perkuatan-tanah.html' },
                { name: 'Jasa Perkuatan Tanah', url: 'https://www.betonjayareadymix.com/p/jasa-perkuatan-tanah.html' },
                { name: 'Jasa Retrofitting Pondasi', url: 'https://www.betonjayareadymix.com/p/jasa-retrofitting-pondasi.html' }
            ],
            'JASA_KONSTRUKSI'
        );
    }

	//Jasa Fireproofing
	if (urlMappingJasaFireproofingFromMoneyMasterToMoneyPage[cleanUrlJasaPondasiPerkuatanTanahKons]) {
        generateBreadcrumbShared(
            urlMappingJasaFireproofingFromMoneyMasterToMoneyPage,
            cleanUrlJasaPondasiPerkuatanTanahKons,
            [
            { name: 'Jasa Konstruksi', url: 'https://www.betonjayareadymix.com/p/jasa-konstruksi.html' },
            { name: 'Daftar Jasa Fireproofing', url: 'https://www.betonjayareadymix.com/p/daftar-jasa-fireproofing.html' },
            { name: 'Perbandingan Jasa Fireproofing', url: 'https://www.betonjayareadymix.com/p/perbandingan-jasa-fireproofing.html' },
            { name: 'Jasa Fireproofing', url: 'https://www.betonjayareadymix.com/p/jasa-fireproofing.html' }
            ],
            'JASA_KONSTRUKSI'
        );
    }
    // ═══════════════════════════════════════════════════════
    // [BLOK 5] JASA PONDASI (MM)
    // ═══════════════════════════════════════════════════════
	
    if (urlMappingJasaPondasiFromMoneyMasterMoneyPage[cleanUrlJasaPondasiPerkuatanTanahKons]) {
        generateBreadcrumbShared(
            urlMappingJasaPondasiFromMoneyMasterMoneyPage,
            cleanUrlJasaPondasiPerkuatanTanahKons,
            [
                { name: 'Jasa Konstruksi', url: 'https://www.betonjayareadymix.com/p/jasa-konstruksi.html' },
                { name: 'Daftar Jasa Pondasi', url: 'https://www.betonjayareadymix.com/p/daftar-jasa-pondasi.html' },
                { name: 'Perbandingan Jasa Pondasi', url: 'https://www.betonjayareadymix.com/p/perbandingan-jasa-pondasi.html' },
                { name: 'Jasa Pondasi', url: 'https://www.betonjayareadymix.com/p/jasa-pondasi.html' }
            ],
            'JASA_KONSTRUKSI'
        );
    }
	if (urlMappingJasaPondasiFromMoneyMasterVariant[cleanUrlJasaPondasiPerkuatanTanahKons]) {
        generateBreadcrumbShared(
            urlMappingJasaPondasiFromMoneyMasterVariant,
            cleanUrlJasaPondasiPerkuatanTanahKons,
            [
                { name: 'Jasa Konstruksi', url: 'https://www.betonjayareadymix.com/p/jasa-konstruksi.html' },
                { name: 'Daftar Jasa Pondasi', url: 'https://www.betonjayareadymix.com/p/daftar-jasa-pondasi.html' },
                { name: 'Perbandingan Jasa Pondasi', url: 'https://www.betonjayareadymix.com/p/perbandingan-jasa-pondasi.html' },
                { name: 'Jasa Pondasi', url: 'https://www.betonjayareadymix.com/p/jasa-pondasi.html' }
            ],
            'JASA_KONSTRUKSI'
        );
    }
   
    // ═══════════════════════════════════════════════════════
    // [BLOK 9] JASA CAKAR AYAM
    // ═══════════════════════════════════════════════════════
	
    if (urlMappingJasaPondasiCakarAyamFromMoneyPageVariant[cleanUrlJasaPondasiPerkuatanTanahKons]) {
        generateBreadcrumbShared(
            urlMappingJasaPondasiCakarAyamFromMoneyPageVariant,
            cleanUrlJasaPondasiPerkuatanTanahKons,
            [
                { name: 'Jasa Konstruksi', url: 'https://www.betonjayareadymix.com/p/jasa-konstruksi.html' },
                { name: 'Daftar Jasa Pondasi', url: 'https://www.betonjayareadymix.com/p/daftar-jasa-pondasi.html' },
                { name: 'Perbandingan Jasa Pondasi', url: 'https://www.betonjayareadymix.com/p/perbandingan-jasa-pondasi.html' },
                { name: 'Jasa Pondasi', url: 'https://www.betonjayareadymix.com/p/jasa-pondasi.html' },
                { name: 'Jasa Pondasi Cakar Ayam', url: 'https://www.betonjayareadymix.com/p/jasa-pondasi-cakar-ayam.html' }
            ],
            'JASA_KONSTRUKSI'
        );
    }

    
    // ═══════════════════════════════════════════════════════
    // [BLOK 14] JASA TIANG PANCANG
    // ═══════════════════════════════════════════════════════
	
    if (urlMappingJasaTiangPancangFromMoneyMasterMoneyPage[cleanUrlJasaPondasiPerkuatanTanahKons]) {
        generateBreadcrumbShared(
            urlMappingJasaTiangPancangFromMoneyMasterMoneyPage,
            cleanUrlJasaPondasiPerkuatanTanahKons,
            [
                { name: 'Jasa Konstruksi', url: 'https://www.betonjayareadymix.com/p/jasa-konstruksi.html' },
                { name: 'Daftar Jasa Pondasi', url: 'https://www.betonjayareadymix.com/p/daftar-jasa-pondasi.html' },
                { name: 'Perbandingan Jasa Pondasi', url: 'https://www.betonjayareadymix.com/p/perbandingan-jasa-pondasi.html' },
               // { name: 'Jasa Pondasi', url: 'https://www.betonjayareadymix.com/p/jasa-pondasi.html' },
                { name: 'Jasa Tiang Pancang', url: 'https://www.betonjayareadymix.com/p/jasa-tiang-pancang.html' }
            ],
            'JASA_KONSTRUKSI'
        );
    }
	if (urlMappingJasaTiangPancangFromMoneyMasterToVariant[cleanUrlJasaPondasiPerkuatanTanahKons]) {
        generateBreadcrumbShared(
            urlMappingJasaTiangPancangFromMoneyMasterToVariant,
            cleanUrlJasaPondasiPerkuatanTanahKons,
            [
                { name: 'Jasa Konstruksi', url: 'https://www.betonjayareadymix.com/p/jasa-konstruksi.html' },
                { name: 'Daftar Jasa Pondasi', url: 'https://www.betonjayareadymix.com/p/daftar-jasa-pondasi.html' },
                { name: 'Perbandingan Jasa Pondasi', url: 'https://www.betonjayareadymix.com/p/perbandingan-jasa-pondasi.html' },
               // { name: 'Jasa Pondasi', url: 'https://www.betonjayareadymix.com/p/jasa-pondasi.html' },
                { name: 'Jasa Tiang Pancang', url: 'https://www.betonjayareadymix.com/p/jasa-tiang-pancang.html' }
            ],
            'JASA_KONSTRUKSI'
        );
    }
	
    if (urlMappingJasaSheetPileFromMoneyMasterToMoneyPage[cleanUrlJasaPondasiPerkuatanTanahKons]) {
        generateBreadcrumbShared(
            urlMappingJasaSheetPileFromMoneyMasterToMoneyPage,
            cleanUrlJasaPondasiPerkuatanTanahKons,
            [
                { name: 'Jasa Konstruksi', url: 'https://www.betonjayareadymix.com/p/jasa-konstruksi.html' },
                { name: 'Daftar Jasa Pondasi', url: 'https://www.betonjayareadymix.com/p/daftar-jasa-pondasi.html' },
                { name: 'Perbandingan Jasa Pondasi', url: 'https://www.betonjayareadymix.com/p/perbandingan-jasa-pondasi.html' },
               // { name: 'Jasa Pondasi', url: 'https://www.betonjayareadymix.com/p/jasa-pondasi.html' },
                { name: 'Jasa Sheet Pile', url: 'https://www.betonjayareadymix.com/p/jasa-sheet-pile.html' }
            ],
            'JASA_KONSTRUKSI'
        );
    }

    // ═══════════════════════════════════════════════════════
    // [BLOK 16] JASA PONDASI SUMURAN
    // ═══════════════════════════════════════════════════════
	
    // ═══════════════════════════════════════════════════════
    // [BLOK 18] JASA PERSIAPAN PONDASI
    // ═══════════════════════════════════════════════════════
	
    if (urlMappingJasaPersiapanPondasiFromMoneyMasterMoneyPage[cleanUrlJasaPondasiPerkuatanTanahKons]) {
        generateBreadcrumbShared(
            urlMappingJasaPersiapanPondasiFromMoneyMasterMoneyPage,
            cleanUrlJasaPondasiPerkuatanTanahKons,
            [
                { name: 'Jasa Konstruksi', url: 'https://www.betonjayareadymix.com/p/jasa-konstruksi.html' },
                { name: 'Daftar Jasa Pondasi', url: 'https://www.betonjayareadymix.com/p/daftar-jasa-pondasi.html' },
                { name: 'Perbandingan Jasa Pondasi', url: 'https://www.betonjayareadymix.com/p/perbandingan-jasa-pondasi.html' },
                //{ name: 'Jasa Pondasi', url: 'https://www.betonjayareadymix.com/p/jasa-pondasi.html' },
                { name: 'Jasa Persiapan Pondasi', url: 'https://www.betonjayareadymix.com/p/jasa-persiapan-pondasi.html' }
            ],
            'JASA_KONSTRUKSI'
        );
    }

    console.log('[jasa-pondasi-perkuatan-tanah] ✅ Semua breadcrumb selesai diproses');
}

// ═══════════════════════════════════════════════════════════
// [BAGIAN 4] FIX v2.1.0 — Handle DOMContentLoaded race condition
// ═══════════════════════════════════════════════════════════

if (document.readyState === 'loading') {
    console.log('[jasa-pondasi-perkuatan-tanah] ⏳ DOM loading, tunggu event');
    document.addEventListener('DOMContentLoaded', initJasaPondasiPerkuatanTanah);
} else {
    console.log('[jasa-pondasi-perkuatan-tanah] ⚡ DOM ready, langsung execute');
    initJasaPondasiPerkuatanTanah();
}

// ============================================================
// AKHIR FILE — TIDAK ADA KARAKTER TAMBAHAN
// ============================================================
