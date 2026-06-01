// 1. Baholash tizimi (Switch)
// Foydalanuvchi 1 dan 5 gacha son kiritadi. Shu songa mos ravishda natijani chiqaring:
// 1 — "Yomon" 2 — "Qoniqarsiz" 3 — "Qoniqarli" 4 — "Yaxshi" 5 — "A'lo"  Default: "Xato ball kiritildi"

let num = +prompt("1dan 5gacha son kiriting");

switch (num) {
  case 1:
    console.log("Yomon");
    break;
  case 2:
    console.log("Qoniqarsiz");
    break;
  case 3:
    console.log("Qoniqarli");
    break;
  case 4:
    console.log("Yaxshi");
    break;
  case 5:
    console.log("A'lo");
    break;

  default:
    console.log("Xato ball kiritildi");
    break;
}

//========================================================================================================================================

// 2. Fasllar (Switch case grouping)
// Oy raqami kiritilganda (1-12) qaysi fasl ekanligini aniqlang.
// Namuna: 12, 1, 2 bo'lsa — "Qish"; 3, 4, 5 bo'lsa — "Bahor" va hokazo.

let month = +prompt("1dan 12gacha son kiriting");

switch (month) {
  case 1:
    console.log("Qish");
    break;
  case 2:
    console.log("Qish");
    break;
  case 3:
    console.log("Baxor");
    break;
  case 4:
    console.log("Baxor");
    break;
  case 5:
    console.log("Baxor");
    break;
  case 6:
    console.log("Yoz");
    break;
  case 7:
    console.log("Yoz");
    break;
  case 8:
    console.log("Yoz");
    break;
  case 9:
    console.log("Kuz");
    break;
  case 10:
    console.log("Kuz");
    break;
  case 11:
    console.log("Kuz");
    break;
  case 12:
    console.log("Qish");
    break;

  default:
    console.log("Xato son kiritildi");
    break;
}

//========================================================================================================================================

// 3. Kabisa yili (Mantiqiy operatorlar)
// Yil kiritiladi (masalan: 2024). Agar yil 4 ga bo'linsa va 100 ga bo'linmasa, YOKI 400 ga bo'linsa — "Kabisa yili", aks holda "Oddiy yil" deb chiqsin.

let year = +prompt("yil kiriting");

(year % 4 == 0 && year % 100 !== 0) || year % 400 === 0
  ? console.log("Kabisa yili")
  : console.log("Oddiy yil");

//========================================================================================================================================

// 4. Kattasini aniqlash (Ternary)
// Ikkita a va b sonlari berilgan. ternary operatoridan foydalanib, ularning kattasini max degan o'zgaruvchiga o'zlashtiring.

let a = 25,
  b = 15;

(a > b && a) || b ? console.log("max") : console.log("-");

//========================================================================================================================================

// 5. Juft yoki Toq (Ternary)
// Berilgan sonning juft yoki toqligini bitta satrda aniqlang va natijani konsolga chiqaring.

let juft = +prompt("son kiriting");

juft % 2 == 0 ? console.log("juft") : console.log("toq");

//========================================================================================================================================

// 6. Supermarket chegirmasi (If + Logical)
// Xarid summasi va foydalanuvchida kupon bor-yo'qligi (true/false) beriladi.

// Agar summa 100,000 dan katta VA kupon bo'lsa — "20% chegirma".

// Agar faqat summa 100,000 dan katta bo'lsa — "5% chegirma".

// Aks holda — "Chegirma yo'q".

let summa = 120000;
let kupon = true;

if (summa > 100000 && kupon) {
  console.log("20% chegirma");
} else if (summa > 100000) {
  console.log("5% chegirma");
} else {
  console.log("Chegirma yo'q");
}

//========================================================================================================================================

// 7. Hafta kuni (Switch)
// 1 dan 7 gacha son kiritilganda haftaning mos kunini chiqaring. 6 va 7 raqamlari uchun qo'shimcha ravishda "Dam olish kuni" yozuvi ham chiqsin.

let week = +prompt("1dan 7gacha son kiriting");

switch (week) {
  case 1:
    console.log("Dushanba");
    break;
  case 2:
    console.log("Seshanba");
    break;
  case 3:
    console.log("Chorshanba");
    break;
  case 4:
    console.log("Payshanba");
    break;
  case 5:
    console.log("Juma");
    break;
  case 6:
    console.log("Shanba  ' ' Dam olish kuni");
    break;
  case 7:
    console.log("Yakshanba ' ' Dam olish kuni");
    break;

  default:
    console.log("Xato son kiritildi");
    break;
}

//========================================================================================================================================

// 8. Kirish huquqi (Complex Logic)
// Foydalanuvchi yoshi va yonida ota-onasi borligi haqida ma'lumot berilgan.

// Agar yoshi >= 18 bo'lsa — "Ruxsat berildi".

// Agar yoshi < 18 bo'lsa va ota-onasi bilan bo'lsa — "Faqat ota-ona bilan ruxsat".

// Aks holda — "Ruxsat berilmadi".

let yosh = +prompt("Yoshingizni kiriting");
let otaOna = +prompt("Ota-ona nazoratidami");

if (yosh >= 18) {
  console.log("Ruxsat berildi");
} else if (yosh < 18 && otaOna) {
  console.log("Faqat ota-ona bilan ruxsat");
} else {
  console.log("Ruxsat berilmadi");
}

//========================================================================================================================================

// 9. Sonning holati (If else chain)
// Berilgan sonning musbat, manfiy yoki nolga tengligini aniqlang.

let m = +prompt("Son kiritingg");

if (m > 0) {
  console.log("Musbat");
} else if ((m = 0)) {
  console.log("0");
} else {
  console.log("Manfiy");
}

//========================================================================================================================================

// 10. Type Checker (Switch + typeof)
// O'zgaruvchining turini (type) tekshiring.

// Agar number bo'lsa — "Son kiritdingiz".

// Agar string bo'lsa — "Matn kiritdingiz".

// Agar boolean bo'lsa — "Mantiqiy qiymat".

let tur = +prompt("Hohlaganizdi kiriting");

switch (tur) {
  case Number:
    console.log("Son kiritdingiz");
    break;
  case String:
    console.log("Matn kiritdingiz");
    break;
  case Boolean:
    console.log("Mantiqiy qiymat");
    break;

  default:
    console.log("Xato");
    break;
}
