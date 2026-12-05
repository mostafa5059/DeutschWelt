// ==========================================
// [1] بيانات الكلمات
// ==========================================
const GLOSSARY_DATA = [
  // ================= حرف A =================
  { type: "Nomen", article: "der", word: "Abend", plural: "-e", translation: "المساء", lesson: "2/7a" },
  { type: "Nomen", article: "das", word: "Abendessen", plural: "-", translation: "عشاء", lesson: "4/1a" },
  { type: "Adverb", word: "abends", translation: "مساءً", lesson: "4/9a" },
  { type: "Konjunktion", word: "aber", translation: "لكن", lesson: "2/7a" },
  { type: "Verb", word: "abfahren", conj: "er fährt ab", past: "ist abgefahren", translation: "يغادر / ينطلق", lesson: "12/4b" },
  { type: "Verb", word: "abholen", conj: "er holt ab", past: "hat abgeholt", translation: "يجلب / يستقبل", lesson: "6/6a" },
  { type: "Nomen", article: "der", word: "Absender", plural: "-", translation: "المرسل", lesson: "7/8a" },
  { type: "Nomen", article: "die", word: "Adresse", plural: "-n", translation: "العنوان", lesson: "2/12a" },
  { type: "Adjektiv", word: "aktiv", translation: "نشط", lesson: "8/3a" },
  { type: "Nomen", article: "das", word: "Alphabet", plural: "-e", translation: "الأبجدية", lesson: "1/7a" },
  { type: "Adjektiv", word: "alt", translation: "قديم / كبير في السن", lesson: "2/7a" },
  { type: "Nomen", article: "die", word: "Altstadt", plural: "-e", translation: "البلدة القديمة", lesson: "9/10a" },
  { type: "Präposition", word: "an", translation: "إلى / على", lesson: "9/3a" },
  { type: "Verb", word: "anfangen", conj: "er fängt an", past: "hat angefangen", translation: "يبدأ", lesson: "6/6a" },
  { type: "Nomen", article: "das", word: "Angebot", plural: "-e", translation: "العرض", lesson: "9/10a" },
  { type: "Verb", word: "ankommen", conj: "er kommt an", past: "ist angekommen", translation: "يصل", lesson: "11/5a" },
  { type: "Nomen", article: "die", word: "Anrede", plural: "-n", translation: "التحية (في الرسالة)", lesson: "6/8" },
  { type: "Verb", word: "anrufen", conj: "er ruft an", past: "hat angerufen", translation: "يتصل هاتفياً", lesson: "6/6a" },
  { type: "Nomen", article: "die", word: "Antwort", plural: "-en", translation: "الإجابة", lesson: "1/4a" },
  { type: "Verb", word: "antworten", conj: "er antwortet", past: "hat geantwortet", translation: "يجيب", lesson: "2/2b" },
  { type: "Nomen", article: "die", word: "Apotheke", plural: "-n", translation: "الصيدلية", lesson: "8/8b" },
  { type: "Nomen", article: "die", word: "Arbeit", plural: "-en", translation: "العمل", lesson: "4/9a" },
  { type: "Verb", word: "arbeiten", conj: "er arbeitet", past: "hat gearbeitet", translation: "يعمل", lesson: "2/2b" },
  { type: "Nomen", article: "der", word: "Arbeitsalltag", plural: "-e", translation: "روتين العمل", lesson: "7/1a" },
  { type: "Nomen", article: "der", word: "Arm", plural: "-e", translation: "الذراع", lesson: "3/5b" },
  { type: "Nomen", article: "der", word: "Arzt", plural: "-e", translation: "الطبيب", lesson: "2/6a" },
  { type: "Nomen", article: "die", word: "Ärztin", plural: "-nen", translation: "الطبيبة", lesson: "2/6a" },
  { type: "Adverb", word: "auch", translation: "أيضاً", lesson: "1/2a" },
  { type: "Verb", word: "aufhören", conj: "er hört auf", past: "hat aufgehört", translation: "يتوقف", lesson: "6/7a" },
  { type: "Verb", word: "aufmachen", conj: "er macht auf", past: "hat aufgemacht", translation: "يفتح", lesson: "8/4" },
  { type: "Verb", word: "aufstehen", conj: "er steht auf", past: "ist aufgestanden", translation: "يستيقظ", lesson: "3/3" },
  { type: "Nomen", article: "das", word: "Auge", plural: "-n", translation: "العين", lesson: "8/6b" },
  { type: "Nomen", article: "der", word: "August", plural: "-e", translation: "أغسطس", lesson: "3/10a" },
  { type: "Präposition", word: "aus", translation: "من (بلد/مكان)", lesson: "1/4a" },
  { type: "Nomen", article: "der", word: "Ausflug", plural: "-e", translation: "رحلة قصيرة / نزهة", lesson: "6/6a" },
  { type: "Nomen", article: "der", word: "Ausgang", plural: "-e", translation: "المخرج", lesson: "12/4b" },
  { type: "Verb", word: "ausgehen", conj: "er geht aus", past: "ist ausgegangen", translation: "يخرج", lesson: "2/7a" },
  { type: "Verb", word: "aussehen", conj: "er sieht aus", past: "hat ausgesehen", translation: "يبدو", lesson: "9/7a" },
  { type: "Nomen", article: "das", word: "Auto", plural: "-s", translation: "السيارة", lesson: "2/6a" },

  // ================= حرف B =================
  { type: "Nomen", article: "der", word: "Bäcker", plural: "-", translation: "الخباز", lesson: "4/4c" },
  { type: "Nomen", article: "die", word: "Bäckerei", plural: "-en", translation: "المخبز", lesson: "4/2a" },
  { type: "Nomen", article: "das", word: "Bad", plural: "-er", translation: "الحمام", lesson: "9/1a" },
  { type: "Nomen", article: "die", word: "Badehosе", plural: "-n", translation: "شورت السباحة", lesson: "12/1b" },
  { type: "Nomen", article: "der", word: "Bahnhof", plural: "-e", translation: "محطة القطار", lesson: "3/1b" },
  { type: "Adverb", word: "bald", translation: "قريباً", lesson: "9/5c" },
  { type: "Nomen", article: "der", word: "Balkon", plural: "-e", translation: "الشرفة", lesson: "9/1a" },
  { type: "Nomen", article: "die", word: "Banane", plural: "-n", translation: "الموز", lesson: "4/1a" },
  { type: "Nomen", article: "die", word: "Bank", plural: "-en", translation: "البنك / المقعد", lesson: "6/14a" },
  { type: "Nomen", article: "der", word: "Bauch", plural: "-e", translation: "البطن", lesson: "8/6a" },
  { type: "Nomen", article: "der", word: "Baum", plural: "-e", translation: "الشجرة", lesson: "9/11a" },
  { type: "Verb", word: "bedeuten", conj: "er bedeutet", past: "hat bedeutet", translation: "يعني", lesson: "8/13c" },
  { type: "Verb", word: "beginnen", conj: "er beginnt", past: "hat begonnen", translation: "يبدأ", lesson: "6/15a" },
  { type: "Verb", word: "bei", translation: "عند (شخص)", lesson: "3/1b" },
  { type: "Nomen", article: "das", word: "Bein", plural: "-e", translation: "الساق", lesson: "8/6a" },
  { type: "Nomen", article: "das", word: "Beispiel", plural: "-e", translation: "المثال", lesson: "2/10a" },
  { type: "Nomen", article: "der", word: "Beruf", plural: "-e", translation: "المهنة", lesson: "2/6a" },
  { type: "Verb", word: "beschreiben", conj: "er beschreibt", past: "hat beschrieben", translation: "يصف", lesson: "5/8a" },
  { type: "Verb", word: "besuchen", conj: "er besucht", past: "hat besucht", translation: "يزور", lesson: "5/1a" },
  { type: "Nomen", article: "der", word: "Besuch", plural: "-e", translation: "الزيارة", lesson: "6/13b" },
  { type: "Nomen", article: "das", word: "Bett", plural: "-en", translation: "السرير", lesson: "8/1c" },
  { type: "Nomen", article: "der", word: "Bikini", plural: "-s", translation: "البكيني", lesson: "12/1b" },
  { type: "Nomen", article: "das", word: "Bild", plural: "-er", translation: "الصورة", lesson: "3/6b" },
  { type: "Adjektiv", word: "billig", translation: "رخيص", lesson: "9/3c" },
  { type: "Nomen", article: "die", word: "Birne", plural: "-n", translation: "الكمثرى", lesson: "4/3c" },
  { type: "Adverb", word: "bis", translation: "حتى", lesson: "3/1b" },
  { type: "Adverb", word: "bitte", translation: "من فضلك / عفوًا", lesson: "1/7c" },
  { type: "Nomen", article: "die", word: "Bitte", plural: "-n", translation: "الطلب / رجاء", lesson: "8/12b" },
  { type: "Adjektiv", word: "blau", translation: "أزرق", lesson: "2/11a" },
  { type: "Verb", word: "bleiben", conj: "er bleibt", past: "ist geblieben", translation: "يبقى", lesson: "5/7b" },
  { type: "Nomen", article: "der", word: "Blick", plural: "-e", translation: "النظرة", lesson: "9/11a" },
  { type: "Nomen", article: "der", word: "Blog", plural: "-s", translation: "المدونة", lesson: "7/2a" },
  { type: "Nomen", article: "die", word: "Blume", plural: "-n", translation: "الزهرة", lesson: "9/11a" },
  { type: "Adjektiv", word: "böse", translation: "غاضب / سيء", lesson: "11/5a" },
  { type: "Verb", word: "brauchen", conj: "er braucht", past: "hat gebraucht", translation: "يحتاج", lesson: "4/3b" },
  { type: "Adjektiv", word: "breit", translation: "عريض", lesson: "3/1b" },
  { type: "Nomen", article: "der", word: "Brief", plural: "-e", translation: "الرسالة", lesson: "7/7a" },
  { type: "Verb", word: "bringen", conj: "er bringt", past: "hat gebracht", translation: "يجلب", lesson: "6/10b" },
  { type: "Nomen", article: "das", word: "Brot", plural: "-e", translation: "الخبز", lesson: "4/1a" },
  { type: "Nomen", article: "der", word: "Bruder", plural: "-", translation: "الأخ", lesson: "5/8a" },
  { type: "Nomen", article: "das", word: "Buch", plural: "-er", translation: "الكتاب", lesson: "2/3a" },
  { type: "Nomen", article: "der", word: "Buchstabe", plural: "-n", translation: "الحرف", lesson: "1/6a" },
  { type: "Nomen", article: "der", word: "Bus", plural: "-se", translation: "الباص / الحافلة", lesson: "3/6a" },
  { type: "Nomen", article: "die", word: "Butter", plural: "-", translation: "الزبدة", lesson: "4/1a" },

  // ================= حرف C =================
  { type: "Nomen", article: "das", word: "Café", plural: "-s", translation: "المقهى", lesson: "2/5b" },
  { type: "Nomen", article: "der", word: "Chef", plural: "-s", translation: "المدير / الرئيس", lesson: "4/11" },
  { type: "Nomen", article: "die", word: "Chefin", plural: "-nen", translation: "المديرة", lesson: "4/11" },
  { type: "Nomen", article: "der", word: "Computer", plural: "-", translation: "الكمبيوتر", lesson: "2/6a" },

  // ================= حرف D =================
  { type: "Adverb", word: "da", translation: "هناك / هنا", lesson: "3/1b" },
  { type: "Nomen", article: "die", word: "Dame", plural: "-n", translation: "السيدة", lesson: "7/8b" },
  { type: "Adverb", word: "danach", translation: "بعد ذلك", lesson: "12/3d" },
  { type: "Adverb", word: "daneben", translation: "بجانب", lesson: "11/4a" },
  { type: "Nomen", article: "der", word: "Dank", plural: "-", translation: "الشكر", lesson: "3/7c" },
  { type: "Verb", word: "danken", conj: "er dankt", past: "hat gedankt", translation: "يشكر", lesson: "11/1a" },
  { type: "Adverb", word: "dann", translation: "ثم", lesson: "1/6a" },
  { type: "Adverb", word: "darauf", translation: "على ذلك", lesson: "1/8c" },
  { type: "Nomen", article: "die", word: "Datei", plural: "-en", translation: "الملف (رقمياً)", lesson: "7/6a" },
  { type: "Nomen", article: "der", word: "Dativ", plural: "-e", translation: "حالة الجر", lesson: "7/3c" },
  { type: "Adverb", word: "dauern", conj: "er dauert", past: "hat gedauert", translation: "يستغرق وقتاً", lesson: "7/5b" },
  { type: "Personalpronomen", word: "du", translation: "أنت", lesson: "1/2a" },
  { type: "Adverb", word: "dunkel", translation: "مظلم", lesson: "9/3d" },
  { type: "Verb", word: "durch", translation: "عبر / خلال", lesson: "2/5b" },
  { type: "Verb", word: "dürfen", conj: "er darf", past: "hat gedurft", translation: "يُسمح له", lesson: "8/10b" },
  { type: "Nomen", article: "die", word: "Dusche", plural: "-n", translation: "الدش", lesson: "9/3c" },
  { type: "Verb", word: "duschen", conj: "er duscht", past: "hat geduscht", translation: "يستحم", lesson: "5/1a" },

  // ================= حرف E =================
  { type: "Nomen", article: "der", word: "Ehemann", plural: "-er", translation: "الزوج", lesson: "10/7a" },
  { type: "Nomen", article: "das", word: "Ei", plural: "-er", translation: "البيضة", lesson: "4/1a" },
  { type: "Adjektiv", word: "eigentlich", translation: "في الواقع / أصلاً", lesson: "7/9d" },
  { type: "Adjektiv", word: "einfach", translation: "بسيط", lesson: "3/7c" },
  { type: "Nomen", article: "der", word: "Eingang", plural: "-e", translation: "المدخل", lesson: "6/6k" },
  { type: "Verb", word: "einkaufen", conj: "er kauft ein", past: "hat eingekauft", translation: "يتسوق", lesson: "4/2a" },
  { type: "Verb", word: "einladen", conj: "er lädt ein", past: "hat eingeladen", translation: "يدعو", lesson: "6/3a" },
  { type: "Nomen", article: "die", word: "Einladung", plural: "-en", translation: "الدعوة", lesson: "4/3a" },
  { type: "Nomen", article: "das", word: "Essen", plural: "-", translation: "الطعام", lesson: "4/3a" },
  { type: "Verb", word: "essen", conj: "er isst", past: "hat gegessen", translation: "يأكل", lesson: "4/4" },
  { type: "Pronomen", word: "etwas", translation: "شيء ما", lesson: "4/6a" },
  { type: "Nomen", article: "der", word: "Euro", plural: "-s", translation: "اليورو", lesson: "3/1b" },

  // ================= حرف F =================
  { type: "Nomen", article: "die", word: "Fabrik", plural: "-en", translation: "المصنع", lesson: "6/16a" },
  { type: "Nomen", article: "das", word: "Fach", plural: "-er", translation: "التخصص / الرف", lesson: "3/1b" },
  { type: "Verb", word: "fahren", conj: "er fährt", past: "ist gefahren", translation: "يسافر / يقود", lesson: "3/1b" },
  { type: "Nomen", article: "das", word: "Fahrrad", plural: "-er", translation: "الدراجة", lesson: "3/6a" },
  { type: "Adjektiv", word: "falsch", translation: "خطأ", lesson: "5/7b" },
  { type: "Nomen", article: "die", word: "Familie", plural: "-n", translation: "العائلة", lesson: "2/5a" },
  { type: "Nomen", article: "die", word: "Farbe", plural: "-n", translation: "اللون", lesson: "2/10a" },
  { type: "Nomen", article: "das", word: "Fenster", plural: "-", translation: "النافذة", lesson: "8/4" },
  { type: "Nomen", article: "das", word: "Fernsehen", plural: "-", translation: "التلفزيون", lesson: "7/9c" },
  { type: "Nomen", article: "der", word: "Fernseher", plural: "-", translation: "جهاز التلفاز", lesson: "9/1a" },
  { type: "Adjektiv", word: "fertig", translation: "جاهز", lesson: "4/3a" },
  { type: "Nomen", article: "das", word: "Fest", plural: "-e", translation: "المهرجان / الحفلة", lesson: "6/7a" },
  { type: "Nomen", article: "das", word: "Fieber", plural: "-", translation: "الحمى", lesson: "8/10a" },
  { type: "Nomen", article: "der", word: "Film", plural: "-e", translation: "الفيلم", lesson: "3/9a" },
  { type: "Verb", word: "finden", conj: "er findet", past: "hat gefunden", translation: "يجد / يعتقد", lesson: "3/9d" },
  { type: "Nomen", article: "der", word: "Finger", plural: "-", translation: "الإصبع", lesson: "8/6a" },
  { type: "Nomen", article: "die", word: "Firma", plural: "Firmen", translation: "الشركة", lesson: "2/12b" },
  { type: "Nomen", article: "der", word: "Fisch", plural: "-e", translation: "السمك", lesson: "4/3c" },
  { type: "Nomen", article: "die", word: "Flasche", plural: "-n", translation: "الزجاجة", lesson: "1/1a" },
  { type: "Nomen", article: "das", word: "Fleisch", plural: "-", translation: "اللحم", lesson: "4/1a" },
  { type: "Adjektiv", word: "fleißig", translation: "مجتهد", lesson: "10/3a" },
  { type: "Verb", word: "fliegen", conj: "er fliegt", past: "ist geflogen", translation: "يطير", lesson: "10/7a" },
  { type: "Nomen", article: "der", word: "Flughafen", plural: "-", translation: "المطار", lesson: "12/4b" },
  { type: "Nomen", article: "der", word: "Flur", plural: "-e", translation: "الممر / الصالة", lesson: "9/1a" },
  { type: "Nomen", article: "der", word: "Fluss", plural: "-e", translation: "النهر", lesson: "3/1b" },
  { type: "Nomen", article: "das", word: "Foto", plural: "-s", translation: "الصورة الفوتوغرافية", lesson: "2/3b" },
  { type: "Nomen", article: "der", word: "Fotograf", plural: "-en", translation: "المصور", lesson: "11/12a" },
  { type: "Nomen", article: "die", word: "Frau", plural: "-en", translation: "المرأة / السيدة", lesson: "1/3a" },
  { type: "Adjektiv", word: "frei", translation: "حر / متفرغ", lesson: "4/10c" },
  { type: "Nomen", article: "die", word: "Freizeit", plural: "-", translation: "وقت الفراغ", lesson: "8/1c" },
  { type: "Nomen", article: "der", word: "Freund", plural: "-e", translation: "الصديق", lesson: "2/2a" },
  { type: "Nomen", article: "die", word: "Freundin", plural: "-nen", translation: "الصديقة", lesson: "2/2a" },
  { type: "Adjektiv", word: "freundlich", translation: "ودود / لطيف", lesson: "7/8b" },
  { type: "Adjektiv", word: "frisch", translation: "طازج", lesson: "4/11" },
  { type: "Adjektiv", word: "fröhlich", translation: "مبتهج", lesson: "12/7a" },
  { type: "Adverb", word: "früh", translation: "مبكراً", lesson: "6/15a" },
  { type: "Nomen", article: "der", word: "Frühling", plural: "-e", translation: "الربيع", lesson: "3/10a" },
  { type: "Nomen", article: "das", word: "Frühstück", plural: "-e", translation: "الفطور", lesson: "4/1a" },
  { type: "Verb", word: "frühstücken", conj: "er frühstückt", past: "hat gefrühstückt", translation: "يتناول الفطور", lesson: "4/9a" },
  { type: "Verb", word: "fühlen", conj: "er fühlt", past: "hat gefühlt", translation: "يشعر", lesson: "8/10a" },
  { type: "Nomen", article: "der", word: "Fuß", plural: "-e", translation: "القدم", lesson: "8/6a" },
  { type: "Nomen", article: "der", word: "Fußball", plural: "-e", translation: "كرة القدم", lesson: "2/3a" },

  // ================= حرف G =================
  { type: "Nomen", article: "die", word: "Gabel", plural: "-n", translation: "الشوكة", lesson: "6/11b" },
  { type: "Nomen", article: "der", word: "Garten", plural: "-", translation: "الحديقة", lesson: "9/10a" },
  { type: "Nomen", article: "der", word: "Gast", plural: "-e", translation: "الضيف", lesson: "3/9a" },
  { type: "Verb", word: "geben", conj: "er gibt", past: "hat gegeben", translation: "يعطي", lesson: "6/11b" },
  { type: "Nomen", article: "das", word: "Gebäude", plural: "-", translation: "المبنى", lesson: "9/8b" },
  { type: "Nomen", article: "das", word: "Geburtstag", plural: "-e", translation: "عيد الميلاد", lesson: "5/7a" },
  { type: "Verb", word: "gefallen", conj: "er gefällt", past: "hat gefallen", translation: "يعجب", lesson: "11/1a" },
  { type: "Verb", word: "gehen", conj: "er geht", past: "ist gegangen", translation: "يمشي / يذهب", lesson: "1/2a" },
  { type: "Verb", word: "gehören", conj: "er gehört", past: "hat gehört", translation: "ينتمي لـ", lesson: "12/7d" },
  { type: "Nomen", article: "das", word: "Geld", plural: "-er", translation: "المال", lesson: "4/2a" },
  { type: "Nomen", article: "das", word: "Gemüse", plural: "-", translation: "الخضروات", lesson: "4/1a" },
  { type: "Adjektiv", word: "gemütlich", translation: "مريح / دافئ", lesson: "9/7a" },
  { type: "Adverb", word: "genau", translation: "بالضبط", lesson: "3/7c" },
  { type: "Adverb", word: "genug", translation: "كفاية", lesson: "7/5a" },
  { type: "Nomen", article: "das", word: "Gepäck", plural: "-", translation: "الأمتعة", lesson: "12/1b" },
  { type: "Nomen", article: "das", word: "Gerät", plural: "-e", translation: "الجهاز", lesson: "9/1a" },
  { type: "Adverb", word: "gern", translation: "بكل سرور / بحب", lesson: "2/1" },
  { type: "Nomen", article: "das", word: "Geschäft", plural: "-e", translation: "المتجر / العمل", lesson: "4/2c" },
  { type: "Nomen", article: "das", word: "Geschenk", plural: "-e", translation: "الهدية", lesson: "6/6a" },
  { type: "Nomen", article: "die", word: "Geschichte", plural: "-n", translation: "القصة / التاريخ", lesson: "11/1b" },
  { type: "Nomen", article: "das", word: "Geschirr", plural: "-e", translation: "الأواني", lesson: "12/1b" },
  { type: "Nomen", article: "das", word: "Gespräch", plural: "-e", translation: "المحادثة", lesson: "1/7a" },
  { type: "Adverb", word: "gestern", translation: "أمس", lesson: "7/9c" },
  { type: "Adjektiv", word: "gesund", translation: "صحي", lesson: "8/1a" },
  { type: "Nomen", article: "das", word: "Getränk", plural: "-e", translation: "المشروب", lesson: "4/3b" },
  { type: "Nomen", article: "das", word: "Gewicht", plural: "-e", translation: "الوزن", lesson: "8/5b" },
  { type: "Nomen", article: "das", word: "Glas", plural: "-er", translation: "الكأس / الزجاج", lesson: "2/6a" },
  { type: "Verb", word: "glauben", conj: "er glaubt", past: "hat geglaubt", translation: "يعتقد", lesson: "6/1a" },
  { type: "Adverb", word: "gleich", translation: "حالاً / نفس الشيء", lesson: "1/7a" },
  { type: "Nomen", article: "das", word: "Gleis", plural: "-e", translation: "الرصيف (في القطار)", lesson: "3/6b" },
  { type: "Nomen", article: "das", word: "Glück", plural: "-", translation: "الحظ", lesson: "3/6b" },
  { type: "Adjektiv", word: "glücklich", translation: "سعيد", lesson: "8/13a" },
  { type: "Nomen", article: "der", word: "Grad", plural: "-e", translation: "الدرجة", lesson: "12/11b" },
  { type: "Nomen", article: "das", word: "Gras", plural: "-", translation: "العشب", lesson: "4/6a" },
  { type: "Adjektiv", word: "grau", translation: "رمادي", lesson: "9/9a" },
  { type: "Adjektiv", word: "groß", translation: "كبير", lesson: "2/7a" },
  { type: "Nomen", article: "die", word: "Größe", plural: "-n", translation: "المقاس / الحجم", lesson: "8/5b" },
  { type: "Nomen", article: "der", word: "Großvater", plural: "-", translation: "الجد", lesson: "5/8a" },
  { type: "Adjektiv", word: "grün", translation: "أخضر", lesson: "2/11a" },
  { type: "Nomen", article: "der", word: "Grund", plural: "-e", translation: "السبب", lesson: "12/7c" },
  { type: "Nomen", article: "die", word: "Gruppe", plural: "-n", translation: "المجموعة", lesson: "3/3" },
  { type: "Nomen", article: "der", word: "Gruß", plural: "-e", translation: "التحية", lesson: "5/11a" },
  { type: "Verb", word: "grüßen", conj: "er grüßt", past: "hat gegrüßt", translation: "يسلم / يحيي", lesson: "1/4c" },
  { type: "Adjektiv", word: "günstig", translation: "رخيص / مناسب", lesson: "9/3c" },
  { type: "Adjektiv", word: "gut", translation: "جيد", lesson: "1/1a" },

  // ================= حرف H =================
  { type: "Nomen", article: "das", word: "Haar", plural: "-e", translation: "الشعر", lesson: "8/6b" },
  { type: "Verb", word: "haben", conj: "er hat", past: "hat gehabt", translation: "يملك", lesson: "2/7a" },
  { type: "Nomen", article: "der", word: "Hafen", plural: "-", translation: "الميناء", lesson: "3/1b" },
  { type: "Nomen", article: "das", word: "Hähnchen", plural: "-", translation: "الدجاج", lesson: "4/3c" },
  { type: "Nomen", article: "der", word: "Hals", plural: "-e", translation: "الرقبة / الحلق", lesson: "8/6a" },
  { type: "Nomen", article: "die", word: "Haltestelle", plural: "-n", translation: "محطة التوقف", lesson: "12/4a" },
  { type: "Nomen", article: "die", word: "Hand", plural: "-e", translation: "اليد", lesson: "8/6a" },
  { type: "Nomen", article: "der", word: "Händler", plural: "-", translation: "التاجر", lesson: "10/13a" },
  { type: "Nomen", article: "der", word: "Handschuh", plural: "-e", translation: "القفاز", lesson: "12/1b" },
  { type: "Nomen", article: "die", word: "Handtasche", plural: "-n", translation: "حقيبة اليد", lesson: "12/1b" },
  { type: "Nomen", article: "das", word: "Handtuch", plural: "-er", translation: "المنشفة", lesson: "12/1b" },
  { type: "Nomen", article: "das", word: "Haus", plural: "-er", translation: "المنزل", lesson: "3/4b" },
  { type: "Nomen", article: "die", word: "Hausaufgabe", plural: "-n", translation: "الواجب المنزلي", lesson: "5/11a" },
  { type: "Nomen", article: "der", word: "Haushalt", plural: "-e", translation: "المنزل / شؤون البيت", lesson: "11/12b" },
  { type: "Nomen", article: "das", word: "Heft", plural: "-e", translation: "الدفتر", lesson: "9/11b" },
  { type: "Verb", word: "heißen", conj: "er heißt", past: "hat geheißen", translation: "يُسمى", lesson: "1/2a" },
  { type: "Verb", word: "helfen", conj: "er hilft", past: "hat geholfen", translation: "يساعد", lesson: "4/11" },
  { type: "Adjektiv", word: "hell", translation: "مشرق / فاتح", lesson: "9/3a" },
  { type: "Nomen", article: "der", word: "Helm", plural: "-e", translation: "الخوذة", lesson: "12/1b" },
  { type: "Nomen", article: "das", word: "Hemd", plural: "-en", translation: "القميص", lesson: "11/1a" },
  { type: "Adverb", word: "her", translation: "هنا (إلى المتحدث)", lesson: "10/1a" },
  { type: "Nomen", article: "der", word: "Herd", plural: "-e", translation: "الموقد", lesson: "9/1a" },
  { type: "Adverb", word: "herein", translation: "تفضل بالدخول", lesson: "1/6a" },
  { type: "Nomen", article: "der", word: "Herr", plural: "-en", translation: "السيد", lesson: "1/3a" },
  { type: "Adjektiv", word: "herzlich", translation: "قلبي / حار", lesson: "7/8b" },
  { type: "Adverb", word: "heute", translation: "اليوم", lesson: "1/6a" },
  { type: "Adverb", word: "hier", translation: "هنا", lesson: "1/1a" },
  { type: "Nomen", article: "die", word: "Hilfe", plural: "-n", translation: "المساعدة", lesson: "8/13b" },
  { type: "Nomen", article: "der", word: "Himmel", plural: "-", translation: "السماء", lesson: "12/11b" },
  { type: "Nomen", article: "das", word: "Hobby", plural: "-s", translation: "الهواية", lesson: "2/3a" },
  { type: "Adjektiv", word: "hoch", translation: "عالي", lesson: "3/1b" },
  { type: "Nomen", article: "das", word: "Hochhaus", plural: "-er", translation: "ناطحة سحاب", lesson: "9/10a" },
  { type: "Nomen", article: "der", word: "Hof", plural: "-e", translation: "الساحة / الفناء", lesson: "11/12b" },
  { type: "Adverb", word: "hoffentlich", translation: "آمل أن", lesson: "6/6a" },
  { type: "Adverb", word: "holen", conj: "er holt", past: "hat geholt", translation: "يجلب", lesson: "3/6a" },
  { type: "Nomen", article: "das", word: "Holz", plural: "-er", translation: "الخشب", lesson: "9/10a" },
  { type: "Nomen", article: "das", word: "Huhn", plural: "-er", translation: "الدجاجة", lesson: "4/1a" },
  { type: "Nomen", article: "der", word: "Hund", plural: "-e", translation: "الكلب", lesson: "5/10a" },
  { type: "Nomen", article: "der", word: "Hunger", plural: "-", translation: "الجوع", lesson: "6/13a" },
  { type: "Adjektiv", word: "hungrig", translation: "جائع", lesson: "8/1c" },
  { type: "Nomen", article: "der", word: "Husten", plural: "-", translation: "الكحة", lesson: "8/10a" },
  { type: "Nomen", article: "der", word: "Hut", plural: "-e", translation: "القبعة", lesson: "11/4b" },

  // ================= حرف I =================
  { type: "Personalpronomen", word: "ich", translation: "أنا", lesson: "1/2a" },
  { type: "Nomen", article: "die", word: "Idee", plural: "-n", translation: "الفكرة", lesson: "5/12" },
  { type: "Adverb", word: "immer", translation: "دائماً", lesson: "2/8b" },
  { type: "Präposition", word: "in", translation: "في / إلى", lesson: "1/4a" },
  { type: "Nomen", article: "der", word: "Informatiker", plural: "-", translation: "عالم الكمبيوتر", lesson: "2/9a" },
  { type: "Nomen", article: "die", word: "Information", plural: "-en", translation: "المعلومة", lesson: "2/7c" },
  { type: "Nomen", article: "das", word: "Internet", plural: "-", translation: "الإنترنت", lesson: "7/6a" },
  { type: "Nomen", article: "die", word: "Insel", plural: "-n", translation: "الجزيرة", lesson: "12/12b" },
  { type: "Adjektiv", word: "interessant", translation: "مثير للاهتمام", lesson: "3/2b" },
  { type: "Nomen", article: "das", word: "Interview", plural: "-s", translation: "المقابلة", lesson: "1/4b" },

  // ================= حرف J =================
  { type: "Adverb", word: "ja", translation: "نعم", lesson: "1/1a" },
  { type: "Nomen", article: "die", word: "Jacke", plural: "-n", translation: "السترة / الجاكيت", lesson: "11/1a" },
  { type: "Nomen", article: "das", word: "Jahr", plural: "-e", translation: "السنة", lesson: "2/7a" },
  { type: "Nomen", article: "der", word: "Januar", plural: "-e", translation: "يناير", lesson: "3/10a" },
  { type: "Adverb", word: "jedoch", translation: "لكن / مع ذلك", lesson: "11/2a" },
  { type: "Adverb", word: "jetzt", translation: "الآن", lesson: "3/6b" },
  { type: "Nomen", article: "der", word: "Job", plural: "-s", translation: "الوظيفة", lesson: "10/7a" },
  { type: "Nomen", article: "der", word: "Juli", plural: "-", translation: "يوليو", lesson: "3/10a" },
  { type: "Nomen", article: "der", word: "Juni", plural: "-", translation: "يونيو", lesson: "3/10a" },
  { type: "Nomen", article: "der", word: "Junge", plural: "-n", translation: "الولد", lesson: "5/8b" },

  // ================= حرف K =================
  { type: "Nomen", article: "der", word: "Kaffee", plural: "-s", translation: "القهوة", lesson: "4/1a" },
  { type: "Adjektiv", word: "kalt", translation: "بارد", lesson: "6/13b" },
  { type: "Nomen", article: "die", word: "Kamera", plural: "-s", translation: "الكاميرا", lesson: "11/10a" },
  { type: "Nomen", article: "der", word: "Käse", plural: "-", translation: "الجبن", lesson: "4/1a" },
  { type: "Nomen", article: "die", word: "Kasse", plural: "-n", translation: "الكاشير", lesson: "11/10a" },
  { type: "Nomen", article: "das", word: "Kaufhaus", plural: "-er", translation: "المول / المتجر الشامل", lesson: "6/14a" },
  { type: "Verb", word: "kaufen", conj: "er kauft", past: "hat gekauft", translation: "يشتري", lesson: "4/2c" },
  { type: "Nomen", article: "der", word: "Kellner", plural: "-", translation: "النادل", lesson: "10/1b" },
  { type: "Verb", word: "kennen", conj: "er kennt", past: "hat gekannt", translation: "يعرف", lesson: "1/1c" },
  { type: "Verb", word: "kennenlernen", conj: "er lernt kennen", past: "hat kennengelernt", translation: "يتعرف على", lesson: "7/7a" },
  { type: "Nomen", article: "das", word: "Kind", plural: "-er", translation: "الطفل", lesson: "5/7b" },
  { type: "Nomen", article: "der", word: "Kindergarten", plural: "-", translation: "رياض الأطفال", lesson: "7/1a" },
  { type: "Nomen", article: "das", word: "Kino", plural: "-s", translation: "السينما", lesson: "2/2a" },
  { type: "Nomen", article: "die", word: "Kirche", plural: "-n", translation: "الكنيسة", lesson: "3/1b" },
  { type: "Nomen", article: "die", word: "Kleidung", plural: "-", translation: "الملابس", lesson: "11/2a" },
  { type: "Adjektiv", word: "klein", translation: "صغير", lesson: "4/11" },
  { type: "Verb", word: "klettern", conj: "er klettert", past: "ist geklettert", translation: "يتسلق", lesson: "6/1a" },
  { type: "Verb", word: "klingeln", conj: "er klingelt", past: "hat geklingelt", translation: "يرن", lesson: "6/3a" },
  { type: "Nomen", article: "das", word: "Knie", plural: "-", translation: "الركبة", lesson: "8/6a" },
  { type: "Verb", word: "kochen", conj: "er kocht", past: "hat gekocht", translation: "يطبخ", lesson: "2/2a" },
  { type: "Nomen", article: "der", word: "Koffer", plural: "-", translation: "الحقيبة", lesson: "12/2a" },
  { type: "Nomen", article: "der", word: "Kollege", plural: "-n", translation: "الزميل", lesson: "2/2a" },
  { type: "Nomen", article: "die", word: "Kollegin", plural: "-nen", translation: "الزميلة", lesson: "2/2a" },
  { type: "Verb", word: "kommen", conj: "er kommt", past: "ist gekommen", translation: "يأتي", lesson: "1/4a" },
  { type: "Verb", word: "können", conj: "er kann", past: "hat gekonnt", translation: "يستطيع", lesson: "5/11a" },
  { type: "Nomen", article: "der", word: "Kontakt", plural: "-e", translation: "التواصل", lesson: "7/7b" },
  { type: "Nomen", article: "das", word: "Konto", plural: "Konten", translation: "الحساب البنكي", lesson: "7/5a" },
  { type: "Nomen", article: "der", word: "Kopf", plural: "-e", translation: "الرأس", lesson: "8/6a" },
  { type: "Nomen", article: "der", word: "Körper", plural: "-", translation: "الجسم", lesson: "8/6a" },
  { type: "Nomen", article: "die", word: "Kosten", plural: "-", translation: "التكاليف", lesson: "3/1b" },
  { type: "Adjektiv", word: "krank", translation: "مريض", lesson: "5/7b" },
  { type: "Nomen", article: "das", word: "Krankenhaus", plural: "-er", translation: "المستشفى", lesson: "2/7a" },
  { type: "Nomen", article: "die", word: "Krankheit", plural: "-en", translation: "المرض", lesson: "7/9a" },
  { type: "Nomen", article: "die", word: "Krawatte", plural: "-n", translation: "ربطة العنق", lesson: "11/2a" },
  { type: "Nomen", article: "der", word: "Kredit", plural: "-e", translation: "القرض", lesson: "7/5a" },
  { type: "Nomen", article: "die", word: "Küche", plural: "-n", translation: "المطبخ", lesson: "9/1a" },
  { type: "Nomen", article: "der", word: "Kuchen", plural: "-", translation: "الكيك", lesson: "4/1a" },
  { type: "Nomen", article: "der", word: "Kugelschreiber", plural: "-", translation: "قلم الحبر", lesson: "11/10a" },
  { type: "Nomen", article: "der", word: "Kühlschrank", plural: "-e", translation: "الثلاجة", lesson: "9/1a" },
  { type: "Nomen", article: "die", word: "Kultur", plural: "-en", translation: "الثقافة", lesson: "12/12b" },
  { type: "Nomen", article: "der", word: "Kunde", plural: "-n", translation: "العميل", lesson: "5/14a" },
  { type: "Nomen", article: "die", word: "Kundin", plural: "-nen", translation: "العميلة", lesson: "5/14a" },
  { type: "Nomen", article: "die", word: "Kunst", plural: "-e", translation: "الفن", lesson: "12/5b" },
  { type: "Nomen", article: "der", word: "Kurs", plural: "-e", translation: "الدورة / الصف", lesson: "2/6c" },
  { type: "Adjektiv", word: "kurz", translation: "قصير", lesson: "1/8e" },
  { type: "Nomen", article: "die", word: "Küste", plural: "-n", translation: "الساحل", lesson: "12/12b" },

  // ================= حرف L =================
  { type: "Verb", word: "lächeln", conj: "er lächelt", past: "hat gelächelt", translation: "يبتسم", lesson: "5/2a" },
  { type: "Verb", word: "lachen", conj: "er lacht", past: "hat gelacht", translation: "يضحك", lesson: "7/2a" },
  { type: "Nomen", article: "der", word: "Laden", plural: "-", translation: "المتجر", lesson: "11/3a" },
  { type: "Nomen", article: "die", word: "Lampe", plural: "-n", translation: "المصباح", lesson: "9/1a" },
  { type: "Nomen", article: "das", word: "Land", plural: "-er", translation: "البلد / الريف", lesson: "1/8a" },
  { type: "Adjektiv", word: "lang", translation: "طويل", lesson: "3/1d" },
  { type: "Adverb", word: "lange", translation: "لفترة طويلة", lesson: "5/2a" },
  { type: "Adjektiv", word: "langsam", translation: "بطيء", lesson: "1/7c" },
  { type: "Adjektiv", word: "langweilig", translation: "ممل", lesson: "7/9c" },
  { type: "Verb", word: "laufen", conj: "er läuft", past: "ist gelaufen", translation: "يجري / يمشي", lesson: "6/15a" },
  { type: "Verb", word: "laut", translation: "صاخب", lesson: "10/3a" },
  { type: "Verb", word: "leben", conj: "er lebt", past: "hat gelebt", translation: "يعيش", lesson: "8/1a" },
  { type: "Nomen", article: "das", word: "Leben", plural: "-", translation: "الحياة", lesson: "7/2a" },
  { type: "Nomen", article: "die", word: "Lebensmittel", plural: "-", translation: "المواد الغذائية", lesson: "4/1a" },
  { type: "Adjektiv", word: "lecker", translation: "لذيذ", lesson: "4/7a" },
  { type: "Adjektiv", word: "leer", translation: "فارغ", lesson: "7/6a" },
  { type: "Verb", word: "legen", conj: "er legt", past: "hat gelegt", translation: "يضع (شيء مستلقي)", lesson: "9/14a" },
  { type: "Nomen", article: "der", word: "Lehrer", plural: "-", translation: "المعلم", lesson: "2/9a" },
  { type: "Nomen", article: "die", word: "Lehrerin", plural: "-nen", translation: "المعلمة", lesson: "2/9a" },
  { type: "Adjektiv", word: "leicht", translation: "سهل / خفيف", lesson: "7/2a" },
  { type: "Adverb", word: "leider", translation: "للأسف", lesson: "2/4c" },
  { type: "Verb", word: "leiden", conj: "er leidet", past: "hat gelitten", translation: "يعاني", lesson: "5/12" },
  { type: "Adjektiv", word: "leise", translation: "هادئ", lesson: "8/4" },
  { type: "Verb", word: "lernen", conj: "er lernt", past: "hat gelernt", translation: "يتعلم", lesson: "1/8a" },
  { type: "Verb", word: "lesen", conj: "er liest", past: "hat gelesen", translation: "يقرأ", lesson: "1/2a" },
  { type: "Adverb", word: "letzte", translation: "الأخير / الماضي", lesson: "10/3a" },
  { type: "Nomen", article: "die", word: "Leute", plural: "-", translation: "الناس", lesson: "2/1" },
  { type: "Nomen", article: "das", word: "Licht", plural: "-er", translation: "الضوء", lesson: "9/4f" },
  { type: "Nomen", article: "das", word: "Lied", plural: "-er", translation: "الأغنية", lesson: "7/2a" },
  { type: "Verb", word: "liegen", conj: "er liegt", past: "hat gelegen", translation: "يستلقي / يقع", lesson: "9/11a" },
  { type: "Nomen", article: "die", word: "Limonade", plural: "-n", translation: "الليموناضة", lesson: "4/6b" },
  { type: "Nomen", article: "der", word: "Löffel", plural: "-", translation: "الملعقة", lesson: "6/11c" },
  { type: "Verb", word: "lösen", conj: "er löst", past: "hat gelöst", translation: "يحل", lesson: "6/15a" },
  { type: "Nomen", article: "die", word: "Lösung", plural: "-en", translation: "الحل", lesson: "3/2b" },
  { type: "Nomen", article: "die", word: "Luft", plural: "-", translation: "الهواء", lesson: "5/15c" },
  { type: "Nomen", article: "die", word: "Lust", plural: "-", translation: "الرغبة", lesson: "6/15c" },
  { type: "Adjektiv", word: "lustig", translation: "مضحك / مرح", lesson: "2/3b" },

  // ================= حرف M =================
  { type: "Verb", word: "machen", conj: "er macht", past: "hat gemacht", translation: "يفعل / يصنع", lesson: "1/1c" },
  { type: "Nomen", article: "das", word: "Mädchen", plural: "-", translation: "الفتاة", lesson: "5/8b" },
  { type: "Nomen", article: "der", word: "Mai", plural: "-", translation: "مايو", lesson: "3/10a" },
  { type: "Adverb", word: "mal", translation: "مرة (تستخدم مع الأمر)", lesson: "3/8" },
  { type: "Verb", word: "malen", conj: "er malt", past: "hat gemalt", translation: "يرسم", lesson: "10/1a" },
  { type: "Pronomen", word: "man", translation: "المرء / الناس", lesson: "1/7b" },
  { type: "Adverb", word: "manchmal", translation: "أحياناً", lesson: "4/9a" },
  { type: "Nomen", article: "der", word: "Mann", plural: "-er", translation: "الرجل", lesson: "1/3a" },
  { type: "Nomen", article: "der", word: "Mantel", plural: "-", translation: "المعطف", lesson: "11/2a" },
  { type: "Nomen", article: "der", word: "Markt", plural: "-e", translation: "السوق", lesson: "3/8" },
  { type: "Nomen", article: "die", word: "Marmelade", plural: "-n", translation: "المربى", lesson: "4/1a" },
  { type: "Nomen", article: "der", word: "März", plural: "-", translation: "مارس", lesson: "3/10a" },
  { type: "Nomen", article: "das", word: "Maß", plural: "-e", translation: "المقاس / الكمية", lesson: "4/6d" },
  { type: "Nomen", article: "die", word: "Maus", plural: "-e", translation: "الفأر", lesson: "5/10b" },
  { type: "Nomen", article: "das", word: "Medikament", plural: "-e", translation: "الدواء", lesson: "8/6a" },
  { type: "Nomen", article: "das", word: "Meer", plural: "-e", translation: "البحر", lesson: "3/1b" },
  { type: "Adverb", word: "mehr", translation: "أكثر", lesson: "4/3b" },
  { type: "Adjektiv", word: "mehrere", translation: "عدة", lesson: "2/6a" },
  { type: "Pronomen", word: "mein", translation: "ملكي", lesson: "1/3a" },
  { type: "Verb", word: "meinen", conj: "er meint", past: "hat gemeint", translation: "يعني / يعتقد", lesson: "11/4a" },
  { type: "Adverb", word: "meistens", translation: "غالباً", lesson: "2/7a" },
  { type: "Verb", word: "melden", conj: "er meldet", past: "hat gemeldet", translation: "يسجل / يتصل", lesson: "10/11c" },
  { type: "Nomen", article: "die", word: "Mensa", plural: "Mensen", translation: "مطعم الجامعة", lesson: "1/3b" },
  { type: "Nomen", article: "der", word: "Mensch", plural: "-en", translation: "الإنسان", lesson: "3/1b" },
  { type: "Verb", word: "merken", conj: "er merkt", past: "hat gemerkt", translation: "يلاحظ", lesson: "2/11a" },
  { type: "Nomen", article: "das", word: "Messer", plural: "-", translation: "السكين", lesson: "6/11c" },
  { type: "Nomen", article: "der", word: "Meter", plural: "-", translation: "المتر", lesson: "3/1b" },
  { type: "Nomen", article: "die", word: "Methode", plural: "-n", translation: "الطريقة", lesson: "4/10c" },
  { type: "Pronomen", word: "mich", translation: "إياي (ضميري)", lesson: "6/10b" },
  { type: "Nomen", article: "die", word: "Miete", plural: "-n", translation: "الإيجار", lesson: "9/3b" },
  { type: "Nomen", article: "die", word: "Milch", plural: "-", translation: "الحليب", lesson: "4/1a" },
  { type: "Nomen", article: "die", word: "Million", plural: "-en", translation: "المليون", lesson: "2/13a" },
  { type: "Adverb", word: "mindestens", translation: "على الأقل", lesson: "8/3a" },
  { type: "Nomen", article: "die", word: "Minute", plural: "-n", translation: "الدقيقة", lesson: "5/15a" },
  { type: "Präposition", word: "mit", translation: "مع", lesson: "2/3d" },
  { type: "Nomen", article: "der", word: "Mitarbeiter", plural: "-", translation: "الزميل في العمل", lesson: "7/3a" },
  { type: "Verb", word: "mitbringen", conj: "er bringt mit", past: "hat mitgebracht", translation: "يجلب معه", lesson: "6/6a" },
  { type: "Verb", word: "mitkommen", conj: "er kommt mit", past: "ist mitgekommen", translation: "يأتي معه", lesson: "6/6a" },
  { type: "Verb", word: "mitmachen", conj: "er macht mit", past: "hat mitgemacht", translation: "يشارك", lesson: "6/6a" },
  { type: "Verb", word: "mitnehmen", conj: "er nimmt mit", past: "hat mitgenommen", translation: "يأخذ معه", lesson: "7/1a" },
  { type: "Verb", word: "mitsprechen", conj: "er spricht mit", past: "hat mitgesprochen", translation: "ينطق مع", lesson: "1/6a" },
  { type: "Nomen", article: "der", word: "Mittag", plural: "-e", translation: "الظهر", lesson: "4/9a" },
  { type: "Nomen", article: "das", word: "Mittagessen", plural: "-", translation: "الغداء", lesson: "4/7a" },
  { type: "Adverb", word: "mittags", translation: "ظهراً", lesson: "4/9a" },
  { type: "Nomen", article: "der", word: "Mittwoch", plural: "-e", translation: "الأربعاء", lesson: "2/4a" },
  { type: "Nomen", article: "die", word: "Möbel", plural: "-", translation: "الأثاث", lesson: "9/1a" },
  { type: "Verb", word: "möchten", conj: "er möchte", past: "hat gemocht", translation: "يرغب / يود", lesson: "4/6a" },
  { type: "Nomen", article: "die", word: "Mode", plural: "-n", translation: "الموضة", lesson: "11/10a" },
  { type: "Nomen", article: "der", word: "Modedesigner", plural: "-", translation: "مصمم أزياء", lesson: "11/12a" },
  { type: "Nomen", article: "der", word: "Morgen", plural: "-", translation: "الصباح", lesson: "4/9a" },
  { type: "Adverb", word: "morgen", translation: "غداً", lesson: "3/6b" },
  { type: "Adverb", word: "morgens", translation: "صباحاً", lesson: "4/9a" },
  { type: "Nomen", article: "die", word: "Mücke", plural: "-n", translation: "البعوضة", lesson: "8/1c" },
  { type: "Nomen", article: "der", word: "Mund", plural: "-er", translation: "الفم", lesson: "8/6b" },
  { type: "Nomen", article: "das", word: "Museum", plural: "Museen", translation: "المتحف", lesson: "2/5b" },
  { type: "Nomen", article: "der", word: "Musik", plural: "-", translation: "الموسيقى", lesson: "2/2a" },
  { type: "Verb", word: "müssen", conj: "er muss", past: "hat gemusst", translation: "يجب عليه", lesson: "5/11a" },
  { type: "Nomen", article: "die", word: "Mutter", plural: "-", translation: "الأم", lesson: "5/7a" },
  { type: "Nomen", article: "die", word: "Mütze", plural: "-n", translation: "القبعة الصوفية", lesson: "11/2a" },
  
  // ================= حرف N =================
  { type: "Nomen", article: "die", word: "Nadel", plural: "-n", translation: "الإبرة", lesson: "8/12a" },
  { type: "Nomen", article: "der", word: "Name", plural: "-n", translation: "الاسم", lesson: "1/2a" },
  { type: "Nomen", article: "die", word: "Natur", plural: "-", translation: "الطبيعة", lesson: "12/12b" },
  { type: "Adjektiv", word: "negativ", translation: "سلبي", lesson: "9/7b" },
  { type: "Verb", word: "nehmen", conj: "er nimmt", past: "hat genommen", translation: "يأخذ", lesson: "4/6a" },
  { type: "Adverb", word: "nein", translation: "لا", lesson: "1/2b" },
  { type: "Verb", word: "nennen", conj: "er nennt", past: "hat genannt", translation: "يُسمي", lesson: "2/3c" },
  { type: "Adjektiv", word: "nett", translation: "لطيف", lesson: "4/11" },
  { type: "Adjektiv", word: "neu", translation: "جديد", lesson: "2/12a" },
  { type: "Adverb", word: "nicht", translation: "ليس / لا", lesson: "1/7c" },
  { type: "Pronomen", word: "nichts", translation: "لا شيء", lesson: "4/9a" },
  { type: "Adverb", word: "nie", translation: "أبداً", lesson: "4/9a" },
  { type: "Adverb", word: "noch", translation: "ما زال / أيضاً", lesson: "2/7a" },
  { type: "Adjektiv", word: "normal", translation: "عادي", lesson: "10/9a" },
  { type: "Nomen", article: "der", word: "Notarzt", plural: "-e", translation: "طبيب الطوارئ", lesson: "8/13a" },
  { type: "Nomen", article: "die", word: "Note", plural: "-n", translation: "الدرجة / النوتة", lesson: "1/5a" },
  { type: "Nomen", article: "der", word: "November", plural: "-", translation: "نوفمبر", lesson: "3/10a" },
  { type: "Nomen", article: "die", word: "Nudel", plural: "-n", translation: "المعكرونة", lesson: "4/1a" },
  { type: "Adjektiv", word: "null", translation: "صفر", lesson: "1/6a" },
  { type: "Nomen", article: "die", word: "Nummer", plural: "-n", translation: "الرقم", lesson: "12/4b" },
  { type: "Adverb", word: "nur", translation: "فقط", lesson: "4/9a" },

  // ================= حرف O =================
  { type: "Adverb", word: "oben", translation: "في الأعلى", lesson: "9/1b" },
  { type: "Nomen", article: "das", word: "Obst", plural: "-", translation: "الفواكه", lesson: "4/9a" },
  { type: "Konjunktion", word: "oder", translation: "أو", lesson: "1/2c" },
  { type: "Adjektiv", word: "offen", translation: "مفتوح", lesson: "5/14a" },
  { type: "Adjektiv", word: "offiziell", translation: "رسمي", lesson: "5/5a" },
  { type: "Verb", word: "öffnen", conj: "er öffnet", past: "hat geöffnet", translation: "يفتح", lesson: "7/6a" },
  { type: "Adverb", word: "oft", translation: "غالباً", lesson: "2/5a" },
  { type: "Präposition", word: "ohne", translation: "بدون", lesson: "11/5a" },
  { type: "Nomen", article: "der", word: "Onkel", plural: "-", translation: "العم / الخال", lesson: "5/7a" },
  { type: "Adverb", word: "online", translation: "عبر الإنترنت", lesson: "11/5a" },
  { type: "Nomen", article: "der", word: "Opa", plural: "-s", translation: "الجد", lesson: "5/8a" },
  { type: "Nomen", article: "die", word: "Oper", plural: "-n", translation: "الأوبرا", lesson: "10/13a" },
  { type: "Adjektiv", word: "orange", translation: "برتقالي", lesson: "9/9a" },

  // ================= حرف P =================
  { type: "Nomen", article: "das", word: "Paar", plural: "-e", translation: "الزوجان / بضعة", lesson: "4/10b" },
  { type: "Verb", word: "packen", conj: "er packt", past: "hat gepackt", translation: "يحزم", lesson: "9/4f" },
  { type: "Nomen", article: "das", word: "Paket", plural: "-e", translation: "الطرد / الحزمة", lesson: "7/1a" },
  { type: "Nomen", article: "das", word: "Papier", plural: "-e", translation: "الورق", lesson: "11/10c" },
  { type: "Nomen", article: "das", word: "Parfüm", plural: "-s", translation: "العطر", lesson: "11/10a" },
  { type: "Nomen", article: "der", word: "Park", plural: "-s", translation: "الحديقة", lesson: "3/8" },
  { type: "Nomen", article: "der", word: "Partner", plural: "-", translation: "الشريك", lesson: "1/5b" },
  { type: "Nomen", article: "die", word: "Party", plural: "-s", translation: "الحفلة", lesson: "5/11c" },
  { type: "Nomen", article: "der", word: "Pass", plural: "-e", translation: "جواز السفر", lesson: "12/3a" },
  { type: "Verb", word: "passen", conj: "er passt", past: "hat gepasst", translation: "يناسب", lesson: "2/6a" },
  { type: "Verb", word: "passieren", conj: "es passiert", past: "ist passiert", translation: "يحدث", lesson: "6/9" },
  { type: "Nomen", article: "das", word: "Passwort", plural: "-er", translation: "كلمة المرور", lesson: "7/6a" },
  { type: "Nomen", article: "der", word: "Patient", plural: "-en", translation: "المريض", lesson: "2/7a" },
  { type: "Nomen", article: "die", word: "Pause", plural: "-n", translation: "الاستراحة", lesson: "7/2a" },
  { type: "Nomen", article: "das", word: "Pech", plural: "-", translation: "سوء الحظ", lesson: "12/11b" },
  { type: "Nomen", article: "die", word: "Person", plural: "-en", translation: "الشخص", lesson: "1/2a" },
  { type: "Nomen", article: "das", word: "Pferd", plural: "-e", translation: "الحصان", lesson: "4/1a" },
  { type: "Nomen", article: "die", word: "Pflanze", plural: "-n", translation: "النبتة", lesson: "9/1b" },
  { type: "Nomen", article: "das", word: "Pflaster", plural: "-", translation: "اللاصق الطبي", lesson: "8/11b" },
  { type: "Nomen", article: "die", word: "Pizza", plural: "-s", translation: "البيتزا", lesson: "4/9a" },
  { type: "Nomen", article: "der", word: "Plan", plural: "-e", translation: "الخطة", lesson: "3/2b" },
  { type: "Verb", word: "planen", conj: "er plant", past: "hat geplant", translation: "يخطط", lesson: "4/3b" },
  { type: "Nomen", article: "der", word: "Platz", plural: "-e", translation: "المكان / الساحة", lesson: "2/7a" },
  { type: "Nomen", article: "der", word: "Plural", plural: "-e", translation: "الجمع", lesson: "2/6a" },
  { type: "Adverb", word: "plus", translation: "زائد", lesson: "5/10c" },
  { type: "Nomen", article: "die", word: "Polizei", plural: "-", translation: "الشرطة", lesson: "2/9a" },
  { type: "Nomen", article: "die", word: "Post", plural: "-", translation: "مكتب البريد", lesson: "7/5b" },
  { type: "Nomen", article: "die", word: "Postkarte", plural: "-n", translation: "البطاقة البريدية", lesson: "12/5a" },
  { type: "Nomen", article: "das", word: "Praktikum", plural: "Praktika", translation: "التدريب العملي", lesson: "7/2a" },
  { type: "Verb", word: "präsentieren", conj: "er präsentiert", past: "hat präsentiert", translation: "يقدم / يعرض", lesson: "2/7d" },
  { type: "Nomen", article: "der", word: "Preis", plural: "-e", translation: "السعر / الجائزة", lesson: "4/6a" },
  { type: "Nomen", article: "das", word: "Problem", plural: "-e", translation: "المشكلة", lesson: "5/11a" },
  { type: "Nomen", article: "das", word: "Produkt", plural: "-e", translation: "المنتج", lesson: "11/10b" },
  { type: "Nomen", article: "der", word: "Professor", plural: "-en", translation: "الأستاذ الجامعي", lesson: "10/3a" },
  { type: "Nomen", article: "das", word: "Programm", plural: "-e", translation: "البرنامج", lesson: "6/15a" },
  { type: "Nomen", article: "das", word: "Pronomen", plural: "-", translation: "الضمير", lesson: "5/10c" },
  { type: "Nomen", article: "die", word: "Prüfung", plural: "-en", translation: "الامتحان", lesson: "10/4a" },
  { type: "Nomen", article: "der", word: "Pullover", plural: "-", translation: "الكنزة الصوفية", lesson: "11/2a" },
  { type: "Nomen", article: "der", word: "Punkt", plural: "-e", translation: "النقطة", lesson: "1/7b" },
  { type: "Adjektiv", word: "pünktlich", translation: "دقيق في المواعيد", lesson: "5/15c" },

  // ================= حرف Q =================
  { type: "Nomen", article: "der", word: "Quatsch", plural: "-", translation: "كلام فارغ", lesson: "11/4a" },
  { type: "Nomen", article: "die", word: "Quelle", plural: "-n", translation: "المصدر", lesson: "4/10c" },

  // ================= حرف R =================
  { type: "Nomen", article: "das", word: "Rad", plural: "-er", translation: "الدراجة / العجلة", lesson: "6/2b" },
  { type: "Nomen", article: "das", word: "Radio", plural: "-s", translation: "الراديو", lesson: "10/1b" },
  { type: "Verb", word: "raten", conj: "er rät", past: "hat geraten", translation: "ينصح / يخمن", lesson: "1/5b" },
  { type: "Nomen", article: "das", word: "Rathaus", plural: "-er", translation: "مبنى البلدية", lesson: "3/1b" },
  { type: "Verb", word: "rauchen", conj: "er raucht", past: "hat geraucht", translation: "يدخن", lesson: "8/10b" },
  { type: "Nomen", article: "der", word: "Raum", plural: "-e", translation: "الغرفة / الفضاء", lesson: "9/10a" },
  { type: "Verb", word: "rausgehen", conj: "er geht raus", past: "ist rausgegangen", translation: "يخرج", lesson: "8/3a" },
  { type: "Verb", word: "reagieren", conj: "er reagiert", past: "hat reagiert", translation: "يتفاعل", lesson: "1/8b" },
  { type: "Nomen", article: "die", word: "Rechnung", plural: "-en", translation: "الفاتورة", lesson: "2/6a" },
  { type: "Adverb", word: "recht", translation: "حقاً / صحيح", lesson: "3/2b" },
  { type: "Verb", word: "reden", conj: "er redet", past: "hat geredet", translation: "يتحدث", lesson: "7/9c" },
  { type: "Nomen", article: "die", word: "Regel", plural: "-n", translation: "القاعدة", lesson: "5/9" },
  { type: "Verb", word: "regnen", conj: "es regnet", past: "hat geregnet", translation: "تمطر", lesson: "7/9d" },
  { type: "Nomen", article: "die", word: "Regenjacke", plural: "-n", translation: "سترة المطر", lesson: "12/1b" },
  { type: "Nomen", article: "der", word: "Regenschirm", plural: "-e", translation: "المظلة", lesson: "12/1b" },
  { type: "Nomen", article: "die", word: "Reihe", plural: "-n", translation: "الصف / السلسلة", lesson: "7/1c" },
  { type: "Nomen", article: "der", word: "Reis", plural: "-", translation: "الأرز", lesson: "4/3c" },
  { type: "Nomen", article: "die", word: "Reise", plural: "-n", translation: "الرحلة", lesson: "12/7d" },
  { type: "Nomen", article: "der", word: "Reiseführer", plural: "-", translation: "المرشد السياحي / الدليل", lesson: "10/1b" },
  { type: "Verb", word: "reisen", conj: "er reist", past: "ist gereist", translation: "يسافر", lesson: "2/2a" },
  { type: "Nomen", article: "die", word: "Religion", plural: "-en", translation: "الدين", lesson: "7/9a" },
  { type: "Nomen", article: "das", word: "Restaurant", plural: "-s", translation: "المطعم", lesson: "2/5b" },
  { type: "Nomen", article: "das", word: "Rezept", plural: "-e", translation: "الوصفة (طبية/طعام)", lesson: "8/8a" },
  { type: "Nomen", article: "die", word: "Rezeption", plural: "-en", translation: "الاستقبال", lesson: "12/3a" },
  { type: "Adjektiv", word: "richtig", translation: "صحيح", lesson: "3/2b" },
  { type: "Nomen", article: "der", word: "Rock", plural: "-e", translation: "التنورة", lesson: "11/1a" },
  { type: "Nomen", article: "die", word: "Rolle", plural: "-n", translation: "الدور", lesson: "8/11" },
  { type: "Adjektiv", word: "rot", translation: "أحمر", lesson: "2/11a" },
  { type: "Nomen", article: "der", word: "Rücken", plural: "-", translation: "الظهر", lesson: "8/6a" },
  { type: "Adjektiv", word: "ruhig", translation: "هادئ", lesson: "8/3d" },
  { type: "Nomen", article: "die", word: "Russland", plural: "-", translation: "روسيا", lesson: "1/8b" },

  // ================= حرف S =================
  { type: "Nomen", article: "die", word: "Sache", plural: "-n", translation: "الشيء / الأمر", lesson: "11/5a" },
  { type: "Nomen", article: "der", word: "Saft", plural: "-e", translation: "العصير", lesson: "4/5a" },
  { type: "Verb", word: "sagen", conj: "er sagt", past: "hat gesagt", translation: "يقول", lesson: "1/7b" },
  { type: "Nomen", article: "der", word: "Salat", plural: "-e", translation: "السلطة", lesson: "4/1a" },
  { type: "Nomen", article: "das", word: "Salz", plural: "-e", translation: "الملح", lesson: "4/1a" },
  { type: "Verb", word: "sammeln", conj: "er sammelt", past: "hat gesammelt", translation: "يجمع", lesson: "1/1c" },
  { type: "Nomen", article: "der", word: "Samstag", plural: "-e", translation: "السبت", lesson: "2/4a" },
  { type: "Nomen", article: "das", word: "Sandwich", plural: "-s", translation: "الساندوتش", lesson: "6/14a" },
  { type: "Adjektiv", word: "satt", translation: "شبعان", lesson: "4/7a" },
  { type: "Nomen", article: "der", word: "Satz", plural: "-e", translation: "الجملة", lesson: "3/4c" },
  { type: "Adjektiv", word: "sauber", translation: "نظيف", lesson: "12/7a" },
  { type: "Nomen", article: "die", word: "S-Bahn", plural: "-en", translation: "قطار المدينة السريع", lesson: "3/6a" },
  { type: "Nomen", article: "der", word: "Schal", plural: "-s", translation: "الوشاح", lesson: "11/10a" },
  { type: "Verb", word: "schauen", conj: "er schaut", past: "hat geschaut", translation: "ينظر", lesson: "11/4a" },
  { type: "Nomen", article: "der", word: "Schauspieler", plural: "-", translation: "الممثل", lesson: "3/9a" },
  { type: "Verb", word: "scheinen", conj: "es scheint", past: "hat geschienen", translation: "يشرق / يبدو", lesson: "9/5a" },
  { type: "Verb", word: "schenken", conj: "er schenkt", past: "hat geschenkt", translation: "يهدي", lesson: "6/3a" },
  { type: "Verb", word: "schicken", conj: "er schickt", past: "hat geschickt", translation: "يرسل", lesson: "6/6a" },
  { type: "Nomen", article: "der", word: "Schinken", plural: "-", translation: "اللحم المقدد", lesson: "4/1a" },
  { type: "Verb", word: "schlafen", conj: "er schläft", past: "hat geschlafen", translation: "ينام", lesson: "4/9a" },
  { type: "Nomen", article: "das", word: "Schlafzimmer", plural: "-", translation: "غرفة النوم", lesson: "9/1a" },
  { type: "Adjektiv", word: "schlecht", translation: "سيء", lesson: "8/10a" },
  { type: "Verb", word: "schließen", conj: "er schließt", past: "hat geschlossen", translation: "يغلق", lesson: "9/4f" },
  { type: "Nomen", article: "der", word: "Schlüssel", plural: "-", translation: "المفتاح", lesson: "12/3d" },
  { type: "Verb", word: "schmecken", conj: "er schmeckt", past: "hat geschmeckt", translation: "يُتذوق / يكون طعمه", lesson: "4/3c" },
  { type: "Nomen", article: "der", word: "Schmerz", plural: "-en", translation: "الألم", lesson: "8/10b" },
  { type: "Nomen", article: "der", word: "Schnee", plural: "-", translation: "الثلج", lesson: "12/11b" },
  { type: "Verb", word: "schneiden", conj: "er schneidet", past: "hat geschnitten", translation: "يقطع", lesson: "4/11" },
  { type: "Adjektiv", word: "schnell", translation: "سريع", lesson: "3/6b" },
  { type: "Nomen", article: "der", word: "Schnupfen", plural: "-", translation: "الزكام", lesson: "8/12a" },
  { type: "Nomen", article: "die", word: "Schokolade", plural: "-n", translation: "الشوكولاتة", lesson: "4/1a" },
  { type: "Adjektiv", word: "schön", translation: "جميل", lesson: "3/2b" },
  { type: "Nomen", article: "der", word: "Schrank", plural: "-e", translation: "الخزانة", lesson: "9/1a" },
  { type: "Nomen", article: "die", word: "Schule", plural: "-n", translation: "المدرسة", lesson: "2/12b" },
  { type: "Nomen", article: "der", word: "Schuh", plural: "-e", translation: "الحذاء", lesson: "11/2a" },
  { type: "Adjektiv", word: "schwarz", translation: "أسود", lesson: "9/9a" },
  { type: "Nomen", article: "die", word: "Schweiz", plural: "-", translation: "سويسرا", lesson: "1/8a" },
  { type: "Adjektiv", word: "schwer", translation: "صعب / ثقيل", lesson: "7/9c" },
  { type: "Nomen", article: "die", word: "Schwester", plural: "-n", translation: "الأخت", lesson: "5/8a" },
  { type: "Verb", word: "schwimmen", conj: "er schwimmt", past: "ist geschwommen", translation: "يسبح", lesson: "2/2a" },

  // ================= حرف T =================
  { type: "Nomen", article: "die", word: "Tablette", plural: "-n", translation: "الحبة الدوائية", lesson: "2/6a" },
  { type: "Nomen", article: "der", word: "Tag", plural: "-e", translation: "اليوم", lesson: "2/5b" },
  { type: "Adjektiv", word: "täglich", translation: "يومي", lesson: "8/1c" },
  { type: "Nomen", article: "die", word: "Tante", plural: "-n", translation: "العمة / الخالة", lesson: "12/5a" },
  { type: "Verb", word: "tanzen", conj: "er tanzt", past: "hat getanzt", translation: "يرقص", lesson: "2/2a" },
  { type: "Nomen", article: "die", word: "Tasche", plural: "-n", translation: "الحقيبة", lesson: "11/2a" },
  { type: "Nomen", article: "die", word: "Tasse", plural: "-n", translation: "الفنجان", lesson: "11/10a" },
  { type: "Verb", word: "tauschen", conj: "er tauscht", past: "hat getauscht", translation: "يستبدل / يقايض", lesson: "2/8c" },
  { type: "Nomen", article: "das", word: "Taxi", plural: "-s", translation: "سيارة الأجرة", lesson: "2/11a" },
  { type: "Nomen", article: "das", word: "Team", plural: "-s", translation: "الفريق", lesson: "4/11" },
  { type: "Nomen", article: "die", word: "Technik", plural: "-en", translation: "التقنية", lesson: "10/11a" },
  { type: "Nomen", article: "der", word: "Tee", plural: "-s", translation: "الشاي", lesson: "4/1a" },
  { type: "Nomen", article: "der", word: "Teil", plural: "-e", translation: "الجزء", lesson: "6/10b" },
  { type: "Nomen", article: "das", word: "Telefon", plural: "-e", translation: "الهاتف", lesson: "1/4a" },
  { type: "Nomen", article: "der", word: "Teppich", plural: "-e", translation: "السجادة", lesson: "9/2a" },
  { type: "Nomen", article: "der", word: "Termin", plural: "-e", translation: "الموعد", lesson: "2/5b" },
  { type: "Nomen", article: "die", word: "Terrasse", plural: "-n", translation: "التراس / الشرفة", lesson: "9/3a" },
  { type: "Adjektiv", word: "teuer", translation: "غالي", lesson: "4/3b" },
  { type: "Nomen", article: "der", word: "Text", plural: "-e", translation: "النص", lesson: "1/8e" },
  { type: "Nomen", article: "das", word: "Theater", plural: "-", translation: "المسرح", lesson: "2/5b" },
  { type: "Nomen", article: "das", word: "Ticket", plural: "-s", translation: "التذكرة", lesson: "3/9a" },
  { type: "Nomen", article: "der", word: "Tipp", plural: "-s", translation: "النصيحة", lesson: "8/12b" },
  { type: "Nomen", article: "der", word: "Tisch", plural: "-e", translation: "الطاولة", lesson: "3/5b" },
  { type: "Nomen", article: "die", word: "Tochter", plural: "-", translation: "الابنة", lesson: "5/7b" },
  { type: "Nomen", article: "die", word: "Toilette", plural: "-n", translation: "الحمام / المرحاض", lesson: "9/1a" },
  { type: "Adjektiv", word: "toll", translation: "رائع", lesson: "2/3a" },
  { type: "Nomen", article: "die", word: "Tomate", plural: "-n", translation: "الطماطم", lesson: "4/1a" },
  { type: "Nomen", article: "die", word: "Tour", plural: "-en", translation: "الجولة / الرحلة", lesson: "5/10b" },
  { type: "Verb", word: "tragen", conj: "er trägt", past: "hat getragen", translation: "يحمل / يرتدي", lesson: "11/2a" },
  { type: "Verb", word: "trainieren", conj: "er trainiert", past: "hat trainiert", translation: "يتدرب", lesson: "10/4a" },
  { type: "Nomen", article: "der", word: "Traum", plural: "-e", translation: "الحلم", lesson: "12/11b" },
  { type: "Verb", word: "treffen", conj: "er trifft", past: "hat getroffen", translation: "يقابل", lesson: "5/1a" },
  { type: "Nomen", article: "die", word: "Treppe", plural: "-n", translation: "السلالم", lesson: "9/10a" },
  { type: "Verb", word: "trinken", conj: "er trinkt", past: "hat getrunken", translation: "يشرب", lesson: "4/8a" },
  { type: "Nomen", article: "das", word: "T-Shirt", plural: "-s", translation: "التي شيرت", lesson: "11/1a" },
  { type: "Verb", word: "tun", conj: "er tut", past: "hat getan", translation: "يفعل", lesson: "5/13a" },
  { type: "Nomen", article: "die", word: "Tür", plural: "-en", translation: "الباب", lesson: "9/4f" },

  // ================= حرف U =================
  { type: "Verb", word: "üben", conj: "er übt", past: "hat geübt", translation: "يتمرن", lesson: "5/14" },
  { type: "Präposition", word: "über", translation: "فوق / عن", lesson: "1/8k" },
  { type: "Adverb", word: "überall", translation: "في كل مكان", lesson: "6/14a" },
  { type: "Verb", word: "überlegen", conj: "er überlegt", past: "hat überlegt", translation: "يفكر / يتأمل", lesson: "5/14" },
  { type: "Verb", word: "übernachten", conj: "er übernachtet", past: "hat übernachtet", translation: "يبيت", lesson: "12/7a" },
  { type: "Nomen", article: "die", word: "Überraschung", plural: "-en", translation: "المفاجأة", lesson: "6/3a" },
  { type: "Verb", word: "überweisen", conj: "er überweist", past: "hat überwiesen", translation: "يحول (مالاً)", lesson: "7/5a" },
  { type: "Nomen", article: "die", word: "Übung", plural: "-en", translation: "التمرين", lesson: "8/13a" },
  { type: "Nomen", article: "die", word: "Uhr", plural: "-en", translation: "الساعة", lesson: "4/9b" },
  { type: "Präposition", word: "um", translation: "في (الوقت) / حول", lesson: "4/11" },
  { type: "Verb", word: "umsteigen", conj: "er steigt um", past: "ist umgestiegen", translation: "يغير الوسيلة", lesson: "12/4a" },
  { type: "Verb", word: "umtauschen", conj: "er tauscht um", past: "hat umgetauscht", translation: "يستبدل", lesson: "11/5a" },
  { type: "Verb", word: "umziehen", conj: "er zieht um", past: "ist umgezogen", translation: "ينتقل للسكن", lesson: "9/4f" },
  { type: "Konjunktion", word: "und", translation: "و", lesson: "1/2c" },
  { type: "Nomen", article: "der", word: "Unfall", plural: "-e", translation: "الحادث", lesson: "8/8a" },
  { type: "Adverb", word: "ungefähr", translation: "تقريباً", lesson: "9/3a" },
  { type: "Nomen", article: "die", word: "Universität", plural: "-en", translation: "الجامعة", lesson: "2/7a" },
  { type: "Pronomen", word: "unser", translation: "ملكنا", lesson: "5/10a" },
  { type: "Adverb", word: "unten", translation: "في الأسفل", lesson: "9/1b" },
  { type: "Präposition", word: "unter", translation: "تحت", lesson: "9/6b" },
  { type: "Nomen", article: "der", word: "Unterricht", plural: "-", translation: "الحصة الدراسية", lesson: "10/1a" },
  { type: "Verb", word: "unterschreiben", conj: "er unterschreibt", past: "hat unterschrieben", translation: "يوقع", lesson: "9/4f" },
  { type: "Verb", word: "untersuchen", conj: "er untersucht", past: "hat untersucht", translation: "يفحص", lesson: "8/13a" },
  { type: "Nomen", article: "der", word: "Urlaub", plural: "-e", translation: "العطلة", lesson: "7/3a" },
  { type: "Nomen", article: "der", word: "USB-Stick", plural: "-s", translation: "فلاشة USB", lesson: "11/10a" },

  // ================= حرف V =================
  { type: "Nomen", article: "der", word: "Vater", plural: "-", translation: "الأب", lesson: "5/7b" },
  { type: "Verb", word: "verbinden", conj: "er verbindet", past: "hat verbunden", translation: "يربط / يحول (هاتف)", lesson: "10/11a" },
  { type: "Adjektiv", word: "verboten", translation: "ممنوع", lesson: "6/9" },
  { type: "Verb", word: "verdienen", conj: "er verdient", past: "hat verdient", translation: "يكسب", lesson: "10/2a" },
  { type: "Verb", word: "vereinbaren", conj: "er vereinbart", past: "hat vereinbart", translation: "يتفق على موعد", lesson: "5/14" },
  { type: "Verb", word: "vergessen", conj: "er vergisst", past: "hat vergessen", translation: "ينسى", lesson: "8/2a" },
  { type: "Verb", word: "vergleichen", conj: "er vergleicht", past: "hat verglichen", translation: "يقارن", lesson: "2/6c" },
  { type: "Verb", word: "verkaufen", conj: "er verkauft", past: "hat verkauft", translation: "يبيع", lesson: "10/13a" },
  { type: "Nomen", article: "der", word: "Verkäufer", plural: "-", translation: "البائع", lesson: "2/9a" },
  { type: "Adjektiv", word: "verletzt", translation: "مصاب", lesson: "8/8a" },
  { type: "Verb", word: "vermieten", conj: "er vermietet", past: "hat vermietet", translation: "يؤجر", lesson: "9/3c" },
  { type: "Nomen", article: "der", word: "Vermieter", plural: "-", translation: "المؤجر", lesson: "9/4f" },
  { type: "Verb", word: "verpassen", conj: "er verpasst", past: "hat verpasst", translation: "يفوت", lesson: "12/7a" },
  { type: "Adjektiv", word: "verschieden", translation: "مختلف", lesson: "5/12" },
  { type: "Verb", word: "verstehen", conj: "er versteht", past: "hat verstanden", translation: "يفهم", lesson: "1/7c" },
  { type: "Verb", word: "versuchen", conj: "er versucht", past: "hat versucht", translation: "يحاول", lesson: "8/12b" },
  { type: "Nomen", article: "der", word: "Vertrag", plural: "-e", translation: "العقد", lesson: "9/4f" },
  { type: "Nomen", article: "der", word: "Verwandte", plural: "-n", translation: "القريب / النسيب", lesson: "5/8a" },
  { type: "Adjektiv", word: "viel", translation: "كثير", lesson: "2/7a" },
  { type: "Adverb", word: "vielleicht", translation: "ربما", lesson: "4/3a" },
  { type: "Nomen", article: "das", word: "Viertel", plural: "-", translation: "الربع", lesson: "5/5a" },
  { type: "Nomen", article: "der", word: "Vogel", plural: "-", translation: "الطائر", lesson: "6/14a" },
  { type: "Adjektiv", word: "voll", translation: "ممتلئ", lesson: "6/14a" },
  { type: "Präposition", word: "von", translation: "من", lesson: "2/3b" },
  { type: "Präposition", word: "vor", translation: "قبل / أمام", lesson: "2/5b" },
  { type: "Adverb", word: "vorbei", translation: "انتهى / مر", lesson: "10/3a" },
  { type: "Verb", word: "vorbereiten", conj: "er bereitet vor", past: "hat vorbereitet", translation: "يحضر", lesson: "5/14" },
  { type: "Adverb", word: "vorgestern", translation: "أول أمس", lesson: "11/5a" },
  { type: "Adverb", word: "vorher", translation: "قبل ذلك", lesson: "5/14" },
  { type: "Verb", word: "vorlesen", conj: "er liest vor", past: "hat vorgelesen", translation: "يقرأ بصوت عالٍ", lesson: "8/4" },
  { type: "Nomen", article: "der", word: "Vorschlag", plural: "-e", translation: "الاقتراح", lesson: "12/3b" },

  // ================= حرف W =================
  { type: "Adjektiv", word: "wach", translation: "مستيقظ", lesson: "4/9a" },
  { type: "Verb", word: "wählen", conj: "er wählt", past: "hat gewählt", translation: "يختار", lesson: "2/12b" },
  { type: "Verb", word: "wandern", conj: "er wandert", past: "ist gewandert", translation: "يتنزه / يمشي طويلاً", lesson: "6/1a" },
  { type: "Adverb", word: "wann", translation: "متى", lesson: "2/4a" },
  { type: "Adjektiv", word: "warm", translation: "دافئ", lesson: "6/13b" },
  { type: "Verb", word: "warten", conj: "er wartet", past: "hat gewartet", translation: "ينتظر", lesson: "2/7a" },
  { type: "Adverb", word: "warum", translation: "لماذا", lesson: "6/15c" },
  { type: "Pronomen", word: "was", translation: "ماذا", lesson: "1/1a" },
  { type: "Verb", word: "waschen", conj: "er wäscht", past: "hat gewaschen", translation: "يغسل", lesson: "4/11" },
  { type: "Verb", word: "wechseln", conj: "er wechselt", past: "hat gewechselt", translation: "يغير / يبدل", lesson: "4/6a" },
  { type: "Verb", word: "wecken", conj: "er weckt", past: "hat geweckt", translation: "يوقظ", lesson: "12/7a" },
  { type: "Nomen", article: "der", word: "Weg", plural: "-e", translation: "الطريق", lesson: "3/2a" },
  { type: "Verb", word: "wehtun", conj: "er tut weh", past: "hat wehgetan", translation: "يؤلم", lesson: "8/8b" },
  { type: "Adjektiv", word: "weiß", translation: "أبيض", lesson: "9/9a" },
  { type: "Adjektiv", word: "weit", translation: "بعيد", lesson: "3/1b" },
  { type: "Adverb", word: "weiter", translation: "أكثر / استمرار", lesson: "2/6c" },
  { type: "Pronomen", word: "welcher", translation: "أي (في السؤال)", lesson: "1/4a" },
  { type: "Nomen", article: "die", word: "Welt", plural: "-en", translation: "العالم", lesson: "3/9a" },
  { type: "Pronomen", word: "wem", translation: "لمن", lesson: "7/3c" },
  { type: "Adjektiv", word: "wenig", translation: "قليل", lesson: "4/9a" },
  { type: "Pronomen", word: "wer", translation: "من", lesson: "1/2a" },
  { type: "Verb", word: "werden", conj: "er wird", past: "ist geworden", translation: "يصبح", lesson: "6/3a" },
  { type: "Nomen", article: "der", word: "Westen", plural: "-", translation: "الغرب", lesson: "12/11a" },
  { type: "Nomen", article: "das", word: "Wetter", plural: "-", translation: "الطقس", lesson: "6/14a" },
  { type: "Adjektiv", word: "wichtig", translation: "مهم", lesson: "4/11" },
  { type: "Adverb", word: "wie", translation: "كيف", lesson: "1/1b" },
  { type: "Adverb", word: "wieder", translation: "مرة أخرى", lesson: "6/13a" },
  { type: "Verb", word: "wiederholen", conj: "er wiederholt", past: "hat wiederholt", translation: "يكرر", lesson: "8/4" },
  { type: "Verb", word: "wiegen", conj: "er wiegt", past: "hat gewogen", translation: "يزن", lesson: "8/5a" },
  { type: "Nomen", article: "der", word: "Wind", plural: "-e", translation: "الرياح", lesson: "12/11b" },
  { type: "Adjektiv", word: "windig", translation: "عاصف", lesson: "12/11c" },
  { type: "Nomen", article: "der", word: "Winter", plural: "-", translation: "الشتاء", lesson: "3/10a" },
  { type: "Pronomen", word: "wir", translation: "نحن", lesson: "1/2a" },
  { type: "Adjektiv", word: "wirklich", translation: "حقاً", lesson: "2/3b" },
  { type: "Verb", word: "wissen", conj: "er weiß", past: "hat gewusst", translation: "يعرف", lesson: "6/6a" },
  { type: "Adverb", word: "wo", translation: "أين", lesson: "1/4a" },
  { type: "Nomen", article: "die", word: "Woche", plural: "-n", translation: "الأسبوع", lesson: "2/7a" },
  { type: "Nomen", article: "das", word: "Wochenende", plural: "-n", translation: "عطلة نهاية الأسبوع", lesson: "2/3b" },
  { type: "Verb", word: "wohnen", conj: "er wohnt", past: "hat gewohnt", translation: "يسكن", lesson: "1/4a" },
  { type: "Nomen", article: "die", word: "Wohnung", plural: "-en", translation: "الشقة", lesson: "9/1a" },
  { type: "Nomen", article: "das", word: "Wohnzimmer", plural: "-", translation: "غرفة المعيشة", lesson: "9/1a" },
  { type: "Nomen", article: "die", word: "Wolke", plural: "-n", translation: "السحابة", lesson: "12/11c" },
  { type: "Verb", word: "wollen", conj: "er will", past: "hat gewollt", translation: "يريد", lesson: "5/11a" },
  { type: "Nomen", article: "das", word: "Wort", plural: "-er", translation: "الكلمة", lesson: "1/8b" },
  { type: "Nomen", article: "der", word: "Wunsch", plural: "-e", translation: "الرغبة / الأمنية", lesson: "9/3b" },
  { type: "Verb", word: "wünschen", conj: "er wünscht", past: "hat gewünscht", translation: "يتمنى", lesson: "12/3a" },

  // ================= حرف Z =================
  { type: "Nomen", article: "die", word: "Zahl", plural: "-en", translation: "الرقم", lesson: "1/6a" },
  { type: "Verb", word: "zahlen", conj: "er zahlt", past: "hat gezahlt", translation: "يدفع", lesson: "6/12a" },
  { type: "Nomen", article: "der", word: "Zahn", plural: "-e", translation: "السن", lesson: "8/6b" },
  { type: "Nomen", article: "der", word: "Zahnarzt", plural: "-e", translation: "طبيب الأسنان", lesson: "7/5e" },
  { type: "Verb", word: "zeigen", conj: "er zeigt", past: "hat gezeigt", translation: "يُري / يعرض", lesson: "1/8a" },
  { type: "Nomen", article: "die", word: "Zeit", plural: "-en", translation: "الوقت", lesson: "4/3a" },
  { type: "Nomen", article: "die", word: "Zeitschrift", plural: "-en", translation: "المجلة", lesson: "11/10a" },
  { type: "Nomen", article: "das", word: "Zelt", plural: "-e", translation: "الخيمة", lesson: "12/1b" },
  { type: "Adjektiv", word: "zentral", translation: "مركزي", lesson: "9/3c" },
  { type: "Nomen", article: "das", word: "Zentrum", plural: "Zentren", translation: "المركز", lesson: "9/3a" },
  { type: "Nomen", article: "der", word: "Zettel", plural: "-", translation: "الورقة / القصاصة", lesson: "8/12c" },
  { type: "Verb", word: "ziehen", conj: "er zieht", past: "hat gezogen", translation: "يسحب / ينتقل", lesson: "5/10c" },
  { type: "Nomen", article: "das", word: "Ziel", plural: "-e", translation: "الهدف", lesson: "3/1b" },
  { type: "Nomen", article: "das", word: "Zimmer", plural: "-", translation: "الغرفة", lesson: "2/7a" },
  { type: "Nomen", article: "der", word: "Zoo", plural: "-s", translation: "حديقة الحيوان", lesson: "12/5a" },
  { type: "Präposition", word: "zu", translation: "إلى", lesson: "1/8c" },
  { type: "Nomen", article: "der", word: "Zucker", plural: "-", translation: "السكر", lesson: "4/1a" },
  { type: "Adverb", word: "zuerst", translation: "أولاً", lesson: "1/7a" },
  { type: "Nomen", article: "der", word: "Zufall", plural: "-e", translation: "الصدفة", lesson: "7/5c" },
  { type: "Adjektiv", word: "zufrieden", translation: "راضٍ", lesson: "9/11a" },
  { type: "Nomen", article: "der", word: "Zug", plural: "-e", translation: "القطار", lesson: "3/1b" },
  { type: "Verb", word: "zuhören", conj: "er hört zu", past: "hat zugehört", translation: "يستمع", lesson: "1/7c" },
  { type: "Verb", word: "zumachen", conj: "er macht zu", past: "hat zugemacht", translation: "يغلق", lesson: "9/4f" },
  { type: "Adverb", word: "zurück", translation: "للخلف / عودة", lesson: "4/11" },
  { type: "Adverb", word: "zusammen", translation: "معاً", lesson: "4/4" },
  { type: "Präposition", word: "zwischen", translation: "بين", lesson: "9/6b" },
  { type: "Adjektiv", word: "zwölf", translation: "اثنا عشر", lesson: "1/6a" }
];

// ==========================================
// [2] محرك البحث والعرض والنوافذ
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("glossary-container");
    const searchInput = document.getElementById("search-input");
    const filterBtns = document.querySelectorAll(".filter-btn");
    const noResults = document.getElementById("no-results");

    let currentFilter = "all";
    let currentSearch = "";

       function renderGlossary() {
        if(!container) return;
        container.innerHTML = "";
        let count = 0;

        GLOSSARY_DATA.forEach(item => {
            if (currentFilter !== "all") {
                if (currentFilter === "Andere" && ["Nomen", "Verb", "Adjektiv"].includes(item.type)) return;
                if (currentFilter !== "Andere" && item.type !== currentFilter) return;
            }

            const searchLower = currentSearch.toLowerCase();
            const wordMatch = item.word.toLowerCase().includes(searchLower);
            const translationMatch = item.translation.includes(searchLower);
            
            if (currentSearch && !wordMatch && !translationMatch) return;

            const card = document.createElement("div");
            card.className = "glossary-card";

            // --- الرأس (الكلمة وزر الصوت) ---
            let headerHTML = `<div class="card-header"><div class="german-word">`;
            if (item.type === "Nomen" && item.article) {
                headerHTML += `<span class="article ${item.article}">${item.article}</span> `;
            }
            headerHTML += `${item.word} `;
            headerHTML += `<button class="audio-btn" onclick="event.stopPropagation(); speakWord('${item.article ? item.article + ' ' : ''}${item.word}')">🔊</button>`;
            headerHTML += `</div>`;

            let icon = "📝";
            if (item.type === "Verb") icon = "🏃";
            if (item.type === "Adjektiv") icon = "🎨";
            headerHTML += `<div title="${item.type}">${icon}</div></div>`;
            
            card.innerHTML = headerHTML;

            // --- الترجمة الأساسية (تظهر دائماً) ---
            card.innerHTML += `<div class="arabic-translation">${item.translation}</div>`;

            // --- التفاصيل المخفية (تظهر عند الضغط) ---
                       // --- التفاصيل المخفية (تظهر عند الضغط) ---
            let detailsHTML = `<div class="expanded-details">`;
            let hasDetails = false;

            if (item.plural) {
                detailsHTML += `<span><span class="label">الجمع:</span> ${item.plural}</span>`;
                hasDetails = true;
            }
            
            // 💡 هنا التعديل الخاص بجدول التصريف
            if (item.conj) {
                if (Array.isArray(item.conj)) {
                    // إذا كانت البيانات مصفوفة (النظام الجديد)
                    const pronouns = ["ich", "du", "er/sie/es", "wir", "ihr", "sie/Sie"];
                    detailsHTML += `<div class="conj-title">تصريف الفعل في المضارع:</div>`;
                    detailsHTML += `<div class="conj-grid">`;
                    item.conj.forEach((form, index) => {
                        detailsHTML += `
                            <div class="conj-row">
                                <span class="pron">${pronouns[index]}</span>
                            </div>
                            <div class="conj-row">
                                <span class="form">${form}</span>
                            </div>
                        `;
                    });
                    detailsHTML += `</div>`;
                } else {
                    // إذا كانت البيانات نص عادي (مثل الكلمات القديمة)
                    detailsHTML += `<span><span class="label">التصريف (هو/هي):</span> ${item.conj}</span>`;
                }
                hasDetails = true;
            }

            if (item.past) {
                detailsHTML += `<span><span class="label">الماضي:</span> ${item.past}</span>`;
                hasDetails = true;
            }
            detailsHTML += `<div class="lesson-badge">الدرس: ${item.lesson || '-'}</div>`;
            detailsHTML += `</div>`;
            
            if (hasDetails) card.innerHTML += detailsHTML;
            if (item.plural) {
                detailsHTML += `<span><span class="label">الجمع:</span> ${item.plural}</span>`;
                hasDetails = true;
            }
            if (item.conj) {
                detailsHTML += `<span><span class="label">التصريف:</span> ${item.conj}</span>`;
                hasDetails = true;
            }
            if (item.past) {
                detailsHTML += `<span><span class="label">الماضي:</span> ${item.past}</span>`;
                hasDetails = true;
            }
            detailsHTML += `<div class="lesson-badge">الدرس: ${item.lesson || '-'}</div>`;
            detailsHTML += `</div>`;
            
            if (hasDetails) card.innerHTML += detailsHTML;

            // --- حدث الضغط للتوسيع والإغلاق ---
            card.onclick = () => {
                // إغلاق أي بطاقة أخرى مفتوحة (اختياري)
                document.querySelectorAll('.glossary-card.expanded').forEach(c => {
                    if (c !== card) c.classList.remove('expanded');
                });
                // فتح/إغلاق البطاقة الحالية
                card.classList.toggle('expanded');
            };

            container.appendChild(card);
            count++;
        });

        if (count === 0) {
            if(noResults) noResults.style.display = "block";
        } else {
            if(noResults) noResults.style.display = "none";
        }
    }
    if(searchInput) {
        searchInput.addEventListener("input", (e) => {
            currentSearch = e.target.value.trim();
            renderGlossary();
        });
    }

    filterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            filterBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentFilter = btn.getAttribute("data-filter");
            renderGlossary();
        });
    });

    // العرض الأولي
    renderGlossary(); 
}); // <--- إغلاق حدث DOMContentLoaded

// ==========================================
// [3] الدوال العامة للنطق والنافذة المنبثقة
// ==========================================

// دالة النطق الصوتي
function speakWord(text) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = 'de-DE';
        u.rate = 0.9;
        window.speechSynthesis.speak(u);
    } else {
        alert('متصفحك لا يدعم النطق الصوتي.');
    }
}

// دالة إظهار النافذة المنبثقة
function showWordDetails(item) {
    const modal = document.getElementById('word-modal');
    const content = document.getElementById('modal-body-content');
    if(!modal || !content) return;

    let articleColor = "#2c3e50";
    if (item.article === "der") articleColor = "#2980b9";
    if (item.article === "die") articleColor = "#e74c3c";
    if (item.article === "das") articleColor = "#27ae60";

    let html = `<h2 style="text-align:center; font-size: 2rem; margin-bottom: 10px;">
        ${item.article ? `<span style="color:${articleColor}">${item.article}</span> ` : ''}
        ${item.word} 
        <button class="audio-btn" style="font-size:24px; vertical-align:middle; margin-right:10px;" onclick="speakWord('${item.article ? item.article + ' ' : ''}${item.word}')">🔊</button>
    </h2>`;
    
    html += `<p style="text-align:center; font-size:1.3rem; color:#16a085; font-weight:bold; margin-bottom: 25px;">${item.translation}</p>`;
    
    html += `<div style="background:#f8f9fa; padding: 20px; border-radius: 10px; direction: rtl;">`;
    
    if (item.plural) html += `<p style="margin-bottom:10px;"><strong>الجمع (Plural):</strong> <span style="color:#e67e22; font-weight:bold;">${item.plural}</span></p>`;
    if (item.conj) html += `<p style="margin-bottom:10px;"><strong>التصريف:</strong> <span style="color:#8e44ad; font-weight:bold;">${item.conj}</span></p>`;
    if (item.past) html += `<p style="margin-bottom:10px;"><strong>الماضي:</strong> <span style="color:#2980b9; font-weight:bold;">${item.past}</span></p>`;
    
    html += `<p><strong>الدرس:</strong> ${item.lesson || '-'}</p>`;
    html += `</div>`;
    
    content.innerHTML = html;
    modal.style.display = 'flex';
}

// دالة إغلاق النافذة
function closeWordModal() {
    document.getElementById('word-modal').style.display = 'none';
}

// إغلاق النافذة عند الضغط في الخارج
window.addEventListener('click', function(event) {
    const modal = document.getElementById('word-modal');
    if (event.target === modal) {
        closeWordModal();
    }
});
