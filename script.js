var lang = "en";
var currentUser = null;
var correctAns = 0;
var selectedIndex = -1;
var currentQIndex = 0;
var answeredCurrent = false;

// قاعدة البيانات الأولية للحرف بمعلومات تفصيلية + 3 أسئلة ذكية لكل حرفة
var defaultCrafts = [
  {
    icon: "🧵",
    nameEn: "Khayamiya",
    nameAr: "الخيامية",
    shortEn: "Handmade colorful fabric art from Historic Cairo.",
    shortAr: "فن تطريز الأقمشة الملونة يدويًا في القاهرة التاريخية.",
    descEn: `Khayamiya is an authentic Egyptian textile art whose name comes from the Arabic word "Khayyam" (tents). It involves sewing colorful geometric and floral patterns onto heavy cotton fabric by hand to make ceremonial pavilions and decorative wall hangings. While its roots trace back to Ancient Egypt, it flourished during the Islamic and Mamluk eras.

Historically, Khayamiya was closely linked to crafting the Kiswah (the sacred cover of the Holy Kaaba), embroidered with gold and silver threads in Cairo's Dar al-Kiswah and sent to Hijaz in a grand procession called "Al-Mahmal" until the 1960s. Today, this heritage craft thrives in Street of the Tentmakers (Sharia Al-Khayamiya) near Bab Zuweila in Historic Cairo.`,
    descAr: `الخيامية هي فن مصري أصيل والمصطلح مشتق من كلمة "خيام"، وهو صناعة الأقمشة الملونة التي تُستخدم في عمل السرادقات والمعلقات الفنية. يمتد تاريخ هذه المهنة إلى العصر الفرعوني، لكنها ازدهرت بشكل كبير في العصر الإسلامي ولا سيما العصر المملوكي.

ارتبطت الخيامية قديماً بصناعة كسوة الكعبة المشرفة المزينة بخيوط الذهب والفضة، حيث أنشأت مصر "إدارة الكسوة" في منطقة تحت الربع بباب الخلق بالقاهرة، وكانت الكسوة تُرسل إلى الحجاز في موسم الحج في موكب مهيب يُعرف باسم "المحمل" على الجمال حتى ستينيات القرن العشرين. وتتركز هذه الحرفة حالياً في شارع الخيامية بالقرب من باب زويلة بآخر شارع الغورية في القاهرة.`,
    toolsEn: "Heavy cotton canvas, colored fabric scraps, needles, cotton/silk threads, sharp scissors, chalk for patterns.",
    toolsAr: "قماش قطن سميك (تيل)، قصاصات أقمشة ملونة، إبر، خيوط قطنية وحريرية، مقص، وطباشير لرسم الزخارف.",
    img: "khayamiya.jpg",
    questions: [
      {
        qEn: "Why do Khayamiya artisans use heavy cotton canvas (Teel) as the base fabric instead of thin silk?",
        qAr: "لماذا يختار حرفي الخيامية قماش القطن السميك (التيل) كخلفية أساسية بدلاً من الحرير الخفيف؟",
        optsEn: ["To hold the weight of hand-stitched layers & resist tearing", "Because cotton is cheaper than paper", "So it dissolves in water"],
        optsAr: ["ليتحمل وزن طبقات التطريز اليدوي الكثيفة ولا يتمزق", "لأن القطن أرخص من الورق", "لكي يذوب في الماء بسهولة"],
        ans: 0
      },
      {
        qEn: "If a tourist in Historic Cairo wants to watch Khayamiya artisans working live, which landmark should they visit?",
        qAr: "إذا أراد سائح في القاهرة التاريخية مشاهدة حرفيي الخيامية أثناء عملهم، أي معلم أثري يجب أن يتجه إليه؟",
        optsEn: ["Qaitbay Citadel in Alexandria", "Bab Zuweila at the end of Al-Ghouriya Street", "Philae Temple in Aswan"],
        optsAr: ["قلعة قايتباي بالإسكندرية", "باب زويلة بآخر شارع الغورية", "معبد فيلة بأسوان"],
        ans: 1
      },
      {
        qEn: "How did Khayamiya connect Egypt's local artisans to an annual historic journey to Hijaz until the 1960s?",
        qAr: "كيف ارتبطت حرفة الخيامية برحلة تاريخية سنوية من مصر إلى الحجاز حتى ستينيات القرن العشرين؟",
        optsEn: ["Making sails for Nile boats", "Embroidering the Holy Kaaba's Kiswah carried in Al-Mahmal", "Weaving carpets for palaces"],
        optsAr: ["صناعة أشرعة المراكب النيلية", "زخرفة كسوة الكعبة المشرفة المحمولة في موكب المحمل", "نسج سجاد القصور الملكية"],
        ans: 1
      }
    ]
  },
  {
    icon: "🏺",
    nameEn: "Pottery",
    nameAr: "الفخار",
    shortEn: "Shaping Nile clay into functional and artistic vessels.",
    shortAr: "تشكيل طمي النيل لصناعة الأواني والتحف الفنية.",
    descEn: `Pottery is one of the oldest and most iconic crafts in Egyptian civilization, dating back over 7,000 years to pre-dynastic times. Ancient Egyptians relied on rich Nile silt to create everyday water jars (Zir and Qulla), cooking pots, and ceremonial vessels.

Artisans knead the clay with water, shape it on a spinning potter's wheel (Al-Dulab), leave it to dry in the sun, and bake it in high-temperature kilns. Today, Old Cairo (Al-Fustat) and Tunis Village in Fayoum are world-famous centers for traditional and glazed Egyptian pottery.`,
    descAr: `يُعد الفخار من أقدم وأعرق الحرف اليدوية في الحضارة المصرية، حيث يمتد تاريخه لأكثر من 7000 عام منذ عصر ما قبل الأسرات. اعتمد المصريون القدماء على طمي نهر النيل الغني لصناعة أواني حفظ المياه مثل "الزير" و"القلة" وأواني الطهي والتحف.

يقوم الحرفي بعجن الطمي بالماء وتشكيله بمهارة على عجلة دوارة تُعرف بـ "الدولاب"، ثم يتركه ليجف في الشمس قبل إدخاله أفران الحرق (الفاخورة) ليكتسب صلابته. وتُعد منطقة الفسطاط بمصر القديمة وقرية تونس بالفيوم من أشهر مراكز صناعة الفخار والخزف في مصر والعالم.`,
    toolsEn: "Nile clay/silt, spinning potter's wheel, water, carving tools, traditional kiln.",
    toolsAr: "طمي النيل، عجلة الفخار الدوارة (الدولاب)، ماء، أدوات نقش، وفرن الحرق.",
    img: "Pottery.jpg",
    questions: [
      {
        qEn: "Why does drinking water stored in a traditional clay 'Qulla' or 'Zir' stay naturally cool in summer?",
        qAr: "لماذا تظل المياه المحفوظة داخل 'القُلة' أو 'الزير' الفخاري باردة بشكل طبيعي في الصيف؟",
        optsEn: ["Tiny pores allow slow evaporation that cools the water", "Clay contains natural ice crystals", "It is painted with silver"],
        optsAr: ["المسام الدقيقة للفخار تسمح بتبخر بطيء يبرّد الماء", "الطمي يحتوي على بلورات ثلج طبيعية", "لأنه مطلي بالفضة من الداخل"],
        ans: 0
      },
      {
        qEn: "What would happen if an artisan put freshly shaped wet clay directly into a hot kiln without sun-drying it first?",
        qAr: "ماذا سيحدث إذا وضع الحرفي إناءً طينياً رطباً في الفرن الساخن مباشرة دون تجفيفه في الشمس أولاً؟",
        optsEn: ["It would turn into glass", "Trapped water would turn to steam and crack/explode the pot", "It would become softer"],
        optsAr: ["سيتحول إلى زجاج شفاف", "سيتحول الماء المحبوس لبخار ويؤدي لتشقق أو انفجار الإناء", "سيصبح أكثر ليونة"],
        ans: 1
      },
      {
        qEn: "Which two Egyptian locations are famous hubs for preserving traditional and glazed pottery today?",
        qAr: "ما هما الموقعان المصريان الشهيران بالحفاظ على صناعة الفخار والخزف حالياً؟",
        optsEn: ["Al-Fustat in Old Cairo & Tunis Village in Fayoum", "Port Said & Marsa Matruh", "Sharm El-Sheikh & Dahab"],
        optsAr: ["الفسطاط بمصر القديمة وقرية تونس بالفيوم", "بورسعيد ومرسى مطروح", "شرم الشيخ ودهب"],
        ans: 0
      }
    ]
  },
  {
    icon: "🧶",
    nameEn: "Hand Weaving",
    nameAr: "النسيج اليدوي",
    shortEn: "Creating handmade wool tapestries and rugs on wooden looms.",
    shortAr: "صناعة السجاد واللوحات المنسوجة يدويًا على النول الخشبي.",
    descEn: `Hand weaving (Al-Naseeg Al-Yadawi) is a historic Egyptian craft that transforms natural wool, cotton, and linen threads into intricate rugs, kilims, and storytelling tapestries using traditional wooden looms.

In the 1950s, architect Ramses Wissa Wassef established the famous Art Center in Harrania Village in Giza, proving that young Egyptian artisans could weave spontaneous, breathtaking nature scenes from their imagination without pre-drawn sketches. Other famous weaving hubs include Akhmim in Sohag and Fouwa in Kafr El-Sheikh.`,
    descAr: `النسيج اليدوي هو فن مصري عريق يحوّل خيوط الصوف الطبيعي والقطن والكتان إلى سجاد وكليم ولوحات فنية تحكي قصصًا من البيئة المصرية باستخدام النول الخشبي التقليدي.

في خمسينيات القرن الماضي، أسس المعماري رمسيس ويصا واصف مركزًا عالميًا للفنون في قرية الحرانية بالجيزة، حيث أبدع الحرفيون والشباب في نسج لوحات فنية تلقائية مستوحاة من الطبيعة والريف المصري دون رسوم مسبقة. كما تشتهر مدينتا أخميم بسوهاج وفوه بكفر الشيخ بصناعة المنسوجات والكليم اليدوي.`,
    toolsEn: "Wooden loom, natural wool and cotton threads, wooden shuttle, metal/wooden comb.",
    toolsAr: "نول خشبي، خيوط صوف وقطن طبيعي، مكوك خشبي، ومشط لضم الخيوط.",
    img: "Weaving.jpg",
    questions: [
      {
        qEn: "What made Ramses Wissa Wassef's weaving school in Harrania unique compared to traditional factories?",
        qAr: "ما الذي ميّز مدرسة رمسيس ويصا واصف للنسيج في الحرانية عن المصانع التقليدية؟",
        optsEn: ["Artisans wove spontaneous scenes from imagination without pre-drawn sketches", "They used laser-guided looms", "They only used synthetic plastic threads"],
        optsAr: ["نسج الحرفيون لوحات تلقائية من خيالهم دون رسومات مسبقة", "استخدموا أنوالاً تعمل بالليزر", "استخدموا خيوطاً بلاستيكية صناعية فقط"],
        ans: 0
      },
      {
        qEn: "Why does a weaver use a heavy wooden or metal comb during weaving on a loom?",
        qAr: "لماذا يستخدم النسّاج مشطاً خشبياً أو معدنياً ثقيلاً أثناء العمل على النول؟",
        optsEn: ["To cut the finished rug", "To pack the horizontal threads tightly together for durability", "To paint colors onto the wool"],
        optsAr: ["لقص السجادة بعد الانتهاء", "لضمّ ودكّ الخيوط الأفقية بإحكام لتصبح السجادة متينة", "لتلوين الصوف"],
        ans: 1
      },
      {
        qEn: "Besides Harrania in Giza, which Upper Egyptian city in Sohag is renowned for hand-woven textiles?",
        qAr: "بجانب قرية الحرانية بالجيزة، أي مدينة صعيدية في سوهاج تشتهر بالمنسوجات اليدوية؟",
        optsEn: ["Akhmim", "Al-Arish", "Suez"],
        optsAr: ["أخميم", "العريش", "السويس"],
        ans: 0
      }
    ]
  }
];

// تحميل الحرف من قاعدة البيانات أو حفظ الافتراضية
function getCraftsDB() {
  var saved = localStorage.getItem("craftai_crafts_v3");
  if (saved) {
    return JSON.parse(saved);
  } else {
    localStorage.setItem("craftai_crafts_v3", JSON.stringify(defaultCrafts));
    return defaultCrafts;
  }
}

function toggleAdminPass() {
  var role = document.getElementById("role-select").value;
  var passField = document.getElementById("admin-pass");
  if (role == "admin") {
    passField.style.display = "block";
  } else {
    passField.style.display = "none";
  }
}

function login() {
  var name = document.getElementById("username-input").value.trim();
  var role = document.getElementById("role-select").value;
  var pass = document.getElementById("admin-pass").value;
  var errorEl = document.getElementById("login-error");

  if (name == "") {
    errorEl.innerText = "Please enter your name first!";
    return;
  }

  if (role == "admin" && pass != "1234") {
    errorEl.innerText = "Wrong Admin Password! (Hint: 1234)";
    return;
  }

  errorEl.innerText = "";
  currentUser = { name: name, role: role, points: 0 };

  var usersList = JSON.parse(localStorage.getItem("craftai_users") || "[]");
  usersList.push(currentUser);
  localStorage.setItem("craftai_users", JSON.stringify(usersList));

  document.getElementById("login-section").style.display = "none";
  document.getElementById("main-app").style.display = "block";
  document.getElementById("user-badge").style.display = "inline-block";
  document.getElementById("logout-btn").style.display = "inline-block";
  document.getElementById("user-badge").innerText = name + " (" + role + ")";

  if (role == "admin") {
    document.getElementById("admin-panel").style.display = "block";
    document.getElementById("admin-stats").innerText = "Total Registered Users in Database: " + usersList.length;
  } else {
    document.getElementById("admin-panel").style.display = "none";
  }

  renderCards();
}

function logout() {
  document.getElementById("login-section").style.display = "block";
  document.getElementById("main-app").style.display = "none";
  document.getElementById("user-badge").style.display = "none";
  document.getElementById("logout-btn").style.display = "none";
}

function renderCards() {
  var crafts = getCraftsDB();
  var container = document.getElementById("cards-container");
  container.innerHTML = "";

  for (var i = 0; i < crafts.length; i++) {
    var c = crafts[i];
    var title = lang == "en" ? c.nameEn : c.nameAr;
    var desc = lang == "en" ? c.shortEn : c.shortAr;
    var btnText = lang == "en" ? "Start Learning" : "ابدأ التعلم";

    var deleteBtn = "";
    if (currentUser && currentUser.role == "admin") {
      deleteBtn = '<button class="card-btn" style="border-color:red; color:red; margin-left:5px;" onclick="deleteCraft(' + i + ')">Delete</button>';
    }

    container.innerHTML += 
      '<div class="card">' +
        '<div class="card-icon">' + c.icon + '</div>' +
        '<h3>' + title + '</h3>' +
        '<p>' + desc + '</p>' +
        '<button class="card-btn" onclick="openCraft(' + i + ')">' + btnText + '</button>' +
        deleteBtn +
      '</div>';
  }
}

function deleteCraft(index) {
  var crafts = getCraftsDB();
  crafts.splice(index, 1);
  localStorage.setItem("craftai_crafts_v3", JSON.stringify(crafts));
  renderCards();
}

function openCraft(index) {
  selectedIndex = index;
  currentQIndex = 0;
  var crafts = getCraftsDB();
  var c = crafts[index];

  document.getElementById("lesson-box").style.display = "block";
  document.getElementById("lesson-img").src = c.img;

  if (lang == "en") {
    document.getElementById("lesson-title").innerText = c.nameEn;
    document.getElementById("lesson-desc").innerText = c.descEn;
    document.getElementById("lesson-tools").innerText = c.toolsEn;
  } else {
    document.getElementById("lesson-title").innerText = c.nameAr;
    document.getElementById("lesson-desc").innerText = c.descAr;
    document.getElementById("lesson-tools").innerText = c.toolsAr;
  }

  loadQuestion();
}

function loadQuestion() {
  answeredCurrent = false;
  var crafts = getCraftsDB();
  var c = crafts[selectedIndex];
  var qList = c.questions;
  var qObj = qList[currentQIndex];
  correctAns = qObj.ans;

  document.getElementById("quiz-result").innerText = "";
  document.getElementById("next-q-btn").style.display = "none";

  if (lang == "en") {
    document.getElementById("quiz-progress").innerText = "Question " + (currentQIndex + 1) + " / " + qList.length;
    document.getElementById("quiz-question").innerText = qObj.qEn;
    document.getElementById("opt0").innerText = qObj.optsEn[0];
    document.getElementById("opt1").innerText = qObj.optsEn[1];
    document.getElementById("opt2").innerText = qObj.optsEn[2];
    document.getElementById("next-q-btn").innerText = "Next Question ➔";
  } else {
    document.getElementById("quiz-progress").innerText = "السؤال " + (currentQIndex + 1) + " من " + qList.length;
    document.getElementById("quiz-question").innerText = qObj.qAr;
    document.getElementById("opt0").innerText = qObj.optsAr[0];
    document.getElementById("opt1").innerText = qObj.optsAr[1];
    document.getElementById("opt2").innerText = qObj.optsAr[2];
    document.getElementById("next-q-btn").innerText = "السؤال التالي ⬅";
  }
}

function checkAnswer(choice) {
  var result = document.getElementById("quiz-result");
  var crafts = getCraftsDB();
  var qList = crafts[selectedIndex].questions;

  if (choice == correctAns) {
    result.style.color = "green";
    if (!answeredCurrent) {
      currentUser.points += 10;
      document.getElementById("user-points").innerText = currentUser.points;
      answeredCurrent = true;
    }
    if (currentQIndex < qList.length - 1) {
      result.innerText = lang == "en" ? "Brilliant! +10 Points. Click Next Question!" : "ممتاز! +10 نقاط. اضغط على السؤال التالي!";
      document.getElementById("next-q-btn").style.display = "inline-block";
    } else {
      result.innerText = lang == "en" ? "Awesome! You completed all questions for this craft! 🎉" : "رائع! لقد أتممت جميع أسئلة هذه الحرفة بنجاح! 🎉";
      document.getElementById("next-q-btn").style.display = "none";
    }
  } else {
    result.style.color = "red";
    result.innerText = lang == "en" ? "Not quite! Re-read the lesson hint and try again." : "إجابة غير دقيقة! راجع تفاصيل الدرس وحاول مرة أخرى.";
  }
}

function nextQuestion() {
  var crafts = getCraftsDB();
  var qList = crafts[selectedIndex].questions;
  if (currentQIndex < qList.length - 1) {
    currentQIndex++;
    loadQuestion();
  }
}

// قراءة الدرس بالصوت (ميزة Accessibility لذوي الهمم)
function speakLesson() {
  window.speechSynthesis.cancel();
  var text = document.getElementById("lesson-desc").innerText;
  var speech = new SpeechSynthesisUtterance(text);
  speech.lang = lang == "en" ? "en-US" : "ar-EG";
  window.speechSynthesis.speak(speech);
}

// إضافة حرفة جديدة من لوحة تحكم المدير (Admin)
function addNewCraft() {
  var nameEn = document.getElementById("new-craft-en").value;
  var nameAr = document.getElementById("new-craft-ar").value;
  var descEn = document.getElementById("new-desc-en").value;
  var descAr = document.getElementById("new-desc-ar").value;

  if (nameEn == "" || nameAr == "") {
    alert("Please fill craft name!");
    return;
  }

  var crafts = getCraftsDB();
  crafts.push({
    icon: "✨",
    nameEn: nameEn,
    nameAr: nameAr,
    shortEn: descEn,
    shortAr: descAr,
    descEn: descEn,
    descAr: descAr,
    toolsEn: "Traditional hand tools",
    toolsAr: "أدوات يدوية تقليدية",
    img: "khayamiya.jpg",
    questions: [
      {
        qEn: "Is " + nameEn + " part of Egypt's cultural heritage?",
        qAr: "هل تُعد حرفة " + nameAr + " جزءاً من التراث المصري الأصيل؟",
        optsEn: ["Yes, it is", "No", "Not sure"],
        optsAr: ["نعم، بكل تأكيد", "لا", "غير متأكد"],
        ans: 0
      }
    ]
  });

  localStorage.setItem("craftai_crafts_v3", JSON.stringify(crafts));
  renderCards();
  alert("New craft saved to database!");
}

function changeLanguage() {
  if (lang == "en") {
    lang = "ar";
    document.documentElement.dir = "rtl";
    document.getElementById("lang-btn").innerText = "English";
    document.getElementById("hero-title").innerText = "اكتشف. تعلّم. احفظ التراث.";
    document.getElementById("hero-desc").innerText = "تعلّم الحرف اليدوية المصرية، اختبر معلوماتك، وتعرف عليها بالذكاء الاصطناعي.";
    document.getElementById("points-label").innerText = "نقاطك:";
    document.getElementById("crafts-title").innerText = "الحرف اليدوية المصرية";
    document.getElementById("crafts-sub").innerText = "اختر حرفة للقراءة والاستماع وحل الاختبار.";
    document.getElementById("tools-label").innerText = "الأدوات المستخدمة: ";
    document.getElementById("quiz-heading").innerText = "اختبار الفهم والاستنتاج";
    document.getElementById("scan-title").innerText = "ماسح الحرف بالذكاء الاصطناعي";
    document.getElementById("scan-desc").innerText = "ارفع صورة لأي حرفة ليتعرف عليها نموذج الذكاء الاصطناعي.";
  } else {
    lang = "en";
    document.documentElement.dir = "ltr";
    document.getElementById("lang-btn").innerText = "عربي";
    document.getElementById("hero-title").innerText = "Discover. Learn. Preserve.";
    document.getElementById("hero-desc").innerText = "Learn traditional Egyptian crafts, test your skills, and identify crafts using AI.";
    document.getElementById("points-label").innerText = "Your Points:";
    document.getElementById("crafts-title").innerText = "Egyptian Traditional Crafts";
    document.getElementById("crafts-sub").innerText = "Select a craft to read, listen, and take a quiz.";
    document.getElementById("tools-label").innerText = "Tools Used: ";
    document.getElementById("quiz-heading").innerText = "Analytical Quiz";
    document.getElementById("scan-title").innerText = "AI Craft Scanner";
    document.getElementById("scan-desc").innerText = "Upload a photo of a craft to identify it using our AI model.";
  }
  renderCards();
  if (selectedIndex != -1) {
    openCraft(selectedIndex);
  }
}

// ربط نموذج الذكاء الاصطناعي من Teachable Machine
// رابط الموديل الجديد (الحرف + الأماكن الأثرية)
var modelURL = "https://teachablemachine.withgoogle.com/models/TwUPQ3CON/";
var aiModel = null;

// قاعدة بيانات معلومات الأماكن الأثرية والحرف
var aiInfoDB = {
  "Pyramids of Giza": {
    ar: "أهرامات الجيزة: من عجائب الدنيا السبع القديمة، بُنيت كمقابر ملكية للفراعنة خوفو وخفرع ومنقرع منذ أكثر من 4500 عام في الجيزة.",
    en: "Pyramids of Giza: One of the Seven Wonders of the Ancient World, built as royal tombs over 4,500 years ago."
  },
  "Karnak Temple": {
    ar: "معبد الكرنك: أكبر مجمع ديني في العالم القديم، يقع في الأقصر وتشتهر قاعته الكبرى بـ 134 عموداً حجرياً عملاقاً.",
    en: "Karnak Temple: The largest ancient religious complex in the world, located in Luxor, famous for its Great Hypostyle Hall."
  },
  "Abu Simbel": {
    ar: "معبد أبو سمبل: معبدان منحوتان في الصخر بأسوان شيدهما الملك رمسيس الثاني، ويُعرف بظاهرة تعامد الشمس على وجه الملك مرتين سنوياً.",
    en: "Abu Simbel: Two massive rock-cut temples in Aswan built by Ramses II, famous for the solar alignment phenomenon."
  },
  "Citadel of Qaitbay": {
    ar: "قلعة قايتباي: قلعة دفاعية تاريخية تقع على ساحل البحر المتوسط بالإسكندرية، بُنيت عام 1477م في موقع فنار الإسكندرية القديم.",
    en: "Citadel of Qaitbay: A 15th-century defensive fortress in Alexandria built on the exact site of the ancient Lighthouse of Alexandria."
  },
  "Khayamiya": {
    ar: "الخيامية: فن تطريز الأقمشة الملونة يدوياً في القاهرة التاريخية، ويتركز حالياً في شارع الخيامية بباب زويلة.",
    en: "Khayamiya: Authentic Egyptian hand-stitched fabric art centered near Bab Zuweila in Historic Cairo."
  },
  "Pottery": {
    ar: "الفخار: من أقدم الحرف المصرية منذ أكثر من 7000 عام باستخدام طمي النيل وتُعد الفسطاط وقرية تونس أشهر مراكزه.",
    en: "Pottery: One of Egypt's oldest crafts using Nile clay, thriving today in Al-Fustat and Tunis Village."
  },
  "Hand Weaving": {
    ar: "النسيج اليدوي: صناعة الكليم واللوحات المنسوجة بالصوف الطبيعي على النول الخشبي في الحرانية وأخميم وفوه.",
    en: "Hand Weaving: Traditional wool tapestries and kilims crafted on wooden looms in Harrania and Akhmim."
  }
};

async function analyzeImage(event) {
  var file = event.target.files[0];
  if (!file) return;

  var img = document.getElementById("preview-img");
  var status = document.getElementById("upload-status");

  status.style.color = "#2c1e16";
  status.innerText = lang == "en" ? "Analyzing image with AI..." : "جاري تحليل الصورة بالذكاء الاصطناعي...";

  await new Promise(function(resolve) {
    img.onload = resolve;
    img.src = URL.createObjectURL(file);
    img.style.display = "block";
  });

  if (aiModel == null) {
    aiModel = await tmImage.load(modelURL + "model.json", modelURL + "metadata.json");
  }

  var predictions = await aiModel.predict(img);
  var bestName = "";
  var bestProb = 0;

  for (var i = 0; i < predictions.length; i++) {
    if (predictions[i].probability > bestProb) {
      bestProb = predictions[i].probability;
      bestName = predictions[i].className;
    }
  }

  var percent = Math.round(bestProb * 100);
  status.style.color = "#8b3a2b";
  status.style.fontWeight = "bold";

  var infoText = "";
  if (aiInfoDB[bestName]) {
    infoText = "\n\n" + (lang == "en" ? aiInfoDB[bestName].en : aiInfoDB[bestName].ar);
  }

  if (lang == "en") {
    status.innerText = "AI Result: " + bestName + " (" + percent + "% confidence)" + infoText;
  } else {
    status.innerText = "نتيجة الذكاء الاصطناعي: " + bestName + " (بنسبة تأكد " + percent + "%)" + infoText;
  }
}