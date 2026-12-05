/* ============================================================
   lessons.js — دروس Menschen A2.1 & A2.2 (النسخة الشاملة والمصححة)
   ============================================================ */

function w(word, ar, topic) {
  let plural = "—", akk = word, dat = word;
  if (word.startsWith("der ")) {
    plural = "die " + word.replace("der ", "");
    akk = "den " + word.replace("der ", "");
    dat = "dem " + word.replace("der ", "");
  } else if (word.startsWith("die ")) {
    plural = "die " + word.replace("die ", "") + "en";
    akk = word;
    dat = "der " + word.replace("die ", "");
  } else if (word.startsWith("das ")) {
    plural = "die " + word.replace("das ", "");
    akk = word;
    dat = "dem " + word.replace("das ", "");
  }
  return { de: word, ar: ar, plural: plural, akk: akk, dat: dat, topic: topic };
}

function v(verb, ar, p3, p4, p5, p6, type="regular") {
  let präsens = [];
  let topic = "";
  let präteritum = "";
  let perfekt = "";
  let finalType = type;

  if (Array.isArray(p3)) {
    präsens = p3;
    präteritum = p4;
    perfekt = p5;
    topic = p6 || "";
  } else {
    topic = p3;
    präteritum = p4;
    perfekt = p5;
    if (p6) finalType = p6;
    
    let stem = verb.endsWith("en") ? verb.slice(0, -2) : verb;
    if (verb.endsWith("eln")) stem = verb.slice(0, -3) + "el";
    if (verb.endsWith("ern")) stem = verb.slice(0, -3) + "er";
    präsens = [stem + "e", stem + "st", stem + "t", verb, stem + "t", verb];
  }

  return { de: verb, ar: ar, type: finalType, präsens: präsens, präteritum: präteritum, perfekt: perfekt, partizip: perfekt.split(' ').pop(), topic: topic };
}

function mc(question, options, correctIndex, explanation) {
  return { type: "choose", question: question, options: options, correct: correctIndex, explanation: explanation };
}
const LESSON_LEVELS = [
  { id: "A1.1", label: "📚 Netzwerk A1.1", available: true },
  { id: "A1.2", label: "📚 Netzwerk A1.2", available: true },
  { id: "A2.1", label: "📚 Menschen A2.1", available: true },
  { id: "A2.2", label: "📚 Menschen A2.2", available: true },
  { id: "B1", label: "📚 B1", available: false }
];
let currentLessonLevel = "A1.1";
let currentLessonId = null;

const LESSONS = [
     /* ============ Netzwerk Lektion 1 - Teil A ============ */
  {
    id: "NW1-L1-A",
    level: "A1.1",
    title: "Lektion 1 (Teil A): Hallo!",
    titleAr: "الدرس الأول (الجزء أ): التحيات والتعريف بالنفس",
    topic: "الأساسيات",
    emoji: "👋",
    description: "في هذا الجزء نتعلم التحيات الأساسية، كيف نقدم أنفسنا ونسأل عن الآخرين، ونتعلم تصريف الأفعال الأساسية مع الضمائر الشخصية.",
    image: "https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=800&q=80",
    text: "Nina: Hallo! Ich bin Nina. Und du?\nNiklas: Hallo Nina! Ich heiße Niklas. Wie geht's?\nNina: Danke, gut. Und dir?\nNiklas: Auch gut, danke.\n\nFrau Weber: Guten Tag! Mein Name ist Nina Weber.\nHerr Hansen: Guten Tag, Frau Weber! Ich heiße Oliver Hansen.",
    textAr: "نينا: مرحباً! أنا نينا. وأنت؟\nنيكلاس: مرحباً نينا! اسمي نيكلاس. كيف الحال؟\nنينا: شكراً، بخير. وأنت؟\nنيكلاس: بخير أيضاً، شكراً.\n\nالسيدة فيبر: طاب يومك! اسمي نينا فيبر.\nالسيد هانسن: طاب يومك سيدة فيبر! اسمي أوليفر هانسن.",
    words: ["Hallo", "Guten Tag", "Tschüs", "heißen", "kommen", "wohnen", "sein"],
    newWords: [
      // --- 15 كلمة (تحيات وتواصل) ---
      w("Hallo", "مرحباً", "تحية"),
      w("Guten Tag", "طاب يومك (رسمي)", "تحية"),
      w("Guten Morgen", "صباح الخير", "تحية"),
      w("Guten Abend", "مساء الخير", "تحية"),
      w("Gute Nacht", "تصبح على خير", "وداع"),
      w("Tschüs", "مع السلامة (غير رسمي)", "وداع"),
      w("Auf Wiedersehen", "إلى اللقاء (رسمي)", "وداع"),
      w("Wie geht's?", "كيف الحال؟ (غير رسمي)", "تحية"),
      w("Wie geht es Ihnen?", "كيف حالك؟ (رسمي)", "تحية"),
      w("Danke", "شكراً", "تحية"),
      w("der Name", "الاسم", "حياة"),
      w("die Adresse", "العنوان", "حياة"),
      w("die Telefonnummer", "رقم الهاتف", "تواصل"),
      w("die E-Mail-Adresse", "البريد الإلكتروني", "تواصل"),
      w("der Buchstabe", "الحرف الأبجدي", "لغة"),
      
      // --- 5 أفعال أساسية ---
      v("heißen", "يُسمى", ["heiße","heißt","heißt","heißen","heißt","heißen"], "hieß", "hat geheißen", "لغة", "unregelmäßig"),
      v("kommen", "يأتي", ["komme","kommst","kommt","kommen","kommt","kommen"], "kam", "ist gekommen", "حركة", "unregelmäßig"),
      v("wohnen", "يسكن", ["wohne","wohnst","wohnt","wohnen","wohnt","wohnen"], "wohnte", "hat gewohnt", "سكن"),
      v("sein", "يكون", ["bin","bist","ist","sind","seid","sind"], "war", "ist gewesen", "أساسيات", "unregelmäßig"),
      v("buchstabieren", "يتهجى", ["buchstabiere","buchstabierst","buchstabiert","buchstabieren","buchstabiert","buchstabieren"], "buchstabierte", "hat buchstabiert", "لغة")
    ],
    grammar: {
      title: "Verben, Personalpronomen und W-Fragen",
      titleAr: "تصريف الأفعال، الضمائر الشخصية، والأسئلة",
      explanation: `
        <h4>💡 1. تصريف الأفعال في المضارع (Präsens):</h4>
        <p>في اللغة الألمانية، الفعل يتغير شكله (نهايته) حسب الضمير. هناك أفعال منتظمة (تأخذ نهايات ثابتة) وأفعال شاذة (تتغير فيها حركة الجذر).</p>
        <table>
          <tr><th>الضمير (Pronomen)</th><th>sein (يكون) - شاذ</th><th>heißen (يُسمى) - منتظم</th><th>kommen (يأتي) - منتظم</th></tr>
          <tr><td>ich (أنا)</td><td>bin</td><td>heiße</td><td>komme</td></tr>
          <tr><td>du (أنت)</td><td>bist</td><td>heißt</td><td>kommst</td></tr>
          <tr><td>er/sie/es (هو/هي/هو)</td><td>ist</td><td>heißt</td><td>kommt</td></tr>
          <tr><td>wir (نحن)</td><td>sind</td><td>heißen</td><td>kommen</td></tr>
          <tr><td>ihr (أنتم)</td><td>seid</td><td>heißt</td><td>kommt</td></tr>
          <tr><td>sie/Sie (هم/حضرتك)</td><td>sind</td><td>heißen</td><td>kommen</td></tr>
        </table>
        <div class="rule-hint">💡 <b>ملاحظة:</b> الضمير <code>sie</code> (هم/هن) والضمير الرسمي <code>Sie</code> (حضرتك) يأخذان نفس تصريف الفعل دائماً.</div>

        <h4>💡 2. الجملة الخبرية (Aussagesatz):</h4>
        <p>القاعدة الذهبية في الألمانية: <b>الفعل المُصرّف يأتي دائماً في المركز الثاني (Position 2)</b>.</p>
        <ul>
          <li><b>Ich</b> (1) <b>heiße</b> (2) Nina.</li>
          <li><b>Ich</b> (1) <b>komme</b> (2) aus Deutschland.</li>
        </ul>

        <h4>💡 3. السؤال بأداة استفهام (W-Frage):</h4>
        <p>أدوات الاستفهام تبدأ بـ W (مثل: Wer, Wie, Woher, Wo). في هذه الحالة، الفعل يظل في المركز الثاني.</p>
        <table>
          <tr><th>W-Wort (1)</th><th>Verb (2)</th><th>Subjekt (3)</th><th>الترجمة</th></tr>
          <tr><td>Wie</td><td>heißt</td><td>du?</td><td>ما اسمك؟</td></tr>
          <tr><td>Woher</td><td>kommst</td><td>du?</td><td>من أين أنت؟</td></tr>
          <tr><td>Wo</td><td>wohnst</td><td>du?</td><td>أين تسكن؟</td></tr>
        </table>
      `
    },
    exercises: [
      mc("Hallo, ich _____ Nina.", ["bin", "bist", "ist"], 0, "مع الضمير 'ich' نستخدم 'bin' من تصريف فعل sein."),
      mc("Woher _______ du?", ["kommst", "kommt", "kommen"], 0, "مع الضمير 'du' نضيف حرف st للفعل، فتصبح kommst."),
      mc("___ heißen Sie? (السؤال الرسمي)", ["Wie", "Wo", "Woher"], 0, "للسؤال عن الاسم نستخدم 'Wie'."),
      mc("Mein Name ___ Oliver Hansen.", ["ist", "bin", "bist"], 0, "كلمة Name مفرد، والفعل sein معه (هو) يصبح ist."),
      mc("Wir ____ in Frankfurt.", ["wohnen", "wohnt", "wohnst"], 0, "مع الضمير wir (نحن)، الفعل المنتظم يأخذ النهاية en -> wohnen.")
    ]
  },

  /* ============ Netzwerk Lektion 1 - Teil B ============ */
  {
    id: "NW1-L1-B",
    level: "A1.1",
    title: "Lektion 1 (Teil B): Woher kommen Sie?",
    titleAr: "الدرس الأول (الجزء ب): البلدان، الأشياء، والرسمي/غير الرسمي",
    topic: "الأساسيات",
    emoji: "🌍",
    description: "في هذا الجزء نتعلم الفرق بين du و Sie، البلدان واللغات، ونستخرج مفردات من صور الكتاب (الأشياء اليومية).",
    image: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=800&q=80",
    text: "Selina: Woher kommen Sie, Frau Lang?\nFrau Lang: Ich komme aus Deutschland. Und wo wohnen Sie?\nSelina: Ich wohne in Frankfurt.\nFrau Lang: Welche Sprachen sprechen Sie?\nSelina: Ich spreche Spanisch, Englisch und Deutsch.",
    textAr: "سيلينا: من أين أنتِ يا سيدة لانغ؟\nالسيدة لانغ: أنا من ألمانيا. وأين تسكنين؟\nسيلينا: أنا أسكن في فرانكفورت.\nالسيدة لانغ: ما اللغات التي تتحدثينها؟\nسيلينا: أتحدث الإسبانية والإنجليزية والألمانية.",
    words: ["Kindergarten", "Handtuch", "Flasche", "Koffer", "Nudeln", "sprechen", "Deutschland"],
    newWords: [
      // --- 10 بلدان ولغات ---
      w("Deutschland", "ألمانيا", "بلدان"),
      w("Österreich", "النمسا", "بلدان"),
      w("die Schweiz", "سويسرا", "بلدان"),
      w("die Türkei", "تركيا", "بلدان"),
      w("die USA", "الولايات المتحدة", "بلدان"),
      w("Deutsch", "اللغة الألمانية", "لغات"),
      w("Englisch", "اللغة الإنجليزية", "لغات"),
      w("Spanisch", "اللغة الإسبانية", "لغات"),
      w("Arabisch", "اللغة العربية", "لغات"),
      w("Französisch", "اللغة الفرنسية", "لغات"),
      
      // --- 10 أشياء من صور الكتاب (Seite 8 & 9) ---
      w("das Handtuch", "المنشفة", "أشياء"),
      w("die Flasche", "الزجاجة", "أشياء"),
      w("der Koffer", "حقيبة السفر", "أشياء"),
      w("der Kindergarten", "روضة الأطفال", "أماكن"),
      w("das Butterbrot", "ساندويتش الزبدة", "طعام"),
      w("das Würstchen", "النقانق الصغيرة", "طعام"),
      w("der Kranke", "المريض", "أشخاص"),
      w("die Autobahn", "الطريق السريع", "أماكن"),
      w("die Nudeln", "المعكرونة", "طعام"),
      w("der Kaffee", "القهوة", "طعام"),

      // --- أفعال ---
      v("sprechen", "يتحدث", ["spreche","sprichst","spricht","sprechen","sprecht","sprechen"], "sprach", "hat gesprochen", "لغة", "unregelmäßig")
    ],
    grammar: {
      title: "du und Sie + Länder und Sprachen",
      titleAr: "الضمائر الرسمية وغير الرسمية + حروف الجر مع البلدان",
      explanation: `
        <h4>💡 1. du (غير رسمي) vs. Sie (رسمي):</h4>
        <p>اختيار الضمير يعتمد على العلاقة بين المتحدثين:</p>
        <div class="info-block">
          <div class="info-item">
            <strong>du (informell)</strong>
            للأصدقاء، العائلة، الأطفال، والزملاء المقربين.
            <br><br>
            <code>Wie heißt du?</code> (ما اسمك؟)
            <br>
            <code>Woher kommst du?</code> (من أين أنت؟)
            <br>
            <code>Wo wohnst du?</code> (أين تسكن؟)
          </div>
          <div class="info-item">
            <strong>Sie (formell)</strong>
            للغرباء، العمل، كبار السن، أو في المواقف الرسمية (تُكتب دائماً بحرف S كبير).
            <br><br>
            <code>Wie heißen Sie?</code> (ما اسمك؟)
            <br>
            <code>Woher kommen Sie?</code> (من أين أنت؟)
            <br>
            <code>Wo wohnen Sie?</code> (أين تسكن؟)
          </div>
        </div>
        <div class="rule-hint">💡 <b>انتبه:</b> عند استخدام <code>Sie</code>، نستخدم تصريف الفعل الخاص بالجمع <code>sie</code> (مثل: kommen, wohnen, heißen بدون إضافة حروف).</div>

        <h4>💡 2. حرف الجر aus (من) مع البلدان:</h4>
        <p>للسؤال عن الأصل (Woher? من أين؟)، نجيب باستخدام <code>aus</code> (من).</p>
        <ul>
          <li>مع معظم البلدان والمدن، لا نستخدم أداة: <br> <code>Ich komme aus Deutschland / aus Berlin.</code></li>
          <li>بعض البلدان مؤنث (die) وتأخذ حالة Dativ مع aus (تصبح der): <br> <code>Ich komme aus <b>der</b> Schweiz / aus <b>der</b> Türkei.</code></li>
          <li>بعض البلدان جمع (die) وتأخذ حالة Dativ (تصبح den): <br> <code>Ich komme aus <b>den</b> USA.</code></li>
        </ul>
      `
    },
    exercises: [
      mc("Das ist Frau Lang. ___ kommt aus Deutschland.", ["Sie", "Er", "Es"], 0, "Frau Lang مؤنث، والضمير الرسمي لها هو 'Sie'."),
      mc("Herr Hansen, woher kommen ___?", ["Sie", "du", "ihr"], 0, "في الخطاب الرسمي مع Herr Hansen نستخدم 'Sie'."),
      mc("Ich komme aus ___ Schweiz.", ["der", "die", "das"], 0, "كلمة Schweiz مؤنث (die)، ومع حرف الجر aus تأخذ Dativ لتصبح 'der'."),
      mc("Woher kommst du? - Ich komme ___ Italien.", ["aus", "in", "von"], 0, "للسؤال عن الأصل نستخدم حرف الجر aus (من)."),
      mc("Welche Sprache spricht man in Deutschland? - Man spricht ___.", ["Deutsch", "Englisch", "Spanisch"], 0, "اللغة التي يتحدث بها في ألمانيا هي الألمانية (Deutsch).")
    ]
  },
     /* ============ Netzwerk Lektion 2 - Teil A ============ */
  {
    id: "NW1-L2-A",
    level: "A1.1",
    title: "Lektion 2 (Teil A): Meine Hobbys",
    titleAr: "الدرس الثاني (الجزء أ): الهوايات والمواعيد",
    topic: "هوايات ووقت",
    emoji: "🎨",
    description: "في هذا الجزء نتعلم كيف نتحدث عن هواياتنا، أيام الأسبوع، وكيف نحدد موعداً مع صديق. كما نتعلم الأفعال التي تتغير حركة حروفها.",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80",
    text: "Max spielt gern Computer. Anna schwimmt gern.\nMax: Was machst du gern?\nAnna: Ich mache gern Sport. Spielst du gern Fußball?\nMax: Nein. Ich spiele gern Tennis und ich jogge. Joggen ist super. Gehen wir zusammen?\nAnna: Ja, gern. Wann?\nMax: Am Mittwoch?\nAnna: Nein, das geht leider nicht. Und am Freitag?\nMax: Ja, am Freitag ist gut.",
    textAr: "ماكس يحب لعب الكمبيوتر. آنا تحب السباحة.\nماكس: ماذا تحبين أن تفعلي؟\nآنا: أحب ممارسة الرياضة. هل تحب لعب كرة القدم؟\nماكس: لا. أحب لعب التنس وأمارس الركض. الركض رائع. هل نذهب معاً؟\nآنا: نعم، بكل سرور. متى؟\nماكس: يوم الأربعاء؟\nآنا: لا، هذا لا يناسبني للأسف. وماذا عن يوم الجمعة؟\nماكس: نعم، يوم الجمعة جيد.",
    words: ["fotografieren", "singen", "kochen", "schwimmen", "reisen", "lesen", "tanzen", "joggen"],
    newWords: [
      // --- 12 هواية (Hobbys) ---
      w("das Hobby", "الهواية", "هوايات"),
      w("die Musik", "الموسيقى", "هوايات"),
      w("das Kino", "السينما", "هوايات"),
      w("der Film", "الفيلم", "هوايات"),
      w("das Buch", "الكتاب", "هوايات"),
      w("das Fahrrad", "الدراجة", "هوايات"),
      w("der Sport", "الرياضة", "هوايات"),
      w("der Fußball", "كرة القدم", "رياضة"),
      w("der Tennis", "التنس", "رياضة"),
      v("gehen", "يذهب", ["gehe","gehst","geht","gehen","geht","gehen"], "ging", "ist gegangen", "حركة", "unregelmäßig"),
      v("machen", "يفعل / يصنع", ["mache","machst","macht","machen","macht","machen"], "machte", "hat gemacht", "حياة"),
      v("spielen", "يلعب", ["spiele","spielst","spielt","spielen","spielt","spielen"], "spielte", "hat gespielt", "رياضة"),
      
      // --- 7 أيام الأسبوع (Wochentage) ---
      w("der Tag", "اليوم", "وقت"),
      w("der Montag", "الاثنين", "وقت"),
      w("der Dienstag", "الثلاثاء", "وقت"),
      w("der Mittwoch", "الأربعاء", "وقت"),
      w("der Donnerstag", "الخميس", "وقت"),
      w("der Freitag", "الجمعة", "وقت"),
      w("der Samstag", "السبت", "وقت"),
      w("der Sonntag", "الأحد", "وقت"),
      
      // --- 3 أفعال مهمة (شاذة في المضارع) ---
      v("lesen", "يقرأ", ["lese","liest","liest","lesen","lest","lesen"], "las", "hat gelesen", "هوايات", "unregelmäßig"),
      v("sprechen", "يتحدث", ["spreche","sprichst","spricht","sprechen","sprecht","sprechen"], "sprach", "hat gesprochen", "تواصل", "unregelmäßig"),
      v("treffen (sich)", "يتقابل", ["treffe mich","triffst dich","trifft sich","treffen uns","trefft euch","treffen sich"], "traf", "hat getroffen", "تواصل", "unregelmäßig")
    ],
    grammar: {
      title: "Verben mit Vokalwechsel + Ja/Nein-Fragen",
      titleAr: "الأفعال الشاذة + الأسئلة بـ نعم/لا",
      explanation: `
        <h4>💡 1. الأفعال التي تتغير فيها حركة الحرف (Vokalwechsel):</h4>
        <p>بعض الأفعال في اللغة الألمانية تتغير فيها حركة الحرف (a, e, au) <b>فقط</b> مع الضميرين <code>du</code> (أنت) و <code>er/sie/es</code> (هو/هي).</p>
        <table>
          <tr><th>الضمير</th><th>lesen (يقرأ) - يتحول e إلى ie</th><th>sprechen (يتحدث) - يتحول e إلى i</th><th>fahren (يسافر) - يتحول a إلى ä</th></tr>
          <tr><td>ich</td><td>lese</td><td>spreche</td><td>fahre</td></tr>
          <tr><td>du</td><td><b>liest</b></td><td><b>sprichst</b></td><td><b>fährst</b></td></tr>
          <tr><td>er/sie/es</td><td><b>liest</b></td><td><b>spricht</b></td><td><b>fährt</b></td></tr>
          <tr><td>wir</td><td>lesen</td><td>sprechen</td><td>fahren</td></tr>
          <tr><td>ihr</td><td>lest</td><td>sprecht</td><td>fahrt</td></tr>
          <tr><td>sie/Sie</td><td>lesen</td><td>sprechen</td><td>fahren</td></tr>
        </table>
        <div class="rule-hint">💡 <b>ملاحظة:</b> الضمائر wir (نحن) و sie/Sie (هم/حضرتك) تأخذ دائماً شكل المصدر (Infinitiv) بدون أي تغيير.</div>

        <h4>💡 2. السؤال بـ نعم/لا (Ja/Nein-Frage):</h4>
        <p>إذا أردنا طرح سؤال تكون الإجابة عليه بـ "نعم" أو "لا"، نضع <b>الفعل المُصرّف في المركز الأول</b>، ثم الفاعل، ثم باقي الجملة.</p>
        <table>
          <tr><th>Verb (1)</th><th>Subjekt (2)</th><th>Rest</th><th>الترجمة</th></tr>
          <tr><td><b>Gehen</b></td><td>wir</td><td>ins Kino?</td><td>هل نذهب إلى السينما؟</td></tr>
          <tr><td><b>Spielst</b></td><td>du</td><td>gern Fußball?</td><td>هل تحب لعب كرة القدم؟</td></tr>
        </table>
        <p>الإجابة تكون: <code>Ja</code> (نعم) أو <code>Nein</code> (لا).</p>

        <h4>💡 3. حرف الجر am مع الأيام:</h4>
        <p>للتحدث عن يوم محدد، نستخدم <code>am</code> (اختصار an + dem).</p>
        <ul>
          <li><code>Am Montag</code> (يوم الاثنين).</li>
          <li><code>Am Freitag</code> (يوم الجمعة).</li>
        </ul>
      `
    },
    exercises: [
      mc("___ du gern Bücher? (lesen)", ["Lese", "Liest", "Lesen"], 1, "الفعل lesen مع الضمير du يتغير إلى liest (e -> ie)."),
      mc("Er ___ sehr gut Deutsch. (sprechen)", ["spreche", "sprichst", "spricht"], 2, "الفعل sprechen مع الضمير er يتغير إلى spricht (e -> i)."),
      mc("___ wir ins Kino? (Ja/Nein-Frage)", ["Gehen", "Geht", "Gehe"], 0, "في السؤال، نضع الفعل أولاً. مع wir يكون الفعل Gehen."),
      mc("Wir treffen uns ___ Dienstag.", ["in", "am", "an"], 1, "للتحدث عن يوم محدد نستخدم am (am Dienstag)."),
      mc("Was machst du gern? - Ich ___ gern.", ["koche", "kochst", "kocht"], 0, "مع الضمير ich، الفعل المنتظم يأخذ النهاية e -> koche.")
    ]
  },

  /* ============ Netzwerk Lektion 2 - Teil B ============ */
  {
    id: "NW1-L2-B",
    level: "A1.1",
    title: "Lektion 2 (Teil B): Mein Beruf",
    titleAr: "الدرس الثاني (الجزء ب): المهن، أدوات التعريف، والجمع",
    topic: "عمل وقواعد",
    emoji: "💼",
    description: "في هذا الجزء نتعلم أسماء المهن، كيف نسأل عن وقت العمل، ونتعلم قواعد هامة جداً (أدوات التعريف والجمع).",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80",
    text: "A: Ich bin Taxifahrer und ich bin 22 Jahre alt. Ich arbeite pro Woche 24 Stunden.\nB: Ich bin Studentin und arbeite in zwei Restaurants. Ich arbeite pro Woche 46 Stunden, meistens am Abend.\nC: Ich bin Ärztin bei 'Taxi-Zentral'. Ich fahre 68.000 Kilometer pro Jahr.\nD: Ich bin Krankenpfleger und arbeite in einem Krankenhaus. Wir arbeiten auch nachts und am Wochenende.",
    textAr: "أ: أنا سائق تاكسي وعمري 22 عاماً. أعمل 24 ساعة في الأسبوع.\nب: أنا طالبة وأعمل في مطعمين. أعمل 46 ساعة في الأسبوع، غالباً في المساء.\nج: أنا طبيبة في 'تاكسي-زينترال'. أقود 68,000 كيلومتر في السنة.\nد: أنا ممرض وأعمل في مستشفى. نحن نعمل أيضاً ليلاً وفي عطلة نهاية الأسبوع.",
    words: ["der Beruf", "der Taxifahrer", "die Studentin", "die Ärztin", "der Kellner", "der Stift", "die Straße", "das Buch"],
    newWords: [
      // --- 10 مهن (Berufe) ---
      w("der Beruf", "المهنة", "عمل"),
      w("der Taxifahrer", "سائق التاكسي", "عمل"),
      w("die Studentin", "الطالبة", "دراسة"),
      w("der Student", "الطالب", "دراسة"),
      w("die Ärztin", "الطبيبة", "عمل"),
      w("der Arzt", "الطبيب", "عمل"),
      w("der Kellner", "النادل", "عمل"),
      w("die Kellnerin", "النادلة", "عمل"),
      w("der Lehrer", "المعلم", "عمل"),
      w("die Lehrerin", "المعلمة", "عمل"),
      
      // --- 10 أشياء (Gegenstände) ---
      w("der Stift", "القلم", "أشياء"),
      w("der Computer", "الكمبيوتر", "أشياء"),
      w("das Auto", "السيارة", "أشياء"),
      w("das Geld", "المال", "أشياء"),
      w("die Straße", "الشارع", "أشياء"),
      w("das Glas", "الكأس / الزجاج", "أشياء"),
      w("der Schlüssel", "المفتاح", "أشياء"),
      w("das Medikament", "الدواء", "صحة"),
      w("die Rechnung", "الفاتورة", "عمل"),
      w("die Tablette", "الحبة (الدواء)", "صحة"),
      
      // --- 5 أفعال ---
      v("arbeiten", "يعمل", ["arbeite","arbeitest","arbeitet","arbeiten","arbeitet","arbeiten"], "arbeitete", "hat gearbeitet", "عمل"),
      v("studieren", "يدرس (جامعة)", ["studiere","studierst","studiert","studieren","studiert","studieren"], "studierte", "hat studiert", "دراسة"),
      v("haben", "يملك / لديه", ["habe","hast","hat","haben","habt","haben"], "hatte", "hat gehabt", "أساسيات", "unregelmäßig"),
      v("fahren", "يسافر / يقود", ["fahre","fährst","fährt","fahren","fahrt","fahren"], "fuhr", "ist gefahren", "حركة", "unregelmäßig"),
      v("bekommen", "يحصل على", ["bekomme","bekommst","bekommt","bekommen","bekommt","bekommen"], "bekam", "hat bekommen", "حياة", "unregelmäßig")
    ],
    grammar: {
      title: "Bestimmter Artikel & Pluralformen",
      titleAr: "أدوات التعريف (der, die, das) وقواعد الجمع",
      explanation: `
        <h4>💡 1. أدوات التعريف (Bestimmter Artikel):</h4>
        <p>في اللغة الألمانية، كل اسم له جنس (مذكر، مؤنث، محايد). يجب حفظ الاسم مع أداته.</p>
        <div class="info-block">
          <div class="info-item">
            <strong>der (مذكر - maskulin)</strong>
            <code>der Stift</code> (القلم)<br>
            <code>der Computer</code> (الكمبيوتر)
          </div>
          <div class="info-item">
            <strong>das (محايد - neutrum)</strong>
            <code>das Buch</code> (الكتاب)<br>
            <code>das Auto</code> (السيارة)
          </div>
          <div class="info-item">
            <strong>die (مؤنث - feminin)</strong>
            <code>die Tablette</code> (الحبة)<br>
            <code>die Straße</code> (الشارع)
          </div>
          <div class="info-item">
            <strong>die (جمع - Plural)</strong>
            <code>die Bücher</code> (الكتب)<br>
            <code>die Autos</code> (السيارات)
          </div>
        </div>
        <div class="rule-hint">💡 <b>قاعدة ذهبية:</b> أداة التعريف للجمع هي دائماً <code>die</code>، بغض النظر عن جنس الكلمة في المفرد.</div>

        <h4>💡 2. نهايات الجمع (Pluralendungen):</h4>
        <p>عند تحويل الاسم من المفرد إلى الجمع، تتغير نهايته. هناك 5 نهايات أساسية:</p>
        <table>
          <tr><th>النهاية</th><th>المفرد (Singular)</th><th>الجمع (Plural)</th></tr>
          <tr><td><b>-e</b></td><td>der Stift</td><td>die Stift<b>e</b></td></tr>
          <tr><td><b>-en</b> (أو -n)</td><td>die Stunde</td><td>die Stunde<b>n</b></td></tr>
          <tr><td><b>-er</b> (أو -¨er)</td><td>das Buch</td><td>die Büch<b>er</b></td></tr>
          <tr><td><b>-s</b></td><td>das Auto</td><td>die Auto<b>s</b></td></tr>
          <tr><td><b>-</b> (بدون تغيير، قد نضيف Umlaut)</td><td>der Lehrer</td><td>die Lehrer</td></tr>
        </table>
        <p><b>ملاحظة:</b> الأسماء المؤنثة غالباً تأخذ النهاية <code>-en</code>، والأسماء المذكرة والمحايدة غالباً تأخذ <code>-e</code> أو <code>-er</code>.</p>

        <h4>💡 3. الأرقام فوق 20 (Zahlen ab 20):</h4>
        <p>في الألمانية، نبدأ بالرقم الصغير (الآحاد) ثم "und" ثم الرقم الكبير (العشرات).</p>
        <ul>
          <li>21 = <code>einundzwanzig</code> (واحد وعشرون)</li>
          <li>32 = <code>zweiunddreißig</code> (اثنان وثلاثون)</li>
          <li>45 = <code>fünfundvierzig</code> (خمسة وأربعون)</li>
        </ul>
      `
    },
    exercises: [
      mc("Was ist der Artikel für 'Buch'?", ["der", "die", "das"], 2, "كلمة Buch محايدة (das Buch)."),
      mc("Wie lautet der Plural von 'der Stift'?", ["die Stifte", "die Stiften", "die Stifts"], 0, "الكلمات المذكرة غالباً تأخذ النهاية -e في الجمع (die Stifte)."),
      mc("Wie lautet der Plural von 'das Auto'?", ["die Autos", "die Auten", "die Autoe"], 0, "الكلمات التي تنتهي بحروف لاتينية أجنبية (مثل o) غالباً تأخذ -s في الجمع (die Autos)."),
      mc("Wie sagt man '45' auf Deutsch?", ["fünfundvierzig", "vierzigundfünf", "fünfvierzig"], 0, "في الألمانية نبدأ بالآحاد: fünf (5) und (و) vierzig (40)."),
      mc("Ich ___ bei einer Firma. (arbeiten)", ["arbeite", "arbeitest", "arbeitet"], 0, "مع الضمير ich نستخدم arbeite.")
    ]
  },
     /* ============ Netzwerk Lektion 3 - Teil A ============ */
  {
    id: "NW1-L3-A",
    level: "A1.1",
    title: "Lektion 3 (Teil A): In Hamburg",
    titleAr: "الدرس الثالث (الجزء أ): في هامبورغ (الأماكن والمواصلات)",
    topic: "مدينة ومواصلات",
    emoji: "🚕",
    description: "في هذا الجزء نتعلم أسماء الأماكن في المدينة، وسائل المواصلات، وكيف نسأل عن الطريق ونعطي التوجيهات. كما نتعلم أداة النفي (kein).",
    image: "https://images.unsplash.com/photo-1519677100203-a0e668c92439?auto=format&fit=crop&w=800&q=80",
    text: "Taxifahrer: Guten Tag. Zum Hotel „Michel“ bitte.\nGast: Moin. Hotel „Michel“, okay. Kennen Sie Hamburg?\nGast: Nein.\nTaxifahrer: Na, das ist der Bahnhof. Und das hier rechts ist die Kunsthalle. Das ist ein Museum.\nGast: Interessant. Und wie heißt der See?\nTaxifahrer: See? Das ist kein See, das ist ein Fluss. Der Fluss heißt Alster.\nGast: Ach so. Und was ist das? Ist das eine Kirche?\nTaxifahrer: Nein, das ist das Rathaus.\nGast: Ah ja. Hier ist eine Kirche. Das ist die Michaeliskirche.",
    textAr: "سائق التاكسي: طاب يومك. إلى فندق ميشيل من فضلك.\nالضيف: مرحباً. فندق ميشيل، حسناً. هل تعرف هامبورغ؟\nالضيف: لا.\nسائق التاكسي: حسناً، هذه هي محطة القطار. وهذا على اليمين هو قاعة الفنون. إنه متحف.\nالضيف: مثير للاهتمام. وما اسم البحيرة؟\nسائق التاكسي: بحيرة؟ هذه ليست بحيرة، هذا نهر. النهر اسمه ألستر.\nالضيف: آه فهمت. وما هذا؟ هل هذه كنيسة؟\nسائق التاكسي: لا، هذا مبنى البلدية (العمادة).\nالضيف: آه نعم. هنا توجد كنيسة. هذه كنيسة ميشيل.",
    words: ["der Bahnhof", "der Hafen", "die Kirche", "das Rathaus", "der Bus", "die U-Bahn", "das Fahrrad"],
    newWords: [
      // --- 12 مكان (Orte) ---
      w("der Bahnhof", "محطة القطار", "مدينة"),
      w("der Hafen", "الميناء", "مدينة"),
      w("die Kirche", "الكنيسة", "مدينة"),
      w("das Rathaus", "مبنى البلدية", "مدينة"),
      w("das Museum", "المتحف", "مدينة"),
      w("der See", "البحيرة", "طبيعة"),
      w("der Fluss", "النهر", "طبيعة"),
      w("die Straße", "الشارع", "مدينة"),
      w("die Brücke", "الجسر", "مدينة"),
      w("das Hotel", "الفندق", "سفر"),
      w("das Theater", "المسرح", "مدينة"),
      w("der Park", "الحديقة", "مدينة"),

      // --- 6 مواصلات وتوجيهات (Verkehr) ---
      w("der Bus", "الباص / الحافلة", "مواصلات"),
      w("die U-Bahn", "مترو الأنفاق", "مواصلات"),
      w("das Fahrrad", "الدراجة", "مواصلات"),
      w("zu Fuß", "على الأقدام", "مواصلات"),
      w("links", "يسار", "توجيهات"),
      w("rechts", "يمين", "توجيهات"),
      w("geradeaus", "على طول / مستقيم", "توجيهات"),

      // --- أفعال ---
      v("suchen", "يبحث عن", ["suche","suchst","sucht","suchen","sucht","suchen"], "suchte", "hat gesucht", "حياة"),
      v("finden", "يجد", ["finde","findest","findet","finden","findet","finden"], "fand", "hat gefunden", "حياة", "unregelmäßig"),
      v("gehen", "يذهب (على الأقدام)", ["gehe","gehst","geht","gehen","geht","gehen"], "ging", "ist gegangen", "حركة", "unregelmäßig"),
      v("fahren", "يذهب (بمركبة)", ["fahre","fährst","fährt","fahren","fahrt","fahren"], "fuhr", "ist gefahren", "حركة", "unregelmäßig")
    ],
    grammar: {
      title: "Negationsartikel (kein/keine) & Imperativ mit Sie",
      titleAr: "أداة النفي (ليس / لا يوجد) & صيغة الأمر الرسمية",
      explanation: `
        <h4>💡 1. أداة النفي (Negationsartikel: kein / keine):</h4>
        <p>للنفي في اللغة الألمانية، إذا كان لدينا اسم <b>بدون</b> أداة تعريف (أي مع أداة نكرة ein/eine أو بدون أداة)، نستخدم <code>kein</code> أو <code>keine</code> بدلاً من <code>nicht</code>.</p>
        <table>
          <tr><th>الجنس</th><th>الأداة المثبتة</th><th>أداة النفي</th><th>مثال</th></tr>
          <tr><td>مذكر (maskulin)</td><td>ein</td><td><b>kein</b></td><td>Das ist <b>kein</b> Bus. (هذا ليس باصاً).</td></tr>
          <tr><td>محايد (neutrum)</td><td>ein</td><td><b>kein</b></td><td>Das ist <b>kein</b> Auto.</td></tr>
          <tr><td>مؤنث (feminin)</td><td>eine</td><td><b>keine</b></td><td>Das ist <b>keine</b> U-Bahn. (هذا ليس مترو).</td></tr>
          <tr><td>جمع (Plural)</td><td>- (بدون أداة)</td><td><b>keine</b></td><td>Das sind <b>keine</b> Fahrräder.</td></tr>
        </table>
        <div class="rule-hint">💡 <b>انتبه:</b> إذا كان الاسم معرفاً بـ (der/die/das)، نستخدم <code>nicht</code> للنفي (مثال: Das ist <b>nicht</b> der Bahnhof).</div>

        <h4>💡 2. صيغة الأمر الرسمية (Imperativ mit Sie):</h4>
        <p>عند إعطاء توجيهات أو أوامر لشخص بصيغة رسمية (حضرتك)، نستخدم صيغة الأمر. الفعل يأتي في المركز الأول، ثم الضمير <code>Sie</code>، ثم باقي الجملة.</p>
        <ul>
          <li><b>Gehen Sie</b> geradeaus! (اذهب على طول!)</li>
          <li><b>Fahren Sie</b> rechts! (قُد إلى اليمين!)</li>
        </ul>
        <p>لاحظ أن الفعل <code>gehen</code> في صيغة الأمر مع Sie يصبح <code>Gehen</code> (بدون نهايات إضافية).</p>
      `
    },
    exercises: [
      mc("Ist das ein Bus? - Nein, das ist ___ Bus. Das ist eine U-Bahn.", ["nicht", "kein", "keine"], 1, "كلمة Bus مذكر (der Bus)، لذا ننفيها بـ kein."),
      mc("Ist das eine Kirche? - Nein, das ist ___ Kirche. Das ist ein Museum.", ["nicht", "kein", "keine"], 2, "كلمة Kirche مؤنث (die Kirche)، لذا ننفيها بـ keine."),
      mc("Sind das Fahrräder? - Nein, das sind ___ Fahrräder.", ["nicht", "kein", "keine"], 2, "الجمع يُنفى دائماً بـ keine."),
      mc("___ Sie bitte geradeaus! (صيغة الأمر)", ["Gehen", "Geht", "Gehe"], 0, "صيغة الأمر الرسمية مع Sie تكون Gehen Sie."),
      mc("Entschuldigung, wo ist der Bahnhof? - Das ist ganz einfach. Gehen Sie ___ und dann links.", ["geradeaus", "links", "rechts"], 0, "للدلالة على المسير المستمر نستخدم geradeaus.")
    ]
  },

  /* ============ Netzwerk Lektion 3 - Teil B ============ */
  {
    id: "NW1-L3-B",
    level: "A1.1",
    title: "Lektion 3 (Teil B): Events und Jahreszeiten",
    titleAr: "الدرس الثالث (الجزء ب): الفعاليات وفصول السنة",
    topic: "طبيعة وفنون",
    emoji: "🌳",
    description: "في هذا الجزء نتعلم الشهور وفصول السنة، كيف نتحدث عن الفعاليات الفنية (مثل المسرح والحفلات)، ونتعلم أدوات التعريف والصفة مع فعل sein.",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80",
    text: "In Hamburg gibt es viele Events. Im Winter gehen die Leute oft ins Theater oder ins Museum. Im Sommer kann man im Park Fahrrad fahren oder schwimmen. Im Frühling und Herbst gibt es oft Musik-Festivals.\nDer Michel ist das Symbol von Hamburg. Der Turm ist 132 Meter hoch. Das ist sehr groß!",
    textAr: "في هامبورغ توجد فعاليات كثيرة. في الشتاء يذهب الناس غالباً إلى المسرح أو المتحف. في الصيف يمكنك ركوب الدراجة في الحديقة أو السباحة. في الربيع والخريف غالباً ما توجد مهرجانات موسيقية.\nميشيل هو رمز هامبورغ. البرج يبلغ ارتفاعه 132 متراً. هذا كبير جداً!",
    words: ["der Frühling", "der Sommer", "der Herbst", "der Winter", "das Konzert", "das Festival", "der Turm"],
    newWords: [
      // --- الفصول والشهور (Jahreszeiten und Monate) ---
      w("der Frühling", "الربيع", "فصول"),
      w("der Sommer", "الصيف", "فصول"),
      w("der Herbst", "الخريف", "فصول"),
      w("der Winter", "الشتاء", "فصول"),
      w("der Monat", "الشهر", "وقت"),
      w("der Januar", "يناير", "شهور"),
      w("der Februar", "فبراير", "شهور"),
      w("der März", "مارس", "شهور"),
      w("der April", "أبريل", "شهور"),
      w("der Mai", "مايو", "شهور"),
      w("der Juni", "يونيو", "شهور"),
      w("der Juli", "يوليو", "شهور"),
      w("der August", "أغسطس", "شهور"),
      w("der September", "سبتمبر", "شهور"),
      w("der Oktober", "أكتوبر", "شهور"),
      w("der November", "نوفمبر", "شهور"),
      w("der Dezember", "ديسمبر", "شهور"),
      
      // --- فعاليات (Events) ---
      w("das Konzert", "الحفل الموسيقي", "فنون"),
      w("das Festival", "المهرجان", "فنون"),
      w("das Orchester", "الأوركسترا", "فنون"),
      w("der Turm", "البرج", "مدينة"),
      w("hoch", "مرتفع / عالي", "صفات"),
      w("groß", "كبير", "صفات"),
      w("alt", "قديم", "صفات"),
      w("neu", "جديد", "صفات"),
      
      // --- أفعال ---
      v("besuchen", "يزور", ["besuche","besuchst","besucht","besuchen","besucht","besuchen"], "besuchte", "hat besucht", "سفر"),
      v("stattfinden", "يُقام / يحدث", ["finde statt","findest statt","findet statt","finden statt","findet statt","finden statt"], "fand statt", "hat stattgefunden", "فنون", "trennbar"),
      v("schwimmen", "يسبح", ["schwimme","schwimmst","schwimmt","schwimmen","schwimmt","schwimmen"], "schwamm", "ist geschwommen", "رياضة", "unregelmäßig")
    ],
    grammar: {
      title: "Bestimmter vs. Unbestimmter Artikel & Adjektiv mit sein",
      titleAr: "أدوات التعريف والنكرة + الصفة مع فعل sein",
      explanation: `
        <h4>💡 1. أدوات النكرة (unbestimmter Artikel) وأدوات التعريف (bestimmter Artikel):</h4>
        <p>نستخدم أداة النكرة (ein/eine) عندما نذكر شيئاً <b>لأول مرة</b> أو غير معروف. ونستخدم أداة التعريف (der/die/das) عندما يكون الشيء <b>معروفاً</b> أو نذكره للمرة الثانية.</p>
        <table>
          <tr><th>الجنس</th><th>أداة النكرة (جديد)</th><th>أداة التعريف (معروف)</th></tr>
          <tr><td>مذكر</td><td>Das ist <b>ein</b> Hafen.</td><td>Das ist <b>der</b> Hafen von Hamburg.</td></tr>
          <tr><td>محايد</td><td>Das ist <b>ein</b> Hotel.</td><td>Das ist <b>das</b> Hotel „Michel“.</td></tr>
          <tr><td>مؤنث</td><td>Das ist <b>eine</b> Straße.</td><td>Das ist <b>die</b> Straße „Müllerstraße“.</td></tr>
        </table>

        <h4>💡 2. الصفة مع فعل sein (Adjektiv mit sein):</h4>
        <p>عندما نصف شيئاً باستخدام فعل الكينونة (sein)، فإن الصفة تأتي في <b>نهاية الجملة</b> ولا تأخذ أي نهايات إضافية.</p>
        <ul>
          <li>Der Turm <b>ist</b> 132 Meter <b>hoch</b>. (البرج يبلغ ارتفاعه 132 متراً).</li>
          <li>Der Hafen <b>ist groß</b>. (الميناء كبير).</li>
          <li>Das Hotel <b>ist neu</b>. (الفندق جديد).</li>
        </ul>
        <div class="rule-hint">💡 <b>قاعدة:</b> الصفة بعد <code>sein</code> تبقى دائماً في شكلها الأصلي (بدون إضافات) ولا تتأثر بجنس الاسم.</div>
      `
    },
    exercises: [
      mc("Das ist ___ Kirche. Die Kirche ist alt.", ["ein", "eine", "der"], 1, "كلمة Kirche مؤنث (die)، لذا نستخدم أداة النكرة eine."),
      mc("Das ist ___ Bahnhof. Der Bahnhof heißt Hamburg-Altona.", ["ein", "eine", "das"], 0, "كلمة Bahnhof مذكر (der)، لذا نستخدم أداة النكرة ein."),
      mc("Der Turm ___ 112 Meter hoch.", ["hat", "ist", "sind"], 1, "لوصف الارتفاع نستخدم فعل sein مع الصفة hoch."),
      mc("Der Hafen ist sehr ___.", ["grossen", "groß", "große"], 1, "الصفة بعد فعل sein تبقى بدون نهايات (groß)."),
      mc("Wann ist es warm? - Im ___.", ["Winter", "Sommer", "Herbst"], 1, "الجو يكون دافئاً في الصيف (Sommer).")
    ]
  },
     /* ============ Plattform: Städte in D-A-CH ============ */
  {
    id: "NW1-PLAT-STADT",
    level: "A1.1",
    title: "Plattform: Städte in D-A-CH",
    titleAr: "المنصة: مدن في ألمانيا والنمسا وسويسرا (فهم المقروء)",
    topic: "ثقافة وجغرافيا",
    emoji: "🏙️",
    description: "في هذا القسم نقرأ نصوصاً حقيقية عن مدن مشهورة (زيورخ، فيينا، كولونيا...)، ونتعلم مفردات جديدة عن المدن والمعالم السياحية.",
    image: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=800&q=80",
    text: `
      <b>Zürich (ca. 410.000 Einwohner)</b><br>
      Die Stadt liegt direkt an einem See. Er ist 40 Kilometer lang. Eine Rundfahrt mit dem Schiff dauert 1,5 Stunden.<br><br>
      
      <b>Wien (ca. 1,9 Millionen Einwohner)</b><br>
      Der Stephansdom ist eine Kirche im Stadt-Zentrum. Sie ist sehr schön und das Dach hat viele Farben.<br><br>
      
      <b>Köln (über 1 Million Einwohner)</b><br>
      Eine Brücke mit Aussicht. Hier fahren jeden Tag 1.220 Züge über den Rhein. Und der Bahnhof ist direkt neben dem Dom.<br><br>
      
      <b>Genf (ca. 200.500 Einwohner)</b><br>
      Hier sprechen alle Französisch. Der „Jet d'Eau“ – die Wasserfontäne im See – ist sehr bekannt. Sie ist 140 Meter hoch.
    `,
    textAr: "زيورخ (حوالي 410,000 نسمة): تقع المدينة مباشرة على بحيرة يبلغ طولها 40 كيلومتراً. تستغرق الرحلة بالقارب 1.5 ساعة.\n\nفيينا (حوالي 1.9 مليون نسمة): كاتدرائية ستيفان هي كنيسة في وسط المدينة. إنها جميلة جداً والسقف له ألوان كثيرة.\n\nكولونيا (أكثر من مليون نسمة): جسر مع إطلالة. هنا تمر 1220 قطاراً يومياً فوق نهر الراين. ومحطة القطار بجوار الكاتدرائية مباشرة.\n\nجنيف (حوالي 200,500 نسمة): هنا يتحدث الجميع الفرنسية. نافورة 'Jet d'Eau' في البحيرة مشهورة جداً. يبلغ ارتفاعها 140 متراً.",
    words: ["die Stadt", "der See", "die Kirche", "die Brücke", "der Zug"],
    newWords: [
      w("die Stadt", "المدينة", "أماكن"),
      w("der Einwohner", "الساكن / عدد السكان", "ثقافة"),
      w("der See", "البحيرة", "طبيعة"),
      w("die Rundfahrt", "الجولة / الرحلة الدائرية", "سفر"),
      w("das Schiff", "السفينة / القارب", "سفر"),
      w("die Kirche", "الكنيسة", "ثقافة"),
      w("das Dach", "السقف", "منزل"),
      w("die Farbe", "اللون", "صفات"),
      w("die Brücke", "الجسر", "أماكن"),
      w("die Aussicht", "الإطلالة / المنظر", "طبيعة"),
      w("der Zug", "القطار", "مواصلات"),
      w("der Bahnhof", "محطة القطار", "مواصلات"),
      w("der Dom", "الكاتدرائية", "ثقافة"),
      w("die Wasserfontäne", "نافورة المياه", "طبيعة"),
      w("bekannt", "مشهور / معروف", "صفات"),
      w("hoch", "مرتفع", "صفات"),
      w("lang", "طويل", "صفات")
    ],
    grammar: {
      title: "Textverständnis (فهم النصوص)",
      titleAr: "كيف تقرأ نصاً وتستخرج المعلومات؟",
      explanation: `
        <h4>💡 نصائح لفهم النصوص الألمانية:</h4>
        <ul>
          <li>لا تحاول ترجمة كل كلمة. ابحث عن <b>الأسماء (Nomen)</b> و <b>الأفعال (Verben)</b> الأساسية.</li>
          <li>الأرقام (مثل 410.000 Einwohner) تعني "عدد السكان".</li>
          <li>الكلمات الدولية (مثل Museum, Theater, Festival) غالباً ما تكون بنفس المعنى في لغتك.</li>
          <li>اقرأ السؤال أولاً، ثم ابحث عن الكلمة المفتاحية في النص.</li>
        </ul>
      `
    },
    exercises: [
      mc("Wie viele Einwohner hat Wien?", ["ca. 410.000", "ca. 1,9 Millionen", "über 1 Million"], 1, "حسب النص، فيينا (Wien) لديها حوالي 1.9 مليون نسمة."),
      mc("Wo spricht man Französisch?", ["In Zürich", "In Wien", "In Genf"], 2, "حسب النص، في جنيف (Genf) يتحدث الجميع الفرنسية."),
      mc("Was ist der Stephansdom?", ["Ein Bahnhof", "Eine Kirche", "Ein Fluss"], 1, "حسب النص، Stephansdom هي كنيسة (Kirche) في فيينا."),
      mc("Wie hoch ist die Wasserfontäne in Genf?", ["40 Meter", "140 Meter", "400 Meter"], 1, "النص يقول: Sie ist 140 Meter hoch.")
    ]
  },

  /* ============ Plattform: Personen-Memo ============ */
  {
    id: "NW1-PLAT-PERS",
    level: "A1.1",
    title: "Plattform: Personen-Memo",
    titleAr: "المنصة: مشاهير (المهن والهوايات)",
    topic: "ثقافة وأشخاص",
    emoji: "🤩",
    description: "نقرأ نصوصاً قصيرة عن شخصيات مشهورة في ألمانيا والنمسا وسويسرا، ونتعلم كيف نصف شخصاً (مهنتهم، هواياتهم، وأين يعيشون).",
    image: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=800&q=80",
    text: `
      <b>1. Christoph Waltz:</b> Er ist aus Österreich und in Hollywood populär. Er ist Theater- und Film-Schauspieler und lebt in Berlin, London und Los Angeles.<br><br>
      <b>2. Anke Engelke:</b> Sie wohnt in Köln. Sie macht Comedy und ist sehr lustig. Sie singt auch und spielt in Filmen.<br><br>
      <b>4. Roger Federer:</b> Er spielt Tennis und gewinnt viele Turniere. Er wohnt mit seiner Frau und seinen Kindern in Basel.
    `,
    textAr: "1. كريستوف فالتز: هو من النمسا ومشهور في هوليوود. هو ممثل مسرح وسينما ويعيش في برلين ولندن ولوس أنجلوس.\n2. أنكه إنجلكه: تعيش في كولونيا. تمارس الكوميديا وهي مضحكة جداً. تغني أيضاً وتمثل في الأفلام.\n4. روجر فيدرر: يلعب التنس ويفوز بالعديد من البطولات. يعيش مع زوجته وأطفاله في بازل.",
    words: ["der Schauspieler", "die Comedy", "der Film", "der Tennis", "der Turner"],
    newWords: [
      w("der Schauspieler", "الممثل", "مهن"),
      w("die Schauspielerin", "الممثلة", "مهن"),
      w("der Sänger", "المغني", "مهن"),
      w("der Sportler", "الرياضي", "مهن"),
      w("populär", "شائع / مشهور", "صفات"),
      w("lustig", "مضحك", "صفات"),
      w("gewinnen", "يفوز", "رياضة"),
      w("singen", "يغني", "فنون"),
      w("spielen", "يلعب / يمثل", "فنون"),
      w("leben", "يعيش", "حياة"),
      w("wohnen", "يسكن", "حياة"),
      w("das Kind", "الطفل", "عائلة"),
      w("die Frau", "الزوجة / المرأة", "عائلة"),
      w("der Mann", "الزوج / الرجل", "عائلة"),
      v("gewinnen", "يفوز", ["gewinne","gewinnst","gewinnt","gewinnen","gewinnt","gewinnen"], "gewann", "hat gewonnen", "رياضة", "unregelmäßig"),
      v("singen", "يغني", ["singe","singst","singt","singen","singt","singen"], "sang", "hat gesungen", "فنون", "unregelmäßig"),
      v("leben", "يعيش", ["lebe","lebst","lebt","leben","lebt","leben"], "lebte", "hat gelebt", "حياة")
    ],
    grammar: {
      title: "Über Personen sprechen (التحدث عن الأشخاص)",
      titleAr: "كيف تصف شخصاً؟ (الضمائر er/sie)",
      explanation: `
        <h4>💡 التحدث عن شخص (هو / هي):</h4>
        <p>عندما نتحدث عن شخص ذكر، نستخدم الضمير <code>er</code> (هو). وعندما نتحدث عن أنثى، نستخدم <code>sie</code> (هي).</p>
        <ul>
          <li><b>Christoph Waltz:</b> <code>Er</code> ist Schauspieler. <code>Er</code> lebt in Berlin.</li>
          <li><b>Anke Engelke:</b> <code>Sie</code> wohnt in Köln. <code>Sie</code> macht Comedy.</li>
        </ul>
        <div class="rule-hint">💡 <b>انتبه:</b> إذا كان الاسم ينتهي بـ <code>-in</code> (مثل Schauspieler<b>in</b>)، فهذا يعني أنها مهنة أنثى، ونستخدم معها الضمير <code>sie</code>.</div>
      `
    },
    exercises: [
      mc("Christoph Waltz ist aus ___.", ["Deutschland", "Österreich", "Schweiz"], 1, "حسب النص، هو من النمسا (Österreich)."),
      mc("Anke Engelke macht ___.", ["Musik", "Comedy", "Sport"], 1, "حسب النص، هي تمارس الكوميديا (Comedy) وهي مضحكة."),
      mc("Roger Federer spielt ___.", ["Fußball", "Tennis", "Golf"], 1, "حسب النص، هو يلعب التنس (Tennis)."),
      mc("Anke Engelke ist eine ___.", ["Schauspieler", "Schauspielerin", "Lehrer"], 1, "بما أنها أنثى، نضيف -in لتصبح Schauspielerin.")
    ]
  },
     /* ============ Netzwerk Lektion 4 - Teil A ============ */
  {
    id: "NW1-L4-A",
    level: "A1.1",
    title: "Lektion 4 (Teil A): Einkaufen und Essen",
    titleAr: "الدرس الرابع (الجزء أ): التسوق والطعام (حالة النصب)",
    topic: "طعام وتسوق",
    emoji: "🛒",
    description: "في هذا الجزء نتعلم أسماء الأطعمة والمشروبات، أسماء المتاجر، وكيف نشتري الأشياء. كما نتعلم حالة النصب (Akkusativ) وهي أهم قاعدة عند التسوق.",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80",
    text: "Mario und Elena planen eine Grillparty.\nMario: Wir machen den Salat und kaufen die Getränke. Was brauchen wir noch für den Salat?\nElena: Salat haben wir. Ähm, wir brauchen Tomaten, Eier, Öl und eine Gurke. Ah, und Käse! Wir haben keinen Käse mehr.\nMario: Gut. Ich gehe dann zum Markt und kaufe die Eier, die Tomaten und die Gurke. Und ein Brot kaufe ich auch. Kaufst du den Käse im Supermarkt?\nElena: Ja, stimmt. Ich gehe zum Supermarkt und kaufe Käse, Öl und die Getränke.",
    textAr: "ماريو وإيلينا يخططان لحفلة شواء.\nماريو: سنعد السلطة ونشتري المشروبات. ماذا نحتاج أيضاً للسلطة؟\nإيلينا: السلطة لدينا. أمم، نحتاج طماطم، بيض، زيت وخيار. آه، والجبن! لم يعد لدينا جبن.\nماريو: جيد. سأذهب إلى السوق وأشتري البيض والطماطم والخيار. وسأشتري خبزاً أيضاً. هل ستشترين الجبن من السوبر ماركت؟\nإيلينا: نعم، صحيح. سأذهب إلى السوبر ماركت وأشتري الجبن والزيت والمشروبات.",
    words: ["das Brot", "der Käse", "das Ei", "die Tomate", "die Gurke", "der Supermarkt", "der Markt"],
    newWords: [
      // --- 12 أطعمة ومشروبات (Lebensmittel) ---
      w("das Brot", "الخبز", "طعام"),
      w("das Brötchen", "خبز صغير (كيزر)", "طعام"),
      w("der Käse", "الجبن", "طعام"),
      w("das Ei", "البيضة", "طعام"),
      w("die Tomate", "الطماطم", "طعام"),
      w("die Gurke", "الخيار", "طعام"),
      w("der Salat", "السلطة", "طعام"),
      w("das Fleisch", "اللحم", "طعام"),
      w("die Wurst", "النقانق", "طعام"),
      w("das Öl", "الزيت", "طعام"),
      w("das Wasser", "الماء", "طعام"),
      w("der Saft", "العصير", "طعام"),
      
      // --- 6 أماكن تسوق (Geschäfte) ---
      w("der Supermarkt", "السوبر ماركت", "تسوق"),
      w("der Markt", "السوق", "تسوق"),
      w("die Bäckerei", "المخبز", "تسوق"),
      w("die Metzgerei", "محل الجزارة", "تسوق"),
      w("die Tüte", "الكيس", "تسوق"),
      w("die Kasse", "الكاشير / الصندوق", "تسوق"),

      // --- 7 أفعال مهمة (تأخذ Akkusativ) ---
      v("kaufen", "يشتري", ["kaufe","kaufst","kauft","kaufen","kauft","kaufen"], "kaufte", "hat gekauft", "تسوق"),
      v("brauchen", "يحتاج", ["brauche","brauchst","braucht","brauchen","braucht","brauchen"], "brauchte", "hat gebraucht", "حياة"),
      v("nehmen", "يأخذ", ["nehme","nimmst","nimmt","nehmen","nehmt","nehmen"], "nahm", "hat genommen", "تسوق", "unregelmäßig"),
      v("kochen", "يطبخ", ["koche","kochst","kocht","kochen","kocht","kochen"], "kochte", "hat gekocht", "طعام"),
      v("essen", "يأكل", ["esse","isst","isst","essen","esst","essen"], "aß", "hat gegessen", "طعام", "unregelmäßig"),
      v("trinken", "يشرب", ["trinke","trinkst","trinkt","trinken","trinkt","trinken"], "trank", "hat getrunken", "طعام", "unregelmäßig"),
      v("möchten", "يرغب / يود", ["möchte","möchtest","möchte","möchten","möchtet","möchten"], "wollte", "hat gewollt", "تسوق", "unregelmäßig")
    ],
    grammar: {
      title: "Akkusativ (حالة النصب)",
      titleAr: "حالة النصب (Akkusativ) مع أدوات التعريف والنكرة",
      explanation: `
        <h4>💡 ما هي حالة النصب (Akkusativ)؟</h4>
        <p>نستخدم حالة النصب مع الأفعال التي تدل على حركة أو فعل مباشر على شيء (مثل: يشتري، يأكل، يشرب، يحتاج، يضع). المفعول به (الشيء الذي نأكله أو نشتريه) يكون في حالة Akkusativ.</p>
        <div class="rule-hint">💡 <b>القاعدة الذهبية:</b> في حالة النصب، <b>المذكر فقط</b> هو الذي يتغير! المؤنث والمحايد والجمع لا يتغيرون أبداً.</div>
        
        <h4>💡 1. أدوات التعريف (Bestimmter Artikel):</h4>
        <table>
          <tr><th>الجنس</th><th>Nominativ (المرفوع)</th><th>Akkusativ (المنصوب)</th><th>مثال</th></tr>
          <tr><td>مذكر</td><td>der</td><td><b>den</b></td><td>Ich kaufe <b>den</b> Käse.</td></tr>
          <tr><td>محايد</td><td>das</td><td>das</td><td>Ich kaufe <b>das</b> Brot.</td></tr>
          <tr><td>مؤنث</td><td>die</td><td>die</td><td>Ich kaufe <b>die</b> Tomate.</td></tr>
          <tr><td>جمع</td><td>die</td><td>die</td><td>Ich kaufe <b>die</b> Eier.</td></tr>
        </table>

        <h4>💡 2. أدوات النكرة (Unbestimmter Artikel):</h4>
        <table>
          <tr><th>الجنس</th><th>Nominativ</th><th>Akkusativ</th><th>مثال</th></tr>
          <tr><td>مذكر</td><td>ein</td><td><b>einen</b></td><td>Ich kaufe <b>einen</b> Apfel.</td></tr>
          <tr><td>محايد</td><td>ein</td><td>ein</td><td>Ich kaufe <b>ein</b> Brot.</td></tr>
          <tr><td>مؤنث</td><td>eine</td><td>eine</td><td>Ich kaufe <b>eine</b> Gurke.</td></tr>
          <tr><td>جمع</td><td>-</td><td>-</td><td>Ich kaufe Eier (بدون أداة).</td></tr>
        </table>

        <h4>💡 3. النفي (kein / keine):</h4>
        <p>نفس القاعدة تنطبق على النفي. المذكر فقط هو الذي يتغير إلى <b>keinen</b>.</p>
        <ul>
          <li>Ich habe <b>keinen</b> Käse. (ليس لدي جبن - مذكر).</li>
          <li>Ich habe <b>keine</b> Tomaten. (ليس لدي طماطم - مؤنث/جمع).</li>
        </ul>
      `
    },
    exercises: [
      mc("Ich kaufe ___ Apfel. (der Apfel)", ["ein", "einen", "eine"], 1, "كلمة Apfel مذكر (der)، وفي حالة Akkusativ تصبح einen."),
      mc("Wir brauchen ___ Brot. (das Brot)", ["ein", "einen", "eine"], 0, "كلمة Brot محايد (das)، ولا تتغير في حالة Akkusativ، تبقى ein."),
      mc("Er isst ___ Tomate. (die Tomate)", ["ein", "einen", "eine"], 2, "كلمة Tomate مؤنث (die)، ولا تتغير في حالة Akkusativ، تبقى eine."),
      mc("Ich habe ___ Käse mehr. (der Käse)", ["kein", "keinen", "keine"], 1, "كلمة Käse مذكر، لذا تُنفى في حالة Akkusativ بـ keinen."),
      mc("Was möchten Sie? - Ich möchte 500 Gramm ___.", ["Schinken", "Schinkens", "Schinkene"], 0, "الكميات (Gramm, Kilo) يأتي بعدها الاسم في حالة Akkusativ (وهو هنا مذكر فيبقى كما هو في بعض السياقات أو يأخذ en). الصحيح هنا Schinken.")
    ]
  },

  /* ============ Netzwerk Lektion 4 - Teil B ============ */
  {
    id: "NW1-L4-B",
    level: "A1.1",
    title: "Lektion 4 (Teil B): Mahlzeiten und Vorlieben",
    titleAr: "الدرس الرابع (الجزء ب): الوجبات والتفضيلات",
    topic: "طعام وحياة",
    emoji: "🍳",
    description: "في هذا الجزء نتعلم وجبات الطعام (الفطور، الغداء، العشاء)، وكيف نعبر عن الأشياء التي نحبها أو لا نحبها باستخدام الأفعال essen, mögen, möchten.",
    image: "https://images.unsplash.com/photo-1493770348161-369560ae357d?auto=format&fit=crop&w=800&q=80",
    text: "Was essen Sie?\nMaria: Von Montag bis Freitag frühstücke ich nur schnell und allein. Am Wochenende essen wir zusammen. Zum Frühstück mag ich sehr gerne Obst: Äpfel, Birnen oder Bananen.\nEmma: Zum Frühstück esse ich zwei Brötchen mit Butter, Käse und Wurst. Mittags kaufe ich einen Döner oder eine Pizza. Am Abend koche ich oft Fisch. Ich mag asiatisches Essen, lecker!",
    textAr: "ماذا تأكلون؟\nماريا: من الاثنين إلى الجمعة أتناول الفطور بسرعة وبمفردي. في عطلة نهاية الأسبوع نأكل معاً. في الفطور أحب الفاكهة جداً: التفاح، الكمثرى أو الموز.\nإيما: في الفطور آكل كيزرتين بالزبدة والجبن والنقانق. في الغداء أشتري دونر أو بيتزا. في المساء أطبخ غالباً سمكاً. أنا أحب الطعام الآسيوي، لذيذ!",
    words: ["das Frühstück", "das Mittagessen", "das Abendessen", "der Kaffee", "der Kuchen", "mögen", "möchten"],
    newWords: [
      // --- 8 وجبات وأوقات (Mahlzeiten) ---
      w("das Frühstück", "الفطور", "طعام"),
      w("das Mittagessen", "الغداء", "طعام"),
      w("das Abendessen", "العشاء", "طعام"),
      w("der Hunger", "الجوع", "طعام"),
      w("der Durst", "العطش", "طعام"),
      w("morgens", "في الصباح", "وقت"),
      w("mittags", "في الظهيرة", "وقت"),
      w("abends", "في المساء", "وقت"),

      // --- 10 أطعمة ومشروبات (حلويات وفطور) ---
      w("der Kaffee", "القهوة", "طعام"),
      w("der Tee", "الشاي", "طعام"),
      w("die Milch", "الحليب", "طعام"),
      w("der Zucker", "السكر", "طعام"),
      w("der Kuchen", "الكعكة", "طعام"),
      w("die Schokolade", "الشوكولاتة", "طعام"),
      w("der Keks", "البسكويت", "طعام"),
      w("die Butter", "الزبدة", "طعام"),
      w("die Marmelade", "المربى", "طعام"),
      w("die Sahne", "الكريمة", "طعام"),
      
      // --- 7 أفعال وتعبيرات ---
      v("mögen", "يحب / يفضل", ["mag","magst","mag","mögen","mögt","mögen"], "mochte", "hat gemocht", "طعام", "unregelmäßig"),
      v("schmecken", "يكون طعمه لذيذاً", ["schmecke","schmeckst","schmeckt","schmecken","schmeckt","schmecken"], "schmeckte", "hat geschmeckt", "طعام"),
      v("frühstücken", "يتناول الفطور", ["frühstücke","frühstückst","frühstückt","frühstücken","frühstückt","frühstücken"], "frühstückte", "hat gefrühstückt", "طعام"),
      w("lecker", "لذيذ", "صفات"),
      w("satt", "شبعان", "صفات"),
      w("Guten Appetit", "بالهناء والشفاء", "تعبيرات"),
      w("Ich bin satt", "أنا شبعان", "تعبيرات")
    ],
    grammar: {
      title: "Verben: essen, mögen, möchten",
      titleAr: "الأفعال الشاذة: يأكل، يحب، يرغب",
      explanation: `
        <h4>💡 الأفعال التي تغير حركة حروفها:</h4>
        <p>مثل درس 2، هناك أفعال تتغير فيها حركة الحرف فقط مع الضمائر <code>du</code> و <code>er/sie/es</code>.</p>
        
        <h4>1. الفعل essen (يأكل):</h4>
        <p>يتغير حرف e إلى <b>i</b> (أو ie).</p>
        <table>
          <tr><th>الضمير</th><th>essen</th></tr>
          <tr><td>ich</td><td>esse</td></tr>
          <tr><td>du</td><td><b>isst</b> (e -> i)</td></tr>
          <tr><td>er/sie/es</td><td><b>isst</b></td></tr>
          <tr><td>wir</td><td>essen</td></tr>
          <tr><td>ihr</td><td>esst</td></tr>
          <tr><td>sie/Sie</td><td>essen</td></tr>
        </table>

        <h4>2. الفعل mögen (يحب / يفضل):</h4>
        <p>هو فعل شاذ، وتصريفه مختلف قليلاً. نستخدمه للتحدث عن الأشياء التي نحبها بشكل عام.</p>
        <table>
          <tr><th>الضمير</th><th>mögen</th></tr>
          <tr><td>ich</td><td><b>mag</b></td></tr>
          <tr><td>du</td><td><b>magst</b></td></tr>
          <tr><td>er/sie/es</td><td><b>mag</b></td></tr>
          <tr><td>wir</td><td>mögen</td></tr>
          <tr><td>ihr</td><td>mögt</td></tr>
          <tr><td>sie/Sie</td><td>mögen</td></tr>
        </table>
        <p>مثال: <code>Ich mag Schokolade.</code> (أنا أحب الشوكولاتة).</p>

        <h4>3. الفعل möchten (يرغب / يود):</h4>
        <p>يُستخدم للطلبات المهذبة أو الرغبات المحددة (أود أن...).</p>
        <table>
          <tr><th>الضمير</th><th>möchten</th></tr>
          <tr><td>ich</td><td><b>möchte</b></td></tr>
          <tr><td>du</td><td><b>möchtest</b></td></tr>
          <tr><td>er/sie/es</td><td><b>möchte</b></td></tr>
          <tr><td>wir</td><td>möchten</td></tr>
          <tr><td>ihr</td><td>möchtet</td></tr>
          <tr><td>sie/Sie</td><td>möchten</td></tr>
        </table>
        <p>مثال: <code>Ich möchte einen Kaffee.</code> (أود فنجان قهوة).</p>
      `
    },
    exercises: [
      mc("Was ___ du gern? - Ich mag Pizza.", ["möchtest", "magst", "mag"], 1, "للسؤال عن التفضيلات العامة نستخدم الفعل mögen. مع du تصبح magst."),
      mc("___ du einen Tee? (طلب مهذب)", ["Möchtest", "Magst", "Isst"], 0, "للطلب المهذب نستخدم الفعل möchten. مع du تصبح möchtest."),
      mc("Er ___ gern Schokolade.", ["mag", "möchte", "isst"], 0, "الفعل mögen مع er يصبح mag (هو يحب)."),
      mc("Am Morgen ___ ich ein Brötchen mit Marmelade.", ["esse", "isst", "essen"], 0, "الفعل essen مع ich يصبح esse."),
      mc("Guten Appetit! - Danke, ___!", ["gleichfalls", "lecker", "satt"], 0, "الرد على 'بالهناء والشفاء' يكون Danke, gleichfalls (شكراً، ولك بالمثل).")
    ]
  },
     /* ============ Netzwerk Lektion 5 - Teil A ============ */
  {
    id: "NW1-L5-A",
    level: "A1.1",
    title: "Lektion 5 (Teil A): Alltag und Uhrzeit",
    titleAr: "الدرس الخامس (الجزء أ): الروتين اليومي والوقت",
    topic: "حياة يومية",
    emoji: "⏰",
    description: "في هذا الجزء نتعلم كيف نتحدث عن يومنا (نستيقظ، نفطر، نعمل)، وكيف نسأل عن الوقت ونقرأ الساعة بالطريقة الرسمية وغير الرسمية.",
    image: "https://images.unsplash.com/photo-1495364141860-b0d03eccd065?auto=format&fit=crop&w=800&q=80",
    text: "Kaan: Am Morgen duscht Kaan. Dann frühstückt er und liest Nachrichten. Er fährt mit dem Fahrrad in die Uni. Am Sonntag schläft Kaan lange. Am Nachmittag trifft er Marie. Sie trinken zusammen einen Kaffee.",
    textAr: "كان: في الصباح يستحم كان. ثم يفطر ويقرأ الأخبار. يذهب بالدراجة إلى الجامعة. يوم الأحد ينام كان طويلاً. في فترة الظهيرة يلتقي بماري. يشربان معاً قهوة.",
    words: ["aufstehen", "duschen", "frühstücken", "die Uhr", "die Zeit", "der Morgen", "der Abend"],
    newWords: [
      // --- 12 فعل روتين يومي (Alltag) ---
      v("aufstehen", "يستيقظ", ["stehe auf","stehst auf","steht auf","stehen auf","steht auf","stehen auf"], "stand auf", "ist aufgestanden", "حياة", "trennbar"),
      v("duschen", "يستحم", ["dusche","duschst","duscht","duschen","duscht","duschen"], "duschte", "hat geduscht", "حياة"),
      v("frühstücken", "يتناول الفطور", ["frühstücke","frühstückst","frühstückt","frühstücken","frühstückt","frühstücken"], "frühstückte", "hat gefrühstückt", "طعام"),
      v("anfangen", "يبدأ", ["fange an","fängst an","fängt an","fangen an","fangt an","fangen an"], "fing an", "hat angefangen", "حياة", "trennbar"),
      v("beginnen", "يبدأ", ["beginne","beginnst","beginnt","beginnen","beginnt","beginnen"], "begann", "hat begonnen", "حياة", "unregelmäßig"),
      v("schlafen", "ينام", ["schlafe","schläfst","schläft","schlafen","schlaft","schlafen"], "schlief", "hat geschlafen", "حياة", "unregelmäßig"),
      v("treffen", "يلتقي", ["treffe","triffst","trifft","treffen","trefft","treffen"], "traf", "hat getroffen", "حياة", "unregelmäßig"),
      v("lesen", "يقرأ", ["lese","liest","liest","lesen","lest","lesen"], "las", "hat gelesen", "حياة", "unregelmäßig"),
      v("fahren", "يقود / يذهب بمركبة", ["fahre","fährst","fährt","fahren","fahrt","fahren"], "fuhr", "ist gefahren", "حركة", "unregelmäßig"),
      v("gehen", "يذهب (مشياً)", ["gehe","gehst","geht","gehen","geht","gehen"], "ging", "ist gegangen", "حركة", "unregelmäßig"),
      
      // --- 10 كلمات وقت (Zeit) ---
      w("die Uhr", "الساعة (الجهاز)", "وقت"),
      w("die Uhrzeit", "الوقت / التوقيت", "وقت"),
      w("der Morgen", "الصباح", "وقت"),
      w("der Vormittag", "قبل الظهر", "وقت"),
      w("der Mittag", "الظهيرة", "وقت"),
      w("der Nachmittag", "بعد الظهر", "وقت"),
      w("der Abend", "المساء", "وقت"),
      w("die Nacht", "الليل", "وقت"),
      w("die Stunde", "الساعة (المدة)", "وقت"),
      w("die Minute", "الدقيقة", "وقت"),

      // --- 8 كلمات عائلة (Familie) ---
      w("die Familie", "العائلة", "عائلة"),
      w("die Eltern", "الوالدان", "عائلة"),
      w("der Vater", "الأب", "عائلة"),
      w("die Mutter", "الأم", "عائلة"),
      w("der Sohn", "الابن", "عائلة"),
      w("die Tochter", "الابنة", "عائلة"),
      w("der Bruder", "الأخ", "عائلة"),
      w("die Schwester", "الأخت", "عائلة")
    ],
    grammar: {
      title: "Uhrzeit & Possessivartikel",
      titleAr: "قراءة الساعة & ضمائر الملكية",
      explanation: `
        <h4>💡 1. قراءة الساعة (Die Uhrzeit):</h4>
        <p>هناك طريقتان لقراءة الساعة في الألمانية:</p>
        <ul>
          <li><b>الطريقة الرسمية (offiziell):</b> تُستخدم في القطارات والمواعيد الرسمية (نظام 24 ساعة). نقرأ الساعات أولاً ثم الدقائق.</li>
          <li><b>الطريقة غير الرسمية (inoffiziell):</b> تُستخدم في الحياة اليومية (نظام 12 ساعة).</li>
        </ul>
        <table>
          <tr><th>الوقت</th><th>رسمي (Offiziell)</th><th>غير رسمي (Inoffiziell)</th></tr>
          <tr><td>14:45</td><td>vierzehn Uhr fünfundvierzig</td><td>Viertel vor drei (ربع قبل الثالثة)</td></tr>
          <tr><td>12:30</td><td>zwölf Uhr dreißig</td><td>halb eins (نصف الطريق للواحدة)</td></tr>
          <tr><td>15:15</td><td>fünfzehn Uhr fünfzehn</td><td>Viertel nach drei (ربع بعد الثالثة)</td></tr>
        </table>
        <div class="rule-hint">💡 <b>انتبه:</b> كلمة <code>halb eins</code> تعني 12:30 (أي نصف ساعة قبل الواحدة)، وليست 1:30!</div>
        <p>للسؤال عن الوقت: <code>Wie spät ist es?</code> أو <code>Wie viel Uhr ist es?</code></p>
        <p>للإجابة باستخدام حرف الجر <code>um</code> (في/عند): <code>Ich komme um 15 Uhr.</code></p>

        <h4>💡 2. ضمائر الملكية (Possessivartikel):</h4>
        <p>تُستخدم للتعبير عن الملكية (مثل: كتابي، أبوك، سيارتها). وهي تتغير حسب الضمير وحسب حالة الجملة (Nominativ / Akkusativ).</p>
        <table>
          <tr><th>الضمير</th><th>ملكية (مذكر/محايد - Nom)</th><th>ملكية (مؤنث/جمع - Nom)</th><th>ملكية (مذكر - Akk)</th></tr>
          <tr><td>ich (أنا)</td><td>mein Vater (أبي)</td><td>meine Mutter (أمي)</td><td>meinen Vater</td></tr>
          <tr><td>du (أنت)</td><td>dein Vater</td><td>deine Mutter</td><td>deinen Vater</td></tr>
          <tr><td>er/es (هو)</td><td>sein Vater</td><td>seine Mutter</td><td>seinen Vater</td></tr>
          <tr><td>sie (هي)</td><td>ihr Vater</td><td>ihre Mutter</td><td>ihren Vater</td></tr>
          <tr><td>wir (نحن)</td><td>unser Vater</td><td>unsere Mutter</td><td>unseren Vater</td></tr>
        </table>
        <div class="rule-hint">💡 <b>قاعدة:</b> تماماً مثل أدوات النكرة (ein/eine)، في حالة Akkusativ يتغير المذكر فقط (mein -> meinen).</div>
      `
    },
    exercises: [
      mc("Wie spät ist es? 14:45 Uhr (inoffiziell)", ["Viertel nach zwei", "Viertel vor drei", "Halb drei"], 1, "14:45 تعني ربع ساعة قبل الساعة الثالثة (Viertel vor drei)."),
      mc("Wie spät ist es? 12:30 Uhr (inoffiziell)", ["Halb eins", "Halb zwei", "Ein Uhr dreißig"], 0, "12:30 تعني نصف ساعة قبل الواحدة (Halb eins)."),
      mc("___ Vater heißt Hans. (أبي)", ["Meine", "Mein", "Meinen"], 1, "كلمة Vater مذكر (der)، لذا نستخدم mein."),
      mc("Ich sehe ___ Mutter. (أمي - Akkusativ)", ["mein", "meine", "meinen"], 1, "كلمة Mutter مؤنث (die)، لا تتغير في حالة Akkusativ، تبقى meine."),
      mc("Wann fängt der Kurs an? - ___ 9 Uhr.", ["In", "Um", "Am"], 1, "للإشارة إلى الساعة نستخدم حرف الجر um (um 9 Uhr).")
    ]
  },

  /* ============ Netzwerk Lektion 5 - Teil B ============ */
  {
    id: "NW1-L5-B",
    level: "A1.1",
    title: "Lektion 5 (Teil B): Termine und Modalverben",
    titleAr: "الدرس الخامس (الجزء ب): المواعيد والأفعال المساعدة",
    topic: "مواعيد وعمل",
    emoji: "📅",
    description: "في هذا الجزء نتعلم كيف نحدد موعداً، نعتذر عن التأخير، ونتعلم أهم الأفعال المساعدة في اللغة الألمانية (يجب، يستطيع، يريد).",
    image: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=800&q=80",
    text: "Mara hat Stress. Sie muss am Wochenende arbeiten. Sie kann nicht ins Kino gehen. Sie will am Mittwoch zum Yoga gehen. Hannes muss Hausaufgaben machen. Er kann am Freitag nicht kommen. Es tut ihm leid, er ist zu spät.",
    textAr: "مارا تعاني من التوتر. يجب عليها العمل في عطلة نهاية الأسبوع. لا تستطيع الذهاب إلى السينما. تريد الذهاب لليوغا يوم الأربعاء. هانيس يجب عليه أداء الواجبات المنزلية. لا يستطيع القدوم يوم الجمعة. يؤسفه ذلك، لقد تأخر.",
    words: ["müssen", "können", "wollen", "der Termin", "die Verabredung", "die Verspätung", "sich entschuldigen"],
    newWords: [
      // --- أفعال مساعدة (Modalverben) ---
      v("müssen", "يجب (إلزام)", ["muss","musst","muss","müssen","müsst","müssen"], "musste", "hat gemusst", "أفعال مساعدة", "unregelmäßig"),
      v("können", "يستطيع (قدرة/إمكانية)", ["kann","kannst","kann","können","könnt","können"], "konnte", "hat gekonnt", "أفعال مساعدة", "unregelmäßig"),
      v("wollen", "يريد (إرادة قوية)", ["will","willst","will","wollen","wollt","wollen"], "wollte", "hat gewollt", "أفعال مساعدة", "unregelmäßig"),
      v("dürfen", "يُسمح له", ["darf","darfst","darf","dürfen","dürft","dürfen"], "durfte", "hat gedurft", "أفعال مساعدة", "unregelmäßig"),
      
      // --- أفعال أخرى ---
      v("warten", "ينتظر", ["warte","wartest","wartet","warten","wartet","warten"], "wartete", "hat gewartet", "حياة"),
      v("anrufen", "يتصل هاتفياً", ["rufe an","rufst an","ruft an","rufen an","ruft an","rufen an"], "rief an", "hat angerufen", "تواصل", "trennbar"),
      v("sich entschuldigen", "يعتذر", ["entschuldige mich","entschuldigst dich","entschuldigt sich","entschuldigen uns","entschuldigt euch","entschuldigen sich"], "entschuldigte sich", "hat sich entschuldigt", "تواصل", "reflexiv"),
      v("mitkommen", "يأتي مع (شخص)", ["komme mit","kommst mit","kommt mit","kommen mit","kommt mit","kommen mit"], "kam mit", "ist mitgekommen", "حركة", "trennbar"),

      // --- 15 كلمة مواعيد وحياة يومية (Termine) ---
      w("der Termin", "الموعد", "مواعيد"),
      w("die Verabredung", "الاتفاق / الموعد (مع صديق)", "مواعيد"),
      w("der Kalender", "التقويم", "مواعيد"),
      w("die Zeit", "الوقت", "وقت"),
      w("der Stress", "التوتر", "حياة"),
      w("das Büro", "المكتب", "عمل"),
      w("der Arzt", "الطبيب", "صحة"),
      w("der Zahnarzt", "طبيب الأسنان", "صحة"),
      w("die Hausaufgabe", "الواجب المنزلي", "دراسة"),
      w("die Schule", "المدرسة", "دراسة"),
      w("die Universität (Uni)", "الجامعة", "دراسة"),
      w("die Musikschule", "مدرسة الموسيقى", "دراسة"),
      w("das Konzert", "الحفل الموسيقي", "فنون"),
      w("die Verspätung", "التأخير", "مواعيد"),
      w("das Problem", "المشكلة", "حياة"),
      
      // --- تعبيرات ---
      w("Es tut mir leid", "أنا آسف / يؤسفني ذلك", "تعبيرات"),
      w("Kein Problem", "لا مشكلة", "تعبيرات"),
      w("Pünktlich", "دقيق في المواعيد", "صفات"),
      w("Spät", "متأخر", "صفات")
    ],
    grammar: {
      title: "Modalverben (können, müssen, wollen)",
      titleAr: "الأفعال المساعدة (يستطيع، يجب، يريد)",
      explanation: `
        <h4>💡 1. ما هي الأفعال المساعدة (Modalverben)؟</h4>
        <p>هي أفعال تدعم الفعل الأساسي في الجملة وتعطي معنى إضافياً (القدرة، الإلزام، الرغبة). أشهرها: <code>können</code> (يستطيع)، <code>müssen</code> (يجب)، <code>wollen</code> (يريد)، <code>dürfen</code> (يُسمح له).</p>

        <h4>💡 2. تصريف الأفعال المساعدة في المضارع:</h4>
        <table>
          <tr><th>الضمير</th><th>können (يستطيع)</th><th>müssen (يجب)</th><th>wollen (يريد)</th></tr>
          <tr><td>ich</td><td>kann</td><td>muss</td><td>will</td></tr>
          <tr><td>du</td><td>kannst</td><td>musst</td><td>willst</td></tr>
          <tr><td>er/sie/es</td><td>kann</td><td>muss</td><td>will</td></tr>
          <tr><td>wir</td><td>können</td><td>müssen</td><td>wollen</td></tr>
          <tr><td>ihr</td><td>könnt</td><td>müsst</td><td>wollt</td></tr>
          <tr><td>sie/Sie</td><td>können</td><td>müssen</td><td>wollen</td></tr>
        </table>
        <div class="rule-hint">💡 <b>انتبه:</b> الضمائر <code>ich</code> و <code>er/sie/es</code> ليس لها أي نهاية (kann, muss, will).</div>

        <h4>💡 3. ترتيب الكلمات (Satzklammer):</h4>
        <p>القاعدة الذهبية: الفعل المساعد (Modalverb) يأخذ المركز الثاني، بينما الفعل الأساسي (Main verb) يذهب إلى <b>نهاية الجملة</b> في صيغة المصدر (Infinitiv).</p>
        <ul>
          <li>Ich <b>kann</b> heute nicht ins Kino <b>gehen</b>. (لا أستطيع الذهاب للسينما اليوم).</li>
          <li>Er <b>muss</b> am Wochenende <b>arbeiten</b>. (يجب عليه العمل في عطلة نهاية الأسبوع).</li>
          <li>Wir <b>wollen</b> am Mittwoch zum Yoga <b>gehen</b>. (نريد الذهاب لليوغا يوم الأربعاء).</li>
        </ul>

        <h4>💡 4. الاعتذار عن التأخير (Sich entschuldigen):</h4>
        <ul>
          <li><b>Entschuldigung!</b> (عذراً!)</li>
          <li><b>Es tut mir leid, ich bin zu spät.</b> (يؤسفني ذلك، أنا متأخر).</li>
          <li>الرد: <b>Kein Problem / Macht nichts.</b> (لا مشكلة / لا يهم).</li>
        </ul>
      `
    },
    exercises: [
      mc("Ich ___ heute nicht kommen. Ich habe keine Zeit. (استطاعة)", ["muss", "kann", "will"], 1, "للتعبير عن عدم القدرة نستخدم الفعل können. مع ich يصبح kann."),
      mc("Du ___ morgen früh aufstehen. Der Zug fährt um 6 Uhr. (إلزام)", ["kannst", "willst", "musst"], 2, "للتعبير عن الإلزام نستخدم müssen. مع du يصبح musst."),
      mc("Er ___ unbedingt ins Kino gehen. (إرادة قوية)", ["will", "muss", "kann"], 0, "للتعبير عن الرغبة القوية نستخدم wollen. مع er يصبح will."),
      mc("Wo ist das Verb im Satz: 'Wir wollen heute schwimmen gehen.'?", ["في المركز الأول", "في المركز الثاني", "في نهاية الجملة"], 2, "الفعل الأساسي schwimmen يأتي في نهاية الجملة في صيغة المصدر."),
      mc("Es tut mir ___, ich bin zu spät.", ["gut", "leid", "schlecht"], 1, "تعبير الاعتذار هو Es tut mir leid (يؤسفني ذلك).")
    ]
  },
     /* ============ Netzwerk Lektion 6 - Teil A ============ */
  {
    id: "NW1-L6-A",
    level: "A1.1",
    title: "Lektion 6 (Teil A): Einladungen und Feste",
    titleAr: "الدرس السادس (الجزء أ): الدعوات والتواريخ (الأفعال المنفصلة)",
    topic: "مناسبات وحياة",
    emoji: "🎉",
    description: "في هذا الجزء نتعلم كيف ندعو الأصدقاء لحفلة، نكتب دعوة، نحدد التواريخ (أعياد الميلاد)، ونتعلم الأفعال المنفصلة (Trennbare Verben).",
    image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=800&q=80",
    text: "Marc und Anne planen eine Überraschung für Sofia. Sofia hat nächste Woche Geburtstag. Am 16.7. ist ein Donnerstag. Sie feiern am Samstag, also am 18.7. Sie machen eine Fahrradtour und ein Picknick. Marc und Anne laden alle Freunde ein. Sie holen Sofia am Bahnhof ab. Jeder bringt Getränke und Essen mit.",
    textAr: "مارك وآن يخططان لمفاجأة لصوفيا. صوفيا عيد ميلادها الأسبوع القادم. يوم 16.7 هو يوم خميس. يحتفلون يوم السبت، أي في 18.7. سيقومون بجولة بالدراجة ونزهة (بيك نيك). مارك وآن يدعوان كل الأصدقاء. سيأخذان صوفيا من محطة القطار. الجميع يحضر مشروبات وطعاماً معهم.",
    words: ["die Einladung", "der Geburtstag", "feiern", "einladen", "abholen", "mitbringen", "das Picknick"],
    newWords: [
      // --- 12 اسم (Feste und Einladungen) ---
      w("die Einladung", "الدعوة", "مناسبات"),
      w("der Geburtstag", "عيد الميلاد", "مناسبات"),
      w("das Fest", "الاحتفال / الحفلة", "مناسبات"),
      w("die Party", "الحفلة", "مناسبات"),
      w("das Geschenk", "الهدية", "مناسبات"),
      w("die Überraschung", "المفاجأة", "مناسبات"),
      w("der Ausflug", "الرحلة القصيرة", "سفر"),
      w("das Picknick", "نزهة الطعام في الخارج", "مناسبات"),
      w("der Freund", "الصديق", "أشخاص"),
      w("die Freundin", "الصديقة", "أشخاص"),
      w("die Fahrradtour", "جولة بالدراجة", "رياضة"),
      w("der Treffpunkt", "نقطة اللقاء", "مواعيد"),
      
      // --- 7 أفعال (Trennbare Verben) ---
      v("feiern", "يحتفل", ["feiere","feierst","feiert","feiern","feiert","feiern"], "feierte", "hat gefeiert", "مناسبات"),
      v("einladen", "يدعو", ["lade ein","lädst ein","lädt ein","laden ein","ladet ein","laden ein"], "lud ein", "hat eingeladen", "تواصل", "trennbar"),
      v("abholen", "يأخذ / يستقبل شخصاً", ["hole ab","holst ab","holt ab","holen ab","holt ab","holen ab"], "holte ab", "hat abgeholt", "حركة", "trennbar"),
      v("mitbringen", "يجلب معه", ["bringe mit","bringst mit","bringt mit","bringen mit","bringt mit","bringen mit"], "brachte mit", "hat mitgebracht", "تواصل", "trennbar"),
      v("anrufen", "يتصل هاتفياً", ["rufe an","rufst an","ruft an","rufen an","ruft an","rufen an"], "rief an", "hat angerufen", "تواصل", "trennbar"),
      v("mitkommen", "يأتي مع (شخص)", ["komme mit","kommst mit","kommt mit","kommen mit","kommt mit","kommen mit"], "kam mit", "ist mitgekommen", "حركة", "trennbar"),
      v("einsammeln", "يجمع (المال)", ["sammle ein","sammelst ein","sammelt ein","sammeln ein","sammelt ein","sammeln ein"], "sammelte ein", "hat eingesammelt", "تواصل", "trennbar")
    ],
    grammar: {
      title: "Trennbare Verben & Ordinalzahlen (Datum)",
      titleAr: "الأفعال المنفصلة & الأرقام الترتيبية (التاريخ)",
      explanation: `
        <h4>💡 1. الأفعال المنفصلة (Trennbare Verben):</h4>
        <p>بعض الأفعال الألمانية تبدأ بمقطع (Prefix) مثل (ein-, ab-, mit-, an-). في الجملة الخبرية، ينفصل هذا المقطع عن الفعل الأساسي ويذهب إلى <b>نهاية الجملة</b>.</p>
        <div class="example-box">
          <p><b>einladen</b> (يدعو):</p>
          <p>Ich <b>lade</b> dich <b>ein</b>. (أنا أدعوك).</p>
          <p><b>abholen</b> (يأخذ):</p>
          <p>Ich <b>hole</b> dich <b>ab</b>. (سآخذك).</p>
          <p><b>mitbringen</b> (يجلب):</p>
          <p>Bringst du Kuchen <b>mit</b>? (هل ستجلب كعكة معك؟)</p>
        </div>
        <div class="rule-hint">💡 <b>ملاحظة:</b> في الأسئلة (Ja/Nein-Frage)، يأتي الفعل المُصرّف في البداية، والمقطع في النهاية: <code>Lädst du mich ein?</code></div>

        <h4>💡 2. التواريخ والأرقام الترتيبية (Ordinalzahlen):</h4>
        <p>للتحدث عن تاريخ محدد، نستخدم حرف الجر <code>am</code> + اليوم الترتيبي + <code>.</code> (نقطة).</p>
        <ul>
          <li>من 1 إلى 19: نضيف <b>-ten</b> للرقم.
            <br> 1 = erste ➔ am <b>ersten</b> (في الأول)
            <br> 3 = dritte ➔ am <b>dritten</b> (في الثالث)
            <br> 16 = sechzehnte ➔ am <b>sechzehnten</b> (في السادس عشر)
          </li>
          <li>من 20 فما فوق: نضيف <b>-sten</b> للرقم.
            <br> 20 = zwanzigste ➔ am <b>zwanzigsten</b>
          </li>
        </ul>
        <p>مثال: <code>Am 16.7.</code> تُقرأ (am sechzehnten siebten) أي (في السادس عشر من يوليو).</p>
      `
    },
    exercises: [
      mc("Ich ___ dich zur Party ___. (einladen)", ["lade ... ein", "einlade ... -", "lade ... aus"], 0, "الفعل einladen ينفصل: الفعل lade في المركز الثاني، و ein في النهاية."),
      mc("___ du den Kuchen ___? (mitbringen)", ["Bringst ... mit", "Mitbringst ... -", "Bringst ... an"], 0, "في السؤال، الفعل bringst أولاً، و mit في النهاية."),
      mc("Am ___. Mai ist mein Geburtstag. (1)", ["eins", "erste", "ersten"], 2, "التاريخ مع am يأخذ النهاية -ten للرقم 1 -> am ersten."),
      mc("Der 20. Juli ist am ___. Juli.", ["zwanzigsten", "zwanzig", "zwanzigste"], 0, "من 20 فما فوق نضيف -sten -> am zwanzigsten."),
      mc("Wir machen eine Überraschung. Wir laden alle Freunde ___.", ["ein", "an", "mit"], 0, "الفعل einladen ينتهي بـ ein في نهاية الجملة.")
    ]
  },

  /* ============ Netzwerk Lektion 6 - Teil B ============ */
  {
    id: "NW1-L6-B",
    level: "A1.1",
    title: "Lektion 6 (Teil B): Im Restaurant",
    titleAr: "الدرس السادس (الجزء ب): في المطعم (الماضي والضمائر)",
    topic: "طعام وحياة",
    emoji: "🍽️",
    description: "في هذا الجزء نتعلم كيف نطلب الطعام في المطعم، ندفع الحساب، ونتحدث عن تجربة سابقة (كيف كان الطعام). كما نتعلم ضمائر المفعول به والماضي البسيط.",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
    text: "Kellner: Was möchten Sie trinken?\nJan: Für mich bitte eine Apfelsaftschorle. Und für dich, Leela?\nLeela: Oh, danke! Bitte eine Cola. Und ich möchte eine Pizza mit Gemüse.\nJan: Für mich bitte einen Salat mit Käse. Können Sie auch Wasser für den Hund bringen?\nKellner: Ja, natürlich.\n(Später)\nJan: Entschuldigung, können wir bitte zahlen? Das Essen war lecker und der Kellner war nett.",
    textAr: "النادل: ماذا تحبون أن تشربوا؟\nيان: من أجلي من فضلك عصير تفاح. وأنتِ يا ليلا؟\nليلا: أوه، شكراً! كولا من فضلك. وأريد بيتزا بالخضار.\nيان: من أجلي سلطة بالجبن. هل يمكنك إحضار ماء للكلب أيضاً؟\nالنادل: نعم، بالطبع.\n(لاحقاً)\nيان: عذراً، هل يمكننا الدفع من فضلك؟ كان الطعام لذيذاً والنادل لطيفاً.",
    words: ["das Restaurant", "die Speisekarte", "bestellen", "bezahlen", "die Rechnung", "war", "hatte", "mich", "dich"],
    newWords: [
      // --- 12 اسم (Restaurant) ---
      w("das Restaurant", "المطعم", "طعام"),
      w("das Café", "المقهى", "طعام"),
      w("die Speisekarte", "قائمة الطعام", "طعام"),
      w("das Gericht", "الطبق / الوجبة", "طعام"),
      w("das Getränk", "المشروب", "طعام"),
      w("die Rechnung", "الفاتورة / الحساب", "طعام"),
      w("das Trinkgeld", "البقشيش", "طعام"),
      w("der Kellner", "النادل", "طعام"),
      w("die Kellnerin", "النادلة", "طعام"),
      w("die Suppe", "الشوربة", "طعام"),
      w("die Cola", "الكولا", "طعام"),
      w("die Apfelsaftschorle", "عصير التفاح الفوار", "طعام"),
      
      // --- أفعال الطلب والدفع ---
      v("bestellen", "يطلب", ["bestelle","bestellst","bestellt","bestellen","bestellt","bestellen"], "bestellte", "hat bestellt", "طعام"),
      v("bezahlen", "يدفع", ["bezahle","bezahlst","bezahlt","bezahlen","bezahlt","bezahlen"], "bezahlte", "hat bezahlt", "طعام"),
      v("bringen", "يجلب / يحضر", ["bringe","bringst","bringt","bringen","bringt","bringen"], "brachte", "hat gebracht", "طعام"),

      // --- 5 كلمات (Präteritum) ---
      w("hatte", "كان لديه (ماضي haben)", "ماضي"),
      w("war", "كان (ماضي sein)", "ماضي"),
      w("lecker", "لذيذ", "صفات"),
      w("nett", "لطيف", "صفات"),
      w("teuer", "غالي", "صفات"),
      
      // --- ضمائر النصب ---
      w("mich", "إياي (أنا)", "ضمائر"),
      w("dich", "إياك (أنت)", "ضمائر"),
      w("ihn", "إياه (هو)", "ضمائر"),
      w("sie", "إياها (هي)", "ضمائر")
    ],
    grammar: {
      title: "Personalpronomen im Akkusativ & Präteritum (sein/haben)",
      titleAr: "ضمائر المفعول به & الماضي البسيط لأفعال الكينونة والملكية",
      explanation: `
        <h4>💡 1. ضمائر المفعول به (Personalpronomen im Akkusativ):</h4>
        <p>عندما يكون الضمير مفعولاً به (أي نقع عليه فعل الفاعل، أو يأتي بعد حرف جر مثل für)، يتغير شكله:</p>
        <table>
          <tr><th>الضمير (الفاعل)</th><th>المفعول به (Akkusativ)</th><th>مثال</th></tr>
          <tr><td>ich (أنا)</td><td><b>mich</b> (إياي)</td><td>Das ist für <b>mich</b>. (هذا من أجلي).</td></tr>
          <tr><td>du (أنت)</td><td><b>dich</b> (إياك)</td><td>Ich liebe <b>dich</b>. (أنا أحبك).</td></tr>
          <tr><td>er (هو)</td><td><b>ihn</b> (إياه)</td><td>Ich sehe <b>ihn</b>. (أنا أراه).</td></tr>
          <tr><td>sie (هي)</td><td><b>sie</b> (إياها)</td><td>Ich besuche <b>sie</b>. (أنا أزورها).</td></tr>
          <tr><td>es (هو/هي - محايد)</td><td><b>es</b> (إياه)</td><td>Ich habe <b>es</b>. (أنا أملكه).</td></tr>
          <tr><td>wir (نحن)</td><td><b>uns</b> (إيانا)</td><td>Kommt ihr mit <b>uns</b>? (هل تأتون معنا؟)</td></tr>
          <tr><td>ihr (أنتم)</td><td><b>euch</b> (إياكم)</td><td>Ich rufe <b>euch</b> an. (سأتصل بكم).</td></tr>
        </table>

        <h4>💡 2. الماضي البسيط: war و hatte (Präteritum):</h4>
        <p>عند التحدث عن الماضي (خاصة عند وصف شيء، مثل: كان الطعام لذيذاً، أو لم يكن لدي وقت)، نستخدم الماضي البسيط للأفعال <code>sein</code> (كان) و <code>haben</code> (يملك).</p>
        <table>
          <tr><th>الضمير</th><th>sein (كان) ➔ war</th><th>haben (يملك) ➔ hatte</th></tr>
          <tr><td>ich</td><td><b>war</b></td><td><b>hatte</b></td></tr>
          <tr><td>du</td><td>warst</td><td>hattest</td></tr>
          <tr><td>er/sie/es</td><td><b>war</b></td><td><b>hatte</b></td></tr>
          <tr><td>wir</td><td>waren</td><td>hatten</td></tr>
          <tr><td>ihr</td><td>wart</td><td>hattet</td></tr>
          <tr><td>sie/Sie</td><td>waren</td><td>hatten</td></tr>
        </table>
        <div class="example-box">
          <p>Das Essen <b>war</b> sehr lecker. (كان الطعام لذيذاً جداً).</p>
          <p>Ich <b>hatte</b> keinen Hunger. (لم يكن لدي جوع).</p>
        </div>
      `
    },
    exercises: [
      mc("Das Geschenk ist für ___. (أنت)", ["du", "dich", "dir"], 1, "بعد حرف الجر für نستخدم حالة Akkusativ. الضمير du يصبح dich."),
      mc("Ich sehe ___. (هو)", ["er", "ihn", "ihm"], 1, "الضمير er في حالة Akkusativ يصبح ihn."),
      mc("Wie ___ das Essen? - Es war sehr lecker.", ["ist", "war", "hatte"], 1, "نتحدث عن الماضي (كان الطعام)، لذا نستخدم war."),
      mc("Gestern ___ ich keine Zeit.", ["war", "hatte", "bin"], 1, "للتعبير عن الملكية في الماضي (كان لدي وقت)، نستخدم hatte."),
      mc("Entschuldigung, können wir bitte ___?", ["essen", "bezahlen", "bestellen"], 1, "عندما نريد دفع الحساب في المطعم نقول können wir bitte bezahlen.")
    ]
  },
     /* ============ Plattform: Essen & Zeit (Lektion 4-6) ============ */
  {
    id: "NW1-PLAT-3",
    level: "A1.1",
    title: "Plattform: Essen in D-A-CH & Zeit",
    titleAr: "المنصة: الأكلات الشعبية والوقت (مراجعة 4-6)",
    topic: "ثقافة وطعام",
    emoji: "🍲",
    description: "في هذا القسم نتعرف على أشهر الأكلات في ألمانيا والنمسا وسويسرا، ونراجع مفردات الوقت والأفعال المساعدة من خلال نصوص ممتعة.",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80",
    text: `
      <b>Ingo (33, Berlin):</b> Ich esse meistens einmal pro Woche Currywurst mit Pommes. Das schmeckt super und ist billig!<br><br>
      <b>Marie (18, Hamburg):</b> Meine Mutter kommt aus Schwaben. Sie macht fast jedes Wochenende Spätzle. Käsespätzle mit Salat mag ich besonders gern.<br><br>
      <b>Alexander (25, Innsbruck):</b> Ich esse sehr gern Kaiserschmarrn, besonders im Winter. Meine Oma macht den perfekt!<br><br>
      <b>Michaela (28, Zürich):</b> Ich esse an meinem Geburtstag immer Zürcher Geschnetzeltes. Dazu gibt es Rösti. Es ist ein Gericht aus Kartoffeln.
    `,
    textAr: "إنجو (33، برلين): آكل غالباً مرة في الأسبوع كاريوورست مع بطاطس مقلية. طعمها رائع ورخيصة!\nماري (18، هامبورغ): أمي من منطقة شفابن. تصنع الشبيتزله تقريباً كل عطلة نهاية أسبوع. أحب besonders Käsespätzle (شبيتزله بالجبن) مع السلطة.\nألكسندر (25، إنسبروك): أحب أكل القيصر شميرن جداً، خاصة في الشتاء. جدتي تصنعه بشكل مثالي!\nميكايلا (28، زيورخ): آكل في عيد ميلادي دائماً Zürcher Geschnetzeltes (شرائح لحم زيورخ). معها Rösti (روستي). إنه طبق من البطاطس.",
    words: ["die Currywurst", "die Spätzle", "der Kaiserschmarrn", "das Schnitzel", "das Käsefondue", "der Stau", "die Freizeit"],
    newWords: [
      // --- الأكلات الشعبية (Traditionelle Gerichte) ---
      w("die Currywurst", "كاريوورست (نقانق بالكاري)", "طعام"),
      w("die Pommes", "البطاطس المقلية", "طعام"),
      w("die Spätzle", "شبيتزله (معكرونة ألمانية)", "طعام"),
      w("der Kaiserschmarrn", "قيصر شميرن (حلوى نمساوية)", "طعام"),
      w("das Zürcher Geschnetzelte", "شرائح لحم زيورخ", "طعام"),
      w("die Rösti", "روستي (أقراص بطاطس سويسرية)", "طعام"),
      w("das Wiener Schnitzel", "شنيتزل فيينا (لحم مقلي)", "طعام"),
      w("das Käsefondue", "فوندو الجبن", "طعام"),
      w("die Matjes", "سمك الرنجة المملح", "طعام"),
      
      // --- مراجعة الوقت (Zeit) ---
      w("der Stau", "ازدحام مروري", "مواصلات"),
      w("die Freizeit", "وقت الفراغ", "وقت"),
      w("viel Zeit", "وقت طويل", "وقت"),
      w("wenig Zeit", "وقت قليل", "وقت"),
      w("stressig", "مرهق / مليء بالتوتر", "صفات"),
      w("entspannt", "مسترخي", "صفات"),
      
      // --- أفعال مساعدة (مراجعة) ---
      v("probieren", "يجرب / يتذوق", ["probiere","probierst","probiert","probieren","probiert","probieren"], "probierte", "hat probiert", "طعام"),
      v("schmecken", "يكون طعمه لذيذاً", ["schmecke","schmeckst","schmeckt","schmecken","schmeckt","schmecken"], "schmeckte", "hat geschmeckt", "طعام"),
      v("dauern", "يستمر / يدوم", ["dauere","dauerst","dauert","dauern","dauert","dauern"], "dauerte", "hat gedauert", "وقت")
    ],
    grammar: {
      title: "Wiederholung (مراجعة شاملة)",
      titleAr: "مراجعة القواعد من 4 إلى 6",
      explanation: `
        <h4>💡 مراجعة سريعة لما تعلمناه:</h4>
        <ul>
          <li><b>حالة النصب (Akkusativ):</b> Ich esse <b>einen</b> Apfel (مذكر)، Ich esse <b>eine</b> Banane (مؤنث).</li>
          <li><b>الأفعال المساعدة:</b> Ich <b>kann</b> heute nicht kommen. Ich <b>muss</b> arbeiten.</li>
          <li><b>الأفعال المنفصلة:</b> Ich <b>lade</b> dich <b>ein</b>. (الفعل في المركز الثاني، والبريفكس في النهاية).</li>
          <li><b>الوقت:</b> Um wie viel Uhr? - Um 15 Uhr. Wann? - Am Montag.</li>
        </ul>
      `
    },
    exercises: [
      mc("Was isst man in Wien?", ["Currywurst", "Wiener Schnitzel", "Spätzle"], 1, "حسب النص والصورة، في فيينا يشتهر Wiener Schnitzel."),
      mc("Was braucht man für Zürcher Geschnetzeltes?", ["Fisch", "Fleisch", "Nur Gemüse"], 1, "حسب النص، يتكون من شرائح اللحم (Fleisch) مع الصلصة."),
      mc("Ich ___ heute keine Zeit. Ich muss arbeiten.", ["habe", "bin", "kann"], 0, "للتعبير عن امتلاك الوقت نستخدم فعل haben -> Ich habe keine Zeit."),
      mc("___ du den Kaiserschmarrn ___? (probieren)", ["Probierst ... -", "Probierst ... an", "Probierst ... aus"], 0, "الفعل probieren ليس منفصلاً."),
      mc("Der Stau ___ 2 Stunden.", ["dauert", "ist", "hat"], 0, "للتعبير عن مدة استمرار شيء نستخدم الفعل dauern.")
    ]
  },
     /* ============ Lektion 7: Arbeitsalltag (Teil A) ============ */
  {
    id: "A1.2-07A", level: "A1.2", title: "Lektion 7: Arbeitsalltag (Teil A)", titleAr: "الدرس السابع: روتين العمل (الجزء أ)", topic: "Arbeit", emoji: "💼",
    description: "في هذا الجزء نتعلم مفردات بيئة العمل، وكيفية ربط الجمل باستخدام (und, oder, aber).",
    text: "Laura macht ein Praktikum in Köln. Die Firma ist klein, aber sie hat viele Kunden. Am Vormittag hat sie oft Besprechungen. Die Kollegen sind nett und lustig. Laura telefoniert gern mit Kunden, aber sie arbeitet nicht gern am Computer.",
    textAr: "لورا تقوم بتدريب عملي في كولونيا. الشركة صغيرة، لكن لديها عملاء كثيرون. في فترة الصباح غالباً ما يكون لديها اجتماعات. الزملاء لطفاء ومرحون. لورا تحب التحدث مع العملاء عبر الهاتف، لكنها لا تحب العمل على الكمبيوتر.",
    words: [
      w("der Alltag", "روتين الحياة اليومية", "Arbeit"),
      w("die Besprechung", "الاجتماع", "Arbeit"),
      w("der Kollege", "الزميل", "Arbeit"),
      w("die Kollegin", "الزميلة", "Arbeit"),
      w("der Kunde", "العميل", "Arbeit"),
      w("die Kundin", "العميلة", "Arbeit"),
      w("der Chef", "المدير", "Arbeit"),
      w("die Chefin", "المديرة", "Arbeit"),
      w("das Praktikum", "التدريب العملي", "Arbeit"),
      v("arbeiten", "يعمل", ["ich arbeite", "du arbeitest", "er/sie/es arbeitet", "wir arbeiten", "ihr arbeitet", "sie/Sie arbeiten"], "arbeitete", "hat gearbeitet", "Arbeit", "regelmäßig"),
      v("telefonieren", "يتحدث في الهاتف", ["ich telefoniere", "du telefonierst", "er/sie/es telefoniert", "wir telefonieren", "ihr telefoniert", "sie/Sie telefonieren"], "telefonierte", "hat telefoniert", "Arbeit", "regelmäßig"),
      v("besuchen", "يزور", ["ich besuche", "du besuchst", "er/sie/es besucht", "wir besuchen", "ihr besucht", "sie/Sie besuchen"], "besuchte", "hat besucht", "Alltag", "regelmäßig"),
      v("treffen", "يقابل", ["ich treffe", "du triffst", "er/sie/es trifft", "wir treffen", "ihr trefft", "sie/Sie treffen"], "traf", "hat getroffen", "Alltag", "unregelmäßig")
    ],
    grammar: {
      title: "Sätze verbinden: und, oder, aber",
      titleAr: "ربط الجمل: und (و) / oder (أو) / aber (لكن)",
      explanation: "تُستخدم هذه الأدوات لربط جملتين. \n- **und (و):** لإضافة معلومة. (Ich bin in Köln und mache ein Praktikum).\n- **oder (أو):** لإعطاء خيار. (Ich telefoniere oder ich arbeite am Computer).\n- **aber (لكن):** للتضاد. (Die Firma ist klein, aber sie hat viele Kunden).\n💡 الفعل يبقى في المركز الثاني بعد أداة الربط."
    },
    exercises: [
      mc("Ich trinke Kaffee, ___ ich esse keinen Kuchen.", ["und", "aber", "oder"], 1, "يوجد تضاد هنا (أشرب القهوة لكن لا آكل الكيك)، لذلك نستخدم 'aber'."),
      mc("Was machst du am Wochenende? Ins Kino ___ ins Restaurant?", ["aber", "und", "oder"], 2, "هنا نعطي خيارين، لذلك نستخدم 'oder'."),
      mc("Laura arbeitet viel ___ sie lernt auch Deutsch.", ["oder", "und", "aber"], 1, "نضيف معلومة جديدة، لذلك نستخدم 'und'.")
    ]
  },

  /* ============ Lektion 7: Arbeitsalltag (Teil B) ============ */
  {
    id: "A1.2-07B", level: "A1.2", title: "Lektion 7: Arbeitsalltag (Teil B)", titleAr: "الدرس السابع: روتين العمل (الجزء ب)", topic: "Büro", emoji: "💻",
    description: "في هذا الجزء نتعلم حروف الجر المكانية مع حالة الجر (Dativ)، ومفردات الكمبيوتر والمواعيد.",
    text: "Tom muss heute zur Bank gehen. Er hat einen Termin um 14 Uhr. Danach geht er zur Post. Am Nachmittag muss er die Datei am Computer öffnen, speichern und drucken. Der Drucker ist kaputt, das ist ein Problem!",
    textAr: "توم يجب أن يذهب اليوم إلى البنك. لديه موعد في الساعة 2 ظهراً. بعد ذلك يذهب إلى مكتب البريد. بعد الظهر يجب أن يفتح الملف على الكمبيوتر، يحفظه ويطبعه. الطابعة معطلة، هذه مشكلة!",
    words: [
      w("der Brief", "الرسالة (الخطاب)", "Kommunikation"),
      w("die E-Mail", "البريد الإلكتروني", "Kommunikation"),
      w("die Bank", "البنك", "Ort"),
      w("die Post", "مكتب البريد", "Ort"),
      w("der Drucker", "الطابعة", "Büro"),
      w("der Computer", "الحاسوب", "Büro"),
      w("das Passwort", "كلمة المرور", "Büro"),
      w("die Datei", "الملف (رقمياً)", "Büro"),
      v("schreiben", "يكتب", ["ich schreibe", "du schreibst", "er/sie/es schreibt", "wir schreiben", "ihr schreibt", "sie/Sie schreiben"], "schrieb", "hat geschrieben", "Kommunikation", "unregelmäßig"),
      v("öffnen", "يفتح", ["ich öffne", "du öffnest", "er/sie/es öffnet", "wir öffnen", "ihr öffnet", "sie/Sie öffnen"], "öffnete", "hat geöffnet", "Büro", "regelmäßig"),
      v("speichern", "يحفظ", ["ich speichere", "du speicherst", "er/sie/es speichert", "wir speichern", "ihr speichert", "sie/Sie speichern"], "speicherte", "hat gespeichert", "Büro", "regelmäßig"),
      v("drucken", "يطبع", ["ich drucke", "du druckst", "er/sie/es druckt", "wir drucken", "ihr druckt", "sie/Sie drucken"], "druckte", "hat gedruckt", "Büro", "regelmäßig"),
      v("abholen", "يجلب / يستقبل", ["ich hole ab", "du holst ab", "er/sie/es holt ab", "wir holen ab", "ihr holt ab", "sie/Sie holen ab"], "holte ab", "hat abgeholt", "Alltag", "trennbar")
    ],
    grammar: {
      title: "Ortsangaben: Präpositionen mit Dativ",
      titleAr: "تحديد المكان: حروف الجر مع حالة الجر (Dativ)",
      explanation: "1️⃣ **إلى أين؟ (Wohin?) - حركة:** نستخدم **zu** (إلى شخص/مكان). (zum Chef / zur Bank).\n2️⃣ **أين؟ (Wo?) - سكون:** نستخدم **bei** (عند شخص) أو **in** (داخل مكان). (beim Chef / in der Bank).\n3️⃣ **من أين؟ (Woher?) - مصدر:** نستخدم **von** (من شخص) أو **aus** (من مكان). (vom Chef / aus dem Haus).\n\n💡 اختصارات: zu+dem=zum | zu+der=zur | bei+dem=beim | von+dem=vom | in+dem=im."
    },
    exercises: [
      mc("Ich gehe jetzt ___ Bank.", ["zum", "zur", "beim"], 1, "حركة (إلى أين) و Bank مؤنث (die)، لذلك zu + der = zur."),
      mc("Er ist ___ Chef im Büro.", ["zum", "zur", "beim"], 2, "سكون (أين) و Chef مذكر (der)، لذلك bei + dem = beim."),
      mc("Kommst du ___ Arzt?", ["vom", "aus", "zum"], 0, "مصدر (من أين) و Arzt مذكر (der)، لذلك von + dem = vom."),
      mc("Ich muss die Datei ___ und dann speichern.", ["öffnen", "öffne", "geöffnet"], 0, "مع الأفعال المساعدة (müssen)، يذهب الفعل الأساسي إلى نهاية الجملة بصيغة المصدر (Infinitiv).")
    ]
  },
     /* ============ Lektion 8: Fit und gesund (Teil A) ============ */
  {
    id: "A1.2-08A", level: "A1.2", title: "Lektion 8: Fit und gesund (Teil A)", titleAr: "الدرس الثامن: لائق وصحي (الجزء أ)", topic: "Gesundheit", emoji: "🏃‍♂️",
    description: "في هذا الجزء نتعلم مفردات الرياضة، أجزاء الجسم، وكيفية إعطاء الأوامر (صيغة الأمر).",
    text: "Annika macht ein Experiment: 8 Wochen gesund leben. Sie isst viel Obst und Salat. Sie geht joggen und macht Sport. Steh früh auf, trink viel Wasser und iss keinen Zucker! Das ist ihr Plan.",
    textAr: "أنيكا تقوم بتجربة: العيش بصحة لمدة 8 أسابيع. تأكل الكثير من الفواكه والسلطة. تذهب للركض وتمارس الرياضة. استيقظ مبكراً، اشرب الكثير من الماء ولا تأكل السكر! هذه هي خطتها.",
    words: [
      w("der Körper", "الجسم", "Gesundheit"),
      w("der Kopf", "الرأس", "Körper"),
      w("der Arm", "الذراع", "Körper"),
      w("das Bein", "الساق / الرجل", "Körper"),
      w("der Bauch", "البطن", "Körper"),
      w("der Rücken", "الظهر", "Körper"),
      w("die Hand", "اليد", "Körper"),
      w("der Fuß", "القدم", "Körper"),
      w("das Knie", "الركبة", "Körper"),
      w("der Finger", "الإصبع", "Körper"),
      w("der Hals", "الرقبة / الحلق", "Körper"),
      w("das Obst", "الفواكه", "Ernährung"),
      w("der Salat", "السلطة", "Ernährung"),
      w("die Süßigkeiten", "الحلويات", "Ernährung"),
      v("aufstehen", "يستيقظ", ["ich stehe auf", "du stehst auf", "er/sie/es steht auf", "wir stehen auf", "ihr steht auf", "sie/Sie stehen auf"], "stand auf", "ist aufgestanden", "Alltag", "trennbar"),
      v("mitmachen", "يشارك", ["ich mache mit", "du machst mit", "er/sie/es macht mit", "wir machen mit", "ihr macht mit", "sie/Sie machen mit"], "machte mit", "hat mitgemacht", "Sport", "trennbar"),
      v("rausgehen", "يخرج (للخارج)", ["ich gehe raus", "du gehst raus", "er/sie/es geht raus", "wir gehen raus", "ihr geht raus", "sie/Sie gehen raus"], "ging raus", "ist rausgegangen", "Alltag", "trennbar"),
      v("rauchen", "يدخن", ["ich rauche", "du rauchst", "er/sie/es raucht", "wir rauchen", "ihr raucht", "sie/Sie rauchen"], "rauchte", "hat geraucht", "Gesundheit", "regelmäßig")
    ],
    grammar: {
      title: "Der Imperativ (du, ihr, Sie)",
      titleAr: "صيغة الأمر (أنت، أنتم، حضرتك)",
      explanation: "نستخدم صيغة الأمر لإعطاء تعليمات أو نصائح.\n\n1️⃣ **مع (du) - أنت:** نحذف (st) من الفعل ونحذف الضمير.\n   - Mach(en) Sport! (مارس الرياضة!)\n   - Steh früh auf! (استيقظ مبكراً!) - *مع الأفعال المنفصلة يذهب المقطع للآخر.*\n\n2️⃣ **مع (ihr) - أنتم:** نحذف (t) من الفعل ونحذف الضمير.\n   - Macht Sport! (مارسوا الرياضة!)\n   - Steht früh auf! (استيقظوا مبكراً!)\n\n3️⃣ **مع (Sie) - حضرتك/أنتم (رسمي):** نضع الفعل أولاً ثم الضمير Sie.\n   - Machen Sie Sport! (مارس الرياضة يا سيدي!)\n   - Stehen Sie früh auf!\n\n**💡 استثناءات مهمة:**\n- فعل sein: (Sei ruhig! / Seid ruhig! / Seien Sie ruhig!)\n- الأفعال التي يتغير فيها حرف العلة (a -> ä, e -> i) تحتفظ بالتغيير في حالة (du): (Iss! من essen، Nimm! من nehmen)."
    },
    exercises: [
      mc("___ (aufstehen) bitte! Es ist schon 8 Uhr!", ["Steh auf", "Stehe auf", "Aufsteh"], 0, "صيغة الأمر مع (du) للفعل المنفصل aufstehen تصبح: Steh auf!"),
      mc("___ (machen) Sie bitte die Hausaufgaben!", ["Mach", "Macht", "Machen"], 2, "مع الضمير الرسمي (Sie)، نضع الفعل في بداية الجملة ثم Sie: Machen Sie..."),
      mc("___ (sein) bitte leise, das Kind schläft!", ["Bist", "Sei", "Seid"], 1, "فعل sein في صيغة الأمر مع (du) هو شاذ ويصبح (Sei)."),
      mc("Der Kopf, der Arm und das Bein sind Teile von dem ___.", ["Körper", "Bauch", "Hals"], 0, "كل هذه الأعضاء هي أجزاء من الجسم (der Körper).")
    ]
  },

  /* ============ Lektion 8: Fit und gesund (Teil B) ============ */
  {
    id: "A1.2-08B", level: "A1.2", title: "Lektion 8: Fit und gesund (Teil B)", titleAr: "الدرس الثامن: لائق وصحي (الجزء ب)", topic: "Arzt", emoji: "🩺",
    description: "في هذا الجزء نتعلم مفردات المرض والطبيب، وكيفية استخدام الأفعال المساعدة (müssen, dürfen, sollen).",
    text: "Frau Pohn hatte einen Unfall. Ihr Knie tut weh. Sie geht zum Arzt. Der Arzt sagt: 'Sie müssen im Bett bleiben. Sie dürfen nicht baden. Ich schreibe Ihnen ein Rezept für eine Salbe.' Frau Pohn soll die Salbe jeden Morgen benutzen.",
    textAr: "السيدة بون تعرضت لحادث. ركبتها تؤلمها. تذهب إلى الطبيب. يقول الطبيب: 'يجب أن تبقي في السرير. لا يُسمح لك بالاستحمام. سأكتب لك روشتة لمرهم.' السيدة بون يجب عليها استخدام المرهم كل صباح.",
    words: [
      w("der Arzt", "الطبيب", "Arzt"),
      w("die Ärztin", "الطبيبة", "Arzt"),
      w("die Schmerzen", "الآلام", "Krankheit"),
      w("das Fieber", "الحمى", "Krankheit"),
      w("der Husten", "الكحة / السعال", "Krankheit"),
      w("der Schnupfen", "الزكام", "Krankheit"),
      w("die Tablette", "الحبة / القرص الدوائي", "Arzt"),
      w("die Salbe", "المرهم", "Arzt"),
      w("das Rezept", "الروشتة / الوصفة الطبية", "Arzt"),
      w("das Krankenhaus", "المستشفى", "Arzt"),
      w("die Apotheke", "الصيدلية", "Arzt"),
      v("wehtun", "يؤلم", ["ich tue weh", "du tust weh", "er/sie/es tut weh", "wir tun weh", "ihr tut weh", "sie/Sie tun weh"], "tat weh", "hat wehgetan", "Krankheit", "unregelmäßig"),
      v("sich fühlen", "يشعر", ["ich fühle mich", "du fühlst dich", "er/sie/es fühlt sich", "wir fühlen uns", "ihr fühlt euch", "sie/Sie fühlen sich"], "fühlte sich", "hat sich gefühlt", "Krankheit", "regelmäßig"),
      v("nehmen", "يأخذ", ["ich nehme", "du nimmst", "er/sie/es nimmt", "wir nehmen", "ihr nehmt", "sie/Sie nehmen"], "nahm", "hat genommen", "Arzt", "unregelmäßig"),
      v("bleiben", "يبقى", ["ich bleibe", "du bleibst", "er/sie/es bleibt", "wir bleiben", "ihr bleibt", "sie/Sie bleiben"], "blieb", "ist geblieben", "Alltag", "unregelmäßig"),
      v("verschreiben", "يصف (دواء)", ["ich verschreibe", "du verschreibst", "er/sie/es verschreibt", "wir verschreiben", "ihr verschreibt", "sie/Sie verschreiben"], "verschrieb", "hat verschrieben", "Arzt", "unregelmäßig")
    ],
    grammar: {
      title: "Modalverben: müssen, dürfen, sollen",
      titleAr: "الأفعال المساعدة: müssen (يجب) / dürfen (يُسمح) / sollen (ينبغي)",
      explanation: "هذه الأفعال تأتي في المركز الثاني، وتدفع الفعل الأساسي إلى نهاية الجملة (بصيغة المصدر Infinitiv).\n\n1️⃣ **müssen (يجب / ضرورة):**\n   - Ich **muss** im Bett **bleiben**. (يجب أن أبقى في السرير).\n\n2️⃣ **dürfen (يُسمح / رخصة):**\n   - **nicht dürfen** تعني (ممنوع / لا يُسمح): Sie **dürfen nicht baden**. (لا يُسمح لك بالاستحمام).\n   - **dürfen** بدون نفي تعني (مسموح): Du **darfst** duschen. (مسموح لك بالاستحمام).\n\n3️⃣ **sollen (ينبغي / نصيحة أو أمر من طرف آخر):**\n   - Der Arzt sagt, ich **soll** die Tabletten **nehmen**. (الطبيب يقول يجب/ينبغي أن آخذ الحبوب).\n\n**💡 تصريف الأفعال الثلاثة (أنا/أنت/هو/نحن/أنتم/هم):**\n- müssen: muss, musst, muss, müssen, müsst, müssen\n- dürfen: darf, darfst, darf, dürfen, dürft, dürfen\n- sollen: soll, sollst, soll, sollen, sollt, sollen\n*(لاحظ أن ich و er/sie/es ليس بهما حرف -t في النهاية).*"
    },
    exercises: [
      mc("Ich habe Fieber. Ich ___ heute nicht zur Arbeit gehen.", ["darf", "darfst", "dürfen"], 0, "الفاعل هو (ich)، والفعل dürfen مع ich يصبح (darf)."),
      mc("Der Arzt sagt, du ___ viel Tee trinken.", ["musst", "musst", "sollst"], 2, "الطبيب يعطي نصيحة/توجيه، لذلك نستخدم sollen. مع du تصبح (sollst)."),
      mc("Es ist verboten! Hier ___ man nicht rauchen.", ["muss", "darf", "soll"], 1, "المنع (verboten) يرتبط دائماً بالفعل dürfen (nicht dürfen = ممنوع)."),
      mc("Du hast Halsschmerzen. Du ___ nicht rauchen.", ["musst", "darfst", "sollst"], 1, "في حالة المرض والمنع الطبي، نستخدم dürfen nicht (لا يُسمح لك).")
    ]
  },
     /* ============ Lektion 9: Meine Wohnung (Teil A) ============ */
  {
    id: "A1.2-09A", level: "A1.2", title: "Lektion 9: Meine Wohnung (Teil A)", titleAr: "الدرس التاسع: شقتي (الجزء أ)", topic: "Wohnen", emoji: "🏠",
    description: "في هذا الجزء نتعلم مفردات الشقة، الأثاث، الغرف، وكيفية وصف الشقة باستخدام الصفات.",
    text: "Meine Wohnung ist sehr hell und zentral. Sie hat ein Wohnzimmer, ein Schlafzimmer, eine Küche und ein Bad. Im Wohnzimmer steht ein großes Sofa und ein Fernseher. Die Küche ist klein, aber gemütlich. Der Balkon ist super!",
    textAr: "شقتي مشرقة جداً ومركزية. تحتوي على غرفة معيشة، غرفة نوم، مطبخ وحمام. في غرفة المعيشة توجد أريكة كبيرة وتلفاز. المطبخ صغير، لكنه مريح. الشرفة رائعة!",
    words: [
      // الغرف
      w("die Wohnung", "الشقة", "Wohnen"),
      w("das Wohnzimmer", "غرفة المعيشة", "Zimmer"),
      w("das Schlafzimmer", "غرفة النوم", "Zimmer"),
      w("die Küche", "المطبخ", "Zimmer"),
      w("das Bad", "الحمام", "Zimmer"),
      w("der Flur", "الممر / الصالة", "Zimmer"),
      w("der Balkon", "الشرفة", "Zimmer"),
      // الأثاث
      w("der Tisch", "الطاولة", "Möbel"),
      w("der Stuhl", "الكرسي", "Möbel"),
      w("das Sofa", "الأريكة", "Möbel"),
      w("das Bett", "السرير", "Möbel"),
      w("der Schrank", "الخزانة", "Möbel"),
      w("das Regal", "الرف", "Möbel"),
      w("der Kühlschrank", "الثلاجة", "Möbel"),
      w("der Herd", "الموقد", "Möbel"),
      w("der Fernseher", "التلفاز", "Möbel"),
      // الصفات (Adjectives)
      w("hell", "مشرق", "Adjektiv"),
      w("dunkel", "مظلم", "Adjektiv"),
      w("ruhig", "هادئ", "Adjektiv"),
      w("laut", "صاخب", "Adjektiv"),
      w("zentral", "مركزي", "Adjektiv"),
      w("gemütlich", "مريح / دافئ (جوي)", "Adjektiv"),
      w("teuer", "غالي", "Adjektiv"),
      w("günstig / billig", "رخيص", "Adjektiv"),
      // الأفعال
      v("wohnen", "يسكن", ["ich wohne", "du wohnst", "er/sie/es wohnt", "wir wohnen", "ihr wohnt", "sie/Sie wohnen"], "wohnte", "hat gewohnt", "Wohnen", "regelmäßig"),
      v("gefallen", "يعجب (Das gefällt mir)", ["ich gefalle", "du gefällst", "er/sie/es gefällt", "wir gefallen", "ihr gefallt", "sie/Sie gefallen"], "gefiel", "hat gefallen", "Wohnen", "unregelmäßig")
    ],
    grammar: {
      title: "sein + Adjektiv (Beschreibung)",
      titleAr: "وصف الشقة باستخدام (sein + صفة)",
      explanation: "لوصف الشقة أو الغرف، نستخدم الفعل (sein) مع الصفة.\n\n- Die Wohnung **ist** sehr **hell**. (الشقة مشرقة جداً).\n- Die Küche **ist nicht** groß. (المطبخ ليس كبيراً).\n- Der Balkon **ist zu** klein. (الشرفة صغيرة جداً - للتعبير عن عدم الرضا).\n\n**💡 كلمات مفيدة للتقييم:**\n- Das ist **super/toll**! (هذا رائع!)\n- Das ist **nicht so schön**. (هذا ليس جميلاً جداً)."
    },
    exercises: [
      mc("Meine Wohnung ist sehr ___. Ich mag die Sonne am Morgen.", ["dunkel", "laut", "hell"], 2, "ذكرنا أننا نحب الشمس في الصباح، إذاً الشقة مشرقة (hell)."),
      mc("Das Zimmer ist zu klein und die Miete ist 1000 Euro. Das ist zu ___.", ["günstig", "teuer", "ruhig"], 1, "سعر الإيجار 1000 يورو يعتبر غالياً (teuer)."),
      mc("Wo schläfst du? - Im ___.", ["Badezimmer", "Schlafzimmer", "Wohnzimmer"], 1, "نحن ننام في غرفة النوم (Schlafzimmer)."),
      mc("Ich trinke Kaffee, aber der Kühlschrank ist leer. Ich muss in die ___ gehen.", ["Bad", "Küche", "Flur"], 1, "الثلاجة موجودة في المطبخ (Küche).")
    ]
  },

  /* ============ Lektion 9: Meine Wohnung (Teil B) ============ */
  {
    id: "A1.2-09B", level: "A1.2", title: "Lektion 9: Meine Wohnung (Teil B)", titleAr: "الدرس التاسع: شقتي (الجزء ب)", topic: "Umzug", emoji: "📦",
    description: "في هذا الجزء نتعلم حروف الجر المكانية المتغيرة (Wechselpräpositionen)، كيفية البحث عن شقة، وتوجيه الدعوات.",
    text: "Carla und Alex suchen eine Wohnung. Sie brauchen 3 Zimmer mit Balkon und einer Küche. Sie finden eine schöne Wohnung. Jetzt ziehen sie ein. Wohin stellen wir den Tisch? Wir stellen den Tisch ins Wohnzimmer. Wo steht der Tisch? Er steht im Wohnzimmer.",
    textAr: "كارلا وأليكس يبحثان عن شقة. يحتاجان 3 غرف مع شرفة ومطبخ. وجدا شقة جميلة. الآن ينتقلان للسكن. إلى أين نضع الطاولة؟ نضع الطاولة في غرفة المعيشة (حركة). أين تقف الطاولة؟ إنها تقف في غرفة المعيشة (سكون).",
    words: [
      // أنواع السكن
      w("das Hochhaus", "ناطحة سحاب / مبنى عالي", "Wohnform"),
      w("das Reihenhaus", "منزل متلاصق (صف)", "Wohnform"),
      w("die Altbauwohnung", "شقة في مبنى قديم", "Wohnform"),
      w("die Miete", "الإيجار", "Wohnungssuche"),
      w("die Einladung", "الدعوة", "Party"),
      w("die Party", "الحفلة", "Party"),
      // الأفعال
      v("suchen", "يبحث عن", ["ich suche", "du suchst", "er/sie/es sucht", "wir suchen", "ihr sucht", "sie/Sie suchen"], "suchte", "hat gesucht", "Wohnungssuche", "regelmäßig"),
      v("stellen", "يضع (شيء واقف)", ["ich stelle", "du stellst", "er/sie/es stellt", "wir stellen", "ihr stellt", "sie/Sie stellen"], "stellte", "hat gestellt", "Umzug", "regelmäßig"),
      v("legen", "يضع (شيء مستلقي)", ["ich lege", "du legst", "er/sie/es legt", "wir legen", "ihr legt", "sie/Sie legen"], "legte", "hat gelegt", "Umzug", "regelmäßig"),
      v("hängen", "يعلق", ["ich hänge", "du hängst", "er/sie/es hängt", "wir hängen", "ihr hängt", "sie/Sie hängen"], "hängte", "hat gehängt", "Umzug", "regelmäßig"),
      v("einladen", "يدعو", ["ich lade ein", "du lädst ein", "er/sie/es lädt ein", "wir laden ein", "ihr ladet ein", "sie/Sie laden ein"], "lud ein", "hat eingeladen", "Party", "trennbar")
    ],
    grammar: {
      title: "Wechselpräpositionen (Wohin? vs. Wo?)",
      titleAr: "حروف الجر المتغيرة (إلى أين؟ ضد أين؟)",
      explanation: "هذه هي القاعدة الذهبية في هذا الدرس. حروف الجر (in, an, auf, über, unter, vor, hinter, neben, zwischen) تتغير حالتها حسب السؤال:\n\n1️⃣ **إلى أين؟ (Wohin?) - حركة (Akkusativ):**\n   - الأفعال: stellen (يضع)، legen (يضع)، hängen (يعلق).\n   - نستخدم **Akkusativ**: Ich stelle den Tisch **in das** (ins) Wohnzimmer. (أضع الطاولة إلى داخل غرفة المعيشة).\n\n2️⃣ **أين؟ (Wo?) - سكون (Dativ):**\n   - الأفعال: stehen (يقف)، liegen (يستلقي)، hängen (معلق).\n   - نستخدم **Dativ**: Der Tisch steht **in dem** (im) Wohnzimmer. (الطاولة تقف داخل غرفة المعيشة).\n\n**💡 اختصارات مهمة:**\n- in + dem = **im**\n- in + das = **ins**\n- an + dem = **am**\n- an + das = **ans**"
    },
    exercises: [
      mc("Wohin stellst du den Stuhl? - Ich stelle ihn ___ Küche.", ["in die", "in der", "im"], 0, "السؤال بـ (Wohin? إلى أين)، والفعل (stellen) يدل على حركة. الكلمة Küche مؤنث (die)، لذلك نستخدم in die (Akkusativ)."),
      mc("Wo ist das Bild? - Es hängt ___ Wand.", ["an die", "an der", "in der"], 1, "السؤال بـ (Wo? أين)، والفعل (hängt) يدل على سكون. Wand مؤنث (die)، لذلك an + der (Dativ)."),
      mc("Ich habe eine neue Wohnung. Ich möchte eine Party machen und Freunde ___.", ["einladen", "suchen", "legen"], 0, "الفعل einladen يعني (يدعو)، وهو مناسب لسياق الحفلة."),
      mc("Wo schlafen Sie? - Ich schlafe ___ Schlafzimmer.", ["ins", "im", "in die"], 1, "السؤال بـ (Wo? أين) يدل على سكون، لذلك نستخدم Dativ. Schlafzimmer محايد (das)، لذلك in + dem = im.")
    ]
  },
     /* ============ Plattform 3: Wiederholung (Lektion 7-9) ============ */
  {
    id: "A1.2-P3", level: "A1.2", title: "Plattform 3: Wiederholung", titleAr: "منصة المراجعة 3: مراجعة الدروس 7-9", topic: "Wiederholung", emoji: "🔄",
    description: "مراجعة شاملة ومكثفة لما تعلمناه في الدروس السابقة (السكن، الصحة، وروتين العمل).",
    text: "Ich wohne in einer kleinen Wohnung im Zentrum. Leider bin ich oft krank. Der Arzt sagt: 'Sie müssen mehr Sport machen und täglich zu Fuß gehen. Sie dürfen nicht so viel sitzen.' Wenn ich nach Hause komme, stelle ich meine Tasche in den Flur und lege mich ins Bett. Ich muss mich ausruhen.",
    textAr: "أنا أسكن في شقة صغيرة في المركز. لسوء الحظ، أنا مريض غالباً. يقول الطبيب: 'يجب عليك ممارسة المزيد من الرياضة والمشي يومياً. لا يُسمح لك بالجلوس كثيراً.' عندما أعود إلى المنزل، أضع حقيبتي في الممر وأستلقي في السرير. يجب أن أرتاح.",
    words: [
      // مفردات من الدروس الثلاثة
      w("die Treppe", "السلالم / الدرج", "Wohnen"),
      w("der Flur", "الممر", "Wohnen"),
      w("täglich", "يومياً", "Alltag"),
      w("manchmal", "أحياناً", "Alltag"),
      w("nie", "أبداً", "Alltag"),
      w("zu Fuß gehen", "يمشي على قدميه", "Fitness"),
      w("das Medikament", "الدواء", "Gesundheit"),
      w("die Wunde", "الجرح", "Gesundheit"),
      w("der Husten", "الكحة", "Gesundheit"),
      v("ruhen / sich ausruhen", "يرتاح", ["ich ruhe mich aus", "du ruhst dich aus", "er/sie/es ruht sich aus", "wir ruhen uns aus", "ihr ruht euch aus", "sie/Sie ruhen sich aus"], "ruhte sich aus", "hat sich ausgeruht", "Gesundheit", "regelmäßig"),
      v("trainieren", "يتدرب", ["ich trainiere", "du trainierst", "er/sie/es trainiert", "wir trainieren", "ihr trainiert", "sie/Sie trainieren"], "trainierte", "hat trainiert", "Fitness", "regelmäßig"),
      v("empfehlen", "ينصح / يوصي", ["ich empfehle", "du empfiehlst", "er/sie/es empfiehlt", "wir empfehlen", "ihr empfehlt", "sie/Sie empfehlen"], "empfahl", "hat empfohlen", "Arzt", "unregelmäßig"),
      v("mitbringen", "يجلب معه", ["ich bringe mit", "du bringst mit", "er/sie/es bringt mit", "wir bringen mit", "ihr bringt mit", "sie/Sie bringen mit"], "brachte mit", "hat mitgebracht", "Party", "trennbar")
    ],
    grammar: {
      title: "Wiederholung: Imperativ, Wechselpräpositionen & Modalverben",
      titleAr: "مراجعة: صيغة الأمر، حروف الجر المتغيرة، والأفعال المساعدة",
      explanation: "1️⃣ **Imperativ (الأمر):** لإعطاء تعليمات.\n- (du): **Stell** den Fernseher ins Schlafzimmer! (ضع التلفاز...).\n- (Sie): **Gehen Sie** täglich zu Fuß! (اذهب يومياً...).\n\n2️⃣ **Wechselpräpositionen (حروف الجر المتغيرة):**\n- **Wohin? (حركة) -> Akkusativ:** Ich stelle den Stuhl **in das (ins)** Wohnzimmer. / Ich gehe **in den** Flur.\n- **Wo? (سكون) -> Dativ:** Der Stuhl steht **in dem (im)** Wohnzimmer. / Ich bin **in dem (im)** Bett.\n\n3️⃣ **Modalverben (الأفعال المساعدة):**\n- **müssen (يجب):** Ich **muss** mich ausruhen.\n- **dürfen (يُسمح):** Du **darfst** nicht rauchen (ممنوع).\n- **sollen (ينبغي/نصيحة):** Der Arzt sagt, ich **soll** viel Tee trinken."
    },
    exercises: [
      mc("Der Arzt sagt, ich ___ viel Wasser trinken (نصيحة).", ["muss", "darf", "soll"], 2, "النصيحة من طرف آخر (الطبيب) نستخدم معها الفعل sollen."),
      mc("Wohin legst du das Buch? - Ich lege es ___ Regal.", ["auf das", "auf dem", "in dem"], 0, "السؤال بـ Wohin (حركة)، الفعل legen، نستخدم حالة النصب Akkusativ. Regal محايد (das)، لذلك auf das."),
      mc("Wo ist der Teppich? - Er liegt ___ Boden.", ["auf den", "auf dem", "in den"], 1, "السؤال بـ Wo (سكون)، الفعل liegen، نستخدم حالة الجر Dativ. Boden مذكر (der)، لذلك auf dem."),
      mc("Tina ist krank. Sie ___ heute nicht zur Schule gehen.", ["muss", "darf", "soll"], 1, "المنع (nicht dürfen) يعني لا يُسمح لها بالذهاب بسبب المرض."),
      mc("___ (sein) bitte leise! Das Kind schläft.", ["Bist", "Sei", "Seid"], 1, "صيغة الأمر للفعل sein مع (du) هي (Sei)."),
      mc("Ich gehe jeden Tag 30 Minuten ___.", ["Fahrrad fahren", "zu Fuß", "die Treppe"], 1, "عبارة (zu Fuß gehen) تعني المشي على القدمين، وهي الأنسب لسياق المشي 30 دقيقة.")
    ]
  },
     /* ============ Lektion 10: Studium und Beruf (Teil A) ============ */
  {
    id: "A1.2-10A", level: "A1.2", title: "Lektion 10: Studium und Beruf (Teil A)", titleAr: "الدرس العاشر: الدراسة والمهنة (الجزء أ)", topic: "Beruf", emoji: "👨‍💻",
    description: "في هذا الجزء نتعلم مفردات الوظائف، روتين اليوم، والزمن الماضي (Perfekt) مع الفعل المساعد haben.",
    text: "Was ist wichtig im Beruf? Die Arbeit muss interessant sein und Spaß machen. Daniel ist Student. Gestern hat er sechs Stunden gelernt. Er hat eine Präsentation geplant und dann eine Pizza geholt. Der Professor hat immer nur geredet.",
    textAr: "ما هو المهم في المهنة؟ يجب أن يكون العمل ممتعاً ومثيراً للاهتمام. دانيال طالب. أمس درس لمدة ست ساعات. لقد خطط لدرس تقديمي ثم جلب بيتزا. الأستاذ كان يتحدث فقط طوال الوقت.",
    words: [
      // المهن (Jobs)
      w("der Architekt", "المهندس المعماري", "Beruf"),
      w("der Kellner", "النادل", "Beruf"),
      w("der Informatiker", "عالم الكمبيوتر / مبرمج", "Beruf"),
      w("der Student", "الطالب الجامعي", "Studium"),
      w("die Studentin", "الطالبة الجامعية", "Studium"),
      w("der Künstler", "الفنان", "Beruf"),
      w("der Reiseführer", "المرشد السياحي", "Beruf"),
      // مفردات العمل
      w("die Arbeit", "العمل", "Beruf"),
      w("der Beruf", "المهنة", "Beruf"),
      w("die Karriere", "المسار المهني", "Beruf"),
      w("das Geld", "المال", "Beruf"),
      w("das Team", "الفريق", "Beruf"),
      w("anstrengend", "متعب / مرهق", "Adjektiv"),
      w("interessant", "مثير للاهتمام", "Adjektiv"),
      // الأفعال
      v("recherchieren", "يبحث (يجمع معلومات)", ["ich recherchiere", "du recherchierst", "er/sie/es recherchiert", "wir recherchieren", "ihr recherchiert", "sie/Sie recherchieren"], "recherchierte", "hat recherchiert", "Studium", "regelmäßig"),
      v("planen", "يخطط", ["ich plane", "du planst", "er/sie/es plant", "wir planen", "ihr plant", "sie/Sie planen"], "plante", "hat geplant", "Studium", "regelmäßig"),
      v("verdienen", "يكسب (مالاً)", ["ich verdiene", "du verdienst", "er/sie/es verdient", "wir verdienen", "ihr verdient", "sie/Sie verdienen"], "verdiente", "hat verdient", "Beruf", "regelmäßig")
    ],
    grammar: {
      title: "Perfekt mit haben (Regelmäßige & Unregelmäßige Verben)",
      titleAr: "الزمن الماضي (Perfekt) مع الفعل المساعد haben",
      explanation: "للحديث عن الماضي، نستخدم تركيباً من جزأين (Satzklammer):\n[الفعل المساعد haben] + [Partizip II - التصريف الثالث للفعل] في نهاية الجملة.\n\n1️⃣ **الأفعال المنتظمة (Regelmäßig):** (ge...t)\n- machen -> ge**macht** (Ich habe das ge**macht**).\n- lernen -> ge**lernt**.\n- arbeiten -> ge**arbeitet** (لأن الجذر ينتهي بـ t).\n\n2️⃣ **الأفعال المنتهية بـ -ieren:** (بدون ge)\n- studieren -> stud**iert**.\n- telefonieren -> telefon**iert**.\n\n3️⃣ **الأفعال الشاذة (Unregelmäßig):** (ge...en)\n- lesen -> ge**lesen**\n- sprechen -> ge**sprochen**\n- finden -> ge**funden**\n\n**💡 قاعدة هامة:** 90% من الأفعال تستخدم (haben) في الزمن الماضي. تصريف haben هو: (ich habe, du hast, er/sie/es hat...)."
    },
    exercises: [
      mc("Ich ___ gestern sechs Stunden ___.", ["habe ... gelernt", "bin ... gelernt", "habe ... gelernen"], 0, "الفعل lernen منتظم، والزمن الماضي يحتاج إلى haben: Ich habe gelernt."),
      mc("Er ___ an der Uni ___.", ["hat ... studiert", "ist ... studiert", "hat ... gestudiert"], 0, "الأفعال المنتهية بـ -ieren لا تأخذ ge- في التصريف الثالث: studiert."),
      mc("Wir ___ einen Film ___.", ["haben ... gesehen", "sind ... gesehen", "haben ... geseht"], 0, "الفعل sehen شاذ، وتصريفه الثالث هو gesehen، ويأخذ haben."),
      mc("Was ist wichtig im Beruf? - Ich möchte viel Geld ___.", ["verdienen", "machen", "arbeiten"], 0, "للتعبير عن كسب المال نستخدم الفعل verdienen.")
    ]
  },

  /* ============ Lektion 10: Studium und Beruf (Teil B) ============ */
  {
    id: "A1.2-10B", level: "A1.2", title: "Lektion 10: Studium und Beruf (Teil B)", titleAr: "الدرس العاشر: الدراسة والمهنة (الجزء ب)", topic: "Bewerbung", emoji: "📞",
    description: "في هذا الجزء نتعلم مفردات البحث عن عمل والمكالمات الهاتفية، والزمن الماضي مع الفعل المساعد sein.",
    text: "Claudia hat früher in einem Büro gearbeitet. Sie hat eine Stellenanzeige gelesen und eine Bewerbung geschrieben. Sie ist zu einem Bewerbungsgespräch gegangen. Sie hat die Stelle bekommen. Früher ist sie zwei Stunden zur Arbeit gefahren, jetzt braucht sie nur 15 Minuten.",
    textAr: "كلوديا عملت سابقاً في مكتب. قرأت إعلان وظيفة وكتبت طلب توظيف. ذهبت إلى مقابلة عمل. حصلت على الوظيفة. سابقاً كانت تقود سيارتها للعمل لمدة ساعتين، الآن تحتاج فقط 15 دقيقة.",
    words: [
      w("die Stellenanzeige", "إعلان وظيفة", "Bewerbung"),
      w("die Bewerbung", "طلب التوظيف (السيرة الذاتية)", "Bewerbung"),
      w("das Bewerbungsgespräch", "مقابلة العمل", "Bewerbung"),
      w("die Firma", "الشركة", "Beruf"),
      w("die Sekretärin", "السكرتيرة", "Beruf"),
      w("der Anruf", "المكالمة الهاتفية", "Telefon"),
      w("die Durchwahl", "الرقم الداخلي (التحويلة)", "Telefon"),
      w("der Händler", "التاجر", "Beruf"),
      w("der Markt", "السوق", "Alltag"),
      v("sich bewerben", "يتقدم بطلب وظيفة", ["ich bewerbe mich", "du bewirbst dich", "er/sie/es bewirbt sich", "wir bewerben uns", "ihr bewerbt euch", "sie/Sie bewerben sich"], "bewarb sich", "hat sich beworben", "Bewerbung", "unregelmäßig"),
      v("sich melden", "يتصل / يسجل حضوره", ["ich melde mich", "du meldest dich", "er/sie/es meldet sich", "wir melden uns", "ihr meldet euch", "sie/Sie melden sich"], "meldete sich", "hat sich gemeldet", "Telefon", "regelmäßig"),
      v("nachfragen", "يستفسر / يسأل للمتابعة", ["ich frage nach", "du fragst nach", "er/sie/es fragt nach", "wir fragen nach", "ihr fragt nach", "sie/Sie fragen nach"], "fragte nach", "hat nachgefragt", "Telefon", "trennbar"),
      v("verbinden", "يُحوّل (في الهاتف)", ["ich verbinde", "du verbindest", "er/sie/es verbindet", "wir verbinden", "ihr verbindet", "sie/Sie verbinden"], "verband", "hat verbunden", "Telefon", "unregelmäßig")
    ],
    grammar: {
      title: "Perfekt mit sein (Verben der Bewegung)",
      titleAr: "الزمن الماضي مع الفعل المساعد sein (أفعال الحركة والتغير)",
      explanation: "هناك مجموعة من الأفعال لا تستخدم (haben) بل تستخدم (sein) في الزمن الماضي:\n\n1️⃣ **أفعال الحركة من مكان لآخر (A → B):**\n- fahren (يسوق/يذهب بمركبة) -> ist ge**fahren**\n- gehen (يمشي/يذهب) -> ist ge**gangen**\n- kommen (يأتي) -> ist ge**kommen**\n- fliegen (يطير) -> ist ge**flogen**\n\n2️⃣ **أفعال تغير الحالة:**\n- aufwachen (يستيقظ) -> ist auf**gewacht**\n- einschlafen (يغلبه النوم) -> ist ein**geschlafen**\n\n3️⃣ **أفعال استثنائية:**\n- bleiben (يبقى) -> ist ge**blieben** (لا يوجد حركة لكنها تأخذ sein).\n- passieren (يحدث) -> ist pass**iert**.\n\n**💡 قاعدة:** تصريف الفعل sein في الماضي: (ich bin, du bist, er/sie/es ist, wir sind, ihr seid, sie/Sie sind)."
    },
    exercises: [
      mc("Claudia ___ gestern nach Berlin ___.", ["ist ... gefahren", "hat ... gefahren", "ist ... fahrt"], 0, "الفعل fahren يعبر عن حركة، لذا يأخذ sein: ist gefahren."),
      mc("Ich ___ zu Hause ___.", ["bin ... geblieben", "habe ... geblieben", "bin ... gebliebt"], 0, "الفعل bleiben استثناء ويأخذ sein دائماً: bin geblieben."),
      mc("___ Sie sich bitte später noch einmal ___.", ["Melden ... ", "Rufen ... an", "Sprechen ... "], 0, "عبارة (sich melden) تعني الاتصال أو تسجيل الحضور، وهي مناسبة للمكالمات."),
      mc("Ich möchte mit Frau Müller sprechen. Können Sie mich bitte ___?", ["verbinden", "melden", "nachfragen"], 0, "لطلب التحويل في الهاتف نستخدم الفعل verbinden.")
    ]
  },
     /* ============ Lektion 11: Die Jacke gefällt mir! (Teil A) ============ */
  {
    id: "A1.2-11A", level: "A1.2", title: "Lektion 11: Die Jacke gefällt mir! (Teil A)", titleAr: "الدرس الحادي عشر: الجاكيت يعجبني (الجزء أ)", topic: "Kleidung", emoji: "👕",
    description: "في هذا الجزء نتعلم مفردات الملابس والألوان، وكيفية إبداء الإعجاب باستخدام أفعال الداتيف.",
    text: "Ich brauche neue Kleidung! Ich gehe ins Kleidergeschäft. Wie gefällt dir diese Jacke? Sie gefällt mir sehr gut. Aber der Rock ist zu kurz und das Hemd steht mir nicht. Welche Größe haben Sie? Ich glaube, ich brauche L.",
    textAr: "أحتاج ملابس جديدة! سأذهب إلى متجر الملابس. كيف تعجبك هذه الجاكيت؟ إنها تعجبني جداً. لكن التنورة قصيرة جداً والقميص لا يناسبني (لا يليق بي). ما هو مقاسك؟ أعتقد أنني أحتاج مقاس L.",
    words: [
      // الملابس (Kleidung)
      w("die Jacke", "الجاكيت / السترة", "Kleidung"),
      w("das Hemd", "القميص (رجالي)", "Kleidung"),
      w("die Hose", "البنطال / السروال", "Kleidung"),
      w("das T-Shirt", "التي شيرت", "Kleidung"),
      w("der Pullover", "الكنزة الصوفية", "Kleidung"),
      w("das Kleid", "الفستان", "Kleidung"),
      w("der Rock", "التنورة", "Kleidung"),
      w("die Schuhe", "الحذاء", "Kleidung"),
      w("der Mantel", "المعطف", "Kleidung"),
      w("der Schal", "الوشاح", "Kleidung"),
      w("die Mütze", "القبعة الصوفية", "Kleidung"),
      // التسوق والألوان
      w("die Größe", "المقاس", "Einkaufen"),
      w("die Farbe", "اللون", "Einkaufen"),
      w("schwarz", "أسود", "Farbe"),
      w("weiß", "أبيض", "Farbe"),
      w("rot", "أحمر", "Farbe"),
      w("blau", "أزرق", "Farbe"),
      // الأفعال
      v("anprobieren", "يقيس / يجرب (ملابس)", ["ich probiere an", "du probierst an", "er/sie/es probiert an", "wir probieren an", "ihr probiert an", "sie/Sie probieren an"], "probierte an", "hat anprobiert", "Kleidung", "trennbar"),
      v("gefallen", "يعجب (يأخذ Dativ)", ["ich gefalle", "du gefällst", "er/sie/es gefällt", "wir gefallen", "ihr gefallt", "sie/Sie gefallen"], "gefiel", "hat gefallen", "Einkaufen", "unregelmäßig"),
      v("passen", "يناسب (مقاس) (يأخذ Dativ)", ["ich passe", "du passt", "er/sie/es passt", "wir passen", "ihr passt", "sie/Sie passen"], "passte", "hat gepasst", "Einkaufen", "regelmäßig"),
      v("stehen", "يليق (بصرياً) (يأخذ Dativ)", ["ich stehe", "du stehst", "er/sie/es steht", "wir stehen", "ihr steht", "sie/Sie stehen"], "stand", "hat gestanden", "Einkaufen", "unregelmäßig")
    ],
    grammar: {
      title: "Verben mit Dativ & Interrogativartikel",
      titleAr: "أفعال تأخذ حالة الجر (Dativ) وأدوات الاستفهام",
      explanation: "1️⃣ **أفعال الداتيف (Verben mit Dativ):**\nهناك أفعال لا تأخذ مفعولاً به مباشراً (Akkusativ)، بل تأخذ (Dativ). أهمها في هذا الدرس:\n- **gefallen** (يعجب): Die Jacke gefällt **mir** (السترة تعجبني).\n- **passen** (يناسب المقاس): Die Hose passt **dir** (البنطال يناسبك).\n- **stehen** (يليق): Das Hemd steht **ihm** (القميص يليق به).\n- **helfen** (يساعد): Kann ich **Ihnen** helfen؟ (هل يمكنني مساعدتك؟).\n\n2️⃣ **ضمائر الداتيف (Personalpronomen im Dativ):**\n(ich=mir) (du=dir) (er=ihm) (sie=ihr) (es=ihm) (wir=uns) (ihr=euch) (sie=ihnen) (Sie=Ihnen).\n\n3️⃣ **أدوات الاستفهام (Welcher, Welches, Welche):**\nتُستخدم للسؤال عن شيء محدد (أي؟):\n- **Welcher** Mantel? (مذكر - Nominativ).\n- **Welches** Kleid? (محايد - Nominativ).\n- **Welche** Jacke? (مؤنث - Nominativ).\n- **Welchen** Rock meinst du? (مذكر - Akkusativ)."
    },
    exercises: [
      mc("Wie gefällt ___ die neue Jacke? - Sie gefällt mir sehr gut!", ["dich", "dir", "Sie"], 1, "الفعل gefallen يأخذ حالة الداتيف. مع ضمير المخاطب (du) نستخدم (dir)."),
      mc("Das Hemd ist zu klein. Es ___ mir nicht.", ["gefällt", "passt", "steht"], 1, "الفعل passen يعني (يناسب المقاس). القميص صغير إذاً لا يناسب المقاس."),
      mc("___ Rock magst du? Den roten oder den blauen?", ["Welche", "Welcher", "Welchen"], 2, "السؤال عن مفعول به (Rock) مذكر في حالة النصب (Akkusativ)، نستخدم Welchen."),
      mc("Kann ich ___ helfen, Frau Müller?", ["Ihnen", "Sie", "dir"], 0, "الفعل helfen يأخذ الداتيف. للتحدث باحترام (Sie) نستخدم Ihnen.")
    ]
  },

  /* ============ Lektion 11: Die Jacke gefällt mir! (Teil B) ============ */
  {
    id: "A1.2-11B", level: "A1.2", title: "Lektion 11: Die Jacke gefällt mir! (Teil B)", titleAr: "الدرس الحادي عشر: الجاكيت يعجبني (الجزء ب)", topic: "Einkaufen", emoji: "🛍️",
    description: "في هذا الجزء نتعلم مفردات التسوق، طوابق المول، والتصريف الثالث للأفعال مع البادئات (Partizip II mit Präfix).",
    text: "Wir gehen ins Kaufhaus. Im Erdgeschoss gibt es Parfümerie und Schmuck. Im ersten Stock finden wir Damenmode und Schuhe. Andreas hat vorvorgestern ein T-Shirt bestellt. Der Hut ist heute angekommen. Aber er hat ihn zurückgeschickt, weil er ihm nicht gepasst hat.",
    textAr: "نذهب إلى المول (متجر شامل). في الطابق الأرضي توجد العطور والمجوهرات. في الطابق الأول نجد ملابس نسائية وأحذية. أندرياس طلب تي شيرت قبل أول أمس. وصل القبعة اليوم. لكنه أعادها لأنه لم يناسبه المقاس.",
    words: [
      // التسوق
      w("das Kaufhaus", "المتجر الشامل / المول", "Einkaufen"),
      w("der Stock", "الطابق", "Einkaufen"),
      w("das Erdgeschoss", "الطابق الأرضي", "Einkaufen"),
      w("die Kasse", "الكاشير / صندوق الدفع", "Einkaufen"),
      w("die Krawatte", "ربطة العنق", "Kleidung"),
      w("der Schmuck", "المجوهرات", "Einkaufen"),
      w("das Parfüm", "العطر", "Einkaufen"),
      w("der Kugelschreiber", "قلم الحبر", "Büro"),
      // الأفعال
      v("einkaufen", "يتسوق", ["ich kaufe ein", "du kaufst ein", "er/sie/es kauft ein", "wir kaufen ein", "ihr kauft ein", "sie/Sie einkaufen"], "kaufte ein", "hat eingekauft", "Einkaufen", "trennbar"),
      v("umtauschen", "يستبدل", ["ich tausche um", "du tauschst um", "er/sie/es tauscht um", "wir tauschen um", "ihr tauscht um", "sie/Sie tauschen um"], "tauschte um", "hat umgetauscht", "Einkaufen", "trennbar"),
      v("anziehen", "يلبس / يرتدي", ["ich ziehe an", "du ziehst an", "er/sie/es zieht an", "wir ziehen an", "ihr zieht an", "sie/Sie ziehen an"], "zog an", "hat angezogen", "Kleidung", "trennbar"),
      v("bezahlen", "يدفع", ["ich bezahle", "du bezahlst", "er/sie/es bezahlt", "wir bezahlen", "ihr bezahlt", "sie/Sie bezahlen"], "bezahlte", "hat bezahlt", "Einkaufen", "untrennbar"),
      v("empfehlen", "ينصح / يوصي", ["ich empfehle", "du empfiehlst", "er/sie/es empfiehlt", "wir empfehlen", "ihr empfehlt", "sie/Sie empfehlen"], "empfahl", "hat empfohlen", "Einkaufen", "untrennbar"),
      v("aussehen", "يبدو / يظهر", ["ich sehe aus", "du siehst aus", "er/sie/es sieht aus", "wir sehen aus", "ihr seht aus", "sie/Sie sehen aus"], "sah aus", "hat ausgesehen", "Alltag", "trennbar")
    ],
    grammar: {
      title: "Partizip II: Verben mit Präfix (Trennbar vs. Untrennbar)",
      titleAr: "التصريف الثالث للأفعال مع البادئات (المنفصلة وغير المنفصلة)",
      explanation: "عند تحويل الأفعال التي تحتوي على بادئة (Prefix) إلى التصريف الثالث (Partizip II) للزمن الماضي (Perfekt)، نواجه حالتين:\n\n1️⃣ **البادئات المنفصلة (Trennbar):**\nالبادئات مثل: (an-, auf-, aus-, ein-, mit-, zu-).\nنضع (ge-) **بين** البادئة وأصل الفعل:\n- anziehen -> **an** + ge + zogen = **angezogen**\n- einkaufen -> **ein** + ge + kauft = **eingekauft**\n- umtauschen -> **um** + ge + tauscht = **umgetauscht**\n\n2️⃣ **البادئات غير المنفصلة (Untrennbar):**\nالبادئات مثل: (be-, emp-, ent-, er-, ge-, ver-, zer-).\n**لا نضيف** (ge-) إطلاقاً:\n- bezahlen -> **bezahlt** (وليس gebezahlt).\n- empfehlen -> **empfohlen**.\n- verkaufen -> **verkauft**.\n- verstehen -> **verstanden**.\n\n💡 **تذكر:** الأفعال التي تنتهي بـ (-ieren) لا تأخذ ge- أيضاً (مثل: studiert)."
    },
    exercises: [
      mc("Ich habe gestern neue Schuhe ___.", ["gekauft", "eingekauft", "eingekauft"], 0, "الفعل einkaufen منفصل (ein-kaufen)، التصريف الثالث هو eingekauft. لكن هنا نستخدم kaufen العادي، فيكون gekauft."),
      mc("Wo hast du das T-Shirt ___? - Im Internet.", ["bestellt", "gebestellt", "bestellte"], 0, "الفعل bestellen يبدأ ببادئة غير منفصلة (be-)، لذلك لا نضيف ge- في التصريف الثالث: bestellt."),
      mc("Er hat den Mantel ___ , weil er zu klein war.", ["umgetauscht", "umgetauschen", "getauscht um"], 0, "الفعل umtauschen منفصل، نضع ge في المنتصف: um + ge + tauscht."),
      mc("Wir müssen an der Kasse ___.", ["bezahlen", "verkaufen", "einkaufen"], 0, "عند الكاشير (Kasse) نقوم بالدفع (bezahlen).")
    ]
  },
     /* ============ Lektion 12: Ab in den Urlaub! (Teil A) ============ */
  {
    id: "A1.2-12A", level: "A1.2", title: "Lektion 12: Ab in den Urlaub! (Teil A)", titleAr: "الدرس الثاني عشر: إلى العطلة (الجزء أ)", topic: "Urlaub", emoji: "✈️",
    description: "في هذا الجزء نتعلم مفردات السفر وتجهيز الحقائب، وكيفية وصف الطقس.",
    text: "Endlich Urlaub! Wir fahren an die Nordsee. Ich packe meinen Koffer. Ich brauche eine Sonnenbrille und Sonnencreme, denn es ist sonnig. Aber ich nehme auch eine Regenjacke mit, denn das Wetter ist oft windig und es regnet.",
    textAr: "أخيراً عطلة! نحن ذاهبون إلى بحر الشمال. أحزم حقيبتي. أحتاج إلى نظارة شمسية وكريم واقٍ من الشمس، لأن الجو مشمس. لكنني آخذ أيضاً سترة واقية من المطر، لأن الطقس غالباً عاصف وتتساقط الأمطار.",
    words: [
      // السفر والتجهيز (Urlaub & Gepäck)
      w("der Urlaub", "العطلة", "Urlaub"),
      w("der Koffer", "الحقيبة (السفر)", "Urlaub"),
      w("das Gepäck", "الأمتعة", "Urlaub"),
      w("die Reise", "الرحلة", "Urlaub"),
      w("der Reiseführer", "المرشد السياحي / كتاب الدليل", "Urlaub"),
      w("das Ticket", "التذكرة", "Urlaub"),
      w("der Strand", "الشاطئ", "Urlaub"),
      w("das Meer", "البحر", "Urlaub"),
      // الطقس (Wetter)
      w("das Wetter", "الطقس", "Wetter"),
      w("die Sonne", "الشمس", "Wetter"),
      w("der Regen", "المطر", "Wetter"),
      w("der Schnee", "الثلج", "Wetter"),
      w("der Wind", "الرياح", "Wetter"),
      w("die Wolke", "السحابة", "Wetter"),
      w("die Sonnenbrille", "النظارة الشمسية", "Urlaub"),
      w("der Regenschirm", "المظلة", "Urlaub"),
      // الصفات
      w("sonnig", "مشمس", "Wetter"),
      w("windig", "عاصف", "Wetter"),
      w("bewölkt", "غائم", "Wetter"),
      // الأفعال
      v("packen", "يحزم", ["ich packe", "du packst", "er/sie/es packt", "wir packen", "ihr packt", "sie/Sie packen"], "packte", "hat gepackt", "Urlaub", "regelmäßig"),
      v("mitnehmen", "يأخذ معه", ["ich nehme mit", "du nimmst mit", "er/sie/es nimmt mit", "wir nehmen mit", "ihr nehmt mit", "sie/Sie nehmen mit"], "nahm mit", "hat mitgenommen", "Urlaub", "trennbar"),
      v("regnen", "تمطر", ["es regnet"], "regnete", "hat geregnet", "Wetter", "regelmäßig"),
      v("schneien", "تثلج", ["es schneit"], "schneite", "hat geschneit", "Wetter", "regelmäßig"),
      v("scheinen", "تسطع / تشرق (الشمس)", ["ich scheine", "du scheinst", "er/sie/es scheint", "wir scheinen", "ihr scheint", "sie/Sie scheinen"], "schien", "hat geschienen", "Wetter", "unregelmäßig")
    ],
    grammar: {
      title: "Das Wetter beschreiben & Pronomen 'man'",
      titleAr: "وصف الطقس والضمير غير الشخصي (man)",
      explanation: "1️⃣ **وصف الطقس (Wetter):**\nنستخدم أفعالاً غير شخصية (تأخذ الضمير es فقط):\n- **Es regnet.** (تمطر).\n- **Es schneit.** (تثلج).\n- **Die Sonne scheint.** (الشمس تشرق).\n- **Es ist sonnig / windig / bewölkt.** (الجو مشمس / عاصف / غائم).\n\n2️⃣ **الضمير (man):**\nيُستخدم للتعبير عن (المرء / الناس / الشخص بشكل عام). وهو يعامل دائماً مع الفعل كأنه (هو / هي) أي (er/sie/es)، أي نضيف له (t).\n- **Man kann** hier gut schwimmen. (يمكن للمرء السباحة هنا جيداً).\n- **Man muss** im Sommer viel trinken. (يجب على المرء شرب الكثير في الصيف).\n\n**💡 ملاحظة:** يتغير الفعل المساعد حسب المعنى (kann, muss, darf, soll, will)."
    },
    exercises: [
      mc("Wie ist das Wetter? - Die Sonne ___ und es ist warm.", ["regnet", "scheint", "schneit"], 1, "عندما تكون الشمس مشرقة والجو دافئ، نقول Die Sonne scheint (الشمس تشرق)."),
      mc("___ kann in Berlin viel machen. Es gibt viele Museen.", ["Er", "Man", "Sie"], 1, "للتعبير عن الأشياء المتاحة بشكل عام، نستخدم الضمير man."),
      mc("Im Winter ist es kalt und es ___.", ["schneit", "scheint", "regnet"], 0, "في الشتاء يكون الجو بارداً وتتساقط الثلوج (es schneit)."),
      mc("Ich fahre in den Urlaub und ___ meinen Koffer.", ["mache", "packe", "nehme"], 1, "الفعل packen يعني يحزم، وهو الفعل المناسب للحقيبة (Koffer).")
    ]
  },

  /* ============ Lektion 12: Ab in den Urlaub! (Teil B) ============ */
  {
    id: "A1.2-12B", level: "A1.2", title: "Lektion 12: Ab in den Urlaub! (Teil B)", titleAr: "الدرس الثاني عشر: إلى العطلة (الجزء ب)", topic: "Reise", emoji: "✉️",
    description: "في هذا الجزء نتعلم كتابة البطاقات البريدية، أداة الربط (denn)، وحروف الجر الزمنية مع الداتيف.",
    text: "Liebe Tante Rosa, in Basel ist es sehr schön, denn man kann hier viel machen. Wir haben heute das Museum besucht. Morgen machen wir einen Spaziergang. Seit einer Woche sind wir hier. Nach dem Frühstück gehen wir immer in die Altstadt. Viele Grüße, Katharina.",
    textAr: "عمتي روزا العزيزة، في بازل الجو جميل جداً، لأنه يمكن للمرء فعل الكثير هنا. قمنا اليوم بزيارة المتحف. غداً سنقوم بنزهة. نحن هنا منذ أسبوع. بعد الإفطار نذهب دائماً إلى البلدة القديمة. تحياتي، كاتارينا.",
    words: [
      // السفر والبطاقات
      w("die Postkarte", "البطاقة البريدية", "Kommunikation"),
      w("die Anrede", "التحية (بداية الرسالة)", "Kommunikation"),
      w("der Gruß", "التحية (نهاية الرسالة)", "Kommunikation"),
      w("die Altstadt", "البلدة القديمة", "Urlaub"),
      w("die Stadtführung", "جولة في المدينة", "Urlaub"),
      w("die Sehenswürdigkeit", "المعالم السياحية", "Urlaub"),
      w("der Grund", "السبب", "Alltag"),
      w("die Zeitangabe", "تحديد الوقت", "Grammatik"),
      // الأفعال
      v("besuchen", "يزور", ["ich besuche", "du besuchst", "er/sie/es besucht", "wir besuchen", "ihr besucht", "sie/Sie besuchen"], "besuchte", "hat besucht", "Urlaub", "regelmäßig"),
      v("schreiben", "يكتب", ["ich schreibe", "du schreibst", "er/sie/es schreibt", "wir schreiben", "ihr schreibt", "sie/Sie schreiben"], "schrieb", "hat geschrieben", "Kommunikation", "unregelmäßig"),
      v("schicken", "يرسل", ["ich schicke", "du schickst", "er/sie/es schickt", "wir schicken", "ihr schickt", "sie/Sie schicken"], "schickte", "hat geschickt", "Kommunikation", "regelmäßig"),
      v("ankommen", "يصل", ["ich komme an", "du kommst an", "er/sie/es kommt an", "wir kommen an", "ihr kommt an", "sie/Sie kommen an"], "kam an", "ist angekommen", "Urlaub", "trennbar"),
      v("abfahren", "يغادر / ينطلق", ["ich fahre ab", "du fährst ab", "er/sie/es fährt ab", "wir fahren ab", "ihr fahrt ab", "sie/Sie fahren ab"], "fuhr ab", "ist abgefahren", "Urlaub", "trennbar")
    ],
    grammar: {
      title: "Sätze verbinden: denn & Zeitangaben mit Dativ",
      titleAr: "ربط الجمل بـ (denn) وحروف الجر الزمنية مع الداتيف",
      explanation: "1️⃣ **أداة الربط (denn - لأن):**\nتُستخدم لتبرير سبب حدوث شيء. **القاعدة الذهبية:** بعد (denn) يكون ترتيب الكلمات عادياً (الفاعل ثم الفعل)، لأنها لا تؤثر على ترتيب الجملة (Position 0).\n- Ich bleibe zu Hause, **denn** ich **bin** krank. (أبقى في المنزل لأنني مريض).\n- Die Stadt ist toll, **denn** man **kann** viel machen.\n\n2️⃣ **حروف الجر الزمنية مع الداتيف (Zeitangaben mit Dativ):**\n- **ab** (منذ / ابتداءً من): ab dem Moment (من هذه اللحظة).\n- **an** (في - للأيام): **am** Montag (يوم الاثنين).\n- **in** (في - للشهور): **im** August (في أغسطس).\n- **nach** (بعد): **nach dem** Urlaub (بعد العطلة).\n- **seit** (منذ - للماضي المستمر): **seit einer** Woche (منذ أسبوع).\n- **vor** (قبل): **vor der** Reise (قبل الرحلة).\n\n💡 **تذكر:** كل هذه الحروف تأخذ حالة الجر (Dativ). استخدمنا الاختصارات (am, im) لتسهيل النطق."
    },
    exercises: [
      mc("Ich kann nicht kommen, ___ ich habe keine Zeit.", ["weil", "denn", "dass"], 1, "أداة الربط التي يبقى بعدها ترتيب الجملة عادياً (فاعل ثم فعل) هي denn (لأن)."),
      mc("___ Montag fahre ich nach Berlin.", ["Am", "Im", "Um"], 0, "مع أيام الأسبوع نستخدم حرف الجر an، ويصبح Am (an + dem)."),
      mc("___ einer Woche bin ich in Deutschland.", ["Vor", "Seit", "Nach"], 1, "للتعبير عن شيء بدأ في الماضي ومستمر حتى الآن (منذ أسبوع)، نستخدم seit."),
      mc("___ dem Frühstück gehe ich zur Arbeit.", ["Seit", "Vor", "Nach"], 2, "للترتيب الزمني (بعد الإفطار)، نستخدم nach مع الداتيف.")
    ]
  },
     /* ============ Plattform 4: Wiederholung (Lektion 10-12) ============ */
  {
    id: "A1.2-P4", level: "A1.2", title: "Plattform 4: Wiederholung", titleAr: "منصة المراجعة 4: مراجعة الدروس 10-12", topic: "Wiederholung", emoji: "🌍",
    description: "مراجعة شاملة وممتعة للدروس الأخيرة، تتضمن اختبار معلومات عن دول D-A-CH (ألمانيا، النمسا، سويسرا) وملخص القواعد الأساسية.",
    text: "Willkommen zur Plattform 4! Wir reisen durch Deutschland, Österreich und die Schweiz (D-A-CH). Die Hauptstadt von Deutschland ist Berlin. In Österreich isst man gern Germknödel. In der Schweiz spricht man vier Sprachen. Gestern habe ich eine E-Mail an meine Kollegen geschrieben. Ich muss am Montag ein Geschenk für den Chef kaufen.",
    textAr: "مرحباً بك في منصة المراجعة 4! نسافر عبر ألمانيا والنمسا وسويسرا (D-A-CH). عاصمة ألمانيا هي برلين. في النمسا يحبون أكل الجيرمكنودل. في سويسرا يتحدثون أربع لغات. أمس كتبت بريداً إلكترونياً لزملائي. يجب أن أشتري هدية للمدير يوم الاثنين.",
    words: [
      // من اختبار المعلومات (D-A-CH)
      w("die Hauptstadt", "العاصمة", "Landeskunde"),
      w("das Nachbarland", "الدولة المجاورة", "Landeskunde"),
      w("die Einwohner", "السكان", "Landeskunde"),
      w("die Spezialität", "الطبق التقليدي / التخصص", "Essen"),
      w("die Sprache", "اللغة", "Landeskunde"),
      w("der Prater", "البراتر (مدينة ملاهي في فيينا)", "Sehenswürdigkeit"),
      w("der Potsdamer Platz", "ساحة بوتسدام (في برلين)", "Sehenswürdigkeit"),
      // من رسالة البريد الإلكتروني
      w("das Geschenk", "الهدية", "Arbeit"),
      w("die Kollegen", "الزملاء", "Arbeit"),
      w("das Material", "المواد / المعلومات", "Arbeit"),
      w("die Präsentation", "العرض التقديمي", "Arbeit"),
      v("erledigen", "يقضي / ينجز (مهمة)", ["ich erledige", "du erledigst", "er/sie/es erledigt", "wir erledigen", "ihr erledigt", "sie/Sie erledigen"], "erledigte", "hat erledigt", "Arbeit", "regelmäßig"),
      v("sammeln", "يجمع", ["ich sammle", "du sammelst", "er/sie/es sammelt", "wir sammeln", "ihr sammelt", "sie/Sie sammeln"], "sammelte", "hat gesammelt", "Arbeit", "regelmäßig"),
      v("vorbereiten", "يحضّر", ["ich bereite vor", "du bereitest vor", "er/sie/es bereitet vor", "wir bereiten vor", "ihr bereitet vor", "sie/Sie bereiten vor"], "bereitete vor", "hat vorbereitet", "Arbeit", "trennbar")
    ],
    grammar: {
      title: "Grammatikübersicht: Das Wichtigste für A1",
      titleAr: "ملخص القواعد: الأهم في المستوى A1",
      explanation: "1️⃣ **تركيب الجملة (Satzklammer):**\nفي الجملة الألمانية، الفعل conjugated يأخذ دائماً المركز الثاني (Position 2).\n- **مع الأفعال المساعدة (Modalverben):** الفعل المساعد في المركز الثاني، والفعل الأساسي (Infinitiv) في النهاية. (Ich **muss** heute **arbeiten**).\n- **في الزمن الماضي (Perfekt):** (haben/sein) في المركز الثاني، و (Partizip II) في النهاية. (Ich **habe** ein Buch **gelesen**).\n\n2️⃣ **حالات الإعراب (Artikelwörter):**\n- **Nominativ (الفاعل):** der / das / die / die\n- **Akkusativ (المفعول به):** den / das / die / die\n- **Dativ (المفعول غير المباشر):** dem / dem / der / den\n\n3️⃣ **أدوات الربط (Konnektoren):**\n- **und, oder, aber:** لا تغير ترتيب الجملة.\n- **denn:** لا تغير ترتيب الجملة (الفاعل ثم الفعل).\n\n4️⃣ **الضمائر (Pronomen):**\n- **man:** تعني (المرء/الناس). (Man **kann** hier gut essen).\n- **Dativ (mir, dir, ihm, ihr, uns, euch, ihnen):** تأتي مع أفعال مثل (gefallen, passen, stehen)."
    },
    exercises: [
      // أسئلة معلومات عامة (D-A-CH)
      mc("Was ist die Hauptstadt von Deutschland?", ["München", "Berlin", "Hamburg"], 1, "عاصمة ألمانيا هي برلين (Berlin)، وليس ميونخ أو هامبورغ."),
      mc("Was ist die Hauptstadt von Österreich?", ["Wien", "Salzburg", "Innsbruck"], 0, "عاصمة النمسا هي فيينا (Wien)."),
      mc("Was ist eine typische Spezialität in Österreich?", ["Currywurst", "Rösti", "Germknödel"], 2, "طبق Germknödel هو حلوى نمساوية تقليدية (أما Currywurst فألمانية، وRösti سويسرية)."),
      mc("Was ist die Hauptstadt von der Schweiz?", ["Zürich", "Genf", "Bern"], 2, "عاصمة سويسرا هي برن (Bern) وليست زيوريخ أو جنيف."),
      // أسئلة قواعد (Grammar)
      mc("Ich habe gestern einen Film ___.", ["sehen", "gesehen", "geseht"], 1, "في الزمن الماضي (Perfekt)، نستخدم التصريف الثالث (Partizip II) في نهاية الجملة: gesehen."),
      mc("___ kann in Berlin viele Museen besuchen.", ["Man", "Er", "Sie"], 0, "للتعبير عن شيء عام (يمكن للمرء/للناس)، نستخدم الضمير man."),
      mc("Der Pullover gefällt ___.", ["mich", "mir", "ich"], 1, "الفعل gefallen يأخذ حالة الداتيف، لذلك نستخدم ضمير الداتيف (mir)."),
      mc("Wir müssen die Präsentation ___ (vorbereiten).", ["vorbereiten", "bereiten vor", "vorbereitet"], 0, "مع الأفعال المساعدة (müssen)، يذهب الفعل الأساسي إلى نهاية الجملة بصيغة المصدر (Infinitiv).")
    ]
  },
   
  /* ============ Lektion 1 ============ */
  {
    id: "M2-01", level: "A2.1", title: "Mein Opa war auch schon Bäcker", titleAr: "جدي كان خبازاً أيضاً", topic: "عائلة ومهن", emoji: "👨‍🍳",
    description: "في هذا الدرس نتعلم كيف نتحدث عن العائلة والمهن، ونستخدم الماضي التام (Perfekt) والماضي البسيط (Präteritum) لسرد الأحداث الماضية.",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    text: `Paul und Franka backen mit ihrem Großvater Brezeln. Paul findet es am Anfang kompliziert, aber sein Opa hilft ihm. Am Ende klappt es gut. Der Großvater erzählt: "Ich bin Opa. Aber das auf dem Foto, das war Opa. Ich habe auch einen Opa gehabt, und der war auch schon Bäcker."`,
    textAr: `بول وفرانكا يخبزان مع جدهما كعك البريتزل. يجد بول الأمر معقداً في البداية، لكن جده يساعده. في النهاية ينجح الأمر. يحكي الجد: "أنا الجد. لكن الذي في الصورة كان جدي. أنا أيضاً كان لي جد، وكان هو الآخر خبازاً."`,
    words: ["der Großvater", "der Bäcker", "die Familie", "der Beruf", "backen", "arbeiten", "erzählen"],
    newWords: [
      w("der Cousin", "ابن العم", "عائلة"), w("die Cousine", "ابنة العم", "عائلة"), w("der Neffe", "ابن الأخ", "عائلة"), w("die Nichte", "ابنة الأخ", "عائلة"), w("der Onkel", "العم / الخال", "عائلة"), w("die Tante", "العمة / الخالة", "عائلة"), w("der Schwiegersohn", "زوج الابنة", "عائلة"), w("die Schwiegertochter", "زوجة الابن", "عائلة"), w("der Schwiegervater", "الحمو", "عائلة"), w("die Schwiegermutter", "الحماة", "عائلة"), w("das Enkelkind", "الحفيد", "عائلة"), w("die Bäckerei", "مخبز", "مهن"), w("die Brezel", "كعكة البريتزل", "طعام"), w("der Teig", "العجين", "طعام"), w("die Kindheit", "الطفولة", "حياة"), w("die Jugend", "الشباب", "حياة"), w("die Geschichte", "القصة / التاريخ", "حياة"), w("die Erinnerung", "الذكرى", "حياة"), w("der Flohmarkt", "سوق البرغوث", "حياة"), w("die Puppe", "الدمية", "حياة"), w("der Witz", "النكتة", "حياة"), w("die Mannschaft", "الفريق", "رياضة"), w("der Anfang", "البداية", "حياة"), w("das Ende", "النهاية", "حياة"), w("der Schluss", "الختام", "حياة"), w("die Sache", "الشيء", "حياة"), w("das Spiel", "اللعبة", "حياة"), w("die Zigarette", "السجارة", "حياة"), w("der Pfeffer", "الفلفل", "طعام"), w("der Punkt", "النقطة", "حياة"), w("der Satz", "الجملة", "لغة"), w("das Studium", "الدراسة الجامعية", "دراسة"),
      v("klettern", "يتسلق", ["klettere","kletterst","klettert","klettern","klettert","klettern"], "kletterte", "ist geklettert", "حركة"), v("sammeln", "يجمع", ["sammle","sammelst","sammelt","sammeln","sammelt","sammeln"], "sammelte", "hat gesammelt", "حياة"), v("streiten", "يتشاجر", ["streite","streitest","streitet","streiten","streitet","streiten"], "stritt", "hat gestritten", "تواصل", "unregelmäßig"), v("übernachten", "يبيت", ["übernachte","übernachtest","übernachtet","übernachten","übernachtet","übernachten"], "übernachtete", "hat übernachtet", "سفر"), v("verkaufen", "يبيع", ["verkaufe","verkaufst","verkauft","verkaufen","verkauft","verkaufen"], "verkaufte", "hat verkauft", "تسوق"), v("zeichnen", "يرسم", ["zeichne","zeichnest","zeichnet","zeichnen","zeichnet","zeichnen"], "zeichnete", "hat gezeichnet", "فن"), v("aufmachen", "يفتح", ["mache auf","machst auf","macht auf","machen auf","macht auf","machen auf"], "machte auf", "hat aufgemacht", "منزل", "trennbar"), v("aufpassen", "ينتبه", ["passe auf","passt auf","passt auf","passen auf","passt auf","passen auf"], "passte auf", "hat aufgepasst", "حياة", "trennbar"), v("klappen", "ينجح", ["klappe","klappst","klappt","klappen","klappt","klappen"], "klappte", "hat geklappt", "حياة"), v("passieren", "يحدث", ["passiere","passierst","passiert","passieren","passiert","passieren"], "passierte", "ist passiert", "حياة"), v("rufen", "ينادي", ["rufe","rufst","ruft","rufen","ruft","rufen"], "rief", "hat gerufen", "تواصل", "unregelmäßig"), v("wachsen", "ينمو", ["wachse","wächst","wächst","wachsen","wachst","wachsen"], "wuchs", "ist gewachsen", "حياة", "unregelmäßig"),
      w("verrückt", "مجنون", "صفات"), w("früher", "سابقاً", "صفات"), w("einfach", "بسيط", "صفات"), w("fleißig", "مجتهد", "صفات"), w("geschlossen", "مغلق", "صفات"), w("kompliziert", "معقد", "صفات"), w("zuerst", "أولاً", "ظروف"), w("zum Schluss", "في الختام", "ظروف"), w("am Anfang", "في البداية", "ظروف"), w("am Ende", "في النهاية", "ظروف")
    ],
    grammar: {
      title: "Possessivartikel, Perfekt und Präteritum (ضمائر الملكية والماضي)",
      titleAr: "ضمائر الملكية unser/euer + الماضي التام + الماضي البسيط",
      explanation: `
      <h4>💡 1. ضمائر الملكية (Possessivartikel):</h4>
      <p>تأخذ نفس نهايات أدوات التعريف (der/die/das) وتُستخدم للتعبير عن الملكية.</p>
      <table>
        <tr><th>Nominativ</th><th>Akkusativ</th><th>Dativ</th><th>الجنس</th></tr>
        <tr><td>unser Opa</td><td>unseren Opa</td><td>unserem Opa</td><td>مذكر</td></tr>
        <tr><td>unsere Tante</td><td>unsere Tante</td><td>unserer Tante</td><td>مؤنث</td></tr>
        <tr><td>unser Baby</td><td>unser Baby</td><td>unserem Baby</td><td>محايد</td></tr>
        <tr><td>unsere Neffen</td><td>unsere Neffen</td><td>unseren Neffen</td><td>جمع</td></tr>
      </table>
      <div class="grammar-tip">💡 ملاحظة: مع euer، عند إضافة نهاية، تُحذف الـ e (euer ➔ eure، euer ➔ euren).</div>

      <h4>💡 2. الماضي التام (Perfekt):</h4>
      <p>يُستخدم للتحدث عن أحداث في الماضي. يتكون من: <code>haben / sein + Partizip II</code>.</p>
      <ul>
        <li><b>مع haben:</b> معظم الأفعال (مثل: machen ➔ hat gemacht).</li>
        <li><b>مع sein:</b> أفعال الحركة (fahren ➔ ist gefahren) وأفعال التغير (aufstehen ➔ ist aufgestanden).</li>
      </ul>

      <h4>💡 3. الماضي البسيط (Präteritum):</h4>
      <p>يُستخدم في السرد والكتابة (خاصة مع sein و haben).</p>
      <table>
        <tr><th>Pronomen</th><th>sein (كان)</th><th>haben (ملك)</th></tr>
        <tr><td>ich</td><td>war</td><td>hatte</td></tr>
        <tr><td>du</td><td>warst</td><td>hattest</td></tr>
        <tr><td>er/sie/es</td><td>war</td><td>hatte</td></tr>
        <tr><td>wir</td><td>waren</td><td>hatten</td></tr>
        <tr><td>ihr</td><td>wart</td><td>hattet</td></tr>
        <tr><td>sie/Sie</td><td>waren</td><td>hatten</td></tr>
      </table>`
    },
    exercises: [
      mc("___ Opa war Bäcker. (نحن)", ["Unser", "Unserer", "Unserem", "Unseren"], 0, "Nominativ مذكر → unser Opa."), mc("Ich sehe ___ Tante. (نحن)", ["unsere", "unserer", "unseren", "unserem"], 0, "Akkusativ مؤنث → unsere Tante."), mc("Was ___ du gestern gemacht? (Perfekt)", ["hast", "bist", "hat", "ist"], 0, "معظم الأفعال تأخذ haben → hast gemacht."), mc("Wir ___ nach Berlin gefahren. (Perfekt)", ["sind", "haben", "seid", "hat"], 0, "fahren فعل حركة → sein → sind gefahren."), mc("Früher ___ ich viel Zeit. (Präteritum von haben)", ["hatte", "habe", "hat", "hatten"], 0, "ich + hatte (Präteritum)."), mc("Mein Onkel ___ sehr lustig. (Präteritum von sein)", ["war", "ist", "waren", "bin"], 0, "er + war (Präteritum).")
    ]
  },

  /* ============ Lektion 2 ============ */
  {
    id: "M2-02", level: "A2.1", title: "Wohin mit der Kommode?", titleAr: "إلى أين نضع الخزانة؟", topic: "سكن وأثاث", emoji: "🪑",
    description: "في هذا الدرس نتعلم أسماء الأثاث وأجزاء المنزل، وكيف نستخدم حروف الجر المتغيرة (Wechselpräpositionen) للتعبير عن الحركة والموقع.",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    text: `Nina und Tom ziehen in eine neue Wohnung. Die Möbel stehen schon im Flur, aber sie wissen nicht, wohin sie sie stellen sollen. "Wohin kommt die Kommode?", fragt Tom. "Stell sie doch ins Schlafzimmer, neben das Bett", antwortet Nina. "Und wohin mit dem Regal?" — "Das Regal hängen wir an die Wand über den Schreibtisch." Am Ende steht alles am richtigen Platz, und die Wohnung sieht gemütlich aus.`,
    textAr: `نينا وتوم ينتقلان إلى شقة جديدة. الأثاث يقف بالفعل في المدخل، لكنهما لا يعرفان أين يضعانه. يسأل توم: "إلى أين تذهب الخزانة؟" تجيب نينا: "ضعها في غرفة النوم، بجانب السرير." "وإلى أين نضع الرفوف؟" — "نعلّق الرفوف على الحائط فوق المكتب." في النهاية كل شيء في مكانه الصحيح، والشقة تبدو مريحة.`,
    words: ["die Kommode", "der Schrank", "das Regal", "das Sofa", "der Schreibtisch", "die Wand", "stellen", "hängen"],
    newWords: [
      w("die Wohnung", "الشقة", "سكن"), w("das Zimmer", "الغرفة", "سكن"), w("das Schlafzimmer", "غرفة النوم", "سكن"), w("das Wohnzimmer", "غرفة المعيشة", "سكن"), w("die Küche", "المطبخ", "سكن"), w("das Bad", "الحمام", "سكن"), w("der Flur", "المدخل / الردهة", "سكن"), w("der Balkon", "الشرفة", "سكن"), w("die Kommode", "الخزانة (أدراج)", "أثاث"), w("der Schrank", "الخزانة (ملابس)", "أثاث"), w("das Regal", "الرفوف", "أثاث"), w("das Bett", "السرير", "أثاث"), w("das Sofa", "الأريكة", "أثاث"), w("der Tisch", "الطاولة", "أثاث"), w("der Stuhl", "الكرسي", "أثاث"), w("der Schreibtisch", "مكتب الكتابة", "أثاث"), w("die Lampe", "المصباح", "أثاث"), w("der Teppich", "السجادة", "أثاث"), w("das Bild", "الصورة", "ديكور"), w("die Wand", "الحائط", "سكن"), w("die Decke", "السقف", "سكن"), w("der Boden", "الأرضية", "سكن"), w("die Ecke", "الزاوية", "سكن"), w("die Tür", "الباب", "سكن"), w("das Fenster", "النافذة", "سكن"), w("der Umzug", "الانتقال", "سكن"), w("die Möbel", "الأثاث", "أثاث"), w("der Platz", "المكان", "سكن"),
      w("gemütlich", "مريح / دافئ", "صفات"), w("neben", "بجانب", "حروف جر"), w("über", "فوق", "حروف جر"), w("unter", "تحت", "حروف جر"), w("vor", "أمام", "حروف جر"), w("hinter", "خلف", "حروف جر"), w("zwischen", "بين", "حروف جر"), w("an", "على (ملاصق)", "حروف جر"), w("auf", "على", "حروف جر"), w("in", "في / داخل", "حروف جر"),
      v("stellen", "يضع (أفقياً)", ["stelle","stellst","stellt","stellen","stellt","stellen"], "stellte", "hat gestellt", "حركة"), v("legen", "يضع (منبطحاً)", ["lege","legst","legt","legen","legt","legen"], "legte", "hat gelegt", "حركة"), v("hängen", "يعلّق", ["hänge","hängst","hängt","hängen","hängt","hängen"], "hängte", "hat gehängt", "حركة"), v("stehen", "يقف", ["stehe","stehst","steht","stehen","steht","stehen"], "stand", "hat gestanden", "موقع", "unregelmäßig"), v("liegen", "يستلقي", ["liege","liegst","liegt","liegen","liegt","liegen"], "lag", "hat gelegen", "موقع", "unregelmäßig"), v("einziehen", "ينتقل للسكن", ["ziehe ein","ziehst ein","zieht ein","ziehen ein","zieht ein","ziehen ein"], "zog ein", "ist eingezogen", "سكن", "trennbar")
    ],
    grammar: {
      title: "Wechselpräpositionen (Wohin? / Wo?) (حروف الجر المتغيرة)",
      titleAr: "حروف الجر المتغيرة: إلى أين؟ + Akkusativ / أين؟ + Dativ",
      explanation: `
      <h4>💡 الفكرة ببساطة:</h4>
      <p>هي 9 حروف جر تأخذ <b>Akkusativ</b> عند التعبير عن الحركة (Wohin? إلى أين؟)، و<b>Dativ</b> عند التعبير عن الموقع الثابت (Wo? أين؟).</p>
      <p>الحروف: <code>in, an, auf, über, unter, vor, hinter, neben, zwischen</code>.</p>

      <h4>💡 1. حالة الحركة (Wohin? + Akkusativ):</h4>
      <table>
        <tr><th>الجنس</th><th>الأداة</th><th>مثال</th></tr>
        <tr><td>مذكر</td><td>den</td><td>Ich stelle den Tisch <b>in den</b> Flur.</td></tr>
        <tr><td>مؤنث</td><td>die</td><td>Ich hänge das Bild <b>an die</b> Wand.</td></tr>
        <tr><td>محايد</td><td>das</td><td>Ich lege das Buch <b>auf das</b> (ins) Bett.</td></tr>
      </table>

      <h4>💡 2. حالة الموقع الثابت (Wo? + Dativ):</h4>
      <table>
        <tr><th>الجنس</th><th>الأداة</th><th>مثال</th></tr>
        <tr><td>مذكر</td><td>dem</td><td>Der Tisch steht <b>in dem</b> (im) Flur.</td></tr>
        <tr><td>مؤنث</td><td>der</td><td>Das Bild hängt <b>an der</b> Wand.</td></tr>
        <tr><td>محايد</td><td>dem</td><td>Das Buch liegt <b>auf dem</b> Bett.</td></tr>
      </table>

      <h4>💡 3. أفعال الحركة والموقع:</h4>
      <ul>
        <li><b>stellen</b> (يضع أفقياً) ↔ <b>stehen</b> (يقف).</li>
        <li><b>legen</b> (يضع منبطحاً) ↔ <b>liegen</b> (يستلقي).</li>
        <li><b>hängen</b> (يعلق - Akk) ↔ <b>hängen</b> (معلق - Dat).</li>
      </ul>
      <div class="grammar-tip">💡 اختصارات: in + das = <b>ins</b> / in + dem = <b>im</b> / an + das = <b>ans</b> / an + dem = <b>am</b>.</div>`
    },
    exercises: [
      mc("Ich stelle die Kommode ___ Schlafzimmer. (Wohin?)", ["ins", "im", "in der", "in dem"], 0, "Wohin? → Akkusativ → in + das = ins."), mc("Die Kommode steht ___ Schlafzimmer. (Wo?)", ["im", "ins", "in die", "in den"], 0, "Wo? → Dativ → in + dem = im."), mc("Wir hängen das Bild ___ Wand. (Wohin?)", ["an die", "an der", "auf die", "in die"], 0, "Wohin? → Akkusativ. Wand مؤنث → an die Wand."), mc("Das Bild hängt ___ Wand. (Wo?)", ["an der", "an die", "auf der", "in der"], 0, "Wo? → Dativ. Wand مؤنث → an der Wand."), mc("Wohin legst du das Buch? — Ich lege es ___ Tisch.", ["auf den", "auf dem", "auf der", "auf das"], 0, "Wohin? + Tisch مذكر → Akkusativ → auf den Tisch."), mc("Wo liegt das Buch? — Es liegt ___ Tisch.", ["auf dem", "auf den", "auf der", "auf die"], 0, "Wo? + Tisch مذكر → Dativ → auf dem Tisch.")
    ]
  },

   /* ============ Lektion 3 ============ */
  {
    id: "M2-03",
    level: "A2.1",
    title: "Hier finden Sie Ruhe und Erholung",
    titleAr: "هنا تجدون الهدوء والاسترخاء",
    topic: "سفر وطبيعة",
    emoji: "🏖️",
    description: "في هذا الدرس نتعلم مفردات الطبيعة والاسترخاء، وكيف نحول الأفعال إلى أسماء لإثارة الفاعل أو الحدث.",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    text: `Zu viel Stress? Alles zu schnell? Stopp! Hier finden Sie Ruhe, Entspannung und Erholung. Auf dem Öko-Wellness-Bauernhof von Johanna und Theresia Lindthaler gehen die Uhren anders. Bei uns gibt es keine Termine. Hier muss nichts schnell gehen. Sie dürfen langsam sein. Wandern Sie über hellgrüne Wiesen, durch dunkelgrüne Wälder. Hier auf dem Lindthaler Hof ist die Welt noch in Ordnung.`,
    textAr: `الكثير من التوتر؟ كل شيء سريع جداً؟ توقف! هنا تجدون الهدوء والاسترخاء والراحة. في مزرعة العافية العضوية الخاصة بجوانا وتيريزيا ليندثالر، تسير الساعات بشكل مختلف. ليس لدينا مواعيد هنا. لا شيء يجب أن يكون سريعاً هنا. يُسمح لك أن تكون بطيئاً. تمشَّ عبر المروج الخضراء الفاتحة، وعبر الغابات الخضراء الداكنة. هنا في مزرعة ليندثالر، لا يزال العالم على ما يرام.`,
    words: ["die Ruhe", "die Erholung", "die Entspannung", "der Stress", "wandern", "die Wiese", "der Wald"],
    newWords: [
      w("die Ruhe", "الهدوء", "طبيعة"),
      w("die Erholung", "الاسترخاء", "طبيعة"),
      w("die Entspannung", "الاسترخاء / الراحة", "طبيعة"),
      w("der Stress", "التوتر", "حياة"),
      w("der Bauernhof", "المزرعة", "سفر"),
      w("die Wiese", "المرج", "طبيعة"),
      w("der Wald", "الغابة", "طبيعة"),
      w("der Berg", "الجبل", "طبيعة"),
      w("der See", "البحيرة", "طبيعة"),
      w("der Fluss", "النهر", "طبيعة"),
      w("das Meer", "البحر", "طبيعة"),
      w("der Strand", "الشاطئ", "طبيعة"),
      w("die Landschaft", "المنظر الطبيعي", "طبيعة"),
      w("die Stadt", "المدينة", "أماكن"),
      w("das Dorf", "القرية", "أماكن"),
      w("der Ort", "المكان", "أماكن"),
      w("die Natur", "الطبيعة", "طبيعة"),
      w("die Region", "المنطقة", "جغرافيا"),
      w("die Grenze", "الحدود", "جغرافيا"),
      w("der Urlaub", "العطلة", "سفر"),
      w("die Reise", "الرحلة", "سفر"),
      w("das Angebot", "العرض", "تسوق"),
      w("der Termin", "الموعد", "حياة"),
      w("die Erfahrung", "الخبرة", "عمل"),
      w("der Wanderer", "المُشاة", "سفر"),
      w("die Beratung", "الاستشارة", "عمل"),
      w("die Bewegung", "الحركة", "رياضة"),
      w("die Übernachtung", "المبيت", "سفر"),
      w("die Anmeldung", "التسجيل", "عمل"),
      w("das Erlebnis", "التجربة", "حياة"),
      w("die Unterkunft", "مكان الإقامة", "سفر"),
      
      v("wandern", "يمشي لمسافات طويلة", ["wandere","wanderst","wandert","wandern","wandert","wandern"], "wanderte", "ist gewandert", "سفر"),
      v("erfahren", "يختبر / يعلم", ["erfahre","erfährst","erfährt","erfahren","erfahrt","erfahren"], "erfuhr", "hat erfahren", "حياة", "unregelmäßig"),
      v("sich entspannen", "يسترخي", ["entspanne mich","entspannst dich","entspannt sich","entspannen uns","entspannt euch","entspannen sich"], "entspannte sich", "hat sich entspannt", "حياة", "reflexiv"),
      v("sich erholen", "يستريح", ["erhole mich","erholst dich","erholt sich","erholen uns","erholt euch","erholen sich"], "erholte sich", "hat sich erholt", "حياة", "reflexiv"),
      v("buchen", "يحجز", ["buche","buchst","bucht","buchen","bucht","buchen"], "buchte", "hat gebucht", "سفر"),
      v("übernachten", "يبيت", ["übernachte","übernachtest","übernachtet","übernachten","übernachtet","übernachten"], "übernachtete", "hat übernachtet", "سفر"),
      v("sich anmelden", "يسجل", ["melde mich an","meldest dich an","meldet sich an","melden uns an","meldet euch an","melden sich an"], "meldete sich an", "hat sich angemeldet", "عمل", "trennbar"),
      v("beraten", "يقدم المشورة", ["berate","berätst","berät","beraten","beratet","beraten"], "beriet", "hat beraten", "عمل", "unregelmäßig"),
      v("organisieren", "ينظم", ["organisiere","organisierst","organisiert","organisieren","organisiert","organisieren"], "organisierte", "hat organisiert", "عمل"),
      
      w("hellgrün", "أخضر فاتح", "ألوان"),
      w("dunkelgrün", "أخضر داكن", "ألوان"),
      w("ruhig", "هادئ", "صفات"),
      w("schnell", "سريع", "صفات"),
      w("langsam", "بطيء", "صفات"),
      w("sympathisch", "لطيف / محبب", "صفات"),
      w("aktiv", "نشط", "صفات"),
      w("sportlich", "رياضي", "صفات"),
      w("draußen", "في الخارج", "ظروف"),
      w("endlich", "أخيراً", "ظروف"),
      w("unterwegs", "في الطريق", "ظروف")
    ],
    grammar: {
      title: "Wortbildung: Nomen aus Verben (تكوين الأسماء من الأفعال)",
      titleAr: "كيف نحول الفعل إلى اسم؟ (إضافة -er أو -ung)",
      explanation: `
      <h4>💡 الفكرة ببساطة:</h4>
      <p>يمكننا تحويل الأفعال إلى أسماء لإثارة الفاعل أو الحدث نفسه.</p>

      <h4>💡 1. الفاعل (Verb + -er):</h4>
      <p>نضيف <b>-er</b> للفعل للدلالة على الشخص الذي يقوم بالفعل (مذكر).</p>
      <ul>
        <li>wandern (يمشي) ➔ der Wander<b>er</b> (المُشاة).</li>
        <li>fahren (يسافر) ➔ der Fahr<b>er</b> (السائق).</li>
        <li>arbeiten (يعمل) ➔ der Arbeit<b>er</b> (العامل).</li>
      </ul>

      <h4>💡 2. الحدث / النتيجة (Verb + -ung):</h4>
      <p>نضيف <b>-ung</b> للفعل للحصول على اسم مؤنث (die) يدل على الحدث أو النتيجة.</p>
      <ul>
        <li>erfahren (يختبر) ➔ die Erfahr<b>ung</b> (الخبرة).</li>
        <li>beraten (ينصح) ➔ die Berat<b>ung</b> (الاستشارة).</li>
        <li>anmelden (يسجل) ➔ die Anmeld<b>ung</b> (التسجيل).</li>
      </ul>
      <div class="grammar-tip">💡 جميع الكلمات التي تنتهي بـ -ung هي أسماء مؤنثة (die).</div>`
    },
    exercises: [
      mc("wandern ➔ der ___", ["Wanderer", "Wanderung", "Wandern", "Gewander"], 0, "الفاعل (الشخص الذي يمشي) = Wanderer."),
      mc("erfahren ➔ die ___", ["Erfahrung", "Erfahrer", "Erfahren", "Erfahrenheit"], 0, "الحدث/النتيجة (الخبرة) = Erfahrung."),
      mc("beraten ➔ die ___", ["Beratung", "Berater", "Beraten", "Beratheit"], 0, "الحدث (الاستشارة) = Beratung."),
      mc("Welches Nomen bedeutet 'الشخص الذي يسافر'؟", ["der Fahrer", "die Fahrung", "das Fahren", "die Fahrt"], 0, "الفاعل من fahren هو der Fahrer (السائق)."),
      mc("Welches Nomen bedeutet 'التسجيل'؟", ["die Anmeldung", "der Anmelder", "das Anmelden", "die Anmeldheit"], 0, "الحدث من anmelden هو die Anmeldung."),
      mc("Ich möchte einen Kurs buchen. Ich brauche eine ___.", ["Beratung", "Berater", "Beraten", "Berat"], 0, "تحتاج إلى استشارة (Beratung).")
    ]
  },
   
  // ==========================================
  // Lektion 4: Was darf es sein?
  // ==========================================
  {
    id: "lektion-4",
    level: "A2.1",
    title: "Was darf es sein?",
    titleAr: "ماذا تأخذ/تريد؟ (التسوق)",
    topic: "تسوق",
    description: "في هذا الدرس نتعلم كيف نتسوق، نطلب الطعام، نعبّر عن الكميات (أوزان وعبوات)، وكيف نصف الأشياء عند الشراء.",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Supermarkt",
    grammarTitle: "Adjektivdeklination nach indefinitem Artikel (تصريف الصفات بعد أداة النكرة)",
    grammar: `
      <h4>💡 الفكرة ببساطة:</h4>
      <p>عندما تصف اسماً باستخدام صفة (مثل: حليب بارد)، فإن الصفة تأخذ حرفاً إضافياً في نهايتها يتغير حسب الحالة الإعرابية والجنس.</p>

      <h4>💡 1. حالة الرفع (Nominativ):</h4>
      <table>
        <tr><th>الجنس</th><th>الأداة + الصفة + الاسم</th></tr>
        <tr><td>مذكر</td><td>ein mager<b>er</b> Schinken</td></tr>
        <tr><td>محايد</td><td>ein hell<b>es</b> Brot</td></tr>
        <tr><td>مؤنث</td><td>eine grün<b>e</b> Paprika</td></tr>
      </table>

      <h4>💡 2. حالة النصب (Akkusativ) - عند الشراء والطلب:</h4>
      <p>المذكر فقط هو الذي يتغير (تصبح الصفة <code>-en</code>)، بينما المحايد والمؤنث يبقيان كما هما.</p>
      <table>
        <tr><th>الجنس</th><th>الأداة + الصفة + الاسم</th></tr>
        <tr><td>مذكر</td><td>einen mager<b>en</b> Schinken</td></tr>
        <tr><td>محايد</td><td>ein hell<b>es</b> Brot</td></tr>
        <tr><td>مؤنث</td><td>eine grün<b>e</b> Paprika</td></tr>
      </table>

      <h4>💡 3. حالة الجر (Dativ) - مع "mit" مثلاً:</h4>
      <p>في حالة الـ Dativ، <b>كل</b> الصفات تأخذ النهاية <code>-en</code> بغض النظر عن الجنس.</p>
      <ul>
        <li>mit ein<b>em</b> kalt<b>en</b> Wasser (مع ماء بارد).</li>
        <li>mit ein<b>er</b> frisch<b>en</b> Milch (مع حليب طازج).</li>
      </ul>
    `,
    exercises: [
      mc("Ich hätte gern einen kalt___ Saft.", ["kalt", "kalte", "kalten", "kalter"], 2, "كلمة Saft مذكر (der Saft)، وفي حالة Akkusativ نضيف -en للصفة."),
      mc("Ich möchte ein frisch___ Brot kaufen.", ["frisch", "frische", "frisches", "frischen"], 2, "كلمة Brot محايدة (das Brot)، وفي حالة Akkusativ تبقى الصفة -es."),
      mc("Ich nehme eine grün___ Paprika.", ["grün", "grüne", "grünes", "grünen"], 1, "كلمة Paprika مؤنث (die Paprika)، وفي حالة Akkusativ تبقى الصفة -e."),
      mc("Was darf es sein? - Ich hätte gern ___ Schinken.", ["einen mageren", "ein magerer", "eine magere", "ein mageres"], 0, "عند الطلب (Akkusativ)، المذكر يأخذ einen + الصفة -en."),
      mc("Wie viel kostet das? - 500 Gramm ____.", ["Wurst", "Würste", "Wursts"], 0, "الوزن (Gramm) يأتي بعده الاسم في حالة مفرد غالباً في سياق الشراء."),
      mc("Ich möchte 2 Flaschen ____ kaufen.", ["Milch", "Milchs", "Milche"], 0, "بعد الكمية والعبوة (Flaschen) يأتي الاسم كما هو."),
      mc("Ich esse morgens ein gekocht___ Ei.", ["gekocht", "gekochtes", "gekochte", "gekochten"], 1, "Ei محايد (das Ei)، حالة Akkusativ، تأخذ الصفة -es."),
      mc("Möchten Sie einen heiß___ Tee?", ["heiß", "heiße", "heißen", "heißer"], 2, "Tee مذكر (der Tee)، حالة Akkusativ، الصفة تأخذ -en."),
    ],
    newWords: [
      v("einkaufen", "يتسوق", "تسوق", "kaufte ein", "eingekauft"),
      v("kaufen", "يشتري", "تسوق", "kaufte", "gekauft"),
      v("nehmen", "يأخذ", "تسوق", "nahm", "genommen"),
      v("kosten", "يكلف", "تسوق", "kostete", "gekostet"),
      v("möchten", "يرغب/يريد", "تسوق", "wollte", "gewollt"),
      v("funktionieren", "يعمل (جهاز)", "حياة", "funktionierte", "funktioniert"),
      v("anrufen", "يتصل هاتفياً", "تواصل", "rief an", "angerufen"),
      v("essen", "يأكل", "طعام", "aß", "gegessen"),
      w("der Einkaufszettel", "قائمة المشتريات", "تسوق"),
      w("der Supermarkt", "سوبر ماركت", "تسوق"),
      w("die Kasse", "الكاشير/الصندوق", "تسوق"),
      w("der Kunde", "العميل/الزبون", "تسوق"),
      w("die Kundin", "العميلة/الزبونة", "تسوق"),
      w("der Verkäufer", "البائع", "تسوق"),
      w("die Verkäuferin", "البائعة", "تسوق"),
      w("die Tüte", "كيس", "تسوق"),
      w("die Dose", "علبة (معدنية)", "تسوق"),
      w("die Flasche", "زجاجة", "تسوق"),
      w("das Glas", "برطمان / كوب", "تسوق"),
      w("die Packung", "عبوة / باكيت", "تسوق"),
      w("das Kilo", "كيلوغرام", "تسوق"),
      w("das Gramm", "غرام", "تسوق"),
      w("das Pfund", "باوند (نصف كيلو)", "تسوق"),
      w("der Liter", "لتر", "تسوق"),
      w("der Schinken", "لحم خنزير (هام)", "طعام"),
      w("der Käse", "جبن", "طعام"),
      w("die Wurst", "نقانق / سجق", "طعام"),
      w("der Fisch", "سمك", "طعام"),
      w("das Fleisch", "لحم", "طعام"),
      w("das Brot", "خبز", "طعام"),
      w("das Brötchen", "خبز صغير (كيزر)", "طعام"),
      w("die Milch", "حليب", "طعام"),
      w("die Butter", "زبدة", "طعام"),
      w("die Marmelade", "مربى", "طعام"),
      w("das Ei", "بيضة", "طعام"),
      w("der Apfel", "تفاحة", "طعام"),
      w("die Banane", "موزة", "طعام"),
      w("die Paprika", "فلفل (أخضر/أحمر)", "طعام"),
      w("der Knoblauch", "ثوم", "طعام"),
      w("die Zwiebel", "بصل", "طعام"),
      w("der Saft", "عصير", "طعام"),
      w("der Tee", "شاي", "طعام"),
      w("der Kaffee", "قهوة", "طعام"),
      w("mager", "قليل الدسم", "صفات"),
      w("fettarm", "قليل الدهون", "صفات"),
      w("weich", "طري / لين", "صفات"),
      w("hart", "صلب / قاسي", "صفات"),
      w("hell", "فاتح", "صفات"),
      w("dunkel", "غامق / داكن", "صفات"),
      w("lecker", "لذيذ", "صفات"),
      w("teuer", "غالي", "صفات"),
      w("günstig", "رخيص / مناسب", "صفات"),
      w("frisch", "طازج", "صفات"),
      w("gekocht", "مسلوق / مطبوخ", "صفات"),
      w("roh", "نيء", "صفات")
    ]
  },

  // ==========================================
  // Lektion 5: Schaut mal, der schöne Dom!
  // ==========================================
  {
    id: "lektion-5",
    level: "A2.1",
    title: "Schaut mal, der schöne Dom!",
    titleAr: "انظروا، الكاتدرائية الجميلة! (السياحة)",
    topic: "سفر", 
    description: "في هذا الدرس نتعلم كيف نتحدث عن السياحة، نخطط لعطلة نهاية الأسبوع، نكتب بطاقة بريدية، وكيف نصف الأشياء باستخدام أدوات التعريف.",
    image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=800&q=80",
    text: `
      <p><b>Mein lieber Paul,</b></p>
      <p>nun sind wir also in schönen Köln angekommen. Der berühmte Dom ist wirklich sehenswert. Wir haben eine Führung gemacht. Sogar Charlotte hat mitgemacht und dem netten Reiseführer ein Loch in den Bauch gefragt. Das bunte Richter-Fenster hat mir nicht so gut gefallen. Es ist mir zu abstrakt. Besonders gut haben mir das Römisch-Germanische Museum und das Museum Ludwig gefallen. Du siehst: Wir haben schon viele Sehenswürdigkeiten besichtigt. Aber der Höhepunkt wartet noch auf uns: eine Schifffahrt auf dem Rhein! Das wird bestimmt toll. Denn du weißt ja: Eine Rheinfahrt, die ist lustig, eine Rheinfahrt, die ist schön...</p>
      <p><b>Liebe Grüße</b><br>Deine Jutta</p>
    `,
    grammarTitle: "Adjektivdeklination nach definitem Artikel (تصريف الصفات بعد أداة التعريف)",
    grammar: `
      <h4>💡 الفكرة ببساطة:</h4>
      <p>عندما نستخدم أداة التعريف (der, die, das)، تأخذ الصفة نهاية مختلفة تعتمد على الحالة الإعرابية.</p>

      <h4>💡 1. حالة الرفع (Nominativ):</h4>
      <p>الصفة تأخذ دائماً النهاية <code>-e</code>.</p>
      <ul>
        <li>der berühmt<b>e</b> Dom (الكاتدرائية الشهيرة).</li>
        <li>das bunt<b>e</b> Fenster (النافذة الملونة).</li>
        <li>die neu<b>e</b> Kamera (الكاميرا الجديدة).</li>
      </ul>

      <h4>💡 2. حالة النصب (Akkusativ):</h4>
      <p>المذكر فقط هو الذي يتغير (تأخذ الصفة <code>-en</code>)، بينما المؤنث والمحايد يبقيان <code>-e</code>.</p>
      <table>
        <tr><th>الجنس</th><th>Nominativ</th><th>Akkusativ</th></tr>
        <tr><td>مذكر</td><td>der berühmt<b>e</b> Dom</td><td>den berühmt<b>en</b> Dom</td></tr>
        <tr><td>محايد</td><td>das bunt<b>e</b> Fenster</td><td>das bunt<b>e</b> Fenster</td></tr>
        <tr><td>مؤنث</td><td>die neu<b>e</b> Kamera</td><td>die neu<b>e</b> Kamera</td></tr>
      </table>

      <h4>💡 3. حالة الجر (Dativ):</h4>
      <p>في حالة الـ Dativ، <b>كل</b> الصفات تأخذ النهاية <code>-en</code>.</p>
      <ul>
        <li>mit dem nett<b>en</b> Reiseführer (مع المرشد اللطيف).</li>
        <li>mit der neu<b>en</b> Kamera (مع الكاميرا الجديدة).</li>
      </ul>
    `,
    exercises: [
      mc("Ich finde den berühmt___ Dom sehr schön.", ["berühmt", "berühmte", "berühmten", "berühmter"], 2, "كلمة Dom مذكر، حالة Akkusativ، الصفة تأخذ -en."),
      mc("Das ist ein bunt___ Fenster.", ["bunt", "bunte", "buntes", "bunten"], 2, "كلمة Fenster محايد، حالة Nominativ (أو Akkusativ)، الصفة تأخذ -es."),
      mc("Mit dem nett___ Reiseführer macht die Tour Spaß.", ["nett", "nette", "netten", "netter"], 2, "حالة Dativ (mit dem)، الصفة تأخذ -en."),
      mc("Die neu___ Kamera ist sehr teuer.", ["neu", "neue", "neues", "neuen"], 1, "كلمة Kamera مؤنث، حالة Nominativ، الصفة تأخذ -e."),
      mc("Ich besichtige die alt___ Kirche.", ["alt", "alte", "altes", "alten"], 1, "كلمة Kirche مؤنث، حالة Akkusativ (die)، الصفة تأخذ -e."),
      mc("Welche Sehenswürdigkeit ist wirklich sehenswert? - Der berühmt___ Dom.", ["berühmt", "berühmte", "berühmten"], 1, "كلمة Dom مذكر، حالة Nominativ، الصفة تأخذ -e."),
    ],
    newWords: [
      v("besichtigen", "يزور/يتفقد (معالم)", "سفر", "besichtigte", "besichtigt"),
      v("gefallen", "يعجب", "تسوق", "gefiel", "gefallen"),
      v("buchen", "يحجز", "سفر", "buchte", "gebucht"),
      v("mitmachen", "يشارك", "سفر", "machte mit", "mitgemacht"),
      v("überlegen", "يفكر/يتدبر", "حياة", "überlegte", "überlegt"),
      v("empfehlen", "ينصح/يوصي", "تواصل", "empfahl", "empfohlen"),
      v("aussteigen", "ينزل من (مركبة)", "حركة", "stieg aus", "ausgestiegen"),
      v("schreiben", "يكتب", "تواصل", "schrieb", "geschrieben"),
      v("sich ärgern", "يغضب/ينزعج", "مشاعر", "ärgerte sich", "geärgert"),
      w("der Dom", "الكاتدرائية", "سفر"),
      w("der Reiseführer", "المرشد السياحي / دليل السفر", "سفر"),
      w("die Sehenswürdigkeit", "المعلم السياحي / الأثر", "سفر"),
      w("die Führung", "الجولة الإرشادية", "سفر"),
      w("die Schifffahrt", "رحلة بالقارب", "سفر"),
      w("der Rhein", "نهر الراين", "جغرافيا"),
      w("die Kamera", "الكاميرا", "حياة"),
      w("das Fenster", "النافذة", "منزل"),
      w("der Brief", "الخطاب/الرسالة", "تواصل"),
      w("die Postkarte", "البطاقة البريدية", "تواصل"),
      w("die E-Mail", "البريد الإلكتروني", "تواصل"),
      w("die Nachricht", "الرسالة (القصيرة)", "تواصل"),
      w("der Tourist", "السائح", "سفر"),
      w("die Unterkunft", "مكان الإقامة", "سفر"),
      w("das Trinkgeld", "البقشيش (إكرامية)", "سفر"),
      w("der Höhepunkt", "ذروة/أهم حدث", "سفر"),
      w("die Ausstellung", "المعرض", "فن"),
      w("das Wochenende", "عطلة نهاية الأسبوع", "وقت"),
      w("berühmt", "شهير", "صفات"),
      w("bunt", "ملون", "صفات"),
      w("sehenswert", "يستحق المشاهدة", "صفات"),
      w("beeindruckend", "مثير للإعجاب", "صفات"),
      w("langweilig", "ممل", "صفات"),
      w("interessant", "مثير للاهتمام", "صفات"),
      w("toll", "رائع", "صفات"),
      w("schick", "أنيق", "صفات")
    ]
  },

  // ==========================================
  // Lektion 6: Meine Lieblingsveranstaltung
  // ==========================================
  {
    id: "lektion-6",
    level: "A2.1",
    title: "Meine Lieblingsveranstaltung",
    titleAr: "فعاليتي المفضلة (المناسبات والحفلات)",
    topic: "مناسبات", 
    description: "في هذا الدرس نتعلم كيف نتحدث عن الفعاليات والحفلات، كيف نقترح خططاً على أصدقائنا (وندعوهم أو نعتذر)، وكيف نحدد الفترات الزمنية باستخدام حروف الجر.",
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=800&q=80",
    text: `
      <h4>Tolle Events in Deutschland, Österreich und in der Schweiz</h4>
      <p>Leserinnen und Leser stellen ihre Lieblingsveranstaltungen im Sommer vor.</p>
      
      <div style="margin-top: 15px; border-right: 4px solid var(--primary); padding-right: 15px;">
        <p><b>A - OPEN AIR FRAUENFELD</b><br>
        Vom 8. bis zum 10. Juli bin ich auf dem Open Air Frauenfeld. Das ist das größte Hip-Hop-Fest in Europa. Es findet seit 1985 jedes Jahr im Sommer statt. Ich bin schon dreimal dort gewesen und habe viele tolle Konzerte erlebt.</p>
        
        <p><b>B - KIELER WOCHE</b><br>
        Nächste Woche fahre ich nach Kiel. Von morgen an findet dort die berühmte Kieler Woche statt. Das ist eines der größten Segelsportereignisse weltweit. Aber neben dem Segeln steht auch die Musik im Mittelpunkt, mit 300 Konzerten auf 16 Bühnen.</p>
        
        <p><b>C - ARS ELECTRONICA</b><br>
        Die Ars Electronica ist das weltweit wichtigste Festival für digitale Kunst. Sie findet seit 1979 jedes Jahr in Linz statt, dieses Jahr vom 31. August bis zum 6. September. Es gibt viele Ausstellungen, Konzerte, Performances und Diskussionsrunden.</p>
        
        <p><b>D - LANDSHUTER HOCHZEIT</b><br>
        Ich liebe historische Feste, mit Musik, Tanz und Originalkostümen. Besonders schön ist die Landshuter Hochzeit. Sie hat die polnische Königs-tochter Hedwig 1475 den bayerischen Herzog Georg geheiratet. Die Hochzeitsfeier hat sechs Tage lang gedauert.</p>
      </div>
    `,
    grammarTitle: "Temporale Präpositionen (حروف الجر الزمنية)",
    grammar: `
      <h4>💡 الفكرة ببساطة:</h4>
      <p>نستخدم حروف جر معينة للتحدث عن الوقت، وتتبعها حالة <b>Dativ</b> أو <b>Akkusativ</b>.</p>

      <h4>💡 1. لحالات "من ... إلى" و "منذ":</h4>
      <ul>
        <li><b>von ... bis</b> (من ... إلى): <br>مثال: <b>Vom</b> 8. <b>bis zum</b> 10. Juli.</li>
        <li><b>ab</b> (اعتباراً من): <br>مثال: <b>Ab</b> morgen.</li>
        <li><b>an</b> (في/عند): تستخدم مع الأيام. <br>مثال: <b>am</b> Samstagabend.</li>
        <li><b>seit</b> (منذ): لشيء بدأ في الماضي ومستمر. <br>مثال: <b>Seit</b> 1985.</li>
      </ul>

      <h4>💡 2. لحالات "كم المدة؟" (Wie lange?):</h4>
      <ul>
        <li><b>über + Akkusativ</b> (لمدة/أكثر من): <br>مثال: <b>über</b> 30 Jahre.</li>
        <li>أو بدون حرف جر (للمدة المباشرة): <br>مثال: <b>zwei Jahre</b>.</li>
      </ul>

      <h4>💡 3. جدول توضيحي:</h4>
      <table>
        <tr><th>السؤال</th><th>حرف الجر</th><th>مثال</th></tr>
        <tr><td>Ab wann? (من متى؟)</td><td>ab / von ... an</td><td>Ab morgen</td></tr>
        <tr><td>Wie lange? (إلى متى؟)</td><td>bis / von...bis</td><td>Bis 18 Uhr</td></tr>
        <tr><td>Seit wann? (منذ متى؟)</td><td>seit</td><td>Seit 1985</td></tr>
        <tr><td>Wie lange? (كم المدة؟)</td><td>über (+ Akk)</td><td>Über 30 Jahre</td></tr>
      </table>
    `,
    exercises: [
      mc("Ich lerne Deutsch ___ einem Jahr.", ["von", "seit", "ab", "an"], 1, "هنا نعبر عن شيء بدأ في الماضي (منذ سنة) ومستمر، نستخدم seit."),
      mc("Das Festival findet ___ 8. ___ 10. Juli statt.", ["von / bis zum", "ab / bis", "seit / bis", "an / an"], 0, "للتعبير عن فترة من...إلى، نستخدم von... bis zum."),
      mc("___ morgen an fange ich an zu lernen.", ["Von", "Seit", "Ab", "An"], 0, "عندما نستخدم an للتعبير عن البداية، نأتي بـ von قبل الوقت (Vom morgen an)."),
      mc("Er wartet ___ zwei Stunden auf mich.", ["seit", "über", "bis", "ab"], 1, "للتعبير عن مدة زمنية (أكثر من/لمدة ساعتين)، نستخدم über + Akkusativ."),
      mc("Das Konzert ist ___ 20 Uhr.", ["ab", "an", "bis", "über"], 2, "للإشارة إلى وقت الانتهاء (حتى الساعة 20)، نستخدم bis."),
      mc("Wir treffen uns ___ Samstagabend.", ["an", "am", "ab", "seit"], 1, "للتحدث عن يوم محدد، نستخدم an + اليوم، وهنا Samstagabend مذكر، فتصبح am."),
      mc("___ 1979 gibt es dieses Festival.", ["Von", "Seit", "Ab", "Über"], 1, "هنا نعبر عن شيء بدأ في الماضي، الصحيح هو seit."),
    ],
    newWords: [
      v("stattfinden", "يقام / يحدث", "مناسبات", "fand statt", "stattgefunden"),
      v("erleben", "يعيش/يختبر", "مناسبات", "erlebte", "erlebt"),
      v("mitkommen", "يأتي مع (شخص)", "تواصل", "kam mit", "mitgekommen"),
      v("vorschlagen", "يقترح", "تواصل", "schlug vor", "vorgeschlagen"),
      v("zustimmen", "يوافق", "تواصل", "stimmte zu", "zugestimmt"),
      v("ablehnen", "يرفض", "تواصل", "lehnte ab", "abgelehnt"),
      v("sich verabreden", "يتواعد/يتفق مع", "تواصل", "verabredete sich", "verabredet"),
      v("ausmachen", "يحدد/يتفق على", "تواصل", "machte aus", "ausgemacht"),
      v("dauern", "يستمر/يدوم", "وقت", "dauerte", "gedauert"),
      w("die Veranstaltung", "الفعالية / المناسبة", "مناسبات"),
      w("das Festival", "المهرجان", "مناسبات"),
      w("das Konzert", "الحفل الموسيقي", "فن"),
      w("die Bühne", "المسرح / المنصة", "فن"),
      w("der Star", "النجم", "فن"),
      w("der Eintritt", "الدخول (رسوم الدخول)", "مناسبات"),
      w("die Eintrittskarte", "تذكرة الدخول", "مناسبات"),
      w("die Ermäßigung", "الخصم / التخفيض", "تسوق"),
      w("der Künstler", "الفنان", "فن"),
      w("die Kunst", "الفن", "فن"),
      w("der Vortrag", "المحاضرة", "دراسة"),
      w("die Diskussionsrunde", "حلقة نقاش", "تواصل"),
      w("das Kostüm", "الزي التنكري", "مناسبات"),
      w("das Fest", "الاحتفال / العيد", "مناسبات"),
      w("die Ausstellung", "المعرض", "فن"),
      w("das Theaterstück", "المسرحية", "فن"),
      w("die Hochzeit", "حفل الزفاف", "مناسبات"),
      w("der Sommer", "الصيف", "طبيعة"),
      w("die Woche", "الأسبوع", "وقت"),
      w("der Tag", "اليوم", "وقت"),
      w("das Jahr", "السنة", "وقت"),
      w("toll", "رائع", "صفات"),
      w("berühmt", "شهير", "صفات"),
      w("spannend", "مثير/مشوق", "صفات"),
      w("langweilig", "ممل", "صفات"),
      w("historisch", "تاريخي", "صفات"),
      w("digital", "رقمي", "صفات"),
      w("international", "دولي", "صفات")
    ]
  },

  // ==========================================
  // Lektion 7: Wir könnten montags joggen gehen!
  // ==========================================
  {
    id: "lektion-7",
    level: "A2.1",
    title: "Wir könnten montags joggen gehen!",
    titleAr: "يمكننا الذهاب للركض أيام الاثنين! (الرياضة والاقتراحات)",
    topic: "رياضة", 
    description: "في هذا الدرس نتعلم كيف نتحدث عن الرياضة، نقدم اقتراحات لبعضنا البعض، نعطي نصائح، ونتحدث عن خططنا الأسبوعية.",
    image: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=800&q=80",
    text: `
      <h4>Der innere Schweinehund</h4>
      <p>Was nehmen Sie sich immer wieder vor und schaffen es nicht? Notieren Sie.</p>
      <div style="margin-top: 15px; border-right: 4px solid var(--primary); padding-right: 15px;">
        <p><b>Mein innerer Schweinehund</b><br>
        <i>weniger Computerspiele spielen</i><br>
        <i>immer sport treiben</i><br>
        <i>mehr Fahrrad fahren</i><br>
        <i>mehr Obst essen</i><br>
        <i>fast immer gleich offen und barfuß laufen</i></p>
        
        <p style="margin-top: 15px;"><b>Vergleichen Sie:</b></p>
        <p>- Ich würde gern mehr Fahrrad fahren. Das macht fit und ist gesund.<br>
        - Ja, das stimmt. Ich fahre jeden Tag Fahrrad.<br>
        - Ich fahre nur selten Fahrrad. Ich laufe lieber oder nehme den Bus.</p>
      </div>
    `,
    grammarTitle: "Konjunktiv II (können, sollen) (للاقتراحات والنصائح)",
    grammar: `
      <h4>💡 الفكرة ببساطة:</h4>
      <p>نستخدم صيغة <b>Konjunktiv II</b> للتعبير عن الاقتراحات اللطيفة أو النصائح، بدلاً من الأوامر المباشرة.</p>

      <h4>💡 1. الفعل können (يستطيع / يمكن) للاقتراحات:</h4>
      <p>نستخدمه لاقتراح فكرة (يمكننا أن نفعل...).</p>
      <table>
        <tr><th>الضمير</th><th>können (Konjunktiv II)</th></tr>
        <tr><td>ich</td><td>könnte</td></tr>
        <tr><td>du</td><td>könntest</td></tr>
        <tr><td>er/sie/es</td><td>könnte</td></tr>
        <tr><td>wir</td><td>könnten (الأكثر استخداماً)</td></tr>
        <tr><td>ihr</td><td>könntet</td></tr>
        <tr><td>sie/Sie</td><td>könnten</td></tr>
      </table>
      <div class="example-box">
        <p><b>Wir könnten</b> montags joggen gehen. (يمكننا الذهاب للركض أيام الاثنين).</p>
      </div>

      <h4>💡 2. الفعل sollen (يجب / ينبغي) للنصائح:</h4>
      <p>نستخدمه لإعطاء نصيحة (يجب عليك أن تفعل...).</p>
      <table>
        <tr><th>الضمير</th><th>sollen (Konjunktiv II)</th></tr>
        <tr><td>ich</td><td>sollte</td></tr>
        <tr><td>du</td><td>solltest</td></tr>
        <tr><td>er/sie/es</td><td>sollte</td></tr>
        <tr><td>wir</td><td>sollten</td></tr>
        <tr><td>ihr</td><td>solltet</td></tr>
        <tr><td>sie/Sie</td><td>sollten</td></tr>
      </table>
      <div class="example-box">
        <p><b>Du solltest</b> mehr Obst essen. (يجب عليك أكل المزيد من الفاكهة).</p>
      </div>
    `,
    exercises: [
      mc("___ wir am Wochenende zusammen schwimmen? (اقتراح)", ["Können", "Könnten", "Sollten", "Müssen"], 1, "للاقتراح اللطيف نستخدم Konjunktiv II من الفعل können -> könnten."),
      mc("Du ___ mehr schlafen, du siehst müde aus. (نصيحة)", ["solltest", "sollte", "könnte", "könntest"], 0, "لإعطاء نصيحة نستخدم sollen في صيغة Konjunktiv II -> solltest."),
      mc("Was ist richtig? - Ich ___ gern mehr Sport machen.", ["werde", "würde", "wurde", "wirst"], 1, "نستخدم würde + المصدر للتعبير عن الرغبة (أود أن...)."),
      mc("Wir treffen uns ___ 18 und 19 Uhr.", ["ab", "von", "zwischen", "seit"], 2, "بين وقتين نستخدم zwischen + Dativ."),
      mc("Er möchte abnehmen. Er ___ weniger Süßigkeiten essen.", ["sollte", "könnte", "würde", "müsste"], 0, "النصيحة هنا تكون بـ sollte (يجب عليه)."),
      mc("Ich habe keine Zeit. ___ wir uns morgen treffen?", ["Könnten", "Sollten", "Müssten", "Würden"], 0, "اقتراح بديل: هل يمكننا أن نتقابل غداً؟"),
    ],
    newWords: [
      v("joggen", "يمارس الركض", "رياضة", "joggte", "gejoggt"),
      v("abnehmen", "يفقد الوزن", "رياضة", "nahm ab", "abgenommen"),
      v("zunehmen", "يزيد الوزن", "رياضة", "nahm zu", "zugenommen"),
      v("trainieren", "يتدرب", "رياضة", "trainierte", "trainiert"),
      v("sich treffen", "يتقابل", "تواصل", "traf sich", "getroffen"),
      v("empfehlen", "ينصح", "تواصل", "empfahl", "empfohlen"),
      v("vorschlagen", "يقترح", "تواصل", "schlug vor", "vorgeschlagen"),
      v("einladen", "يدعو", "تواصل", "lud ein", "eingeladen"),
      v("schlafen", "ينام", "حياة", "schlief", "geschlafen"),
      v("aufstehen", "يستيقظ", "حركة", "stand auf", "aufgestanden"),
      w("der Sport", "الرياضة", "رياضة"),
      w("der Sportplatz", "ملعب رياضي", "رياضة"),
      w("das Fitnessstudio", "صالة رياضية", "رياضة"),
      w("das Training", "التدريب", "رياضة"),
      w("der Muskel", "العضلة", "رياضة"),
      w("die Gesundheit", "الصحة", "حياة"),
      w("das Obst", "الفاكهة", "طعام"),
      w("das Gemüse", "الخضروات", "طعام"),
      w("der Schweinehund", "الكسل (حرفياً: كلب الخنزير)", "مشاعر"),
      w("der Tipp", "النصيحة", "تواصل"),
      w("der Vorschlag", "الاقتراح", "تواصل"),
      w("die Freizeit", "وقت الفراغ", "وقت"),
      w("der Termin", "الموعد", "وقت"),
      w("die Woche", "الأسبوع", "وقت"),
      w("fit", "لائق بدنياً", "صفات"),
      w("gesund", "صحي", "صفات"),
      w("ungesund", "غير صحي", "صفات"),
      w("müde", "متعب", "صفات"),
      w("sportlich", "رياضي", "صفات"),
      w("faul", "كسول", "صفات")
    ]
  },

  // ==========================================
  // Lektion 8: Hoffentlich ist es nicht das Herz!
  // ==========================================
  {
    id: "lektion-8",
    level: "A2.1",
    title: "Hoffentlich ist es nicht das Herz!",
    titleAr: "أتمنى ألا يكون القلب! (الصحة والأمراض)",
    topic: "صحة", 
    description: "في هذا الدرس نتعلم كيف نصف الأمراض والأعراض، كيف نعبر عن القلق والتعاطف، وكيف نربط الجمل باستخدام (weil) و (deshalb).",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80",
    text: `
      <h4>Wer kann mir helfen?</h4>
      <p>Vielleicht ist es ja auch ein Virus.</p>
      <div style="margin-top: 15px; border-right: 4px solid var(--primary); padding-right: 15px;">
        <p><b>Caritas 23:</b> Ich habe starke Kopfschmerzen und mein Herz rast. Ich habe das Gefühl, dass ich keine Luft mehr bekomme.</p>
        <p><b>SEELE0711:</b> Oh, das tut mir leid. Vielleicht hast du einfach zu viel Stress. Du solltest mal eine Pause machen!</p>
        <p><b>INDI:</b> Ich gehe morgen zum Arzt. Ich habe solche Angst vor dem Ergebnis.</p>
      </div>
      
      <h4 style="margin-top: 20px;">Der Unfall</h4>
      <p>Gestern hatte ich einen Unfall mit dem Fahrrad. Eine Frau hat den Unfall gesehen und hat mir geholfen. Sie hat einen Krankenwagen gerufen. Der Notarzt hat mich ins Krankenhaus gebracht. Ich hatte großes Glück.</p>
    `,
    grammarTitle: "Nebensätze mit weil und deshalb (الجمل الثانوية: السبب والنتيجة)",
    grammar: `
      <h4>💡 الفكرة ببساطة:</h4>
      <p>عندما نريد التعبير عن "السبب" أو "النتيجة"، نستخدم أدوات ربط، وكل أداة تغير ترتيب الكلمات في الجملة.</p>

      <h4>💡 1. أداة الربط weil (لأن / بسبب):</h4>
      <p>عند استخدام <b>weil</b>، يذهب الفعل المُصرّف إلى <b>نهاية الجملة</b>.</p>
      <ul>
        <li>Ich bleibe heute im Bett, <b>weil</b> ich <b>krank bin</b>. (أبقى في السرير اليوم لأنني مريض).</li>
      </ul>

      <h4>💡 2. أداة الربط deshalb (لذلك / لهذا السبب):</h4>
      <p>عند استخدام <b>deshalb</b>، تبدأ الجملة بها (تحتل المركز الأول)، ثم يأتي الفعل المُصرّف مباشرة بعدها، ثم الفاعل.</p>
      <ul>
        <li>Ich bin krank, <b>deshalb bleibe</b> ich heute im Bett. (أنا مريض، لذلك أبقى في السرير اليوم).</li>
      </ul>

      <h4>📊 مقارنة سريعة:</h4>
      <table>
        <tr><th>السبب (weil)</th><th>النتيجة (deshalb)</th></tr>
        <tr><td>Ich lerne Deutsch, <b>weil</b> ich in Deutschland arbeiten will.</td><td>Ich will in Deutschland arbeiten, <b>deshalb lerne</b> ich Deutsch.</td></tr>
      </table>
    `,
    exercises: [
      mc("Ich kann nicht kommen, ___ ich krank bin.", ["weil", "deshalb", "dass", "wenn"], 0, "الأداة weil تشرح السبب، والفعل (bin) يذهب للنهاية."),
      mc("Ich habe Zahnschmerzen, ___ gehe ich zum Zahnarzt.", ["weil", "deshalb", "dass", "wenn"], 1, "الأداة deshalb تعبر عن النتيجة، ويأتي الفعل (gehe) بعدها مباشرة."),
      mc("___ ich starke Kopfschmerzen habe, bleibe ich zu Hause.", ["Weil", "Deshalb", "Wenn", "Dass"], 0, "بدأنا بالسبب (weil)، والفعل (habe) في النهاية."),
      mc("Ich habe keine Zeit, ___ komme ich nicht mit.", ["weil", "deshalb", "dass", "ob"], 1, "النتيجة (لهذا السبب) -> deshalb."),
      mc("Er ist sehr müde, ___ er gestern schlecht geschlafen hat.", ["weil", "deshalb", "dass", "wann"], 0, "السبب هو (weil)، والفعل (hat) في النهاية."),
      mc("Ich habe so schlimme Rückenschmerzen. - Oh, das tut mir ___!", ["gut", "leid", "schlecht", "wichtig"], 1, "التعبير عن التعاطف: Das tut mir leid (يؤسفني ذلك)."),
    ],
    newWords: [
      v("sich verletzen", "يُصاب (بجرح)", "صحة", "verletzte sich", "verletzt"),
      v("untersuchen", "يفحص (طبيب)", "صحة", "untersuchte", "untersucht"),
      v("operieren", "يجري عملية جراحية", "صحة", "operierte", "operiert"),
      v("bluten", "ينزف", "صحة", "blutete", "geblutet"),
      v("hoffen", "يأمل", "مشاعر", "hoffte", "gehofft"),
      v("sich fühlen", "يشعر", "مشاعر", "fühlte sich", "gefühlt"),
      v("wehtun", "يؤلم", "صحة", "tat weh", "wehgetan"),
      w("der Unfall", "حادث", "صحة"),
      w("der Krankenwagen", "سيارة الإسعاف", "صحة"),
      w("der Notarzt", "طبيب الطوارئ", "صحة"),
      w("das Krankenhaus", "المستشفى", "صحة"),
      w("der Zahnarzt", "طبيب الأسنان", "صحة"),
      w("der Zahn", "السن", "صحة"),
      w("die Zahnschmerzen", "ألم الأسنان", "صحة"),
      w("das Herz", "القلب", "صحة"),
      w("der Magen", "المعدة", "صحة"),
      w("der Kopf", "الرأس", "صحة"),
      w("das Knie", "الركبة", "صحة"),
      w("der Rücken", "الظهر", "صحة"),
      w("die Operation", "العملية الجراحية", "صحة"),
      w("die Verletzung", "الإصابة", "صحة"),
      w("die Krankheit", "المرض", "صحة"),
      w("das Fieber", "الحمى", "صحة"),
      w("der Stress", "التوتر", "مشاعر"),
      w("die Angst", "الخوف", "مشاعر"),
      w("das Mitleid", "التعاطف", "مشاعر"),
      w("das Glück", "الحظ", "حياة"),
      w("krank", "مريض", "صفات"),
      w("gesund", "صحي / سليم", "صفات"),
      w("schlimm", "سيء / خطير", "صفات"),
      w("gefährlich", "خطير", "صفات"),
      w("müde", "متعب", "صفات")
    ]
  },

  // ==========================================
  // Lektion 9: Bei guten Autos sind wir ganz vorn
  // ==========================================
  {
    id: "lektion-9",
    level: "A2.1",
    title: "Bei guten Autos sind wir ganz vorn",
    titleAr: "في السيارات الجيدة نحن في المقدمة (العمل والمهن)",
    topic: "عمل", 
    description: "في هذا الدرس نتعلم كيف نتحدث عن المهن، المصانع، ونقرأ نصوصاً عن شركة أودي. كما نتعلم كيف نصف الأشياء بدون استخدام أدوات.",
    image: "https://images.unsplash.com/photo-1565514020179-026b92b84bb6?auto=format&fit=crop&w=800&q=80",
    text: `
      <h4>Mensch und Maschine</h4>
      <p>Die deutsche Automobilindustrie war schon in den 1970er- und 80er-Jahren sehr effektiv. Doch neue Technologien haben die Produktivität weiter verbessert. Frank Heidenreichs Dokumentarfilm „Mensch und Maschine" zeigt dies am Beispiel von Audi in Ingolstadt.</p>
      
      <p><b>A</b> - Alonsa Beerl gilt bald in Audi. Sie fast 40 Jahren arbeitet er bei Audi. Am Fließband hat er gesehen, wie sich die Produktion verändert hat. In den vergangenen Jahrzehnten war hier in Ingolstadt sehr viel. 1980 haben 80 Prozent der Beschäftigten im Auto produziert, jetzt sind es nur 30 Prozent. „Heute machen wir in dieser Fabrik 2.300 Autos am Tag. Das sind über 1.100.000 Autos im Jahr", sagt Alonsa Beerl.</p>
      
      <p><b>B</b> - 1980 haben 35% aller Mitarbeiter im Auto produziert. Im Jahr 2010 sind es 75% der Beschäftigten, die nicht mehr im Auto produzieren. Der Erfolg hat zwei Seiten. Einerseits sind die Arbeitsplätze sehr sicher, andererseits gibt es immer weniger Arbeitsplätze für ungelernte Arbeiter.</p>
    `,
    grammarTitle: "Adjektivdeklination nach Nullartikel (تصريف الصفات بدون أداة)",
    grammar: `
      <h4>💡 الفكرة ببساطة:</h4>
      <p>ماذا يحدث عندما نصف اسماً بدون أداة تعريف (der/die/das) أو أداة نكرة (ein/eine)؟ في هذه الحالة، تأخذ الصفة النهاية التي كانت من المفترض أن تأخذها أداة التعريف!</p>

      <h4>💡 القاعدة الذهبية (في حالة Nominativ):</h4>
      <table>
        <tr><th>الجنس</th><th>النهاية</th><th>مثال</th></tr>
        <tr><td>مذكر</td><td>-er</td><td><b>guter</b> Lohn (راتب جيد)</td></tr>
        <tr><td>محايد</td><td>-es</td><td><b>großes</b> Lager (مستودع كبير)</td></tr>
        <tr><td>مؤنث</td><td>-e</td><td><b>flexible</b> Arbeitszeit (وقت عمل مرن)</td></tr>
      </table>

      <h4>💡 في حالة Akkusativ و Dativ:</h4>
      <p>تماماً كما في القواعد السابقة: في Akkusativ المذكر فقط يتغير إلى <code>-en</code>، وفي Dativ كل الصفات تأخذ <code>-en</code>.</p>
      <table>
        <tr><th>الجنس</th><th>Nominativ</th><th>Akkusativ</th><th>Dativ</th></tr>
        <tr><td>مذكر (Lohn)</td><td>guter Lohn</td><td>guten Lohn</td><td>gutem Lohn</td></tr>
        <tr><td>محايد (Lager)</td><td>großes Lager</td><td>großes Lager</td><td>großem Lager</td></tr>
        <tr><td>مؤنث (Arbeitszeit)</td><td>flexible Arbeitszeit</td><td>flexible Arbeitszeit</td><td>flexibler Arbeitszeit</td></tr>
      </table>
    `,
    exercises: [
      mc("Ich suche einen Job mit gut___ Lohn.", ["gut", "guter", "guten", "gutem"], 2, "هنا نستخدم Akkusativ مع أداة النكرة (einen Job mit...). ولكن انتبه: بعد 'mit' نستخدم Dativ. الصحيح هو 'mit gutem Lohn'. (تم تعديل الخيارات لتوضيح القاعدة)."),
      mc("Ich möchte flexible___ Arbeitszeit haben.", ["flexibel", "flexibler", "flexible", "flexibles"], 2, "كلمة Arbeitszeit مؤنث (die). بدون أداة في حالة Akkusativ تأخذ الصفة -e."),
      mc("Das ist ein gut___ Angebot.", ["gut", "guter", "gutes", "guten"], 2, "كلمة Angebot محايد (das). مع أداة النكرة (ein) في حالة Nominativ تأخذ الصفة -es."),
      mc("Er sucht ein groß___ Lager.", ["groß", "großes", "großer", "großen"], 1, "كلمة Lager محايد (das). في حالة Akkusativ مع ein تأخذ الصفة -es."),
      mc("Wir haben einen gut___ Lohn.", ["gut", "gutes", "guten", "guter"], 2, "كلمة Lohn مذكر (der). في حالة Akkusativ مع einen تأخذ الصفة -en."),
      mc("Das ist ein sehr interessant___ Beruf.", ["interessant", "interessante", "interessanter", "interessantes"], 2, "كلمة Beruf مذكر (der). مع أداة النكرة (ein) في حالة Nominativ تأخذ الصفة -er."),
    ],
    newWords: [
      v("produzieren", "ينتج", "عمل", "produzierte", "produziert"),
      v("arbeiten", "يعمل", "عمل", "arbeitete", "gearbeitet"),
      v("sich verändern", "يتغير", "عمل", "veränderte sich", "verändert"),
      v("suchen", "يبحث", "عمل", "suchte", "gesucht"),
      v("bieten", "يقدم/يعرض", "عمل", "bot", "geboten"),
      v("verdienen", "يكسب (مالاً)", "عمل", "verdiente", "verdient"),
      v("verbessern", "يحسن", "عمل", "verbesserte", "verbessert"),
      v("zeigen", "يُظهر", "تواصل", "zeigte", "gezeigt"),
      w("die Firma", "الشركة", "عمل"),
      w("die Fabrik", "المصنع", "عمل"),
      w("die Maschine", "الآلة", "عمل"),
      w("der Mitarbeiter", "الموظف", "عمل"),
      w("der Arbeiter", "العامل", "عمل"),
      w("die Produktion", "الإنتاج", "عمل"),
      w("der Lohn", "الأجر/الراتب", "عمل"),
      w("die Arbeitszeit", "وقت العمل", "عمل"),
      w("der Arbeitsplatz", "مكان العمل/الوظيفة", "عمل"),
      w("das Lager", "المستودع", "عمل"),
      w("das Büro", "المكتب", "عمل"),
      w("der Beruf", "المهنة", "عمل"),
      w("die Bewerbung", "طلب التوظيف", "عمل"),
      w("der Erfolg", "النجاح", "عمل"),
      w("die Technologie", "التكنولوجيا", "عمل"),
      w("das Auto", "السيارة", "حركة"),
      w("die Industrie", "الصناعة", "عمل"),
      w("der Kontakt", "التواصل", "تواصل"),
      w("die Anzeige", "الإعلان (في الجريدة)", "تواصل"),
      w("gut", "جيد", "صفات"),
      w("flexibel", "مرن", "صفات"),
      w("groß", "كبير", "صفات"),
      w("wichtig", "مهم", "صفات"),
      w("interessant", "مثير للاهتمام", "صفات"),
      w("effektiv", "فعال", "صفات"),
      w("sicher", "آمن", "صفات")
    ]
  },

  // ==========================================
  // Lektion 10: Gut, dass du reserviert hast
  // ==========================================
  {
    id: "lektion-10",
    level: "A2.1",
    title: "Gut, dass du reserviert hast",
    titleAr: "من الجيد أنك حجزت (في المطعم)",
    topic: "طعام", 
    description: "في هذا الدرس نتعلم كيف نطلب الطعام في المطعم، نبدي ملاحظاتنا (إذا كان الطعام بارداً أو غير طازج)، وندفع الحساب. كما نتعلم كيفية استخدام أداة الربط (dass).",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
    text: `
      <h4>Im Restaurant</h4>
      <p><b>Kellner:</b> Guten Abend! Haben Sie reserviert?</p>
      <p><b>Gast:</b> Ja, wir haben einen Tisch für zwei Personen reserviert. Auf den Namen Julia.</p>
      <p><b>Kellner:</b> Einen Moment bitte... Ah ja, hier entlang. Was kann ich Ihnen bringen?</p>
      <p><b>Gast:</b> Ich hätte gern das Schnitzel mit Kartoffelsalat. Und ich nehme ein Wasser.</p>
      <p><b>Kellner:</b> Und was möchten Sie trinken?</p>
      <p><b>Gast:</b> Ich möchte einen Apfelsaft, bitte. Und bringen Sie uns bitte noch etwas Brot.</p>
      <p><b>Kellner:</b> Sehr gerne. Kommt sofort.</p>
      <p><i>(Etwas später)</i></p>
      <p><b>Gast:</b> Entschuldigung, aber das Schnitzel ist kalt. Könnten Sie es bitte wieder warm machen?</p>
      <p><b>Kellner:</b> Oh, das tut mir leid. Natürlich, ich gebe es sofort an die Küche weiter.</p>
      <p><b>Gast:</b> Danke. Und wir möchten dann auch bald zahlen.</p>
      <p><b>Kellner:</b> Zusammen oder getrennt? <br><b>Gast:</b> Getrennt, bitte.</p>
    `,
    grammarTitle: "Nebensätze mit dass (الجمل الثانوية باستخدام dass)",
    grammar: `
      <h4>💡 الفكرة ببساطة:</h4>
      <p>نستخدم أداة الربط <b>dass</b> (أن) لربط جملتين. الجملة الأولى تعبر عن شعور أو رأي (أعتقد، آمل، يؤسفني، من الجيد)، والجملة الثانية توضح ما هو هذا الرأي.</p>
      
      <h4>💡 القاعدة الذهبية:</h4>
      <p>عند استخدام <b>dass</b>، يذهب الفعل المُصرّف إلى <b>نهاية الجملة</b> (تماماً مثل weil).</p>

      <h4>📝 أهم التعبيرات المستخدمة مع dass:</h4>
      <ul>
        <li><b>Ich hoffe, dass...</b> (أنا آمل أن...)</li>
        <li><b>Ich glaube, dass...</b> (أنا أعتقد أن...)</li>
        <li><b>Schade, dass...</b> (من المؤسف أن...)</li>
        <li><b>Gut, dass...</b> (من الجيد أن...)</li>
      </ul>

      <h4>📝 أمثلة من الدرس:</h4>
      <div class="example-box">
        <p>Ich hoffe, <b>dass</b> du gut <b>geschlafen hast</b>. (آمل أنك نمت جيداً).</p>
        <p>Schade, <b>dass</b> es keine Pizza mehr <b>gibt</b>. (من المؤسف أنه لم يعد هناك بيتزا).</p>
      </div>
    `,
    exercises: [
      mc("Ich glaube, ___ er heute nicht kommt.", ["weil", "dass", "deshalb", "wenn"], 1, "نستخدم dass للتعبير عن الاعتقاد (أعتقد أن...)."),
      mc("___ , dass du mir hilfst! (من الجيد أنك تساعدني)", ["Gut", "Schlecht", "Schade", "Traurig"], 0, "التعبير 'Gut, dass...' يعني من الجيد أن..."),
      mc("Ich hoffe, dass es dir gut ___.", ["geht", "gehst", "gehen", "ging"], 0, "الفعل مع es (هو) في المضارع يأخذ -t، ويأتي في النهاية بسبب dass."),
      mc("Entschuldigung, das Essen ist kalt. Könnten Sie es ___ machen?", ["kalt", "warm", "schnell", "lecker"], 1, "عند تقديم شكوى بأن الطعام بارد، نطلب إعادة تسخينه (warm machen)."),
      mc("Zahlen bitte! - Zusammen oder ___?", ["einzeln", "getrennt", "allein", "zusammen"], 1, "عند سؤال النادل عن طريقة الدفع: هل الحساب مجتمع أم منفصل (getrennt)؟"),
      mc("Schade, ___ es keine Pizza gibt.", ["weil", "dass", "deshalb", "wenn"], 1, "بعد Schade (من المؤسف) نستخدم dass، والفعل (gibt) يذهب للنهاية."),
    ],
    newWords: [
      v("reservieren", "يحجز", "طعام", "reservierte", "reserviert"),
      v("bestellen", "يطلب", "طعام", "bestellte", "bestellt"),
      v("bringen", "يجلب/يحضر", "طعام", "brachte", "gebracht"),
      v("schmecken", "يكون طعمه جيداً", "طعام", "schmeckte", "geschmeckt"),
      v("zahlen", "يدفع", "طعام", "zahlte", "gezahlt"),
      v("reklamieren", "يقدم شكوى/يعترض", "طعام", "reklamierte", "reklamiert"),
      v("empfehlen", "يوصي/ينصح", "تواصل", "empfahl", "empfohlen"),
      v("dauern", "يستمر", "وقت", "dauerte", "gedauert"),
      w("der Kellner", "النادل", "طعام"),
      w("die Kellnerin", "النادلة", "طعام"),
      w("das Restaurant", "المطعم", "طعام"),
      w("die Speisekarte", "قائمة الطعام", "طعام"),
      w("das Gericht", "الطبق (الأكلة)", "طعام"),
      w("die Rechnung", "الفاتورة/الحساب", "طعام"),
      w("das Trinkgeld", "البقشيش", "طعام"),
      w("das Messer", "السكين", "طعام"),
      w("die Gabel", "الشوكة", "طعام"),
      w("der Teller", "الصحن", "طعام"),
      w("das Glas", "الكأس/الزجاج", "طعام"),
      w("die Tasse", "الفنجان", "طعام"),
      w("das Salz", "الملح", "طعام"),
      w("der Pfeffer", "الفلفل (الأسود)", "طعام"),
      w("das Öl", "الزيت", "طعام"),
      w("der Essig", "الخل", "طعام"),
      w("die Serviette", "المنديل", "طعام"),
      w("das Brot", "الخبز", "طعام"),
      w("die Kartoffeln", "البطاطس", "طعام"),
      w("der Salat", "السلطة", "طعام"),
      w("das Fleisch", "اللحم", "طعام"),
      w("der Fisch", "السمك", "طعام"),
      w("die Suppe", "الحساء/الشوربة", "طعام"),
      w("kalt", "بارد", "صفات"),
      w("warm", "دافئ", "صفات"),
      w("lecker", "لذيذ", "صفات"),
      w("frisch", "طازج", "صفات"),
      w("salzig", "مالح", "صفات"),
      w("scharf", "حار", "صفات"),
      w("getrennt", "منفصل", "صفات"),
      w("zusammen", "معاً", "صفات")
    ]
  },

  // ==========================================
  // Lektion 11: Ich freue mich so
  // ==========================================
  {
    id: "lektion-11",
    level: "A2.1",
    title: "Ich freue mich so",
    titleAr: "أنا سعيد جداً (المشاعر والأفعال الانعكاسية)",
    topic: "مشاعر", 
    description: "في هذا الدرس نتعلم كيف نعبر عن مشاعرنا (الفرح، الغضب، الإعجاب)، نستخدم الأفعال الانعكاسية، ونكتب رسائل تهنئة أو تعليقات على صفحات الشركات.",
    image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=800&q=80",
    text: `
      <h4>Zehn Jahre „Restlos glücklich"</h4>
      <p>Zwei Gedanken sind der gelernten Buchhändlerin Luisa Bauer immer wieder durch den Kopf gegangen: „Es ist traurig, dass so viele Jugendliche keinen guten Job bekommen" und „Es ist Wahnsinn, dass wir so viele Dinge auf dem Müll werfen". Deshalb hat sie vor zehn Jahren die <i>Restlos glücklich GmbH</i> gegründet. Ihre Geschäftsidee: Aus Alt mach Neu.</p>
      <p>In ihren Werkstätten wird Altpapier zu bunten Briefumschlägen, Briefpapier, Postkarten, Notizblöcken und Geschenkpapier. Getränkeverpackungen, Plastiktüten und Textilreste werden zu neuen Geldbörsen, Rucksäcken und Aktentaschen. Aus Second-Hand-Kleidern wird topmoderne Mode und aus langweiligen alten Schränken und Tischen werden interessante neue Designermöbel. Die Produkte kann man im Werkstattladen, auf Messen und natürlich auch online ansehen und kaufen.</p>
      <p>Mit zwei jungen Helfern hat die 26-Jährige angefangen. Heute hat Luisa Bauer 45 Mitarbeiterinnen und Mitarbeiter. Das Betriebsklima ist sehr gut, weil die Arbeit so vielseitig und interessant ist. Deshalb hat Bürgermeister Ludger Rennert die Unternehmerin auf der Feier zum zehnjährigen Firmenjubiläum besonders gelobt: „Ihr Engagement, liebe Frau Bauer, ist so wichtig, weil es zeigt, dass Umweltschutz, soziales Engagement und wirtschaftlicher Erfolg prima zusammenpassen."</p>
    `,
    grammarTitle: "Reflexive Verben (الأفعال الانعكاسية)",
    grammar: `
      <h4>💡 الفكرة ببساطة:</h4>
      <p>الأفعال الانعكاسية هي أفعال لا تكتمل جملتها إلا بوجود "ضمير انعكاسي" (مثل: نفسي، نفسك، نفسه).</p>

      <h4>💡 1. الضمائر الانعكاسية (Reflexivpronomen):</h4>
      <p>تأتي هذه الضمائر غالباً في حالة <b>Akkusativ</b>:</p>
      <table>
        <tr><th>الضمير</th><th>الضمير الانعكاسي</th><th>مثال (sich freuen)</th></tr>
        <tr><td>ich</td><td><b>mich</b></td><td>ich freue mich</td></tr>
        <tr><td>du</td><td><b>dich</b></td><td>du freust dich</td></tr>
        <tr><td>er/sie/es</td><td><b>sich</b></td><td>er freut sich</td></tr>
        <tr><td>wir</td><td><b>uns</b></td><td>wir freuen uns</td></tr>
        <tr><td>ihr</td><td><b>euch</b></td><td>ihr freut euch</td></tr>
        <tr><td>sie/Sie</td><td><b>sich</b></td><td>sie freuen sich</td></tr>
      </table>

      <h4>💡 2. حروف الجر مع الأفعال الانعكاسية:</h4>
      <p>بعض الأفعال تحتاج حرف جر ثابت (ثم حالة Akkusativ):</p>
      <ul>
        <li>sich freuen <b>auf</b> (+ Akk) ➔ متحمس لشيء قادم.</li>
        <li>sich freuen <b>über</b> (+ Akk) ➔ سعيد بشيء حدث.</li>
        <li>sich ärgern <b>über</b> (+ Akk) ➔ غاضب من شيء.</li>
        <li>sich erinnern <b>an</b> (+ Akk) ➔ يتذكر شيئاً.</li>
      </ul>
    `,
    exercises: [
      mc("Ich freue ___ auf den Urlaub.", ["mich", "dich", "sich", "uns"], 0, "الفعل sich freuen مع الضمير ich يأخذ الضمير الانعكاسي mich."),
      mc("Er ärgert ___ über seinen Chef.", ["mich", "dich", "sich", "uns"], 2, "الفعل sich ärgern مع الضمير er (هو) يأخذ الضمير الانعكاسي sich."),
      mc("Wir bedanken ___ für das Geschenk.", ["mich", "euch", "sich", "uns"], 3, "الفعل sich bedanken مع الضمير wir (نحن) يأخذ الضمير الانعكاسي uns."),
      mc("Erinnern Sie ___ an den Termin?", ["dich", "sich", "mich", "euch"], 1, "الفعل sich erinnern مع حضرتك (Sie) يأخذ الضمير الانعكاسي sich."),
      mc("Ich finde es traurig, ___ so viele Jugendliche keinen Job haben.", ["weil", "dass", "wenn", "deshalb"], 1, "نستخدم dass للتعبير عن الرأي (أجد أنه من المحزن أن...)."),
      mc("Herzlichen Glückwunsch ___ 10-jährigen Jubiläum!", ["zum", "zur", "im", "am"], 0, "كلمة Jubiläum محايدة (das)، وفي حالة Dativ مع حرف الجر zu تصبح zum."),
    ],
    newWords: [
      v("sich freuen", "يفرح / يكون سعيداً", "مشاعر", "freute sich", "sich gefreut"),
      v("sich ärgern", "يغضب / ينزعج", "مشاعر", "ärgerte sich", "sich geärgert"),
      v("sich erinnern", "يتذكر", "مشاعر", "erinnerte sich", "sich erinnert"),
      v("sich entschuldigen", "يعتذر", "تواصل", "entschuldigte sich", "sich entschuldigt"),
      v("sich bedanken", "يشكر", "تواصل", "bedankte sich", "sich bedankt"),
      v("gründen", "يؤسس", "عمل", "gründete", "gegründet"),
      v("loben", "يمدح / يثني على", "عمل", "lobte", "gelobt"),
      v("organisieren", "ينظم", "عمل", "organisierte", "organisiert"),
      v("verlieren", "يفقد / يخسر", "عمل", "verlor", "verloren"),
      v("werfen", "يرمي", "حياة", "warf", "geworfen"),
      w("die Firma", "الشركة", "عمل"),
      w("der Mitarbeiter", "الموظف", "عمل"),
      w("der Jugendliche", "الشاب/المراهق", "حياة"),
      w("der Müll", "القمامة", "حياة"),
      w("das Altpapier", "الورق المستعمل", "حياة"),
      w("der Umschlag", "المظروف", "تواصل"),
      w("das Geschenkpapier", "ورق الهدايا", "تسوق"),
      w("die Tasche", "الحقيبة", "تسوق"),
      w("der Rucksack", "حقيبة الظهر", "تسوق"),
      w("das Möbelstück", "قطعة أثاث", "منزل"),
      w("die Umfrage", "استطلاع الرأي", "تواصل"),
      w("die Meinung", "الرأي", "تواصل"),
      w("das Engagement", "الالتزام / المشاركة", "عمل"),
      w("der Umweltschutz", "حماية البيئة", "طبيعة"),
      w("der Erfolg", "النجاح", "عمل"),
      w("das Jubiläum", "اليوبيل / الذكرى السنوية", "مناسبات"),
      w("der Glückwunsch", "التهنئة", "مناسبات"),
      w("glücklich", "سعيد", "مشاعر"),
      w("traurig", "حزين", "مشاعر"),
      w("froh", "مسرور / مبتهج", "مشاعر"),
      w("wichtig", "مهم", "صفات"),
      w("vielseitig", "متعدد الجوانب", "صفات"),
      w("prima", "ممتاز", "صفات")
    ]
  },

  // ==========================================
  // Lektion 12: Wenn es warm ist, essen wir meist Salat
  // ==========================================
  {
    id: "lektion-12",
    level: "A2.1",
    title: "Wenn es warm ist, essen wir meist Salat",
    titleAr: "عندما يكون الجو دافئاً، نأكل عادةً سلطة (عادات الأكل)",
    topic: "طعام", 
    description: "في هذا الدرس نتعلم كيف نتحدث عن عادات الأكل والشرب، نقرأ إحصاءات عن استهلاك الطعام في ألمانيا، ونستخدم أداة الربط (wenn) للتعبير عن الشروط.",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=800&q=80",
    text: `
      <h4>Der Lebensmittel-Konsum in Deutschland</h4>
      <p><i>Wie sieht die Ernährung der Deutschen aus? Essen sie genügend Obst? Wie viel Alkohol trinken sie? Und wie viel Fleisch essen sie pro Tag?</i></p>
      <p>Das Bundesministerium hat dazu eine Umfrage unter Jugendlichen und Erwachsenen gemacht und einige interessante Ergebnisse herausgefunden:</p>
      <p>Am häufigsten essen die Deutschen <b>Brot und Getreideprodukte</b>.</p>
      <p>Männer essen doppelt so viel Fleisch und Wurstwaren wie Frauen – 103g pro Tag. Bei Frauen sind es dagegen nur 53g pro Tag. Die empfohlene Menge sind 300g bis 600g pro Woche.</p>
      <p>Die Deutschen essen kaum Fisch. Durchschnittlich essen Männer nur 29g Fisch pro Tag und Frauen 23g pro Tag. Am meisten Fisch essen die Hamburger, und ältere Menschen essen mehr Fisch als jüngere.</p>
      <p>Die Deutschen essen zu wenig Obst und Gemüse: 87% essen zu wenig Gemüse und 59% essen zu wenig Obst. Frauen essen durchschnittlich mehr Obst als Männer. Aber auch 54% der Frauen schaffen die empfohlene Menge (250g pro Tag) nicht. Am meisten Obst essen die Deutschen nicht im Sommer oder Herbst, sondern in den Wintermonaten von November bis Januar.</p>
      <p>Pro Tag soll man 1,5 Liter Nicht-Alkoholisches trinken. Das machen die meisten Deutschen auch. Positiv: Wasser macht davon etwa die Hälfte aus. Kaffee, schwarzer und grüner Tee stehen an Platz 2. Ansonsten trinken Frauen mehr Kräuter- und Früchtetees, Männer häufiger Limonade.</p>
      <p>Männer trinken mit rund 30g Alkohol am Tag fast 4-mal mehr als Frauen. Davon sind 80% Bier und nur 15% Wein. Frauen trinken zu 50% Bier und Wein. Spirituosen trinken vor allem jüngere Männer zwischen 19 und 24 Jahren.</p>
    `,
    grammarTitle: "Konditionalsätze mit wenn (الجمل الشرطية)",
    grammar: `
      <h4>💡 الفكرة ببساطة:</h4>
      <p>نستخدم أداة الربط <b>wenn</b> (إذا / عندما) للتعبير عن شرط. إذا حدث الشيء الأول (الشرط)، فسيحدث الشيء الثاني (النتيجة).</p>

      <h4>💡 1. عندما تبدأ الجملة بـ Wenn:</h4>
      <p>إذا بدأت الجملة بـ Wenn، فإن الفعل المُصرّف يذهب إلى <b>نهاية الجملة الأولى</b>. وفي الجملة الثانية (الرئيسية)، يأتي الفعل مباشرة بعد الفاصلة.</p>
      <div class="example-box">
        <p><b>Wenn</b> es warm <b>ist</b>, <b>essen</b> wir meist Salat. <br>(عندما يكون الجو دافئاً، نأكل عادةً سلطة).</p>
      </div>

      <h4>💡 2. عندما تأتي Wenn في المنتصف:</h4>
      <p>إذا بدأنا بالنتيجة أولاً، ثم أتت (wenn) في المنتصف، يرجع الفعل في نهاية الجملة إلى النهاية كالمعتاد.</p>
      <div class="example-box">
        <p>Wir <b>essen</b> meist Salat, <b>wenn</b> es warm <b>ist</b>. <br>(نحن نأكل عادةً سلطة عندما يكون الجو دافئاً).</p>
      </div>

      <h4>📊 مقارنة سريعة:</h4>
      <table>
        <tr><th>الشرط أولاً (Wenn...)</th><th>النتيجة أولاً</th></tr>
        <tr><td>Wenn es schnell gehen muss, gibt es Pizza.</td><td>Es gibt Pizza, wenn es schnell gehen muss.</td></tr>
      </table>
    `,
    exercises: [
      mc("___ es warm ist, essen wir Salat.", ["Weil", "Wenn", "Dass", "Deshalb"], 1, "نستخدم wenn للتعبير عن الشرط (عندما/إذا). الفعل (ist) في النهاية."),
      mc("Ich trinke Kaffee, ___ ich müde bin.", ["weil", "wenn", "dass", "deshalb"], 1, "نستخدم wenn هنا بمعنى 'عندما' (كلما شعرت بالنعاس)."),
      mc("___ ich Geburtstag habe, backe ich einen Kuchen.", ["Wenn", "Weil", "Dass", "Deshalb"], 0, "الجملة الشرطية تبدأ بـ Wenn، والفعل (habe) في النهاية."),
      mc("Es überrascht mich, ___ die Deutschen so viel Brot essen.", ["wenn", "weil", "dass", "deshalb"], 2, "بعد التعبير عن الدهشة (Es überrascht mich) نستخدم dass."),
      mc("Männer essen doppelt so ___ Fleisch wie Frauen.", ["viel", "viele", "mehr", "meiste"], 0, "التعبير 'doppelt so viel' يعني ضعف الكمية."),
      mc("Die Hälfte ___ 50 Prozent.", ["sind", "ist", "haben", "hat"], 1, "كلمة die Hälfte (النصف) تعامل معاملة المفرد المؤنث، لذا نستخدم ist."),
    ],
    newWords: [
      v("überraschen", "يفاجئ", "مشاعر", "überraschte", "überrascht"),
      v("vergleichen", "يقارن", "تواصل", "verglich", "verglichen"),
      v("empfehlen", "ينصح/يوصي", "تواصل", "empfahl", "empfohlen"),
      v("backen", "يخبز", "طعام", "backte", "gebacken"),
      v("kochen", "يطبخ", "طعام", "kochte", "gekocht"),
      v("bemerken", "يلاحظ", "مشاعر", "bemerkte", "bemerkt"),
      v("zunehmen", "يزيد (الوزن)", "صحة", "nahm zu", "zugenommen"),
      v("abnehmen", "ينقص (الوزن)", "صحة", "nahm ab", "abgenommen"),
      w("das Lebensmittel", "المواد الغذائية", "طعام"),
      w("die Ernährung", "التغذية", "طعام"),
      w("das Getreide", "الحبوب", "طعام"),
      w("das Brot", "الخبز", "طعام"),
      w("das Fleisch", "اللحم", "طعام"),
      w("die Wurst", "النقانق", "طعام"),
      w("der Fisch", "السمك", "طعام"),
      w("das Obst", "الفاكهة", "طعام"),
      w("das Gemüse", "الخضروات", "طعام"),
      w("der Salat", "السلطة", "طعام"),
      w("das Wasser", "الماء", "طعام"),
      w("der Kaffee", "القهوة", "طعام"),
      w("der Tee", "الشاي", "طعام"),
      w("der Alkohol", "الكحول", "طعام"),
      w("das Bier", "البيرة", "طعام"),
      w("der Wein", "النبيذ", "طعام"),
      w("die Umfrage", "استطلاع الرأي", "تواصل"),
      w("das Ergebnis", "النتيجة", "دراسة"),
      w("die Menge", "الكمية", "طعام"),
      w("die Hälfte", "النصف", "طعام"),
      w("das Prozent", "بالمئة", "دراسة"),
      w("der Tag", "اليوم", "وقت"),
      w("die Woche", "الأسبوع", "وقت"),
      w("der Monat", "الشهر", "وقت"),
      w("warm", "دافئ", "طقس"),
      w("kalt", "بارد", "طقس"),
      w("gesund", "صحي", "صحة"),
      w("lecker", "لذيذ", "صفات"),
      w("empfohlen", "موصى به", "صفات")
    ]
  },

  // ==========================================
  // Lektion 13 (A2.2): Meine erste "Deutschlehrerin"
  // ==========================================
  {
    id: "lektion-13",
    level: "A2.2",
    title: "Meine erste \"Deutschlehrerin\"",
    titleAr: "أول معلمة لغة ألمانية لي",
    topic: "لغة", 
    description: "في هذا الدرس نتعلم كيف نتحدث عن تجارب تعلم اللغات، ونستخدم أداة الربط (als) للتعبير عن حدث واحد في الماضي.",
    image: "https://images.unsplash.com/photo-1543165365-07232e5b2c62?auto=format&fit=crop&w=800&q=80",
    text: `
      <h4>Pauls Geschichte</h4>
      <p>Paul ist Amerikaner. Er wollte schon immer in Berlin studieren. <b>Als</b> er in den USA war, arbeitete er in einer Bar. Dort traf er Marie. Er dachte, sie ist Deutsche, weil sie so gut Deutsch sprach. Aber sie war auch Amerikanerin. Sie hat ihm geholfen, Deutsch zu lernen. Sein erstes deutsches Wort war "Bratwurst", weil er es auf einem Schild in Berlin gesehen hat. <b>Als</b> er nach Berlin zog, sprach er schon ein bisschen Deutsch. Marie war seine erste "Deutschlehrerin".</p>
    `,
    grammarTitle: "Temporalsätze mit „als“ und „wenn“ (الجمل الزمنية)",
    grammar: `
      <h4>💡 الفكرة ببساطة:</h4>
      <p>عندما نريد التحدث عن حدث في الماضي، نستخدم <code>als</code> أو <code>wenn</code>. الفرق بينهما يعتمد على <b>عدد مرات حدوث الحدث</b>.</p>
      
      <h4>🔹 متى نستخدم als ومتى نستخدم wenn؟</h4>
      <table>
        <tr><th>الأداة</th><th>الاستخدام</th><th>مثال</th></tr>
        <tr><td><b>als</b></td><td><b>حدث واحد فقط</b> وقع في الماضي.</td><td><b>Als</b> ich in Berlin war, habe ich viel Deutsch gesprochen. (عندما كنت في برلين، تحدثت الألمانية كثيراً).</td></tr>
        <tr><td><b>wenn</b></td><td>حدث <b>متكرر</b> في الماضي، أو حدث في <b>المضارع/المستقبل</b>.</td><td>Immer <b>wenn</b> ich in Berlin war, habe ich Brezeln gegessen. (كلما كنت في برلين، كنت آكل البريتزل).<br>Ich rufe dich an, <b>wenn</b> ich ankomme. (سأتصل بك عندما أصل - مستقبل).</td></tr>
      </table>

      <h4>🔹 1. ترتيب الكلمات مع als / wenn:</h4>
      <p>عندما تبدأ الجملة بـ <code>als</code> أو <code>wenn</code>، يذهب <b>الفعل المُصرّف إلى نهاية الجملة الثانوية</b>، ثم يأتي الفعل الرئيسي مباشرة بعد الفاصلة.</p>
      <ul>
        <li><b>Als</b> ich in Wien <b>war</b>, <b>habe</b> ich viel Deutsch gesprochen.</li>
        <li><b>Wenn</b> ich Zeit <b>habe</b>, <b>lese</b> ich ein Buch.</li>
      </ul>

      <h4>🔹 2. إذا جاءت als / wenn في المنتصف:</h4>
      <p>يأتي الفعل المُصرّف في نهاية الجملة الثانوية كالمعتاد.</p>
      <ul>
        <li>Ich habe viel Deutsch gesprochen, <b>als</b> ich in Wien <b>war</b>.</li>
      </ul>
      <div class="grammar-tip">💡 تذكر: <b>als</b> = حدث واحد في الماضي. <b>wenn</b> = حدث متكرر أو في المستقبل.</div>
    `,
    exercises: [
      mc("___ ich in Berlin war, habe ich viel Deutsch gesprochen.", ["Als", "Wenn", "Wann", "Ob"], 0, "حدث واحد في الماضي (عندما كنت في برلين) -> نستخدم als."),
      mc("Immer ___ ich in den Ferien war, habe ich Deutsch gelernt.", ["wenn", "als", "wann", "dass"], 0, "حدث متكرر في الماضي (كلما كنت في العطلة) -> نستخدم wenn."),
      mc("___ ich klein war, habe ich in New York gelebt.", ["Als", "Wenn", "Wann", "Weil"], 0, "مرحلة واحدة في الماضي (عندما كنت صغيراً) -> نستخدم als."),
      mc("Ich rufe dich an, ___ ich in Deutschland ankomme.", ["wenn", "als", "wann", "ob"], 0, "حدث في المستقبل (عندما أصل) -> نستخدم wenn."),
      mc("Was war Pauls erstes deutsches Wort?", ["Bratwurst", "Brezel", "Berlin", "Buch"], 0, "حسب النص، أول كلمة ألمانية تعلمها بول كانت Bratwurst."),
      mc("Wo hat Paul Marie getroffen?", ["In den USA", "In Berlin", "In Wien", "In der Schweiz"], 0, "حسب النص، التقيا في البار في الولايات المتحدة الأمريكية.")
    ],
    newWords: [
      v("auswandern", "يهاجر (إلى الخارج)", "سفر", "wanderte aus", "ausgewandert", "trennbar"),
      v("lernen", "يتعلم", "دراسة", "lernte", "gelernt"),
      v("üben", "يتدرب / يمارس", "دراسة", "übte", "geübt"),
      v("vergleichen", "يقارن", "تواصل", "verglich", "verglichen", "unregelmäßig"),
      v("merken", "يلاحظ / يتذكر", "حياة", "merkte", "gemerkt"),
      v("klingen", "يبدو (صوته)", "تواصل", "klang", "geklungen", "unregelmäßig"),
      v("verstehen", "يفهم", "تواصل", "verstand", "verstanden", "unregelmäßig"),
      v("verbessern", "يحسن", "دراسة", "verbesserte", "verbessert"),
      
      w("der Ausländer", "الأجنبي", "حياة"),
      w("die Muttersprache", "اللغة الأم", "لغة"),
      w("der Sprachkurs", "دورة اللغة", "دراسة"),
      w("die Aussprache", "النطق", "لغة"),
      w("das Wort", "الكلمة", "لغة"),
      w("der Satz", "الجملة", "لغة"),
      w("die Erfahrung", "الخبرة", "حياة"),
      w("der Tipp", "النصيحة", "تواصل"),
      w("die Grammatik", "القواعد", "لغة"),
      w("das Erlebnis", "التجربة / الحدث", "حياة"),
      w("das Ausland", "الخارج", "سفر"),
      w("der Akzent", "اللكنة", "لغة"),
      w("die Sprache", "اللغة", "لغة"),
      
      w("melodisch", "رنان / عذب", "صفات"),
      w("weich", "ناعم / رقيق", "صفات"),
      w("hart", "قاسي / صلب", "صفات"),
      w("schnell", "سريع", "صفات"),
      w("langsam", "بطيء", "صفات"),
      w("freundlich", "ودود", "صفات"),
      w("wichtig", "مهم", "صفات")
    ]
  },

  // ==========================================
  // Lektion 14 (A2.2): Weihnachten im Schuhkarton
  // ==========================================
  {
    id: "lektion-14",
    level: "A2.2",
    title: "Weihnachten im Schuhkarton",
    titleAr: "عيد الميلاد في صندوق الأحذية",
    topic: "مجتمع", 
    description: "في هذا الدرس نتعلم كيف نتحدث عن الهدايا والأعمال التطوعية، ونستخدم صيغة المبني للمجهول (Passiv) مع الأفعال المساعدة.",
    image: "https://images.unsplash.com/photo-1512474936994-380d959e3ec8?auto=format&fit=crop&w=800&q=80",
    text: `
      <h4>Es werden fleißig Päckchen gepackt</h4>
      <p>Weihnachten im Schuhkarton – eine schöne Idee! Was schenken wir unseren Liebsten zu Weihnachten? Viele Kinder in Deutschland bekommen zu Weihnachten viele Geschenke. Aber es gibt auch Kinder, denen es nicht so gut geht. Für sie ist das Projekt "Weihnachten im Schuhkarton" gedacht. Dabei werden Schuhkartons mit Geschenken gefüllt.</p>
      <p>Die Kartons <b>müssen</b> mit verschiedenen Dingen <b>gepackt werden</b>. Zum Beispiel: Süßigkeiten, Spielzeug, Schulsachen, Zahnbürsten oder warme Kleidung. Das kann jedes Kind gut <b>gebrauchen</b>. Die Geschenke <b>sollen</b> dann an arme Kinder in Osteuropa verteilt <b>werden</b>. Die Kinder <b>werden</b> sehr glücklich <b>sein</b>, wenn sie die Päckchen öffnen. Es ist eine tolle Aktion, bei der viele Menschen helfen.</p>
    `,
    grammarTitle: "Passiv (Präsens, Präteritum, mit Modalverben) (المبني للمجهول)",
    grammar: `
      <h4>💡 الفكرة ببساطة:</h4>
      <p>في المبني للمجهول (Passiv)، نركز على <b>الحدث نفسه</b> (ماذا يحدث؟) بدلاً من التركيز على الشخص الذي قام به (من فعل ذلك؟).</p>
      
      <h4>💡 1. المبني للمجهول في المضارع (Passiv Präsens):</h4>
      <p>يتكون من: <code>werden (مُصرّف) + Partizip II (في نهاية الجملة)</code>.</p>
      <ul>
        <li>Aktiv: Der Mann wirft den Müll weg. (الرجل يرمي القمامة).</li>
        <li>Passiv: Der Müll <b>wird</b> weg<b>geworfen</b>. (القمامة تُرمى).</li>
      </ul>

      <h4>💡 2. المبني للمجهول في الماضي (Passiv Präteritum):</h4>
      <p>يتكون من: <code>wurde / wurden + Partizip II</code>.</p>
      <ul>
        <li>Aktiv: Man baute das Haus 1990. (بُني المنزل عام 1990).</li>
        <li>Passiv: Das Haus <b>wurde</b> 1990 <b>gebaut</b>. (المنزل بُني عام 1990).</li>
      </ul>

      <h4>💡 3. المبني للمجهول مع الأفعال المساعدة (Passiv mit Modalverben):</h4>
      <p>يتكون من: <code>Modalverb + Partizip II + werden</code> (كلمة werden تبقى في النهاية).</p>
      <ul>
        <li>Aktiv: Man muss die Kartons packen.</li>
        <li>Passiv: Die Kartons <b>müssen</b> gepackt <b>werden</b>. (يجب تغليف الكراتين).</li>
      </ul>
      
      <div class="grammar-tip">💡 تحويل الفعل إلى Partizip II: الأفعال المنتظمة تأخذ <b>ge...t</b> (مثل: packen ➔ gepackt)، والأفعال غير المنتظمة تأخذ <b>ge...en</b> (مثل: schreiben ➔ geschrieben).</div>
    `,
    exercises: [
      mc("Die Schuhkartons ___ mit Geschenken gefüllt werden.", ["müssen", "muss", "müsst", "müssen werden"], 0, "Kartons جمع، لذا نستخدم müssen. (müssen ... gefüllt werden)."),
      mc("Das Spielzeug kann gut ___ werden.", ["gebraucht", "gebrauchen", "gebrachte", "gebracht"], 0, "الفعل gebrauchen في صيغة Partizip II يصبح gebraucht."),
      mc("Die Kleidung ___ an die Kinder verteilt werden.", ["soll", "sollen", "sollt", "sollte"], 0, "كلمة Kleidung مفرد مؤنث، لذا نستخدم soll."),
      mc("Welche Dinge kann man in den Karton packen?", ["Süßigkeiten und Spielzeug", "Nur Kleidung", "Nur Schuhe", "Nur Bücher"], 0, "حسب النص، يمكن وضع الحلويات والألعاب والملابس وغيرها."),
      mc("Wohin werden die Päckchen geschickt?", ["In arme Länder (z.B. Osteuropa)", "Nur nach Deutschland", "Nach Amerika", "Nach Asien"], 0, "حسب النص، يتم إرسالها للأطفال الفقراء في أوروبا الشرقية."),
      mc("Die Kinder ___ sehr glücklich sein.", ["werden", "wird", "werdet", "werdest"], 0, "كلمة Kinder جمع، والفعل werden في المضارع يصبح werden.")
    ],
    newWords: [
      v("packen", "يحزم / يغلف", "مجتمع", "packte", "gepackt"),
      v("einpacken", "يغلف (هدية)", "مجتمع", "packte ein", "eingepackt", "trennbar"),
      v("schenken", "يهدي", "مجتمع", "schenkte", "geschenkt"),
      v("gebrauchen", "يستخدم", "مجتمع", "gebrauchte", "gebraucht"),
      v("verteilen", "يوزع", "مجتمع", "verteilte", "verteilt"),
      v("besorgen", "يوفر / يحضر", "مجتمع", "besorgte", "besorgt"),
      v("sich freuen", "يفرح", "مشاعر", "freute sich", "sich gefreut", "reflexiv"),
      
      w("das Geschenk", "الهدية", "مجتمع"),
      w("der Schuhkarton", "صندوق الأحذية", "مجتمع"),
      w("die Organisation", "المؤسسة / التنظيم", "مجتمع"),
      w("der Empfänger", "المستلم", "مجتمع"),
      w("die Armut", "الفقر", "مجتمع"),
      w("die Freude", "الفرح / السعادة", "مشاعر"),
      w("der Stift", "القلم", "دراسة"),
      w("die Mütze", "القبعة (الصوفية)", "ملابس"),
      w("die Puppe", "الدمية", "حياة"),
      w("das Auto", "السيارة (لعبة)", "حياة"),
      w("die Kleidung", "الملابس", "ملابس"),
      w("die Süßigkeit", "الحلوى", "طعام"),
      w("das Spielzeug", "اللعبة", "حياة"),
      w("die Schulsache", "الأدوات المدرسية", "دراسة"),
      
      w("fleißig", "مجتهد / نشيط", "صفات"),
      w("arm", "فقير", "صفات"),
      w("reich", "غني", "صفات"),
      w("glücklich", "سعيد", "صفات"),
      w("zufrieden", "راضٍ", "صفات")
    ]
  },

  // ==========================================
  // Lektion 15 (A2.2): Gleich geht's los!
  // ==========================================
  {
    id: "lektion-15",
    level: "A2.2",
    title: "Gleich geht's los!",
    titleAr: "هيا نبدأ! (التلفزيون والأفلام)",
    topic: "إعلام", 
    description: "في هذا الدرس نتعلم مفردات التلفزيون والأفلام، وكيف نستخدم الأفعال التي تأخذ مفعولاً به في حالة الـ Dativ ومفعولاً آخر في حالة الـ Akkusativ.",
    image: "https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?auto=format&fit=crop&w=800&q=80",
    text: `
      <h4>Der Tatort</h4>
      <p>Der <b>Tatort</b> ist eine der erfolgreichsten Krimiserien im deutschen Fernsehen. Jeden Sonntag um 20:15 Uhr schauen Millionen von <b>Zuschauern</b> die neuen <b>Folgen</b>. In der aktuellen Folge geht es um einen mysteriösen <b>Mord</b>. Ein Kommissar muss den Fall aufklären. Er findet <b>Spuren</b> und befragt <b>Zeugen</b>. Er <b>zeigt</b> seinen Kollegen (Dativ) die Beweise (Akkusativ) und <b>erklärt</b> ihnen (Dativ) den Fall (Akkusativ). Die Zuschauer fiebern mit, um herauszufinden, wer der <b>Täter</b> ist. Der Tatort <b>bringt</b> den Menschen (Dativ) Spannung (Akkusativ) für den Sonntagabend.</p>
    `,
    grammarTitle: "Verben mit Dativ und Akkusativ (أفعال تأخذ مفعولين)",
    grammar: `
      <h4>💡 الفكرة ببساطة:</h4>
      <p>بعض الأفعال (مثل: يعطي، يهدي، يشرح، يُظهر، يعير) لا تكتفي بمفعول به واحد، بل تحتاج إلى <b>مفعولين</b>: شخص (Dativ) وشيء (Akkusativ).</p>
      
      <h4>💡 1. ترتيب المفعولين (Stellung der Objekte):</h4>
      <p>إذا كان المفعولان <b>اسمين</b>، فالشخص (Dativ) يأتي دائماً قبل الشيء (Akkusativ).</p>
      <div class="example-box">
        <p>Ich gebe <b>meinem Bruder</b> (Dativ) <b>ein Buch</b> (Akkusativ).</p>
        <p>Er zeigt <b>den Zuschauern</b> (Dativ) <b>die Fotos</b> (Akkusativ).</p>
      </div>

      <h4>💡 2. قاعدة الضمائر (Pronomen):</h4>
      <p>إذا كان أحد المفعولين <b>ضميراً</b> (مثل: es, ihn, mir, dir)، فإن <b>الضمير يأتي دائماً أولاً</b>.</p>
      <ul>
        <li>Ich gebe <b>es</b> (Akkusativ) <b>meinem Bruder</b> (Dativ). (أعطيه لأخي).</li>
        <li>Ich gebe <b>ihm</b> (Dativ) <b>das Buch</b> (Akkusativ). (أعطيه الكتاب).</li>
        <li>Ich gebe <b>es ihm</b>. (أعطيه له). (الضمير Akk أولاً ثم Dativ).</li>
      </ul>

      <h4>💡 3. جدول ضمائر الـ Dativ والـ Akkusativ:</h4>
      <table>
        <tr><th>Nominativ (الفاعل)</th><th>Dativ (الشخص)</th><th>Akkusativ (الشيء)</th></tr>
        <tr><td>ich</td><td><b>mir</b></td><td><b>mich</b></td></tr>
        <tr><td>du</td><td><b>dir</b></td><td><b>dich</b></td></tr>
        <tr><td>er / es</td><td><b>ihm</b></td><td><b>ihn / es</b></td></tr>
        <tr><td>sie (her)</td><td><b>ihr</b></td><td><b>sie</b></td></tr>
        <tr><td>wir</td><td><b>uns</b></td><td><b>uns</b></td></tr>
        <tr><td>ihr</td><td><b>euch</b></td><td><b>euch</b></td></tr>
        <tr><td>sie / Sie</td><td><b>ihnen / Ihnen</b></td><td><b>sie / Sie</b></td></tr>
      </table>
      
      <div class="grammar-tip">💡 أشهر الأفعال في هذا الدرس: geben (يعطي), schenken (يهدي), zeigen (يُظهر), erklären (يشرح), leihen (يعير).</div>
    `,
    exercises: [
      mc("Ich schenke ___ (mein Bruder) ein Buch.", ["meinen Bruder", "meinem Bruder", "mein Bruder", "meines Bruders"], 1, "الفعل schenken يأخذ Dativ للشخص. mein Bruder (مذكر) في حالة Dativ يصبح meinem Bruder."),
      mc("Kannst du ___ (ich) bitte helfen?", ["mich", "mir", "mein", "meiner"], 1, "الفعل helfen يأخذ Dativ دائماً. ich في حالة Dativ تصبح mir."),
      mc("Der Lehrer erklärt ___ (die Schüler) die Regel.", ["die Schüler", "der Schüler", "den Schülern", "dem Schüler"], 2, "die Schüler جمع، وفي حالة Dativ نضيف -n لتصبح den Schülern."),
      mc("Ich leihe ___ (du) mein Fahrrad.", ["dich", "dir", "dein", "deine"], 1, "الفعل leihen يأخذ Dativ للشخص. du في حالة Dativ تصبح dir."),
      mc("Was ist der Tatort?", ["Ein Krimi", "Ein Liebesfilm", "Eine Dokumentation", "Eine Komödie"], 0, "حسب النص والصور، Tatort هو مسلسل بوليسي (Krimiserie)."),
      mc("Wann schauen die Deutschen Tatort?", ["Am Montag", "Am Sonntagabend", "Am Samstagmorgen", "Jeden Tag"], 1, "حسب النص، يُعرض يوم الأحد الساعة 20:15."),
      mc("Der Kommissar zeigt ___ (die Zuschauer) die Spuren.", ["die Zuschauer", "den Zuschauern", "der Zuschauer", "dem Zuschauer"], 1, "كلمة Zuschauer جمع، وفي حالة Dativ تصبح den Zuschauern.")
    ],
    newWords: [
      v("zeigen", "يُظهر / يري", "إعلام", "zeigte", "gezeigt"),
      v("erklären", "يشرح", "إعلام", "erklärte", "erklärt"),
      v("leihen", "يعير / يستعير", "إعلام", "lieh", "geliehen", "unregelmäßig"),
      v("schenken", "يهدي", "مجتمع", "schenkte", "geschenkt"),
      v("bringen", "يحضر / يجلب", "إعلام", "brachte", "gebracht", "unregelmäßig"),
      v("ausstrahlen", "يبث (برنامج)", "إعلام", "strahlte aus", "ausgestrahlt", "trennbar"),
      v("aufklären", "يحل (لغز)", "إعلام", "klärte auf", "aufgeklärt", "trennbar"),
      v("befragen", "يستجوب", "إعلام", "befragte", "befragt"),
      
      w("der Tatort", "مسرح الجريمة (مسلسل)", "إعلام"),
      w("der Krimi", "الفيلم البوليسي / الجريمة", "إعلام"),
      w("der Zuschauer", "المشاهد", "إعلام"),
      w("die Folge", "الحلقة", "إعلام"),
      w("die Sendung", "البرنامج", "إعلام"),
      w("das Fernsehen", "التلفزيون", "إعلام"),
      w("der Mord", "جريمة القتل", "إعلام"),
      w("der Täter", "الجاني", "إعلام"),
      w("die Spur", "الأثر / الدليل", "إعلام"),
      w("der Zeuge", "الشاهد", "إعلام"),
      w("der Kommissar", "المحقق", "إعلام"),
      w("die Spannung", "التشويق", "إعلام"),
      w("der Beweis", "الدليل", "إعلام"),
      w("die Medien", "وسائل الإعلام", "إعلام"),
      
      w("spannend", "مشوق", "صفات"),
      w("erfolgreich", "ناجح", "صفات"),
      w("mysteriös", "غامض", "صفات"),
      w("aktuell", "حديث / حالي", "صفات")
    ]
  },

  // ==========================================
  // Lektion 16 (A2.2): Darf ich fragen, ob ...?
  // ==========================================
  {
    id: "lektion-16",
    level: "A2.2",
    title: "Darf ich fragen, ob ...?",
    titleAr: "هل يمكنني أن أسأل، ما إذا كان ...؟ (في الفندق)",
    topic: "سفر", 
    description: "في هذا الدرس نتعلم كيف نحجز غرفة في فندق، ونسأل عن المعلومات بأسئلة غير مباشرة مؤدبة، وكيف نصف الطريق باستخدام حروف الجر المكانية.",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
    text: `
      <h4>An der Rezeption</h4>
      <p><b>Gast:</b> Guten Tag! Ich würde gern wissen, <b>ob</b> Sie noch ein Zimmer frei haben.</p>
      <p><b>Rezeptionist:</b> Guten Tag. Darf ich fragen, <b>wie lange</b> Sie bei uns bleiben möchten?</p>
      <p><b>Gast:</b> Für zwei Nächte, bitte. Ich brauche ein Einzelzimmer mit Frühstück.</p>
      <p><b>Rezeptionist:</b> Wir haben noch ein Zimmer im ersten Stock. Hier ist Ihr Schlüssel. Ich wünsche Ihnen einen angenehmen Aufenthalt!</p>
      <p><b>Gast:</b> Vielen Dank! Können Sie mir noch sagen, <b>wo</b> die Sauna ist?</p>
      <p><b>Rezeptionist:</b> Natürlich. Gehen Sie hier <b>durch</b> die Glastür, dann <b>an der</b> Bar <b>vorbei</b>. Die Sauna liegt <b>gegenüber von</b> dem Schwimmbad.</p>
    `,
    grammarTitle: "Indirekte Fragen & Lokale Präpositionen (الأسئلة غير المباشرة وحروف الجر)",
    grammar: `
      <h4>💡 1. الأسئلة غير المباشرة (Indirekte Fragen):</h4>
      <p>نستخدم الأسئلة غير المباشرة عندما نريد أن نكون مؤدبين (مثلاً عند التحدث مع موظف الاستقبال في الفندق). الفعل المُصرّف يذهب إلى <b>نهاية الجملة</b>.</p>
      
      <h4>🔹 الفرق بين السؤال المباشر وغير المباشر:</h4>
      <table>
        <tr><th>نوع السؤال</th><th>مباشر (Direkt)</th><th>غير مباشر (Indirekt)</th></tr>
        <tr><td><b>سؤال نعم/لا</b><br>(نستخدم <code>ob</code> = هل)</td><td>Ist das Restaurant geöffnet?</td><td>Können Sie mir sagen, <b>ob</b> das Restaurant geöffnet <b>ist</b>?</td></tr>
        <tr><td><b>سؤال W</b><br>(نستخدم أداة الاستفهام)</td><td>Wann fährt der Zug ab?</td><td>Wissen Sie, <b>wann</b> der Zug <b>abfährt</b>?</td></tr>
      </table>

      <h4>💡 2. حروف الجر المكانية (Lokale Präpositionen):</h4>
      <p>تستخدم لوصف الأماكن والاتجاهات داخل الفندق أو المدينة:</p>
      <table>
        <tr><th>حرف الجر</th><th>المعنى</th><th>الحالة (Kasus)</th><th>مثال</th></tr>
        <tr><td><b>gegenüber von</b></td><td>مقابل</td><td><b>Dativ</b></td><td>Die Sauna ist <b>gegenüber von dem</b> (vom) Schwimmbad.</td></tr>
        <tr><td><b>an ... vorbei</b></td><td>ماراً بـ</td><td><b>Dativ</b></td><td>Gehen Sie <b>an der</b> Bar <b>vorbei</b>.</td></tr>
        <tr><td><b>durch</b></td><td>عبر / من خلال</td><td><b>Akkusativ</b></td><td>Gehen Sie <b>durch die</b> Glastür.</td></tr>
      </table>
      
      <div class="grammar-tip">💡 اختصارات مهمة: gegenüber von + dem = <b>vom</b>. / an + der = <b>an der</b>. / durch + die = <b>durch die</b>.</div>
    `,
    exercises: [
      mc("Können Sie mir sagen, ___ das Restaurant noch geöffnet ist?", ["ob", "dass", "wie", "wann"], 0, "السؤال الأصلي هو سؤال نعم/لا (Ist das Restaurant...) لذا نستخدم ob."),
      mc("Ich weiß nicht, ___ der Zug abfährt.", ["ob", "wann", "dass", "wie"], 1, "نسأل عن الوقت، لذا نستخدم wann."),
      mc("Die Sauna liegt ___ dem Schwimmbad. (مقابل)", ["gegenüber von", "durch", "an", "vorbei"], 0, "كلمة gegenüber von تعني (مقابل) وتأخذ Dativ."),
      mc("Gehen Sie ___ die Glastür. (عبر)", ["durch", "gegenüber", "vorbei", "an"], 0, "كلمة durch تعني (عبر/من خلال) وتأخذ Akkusativ (die Glastür)."),
      mc("Gehen Sie ___ der Bar ___. (ماراً بـ)", ["an ... vorbei", "durch ... vorbei", "gegenüber ... vorbei", "an ... durch"], 0, "التعبير an ... vorbei يعني (ماراً بـ) ويأخذ Dativ (der Bar)."),
      mc("Wo ist die Rezeption?", ["Im Erdgeschoss", "Im ersten Stock", "Im Keller", "Draußen"], 0, "حسب النص، الغرفة في الطابق الأول (ersten Stock) والريسبشن عادة في الطابق الأرضي.")
    ],
    newWords: [
      v("buchen", "يحجز", "سفر", "buchte", "gebucht"),
      v("beschreiben", "يصف", "سفر", "beschrieb", "beschrieben", "unregelmäßig"),
      v("verlassen", "يغادر / يترك", "سفر", "verließ", "verlassen", "unregelmäßig"),
      v("besichtigen", "يزور (معالم)", "سفر", "besichtigte", "besichtigt"),
      v("sich erkundigen", "يستفسر", "تواصل", "erkundigte sich", "erkundigt", "reflexiv"),
      v("übrig sein", "يكون متبقياً", "حياة", "war übrig", "übrig gewesen", "unregelmäßig"),
      v("hoffen", "يأمل", "مشاعر", "hoffte", "gehofft"),
      
      w("das Zimmer", "الغرفة", "سفر"),
      w("die Rezeption", "مكتب الاستقبال", "سفر"),
      w("der Gast", "الضيف", "سفر"),
      w("der Schlüssel", "المفتاح", "سفر"),
      w("die Glastür", "الباب الزجاجي", "منزل"),
      w("der Frühstücksraum", "غرفة الإفطار", "سفر"),
      w("das Schwimmbad", "حمام السباحة", "رياضة"),
      w("die Sauna", "الساونا", "رياضة"),
      w("der Aufzug", "المصعد", "منزل"),
      w("die Treppe", "الدرج", "منزل"),
      w("der Gang", "الممر", "منزل"),
      w("die Öffnungszeiten", "ساعات العمل", "عمل"),
      
      w("gegenüber", "مقابل", "حروف جر"),
      w("vorbei", "ماراً بـ", "حروف جر"),
      w("durch", "عبر / من خلال", "حروف جر"),
      w("geradeaus", "مستقيم", "ظروف"),
      w("links", "يساراً", "ظروف"),
      w("rechts", "يميناً", "ظروف")
    ]
  }
];

/* ========== الدوال المساعدة ========== */
function getWordData(word) {
  if (typeof word === 'object' && word !== null) {
    return {
      kind: word.kind || word.type || 'other', 
      plural: word.plural || '',
      präteritum: word.präteritum || '',
      perfekt: word.perfekt || ''
    };
  }
  if (typeof word !== 'string') return { kind: 'other' };
  
  const w = word.trim();
  const lower = w.toLowerCase();
  
  if (typeof VERBS !== 'undefined') {
    const verb = VERBS.find(v => v.de && v.de.toLowerCase() === lower);
    if (verb) return { kind: 'verb', präteritum: verb.präteritum || '', perfekt: verb.perfekt || '' };
  }
  if (typeof NOUNS !== 'undefined') {
    const noun = NOUNS.find(n => n.de && n.de.toLowerCase() === lower);
    if (noun) return { kind: 'noun', plural: noun.plural || '' };
  }
  if (typeof ADJECTIVES !== 'undefined') {
    const adj = ADJECTIVES.find(a => a.de && a.de.toLowerCase() === lower);
    if (adj) return { kind: 'adj' };
  }
  if (/^(der|die|das)\s/i.test(w)) {
    return { kind: 'noun', plural: '' };
  }
  return { kind: 'other' };
}

function renderLessonSubTabs() {
  const container = document.getElementById('lessonSubTabs');
  if (!container) return;
  const tabs = LESSON_LEVELS.map(lv => {
    const cls = 'lesson-subtab' + (lv.id === currentLessonLevel ? ' active' : '') + (lv.available ? '' : ' disabled');
    const onclick = lv.available ? `onclick="switchLessonLevel('${lv.id}')"` : `onclick="showComingSoon('${lv.label}')"`;
    return `<button class="${cls}" ${onclick}>${lv.label}</button>`;
  }).join('');
  container.innerHTML = tabs;
}

function switchLessonLevel(level) {
  currentLessonLevel = level;
  renderLessonSubTabs();
  renderLessonsTab();
}

function showComingSoon(label) {
  alert(label + ' — قيد الإعداد');
}

function initLessonsTab() {
  renderLessonSubTabs();
  renderLessonsTab();
}

function renderLessonsTab() {
  const container = document.getElementById('lessonsContent');
  if (!container) return;
  const lang = (typeof contentLanguage !== 'undefined') ? contentLanguage : 'de';
  if (lang !== 'de') {
    container.innerHTML = `<div style="text-align:center;padding:60px 20px;"><div style="font-size:60px;margin-bottom:20px;">📚</div><h2 style="color:var(--primary-dark);font-size:24px;margin-bottom:15px;">الدروس متاحة بالألمانية فقط</h2><p style="color:var(--text-muted);font-size:16px;margin-bottom:25px;">دروس Menschen A2.1 مصممة لتعلم الألمانية — بدّل لغة المحتوى للمتابعة.</p><button onclick="toggleContentLanguage()" style="background:var(--primary);color:#fff;border:none;padding:14px 32px;border-radius:25px;font-size:16px;font-weight:700;cursor:pointer;font-family:inherit;">🇩🇪 التبديل إلى الألمانية</button></div>`;
    return;
  }
  const filtered = LESSONS.filter(l => l.level === currentLessonLevel);
  if (!filtered.length) {
    container.innerHTML = '<p style="text-align:center;color:var(--text-muted);padding:40px;">📚 لا توجد دروس في هذا المستوى بعد.</p>';
    return;
  }
  const cards = filtered.map(l => `
    <div class="lesson-card" onclick="openLesson('${l.id}')">
      <div class="lesson-img-wrap">
        ${l.image ? `<img src="${l.image}" alt="${l.title}" loading="lazy" onerror="this.style.display='none';this.parentElement.innerHTML='<span style=\\'font-size:60px;\\'>${l.emoji}</span>';" />` : `<span style="font-size:60px;">${l.emoji}</span>`}
      </div>
      <div class="lesson-body">
        <div class="lesson-level">${l.level}</div>
        <h3 class="lesson-title">${l.emoji} ${l.title}</h3>
        <p class="lesson-title-ar">${l.titleAr}</p>
        <span class="lesson-topic">${l.topic}</span>
        <span class="lesson-words-count">${(l.words ? l.words.length : 0) + (l.newWords ? l.newWords.length : 0)} كلمة</span>
      </div>
    </div>
  `).join('');
  container.innerHTML = `<div class="lessons-grid">${cards}</div>`;
}

function openLesson(id) {
  // إغلاق القائمة الجانبية فوراً عند فتح الدرس (للهاتف)
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');
  if (sidebar) sidebar.classList.remove('open');
  if (overlay) overlay.classList.remove('active');

  const lesson = LESSONS.find(l => l.id === id);
  if (!lesson) return;
  currentLessonId = id;
  history.pushState({ lessonId: id }, "", "#lesson-" + id);

  const allWords = [...(lesson.newWords || [])];
  
  const wordCards = allWords.map(w => {
    if (!w) return '';
    const wordText  = typeof w === 'string' ? w : (w.de || '');
    const translation = typeof w === 'string' ? '' : (w.ar || '');
    const plural    = typeof w === 'object' ? (w.plural || '') : '';
    const prät      = typeof w === 'object' ? (w.präteritum || '') : '';
    const perf      = typeof w === 'object' ? (w.perfekt || '') : '';
    const type      = typeof w === 'object' ? (w.type || '') : '';
    const clean     = wordText.replace(/^(der|die|das)\s+/, '');
    const safe      = wordText.replace(/'/g, "\\'");
    const cleanSafe = clean.replace(/'/g, "\\'");

    let extra = '';
    if (plural) extra = `الجمع: ${plural}`;
    else if (prät) extra = `الماضي: ${prät} • التام: ${perf}`;

    return `
      <div class="vocab-card" dir="ltr" onclick="openWordDetails('${safe}')">
        <div class="vocab-card-head">
          <span class="vocab-card-de">${wordText}</span>
          <button class="audio-btn" style="position:static;width:30px;height:30px;font-size:14px;" 
                  onclick="event.stopPropagation(); speak('${cleanSafe}')">🔊</button>
        </div>
        <div dir="rtl">
          ${translation ? `<div class="vocab-card-ar">${translation}</div>` : ''}
          ${extra ? `<div class="vocab-card-extra">${extra}</div>` : ''}
          ${type ? `<span class="vocab-card-type">${type}</span>` : ''}
        </div>
      </div>`;
  }).join('');

  let lessonTextHTML = '';
  if (lesson.text || lesson.lesetext) {
    const rawText = lesson.text || lesson.lesetext;
    const clickable = (typeof makeWordsClickable === 'function')
      ? makeWordsClickable(rawText, lesson.newWords || [])
      : rawText;
    
    lessonTextHTML = `
      <div class="section-title" style="margin-top:30px;font-size:22px;">📖 قطعة الدرس (Lesetext)</div>
      <div class="lesson-text-box" dir="ltr" style="margin-top:15px;font-size:18px;line-height:2;text-align:left;padding:25px;background:var(--card-bg);border-radius:16px;border-right:6px solid var(--accent);word-break:break-word;overflow-wrap:anywhere;box-sizing:border-box;max-width:100%;">
        ${clickable}
      </div>`;
  }

  let grammarHTML = '';
  if (lesson.grammar) {
    const isObj = typeof lesson.grammar === 'object';
    const gTitle   = isObj ? (lesson.grammar.title || '') : (lesson.grammarTitle || 'قاعدة الدرس');
    const gTitleAr = isObj ? (lesson.grammar.titleAr || '') : (lesson.grammarTitleAr || '');
    const gContent = isObj ? (lesson.grammar.explanation || '') : String(lesson.grammar);
    grammarHTML = `
      <div class="section-title" style="margin-top:30px;font-size:22px;">📘 القاعدة: ${gTitle}</div>
      ${gTitleAr ? `<div class="rule-hint" style="font-size:16px;margin-bottom:20px;">${gTitleAr}</div>` : ''}
      <div class="grammar-content" style="display:block;padding:30px;background:var(--card-bg);border-radius:16px;border-right:6px solid var(--primary);">
        ${gContent}
      </div>`;
  }

  const exercisesHTML = (lesson.exercises && lesson.exercises.length) ? `
    <div class="section-title" style="margin-top:30px;font-size:22px;">📝 التمارين (${lesson.exercises.length})</div>
    <div style="display:flex;flex-direction:column;gap:15px;margin-top:15px;">
      ${lesson.exercises.map((ex, i) => {
        const qText = ex.question || ex.q || '';
        const opts = ex.options || [];
        const correctIdx = ex.correct !== undefined ? ex.correct : ex.answer;
        
        return `
        <div class="lesson-exercise-box" style="background:var(--card-bg);padding:20px;border-radius:12px;border:1px solid var(--border-color);">
          <p style="font-weight:700;margin-bottom:10px;font-size:16px;">${i+1}. ${qText}</p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            ${opts.map((opt, oi) => `
              <button class="filter-btn" dir="ltr" onclick="checkLessonExercise(this, ${oi}, ${correctIdx})" style="margin:0;">${opt}</button>
            `).join('')}
          </div>
          ${ex.explanation ? `<div class="lesson-feedback" style="display:none; margin-top:15px; padding:12px; background:#fffbeb; border-right:4px solid #f59e0b; border-radius:8px; font-size:14px; color:#92400e; font-weight:600;">💡 ${ex.explanation}</div>` : ''}
        </div>
        `;
      }).join('')}
    </div>
  ` : '';

  const container = document.getElementById('singleLessonContent');
  if (container) {
    container.innerHTML = `
      <button class="filter-btn" onclick="closeSingleLesson()" style="margin-bottom:20px;">← العودة للدروس</button>
      <h2 style="color:var(--primary-dark);margin-bottom:5px;">${lesson.title}</h2>
      <h3 style="color:var(--text-muted);margin-bottom:15px;">${lesson.titleAr || ''}</h3>
      ${lesson.image ? `<div style="text-align:center;margin-bottom:20px;"><img src="${lesson.image}" alt="${lesson.title}" style="width:100%;max-width:400px;border-radius:16px;box-shadow:0 4px 12px rgba(0,0,0,0.1);object-fit:cover;"></div>` : ''}
      ${(lesson.description || lesson.desc) ? `
        <div class="example-box" style="margin-bottom:25px;border-right:5px solid var(--primary);background:var(--card-bg);">
          <strong>💡 نبذة عن الدرس:</strong><br>
          <span style="font-size:16px;line-height:1.8;">${lesson.description || lesson.desc}</span>
        </div>` : ''}
      
      ${lessonTextHTML}
      
      ${allWords.length ? `
        <div class="section-title" style="font-size:22px;">📖 المفردات (${allWords.length})</div>
        <div class="vocab-grid">${wordCards}</div>
      ` : ''}
      
      ${grammarHTML}
      ${exercisesHTML}
    `;
    container.classList.remove('hidden');
    document.getElementById('lessonsContent').classList.add('hidden');
    document.getElementById('lessonSubTabs').classList.add('hidden');
  }
}

function checkLessonExercise(btn, selected, correct) {
  const parent = btn.closest('.lesson-exercise-box');
  if (!parent || parent.dataset.answered === 'true') return;
  parent.dataset.answered = 'true';

  const buttons = parent.querySelectorAll('button');
  
  buttons.forEach(b => {
    b.disabled = true;
    b.style.cursor = 'not-allowed';
  });

  if (Number(selected) === Number(correct)) {
    btn.style.background = '#10b981';
    btn.style.color = '#fff';
    btn.style.borderColor = '#10b981';
  } else {
    btn.style.background = '#ef4444';
    btn.style.color = '#fff';
    btn.style.borderColor = '#ef4444';
    
    if (buttons[correct]) {
      buttons[correct].style.background = '#10b981';
      buttons[correct].style.color = '#fff';
      buttons[correct].style.borderColor = '#10b981';
    }
  }
  
  const feedback = parent.querySelector('.lesson-feedback');
  if (feedback) {
    feedback.style.display = 'block';
  }
}

function closeSingleLesson() {
  document.getElementById('singleLessonContent').classList.add('hidden');
  document.getElementById('lessonsContent').classList.remove('hidden');
  document.getElementById('lessonSubTabs').classList.remove('hidden');
  
  history.pushState({}, "", window.location.pathname + window.location.search);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function makeWordsClickable(htmlText, wordList) {
  if (!htmlText || !wordList || !wordList.length) return htmlText;

  const words = wordList
    .map(w => {
      if (typeof w === 'string') return w.replace(/\s*\(.*\)\s*$/, '').trim();
      if (w && w.de) return String(w.de).replace(/\s*\(.*\)\s*$/, '').trim();
      return '';
    })
    .filter(w => w && w.length >= 3)
    .sort((a, b) => b.length - a.length);

  if (!words.length) return htmlText;

  const escaped = words.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const pattern = new RegExp(
    '(?<![\\wÄÖÜäöüß])(' + escaped.join('|') + ')(?![\\wÄÖÜäöüß])',
    'gi'
  );

  const parts = String(htmlText).split(/(<[^>]+>)/g);
  return parts.map(part => {
    if (!part || part.startsWith('<')) return part;
    return part.replace(pattern, (match) => {
      const safe = match.replace(/'/g, "\\'");
      return `<span class="lesson-word" onclick="event.stopPropagation(); openWordDetails('${safe}')" title="اضغط لعرض التصريفات">${match}</span>`;
    });
  }).join('');
}
