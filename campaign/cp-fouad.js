/* ⭐ تحدي فؤاد · الحصيلة — نظام جانبي خاص (21 – 31 ديسمبر 2026)
   منفصل عن الحصاد والدوري: مهمة يومية واحدة تستهدف الشقق الفاضية، وإثبات بالصورة، ورصيد شخصي.
   - المهام تُرسل كبنود Actions بمعرّف fq_MMDD ونقاطها 0، فلا تدخل أي حساب للدوري أو الحصاد أو النقاط العامة.
   - الإعدادات في صف Actions باسم fqcfg (مثل lgcfg): تشغيل، اسم الموظف، الفرع، نص المكافأة، هدف يومي اختياري.
   - النقاط هنا رصيد شخصي لفؤاد فقط: مهمة معتمدة في يومها 10، متأخرة 5، يوم هدف 5، حجز جديد 3 / أسبوعي 6 / شهري 10. */
(function () {
  const FROM = "2026-12-21", TO = "2026-12-31", BASE = "2026-12-20";
  const N = v => Number(v) || 0, esc = s => CP.esc(s), fid = d => "fq_" + d.slice(5).replace("-", "");
  /* تقرير «محقق وأهداف البنايات» في نت سويت (الذي تتابعه الإدارة): الحصيلة يوم 20 ديسمبر — هدف ديسمبر 10,500 والمحقق 8,510.07 */
  const NS0 = { t: 10500, a: 8510.07, at: "2026-12-20" };
  const P = { on: 10, late: 5, hit: 5, night: 3, week: 6, month: 10 };
  const LV = [[160, "💎", { ar: "ماسي", en: "Diamond", bn: "ডায়মন্ড" }], [120, "🥇", { ar: "ذهبي", en: "Gold", bn: "গোল্ড" }], [80, "🥈", { ar: "فضي", en: "Silver", bn: "সিলভার" }], [40, "🥉", { ar: "برونزي", en: "Bronze", bn: "ব্রোঞ্জ" }], [0, "🌱", { ar: "البداية", en: "Starter", bn: "শুরু" }]];

  /* ---------- المهام: يوم لكل مهمة ---------- */
  const M = [
    ["2026-12-21", "🗺️", {
      ar: { t: "اعرف شققك الفاضية وصوّرها", w: "الضيف يحجز بعينه. صور جديدة وحقيقية = استفسارات أكثر.", s: ["لفّ على كل الشقق الفاضية واختر أفضل 3 شقق.", "صوّر كل شقة 5 صور بضوء النهار: الصالة، الغرفة، المطبخ، الحمام، الإطلالة.", "اكتب لكل شقة ميزة واحدة تبيعها (هادئة، واسعة، قريبة من…).", "انشر الصور في حالة الواتساب وأرسلها لـ 10 أرقام."], g: "3 استفسارات جديدة اليوم", p: "الصور + لقطة الحالة" },
      en: { t: "Know your vacant units and photograph them", w: "Guests book with their eyes. Fresh real photos = more inquiries.", s: ["Walk through every vacant unit and pick the best 3.", "Take 5 daylight photos of each: living room, bedroom, kitchen, bathroom, view.", "Write one selling point for each unit (quiet, spacious, close to…).", "Post them on WhatsApp status and send them to 10 numbers."], g: "3 new inquiries today", p: "Photos + status screenshot" },
      bn: { t: "খালি অ্যাপার্টমেন্ট চিনুন ও ছবি তুলুন", w: "অতিথি চোখ দেখে বুক করেন। নতুন আসল ছবি = বেশি জিজ্ঞাসা।", s: ["সব খালি অ্যাপার্টমেন্ট ঘুরে সেরা ৩টি বাছুন।", "প্রতিটির দিনের আলোয় ৫টি ছবি তুলুন: বসার ঘর, বেডরুম, রান্নাঘর, বাথরুম, দৃশ্য।", "প্রতিটির একটি বিক্রির সুবিধা লিখুন (শান্ত, বড়, কাছে…)।", "হোয়াটসঅ্যাপ স্ট্যাটাসে দিন এবং ১০টি নম্বরে পাঠান।"], g: "আজ ৩টি নতুন জিজ্ঞাসা", p: "ছবি + স্ট্যাটাসের স্ক্রিনশট" } }],
    ["2026-12-22", "🏷️", {
      ar: { t: "جهّز ملف الحصيلة للبيع", w: "الحصيلة جديدة معنا من مايو، والعميل لا يعرفها بعد. ملف واضح يخلّيك تبيع في دقيقة.", s: ["اكتب أنواع الشقق في الحصيلة (غرفة، غرفتين…) وما في كل نوع.", "اكتب المسافة بالدقائق إلى المنطقة الصناعية والسوق والمستشفى والطريق العام.", "خذ من المشرف الأسعار المعتمدة: يومي، أسبوعي، شهري.", "رتّبها مع أفضل الصور في رسالة أو ملف واحد جاهز للإرسال على الواتساب."], g: "ملف واحد جاهز يُرسل لأي عميل", p: "صورة أو لقطة الملف الجاهز" },
      en: { t: "Build Haseelah's sales sheet", w: "Haseelah joined us in May and customers don't know it yet. A clear sheet lets you sell in a minute.", s: ["List Haseelah's unit types (1 room, 2 rooms…) and what each has.", "Write the minutes to the industrial area, market, hospital and main road.", "Get the approved prices from the supervisor: daily, weekly, monthly.", "Put it with the best photos in one message or file ready to send on WhatsApp."], g: "One sheet ready to send to any customer", p: "Photo or screenshot of the ready sheet" },
      bn: { t: "হাসিলার বিক্রির শিট তৈরি করুন", w: "হাসিলা মে মাস থেকে আমাদের সাথে, গ্রাহকেরা এখনো চেনেন না। পরিষ্কার শিট দিয়ে এক মিনিটে বিক্রি করুন।", s: ["হাসিলার অ্যাপার্টমেন্টের ধরন (১ রুম, ২ রুম…) ও প্রতিটিতে কী আছে লিখুন।", "শিল্প এলাকা, বাজার, হাসপাতাল ও প্রধান সড়কে কত মিনিট লিখুন।", "সুপারভাইজারের কাছ থেকে অনুমোদিত দাম নিন: দৈনিক, সাপ্তাহিক, মাসিক।", "সেরা ছবিসহ একটি মেসেজ বা ফাইলে সাজান, হোয়াটসঅ্যাপে পাঠানোর জন্য প্রস্তুত।"], g: "যেকোনো গ্রাহককে পাঠানোর মতো একটি শিট", p: "প্রস্তুত শিটের ছবি বা স্ক্রিনশট" } }],
    ["2026-12-23", "🗺️", {
      ar: { t: "خريطة الشركات حول الحصيلة", w: "الحصيلة جنب المنطقة الصناعية، وزبونها الأول الشركات. نبدأ بمعرفة من حولنا.", s: ["افتح خرائط جوجل وابحث حول الحصيلة: شركات، مقاولات، ورش، مخازن، مستشفى.", "اكتب 20 جهة: الاسم، النشاط، الرقم، وتقدير عدد العمال (صغير، متوسط، كبير).", "رتّبها: الكبيرة والأقرب أولاً. هذه قائمة زياراتك واتصالاتك للأيام القادمة.", "اتصل اليوم بأول 3 جهات في القائمة."], g: "قائمة 20 جهة + 3 اتصالات", p: "صورة القائمة + لقطة سجل المكالمات" },
      en: { t: "Map the companies around Haseelah", w: "Haseelah is next to the industrial area, and its first customer is companies. Start by knowing who is around us.", s: ["Open Google Maps and search around Haseelah: companies, contractors, workshops, stores, a hospital.", "Write 20 places: name, activity, number, and an estimate of staff size (small, medium, large).", "Sort them: biggest and closest first. This is your visit and call list for the coming days.", "Call the first 3 places on the list today."], g: "A list of 20 places + 3 calls", p: "Photo of the list + call log screenshot" },
      bn: { t: "হাসিলার চারপাশের কোম্পানির তালিকা", w: "হাসিলা শিল্প এলাকার পাশে, তার প্রধান গ্রাহক কোম্পানি। আশেপাশে কারা আছে জেনে শুরু করুন।", s: ["গুগল ম্যাপে হাসিলার চারপাশে খুঁজুন: কোম্পানি, ঠিকাদার, ওয়ার্কশপ, গুদাম, হাসপাতাল।", "২০টি প্রতিষ্ঠান লিখুন: নাম, কাজ, নম্বর ও কর্মীর আনুমানিক সংখ্যা (ছোট, মাঝারি, বড়)।", "সাজান: বড় ও কাছেরগুলো আগে। এটি পরের দিনগুলোর ভিজিট ও কলের তালিকা।", "আজই তালিকার প্রথম ৩টিতে কল করুন।"], g: "২০টি প্রতিষ্ঠানের তালিকা + ৩টি কল", p: "তালিকার ছবি + কল লগের স্ক্রিনশট" } }],
    ["2026-12-24", "🏢", {
      ar: { t: "سكن موظفي الشركات", w: "شقة شهرية لشركة واحدة تملأ الشقة 30 يوماً.", s: ["حدّد 5 جهات قريبة من الحصيلة: مقاولات، ورش، مستشفى، مدارس خاصة.", "زرها أو اتصل بمسؤول الموارد البشرية.", "اعرض سكناً شهرياً لموظفيهم من يناير، واترك كرت الفرع.", "خذ اسم ورقم المسؤول في كل جهة."], g: "طلب عرض سعر واحد على الأقل", p: "صورة الزيارة أو الكرت + أسماء الجهات" },
      en: { t: "Company staff housing", w: "One monthly company booking fills a unit for 30 days.", s: ["Pick 5 places near Haseelah: contractors, workshops, a hospital, private schools.", "Visit or call the HR person.", "Offer monthly housing for their staff from January and leave the branch card.", "Take the contact name and number at each place."], g: "At least 1 quote request", p: "Visit or card photo + names of places" },
      bn: { t: "কোম্পানির কর্মীদের আবাসন", w: "একটি কোম্পানির মাসিক বুকিং ৩০ দিন অ্যাপার্টমেন্ট ভরে রাখে।", s: ["হাসিলার কাছের ৫টি প্রতিষ্ঠান বাছুন: ঠিকাদার, ওয়ার্কশপ, হাসপাতাল, প্রাইভেট স্কুল।", "সেখানে যান বা এইচআর-কে কল করুন।", "জানুয়ারি থেকে কর্মীদের জন্য মাসিক আবাসনের প্রস্তাব দিন, শাখার কার্ড রেখে আসুন।", "প্রতিটি জায়গার দায়িত্বশীলের নাম ও নম্বর নিন।"], g: "অন্তত ১টি দামের অনুরোধ", p: "ভিজিট বা কার্ডের ছবি + প্রতিষ্ঠানের নাম" } }],
    ["2026-12-25", "⭐", {
      ar: { t: "واجهة الحصيلة على الإنترنت", w: "أول شيء يشوفه الضيف هو التقييمات والصور في جوجل.", s: ["اطلب من 3 ضيوف ساكنين الآن تقييماً في خرائط جوجل (افتح لهم الرابط في جوالك).", "أرسل أفضل الصور الجديدة لعلي أو التسويق لتحديث جوجل وبوكينج.", "ردّ بلطف على آخر الرسائل والتقييمات التي لم يُرد عليها."], g: "3 تقييمات جديدة", p: "لقطات التقييمات" },
      en: { t: "Haseelah's online face", w: "The first thing guests see is reviews and photos on Google.", s: ["Ask 3 current guests for a Google Maps review (open the link for them on your phone).", "Send the best new photos to Ali or marketing to update Google and Booking.", "Politely answer the latest unanswered messages and reviews."], g: "3 new reviews", p: "Screenshots of the reviews" },
      bn: { t: "অনলাইনে হাসিলার চেহারা", w: "অতিথি প্রথমে গুগলে রিভিউ ও ছবি দেখেন।", s: ["এখন থাকা ৩ জন অতিথিকে গুগল ম্যাপে রিভিউ দিতে বলুন।", "সেরা নতুন ছবিগুলো আলী বা মার্কেটিংকে পাঠান গুগল ও বুকিং আপডেটের জন্য।", "উত্তর না দেওয়া শেষ মেসেজ ও রিভিউগুলোর ভদ্রভাবে উত্তর দিন।"], g: "৩টি নতুন রিভিউ", p: "রিভিউয়ের স্ক্রিনশট" } }],
    ["2026-12-26", "🔁", {
      ar: { t: "مدّد إقامة ضيوفك واسألهم عن معارفهم", w: "تمديد ضيف ساكن أسهل من جلب ضيف جديد.", s: ["اكتب قائمة بكل ضيف يخرج خلال يومين.", "كلّم كل واحد: «حابين نمدد لك؟ عندنا سعر الإقامة الأسبوعية والشهرية».", "اسأل كل ضيف: هل لك قريب أو صديق قادم إلى صلالة؟ خذ رقمه بإذنه.", "سجّل نتيجة كل ضيف."], g: "تمديد واحد على الأقل + رقمان جديدان", p: "القائمة ونتيجة كل ضيف" },
      en: { t: "Extend your guests and ask for referrals", w: "Extending a current guest is easier than finding a new one.", s: ["List every guest checking out within 2 days.", "Talk to each: \"Would you like to extend? We have weekly and monthly rates\".", "Ask each guest: is a relative or friend coming to Salalah? Take the number with permission.", "Write each guest's result."], g: "1 extension + 2 new contacts", p: "The list and each guest's result" },
      bn: { t: "অতিথির থাকা বাড়ান ও পরিচিতদের কথা জিজ্ঞাসা করুন", w: "নতুন অতিথি আনার চেয়ে বর্তমান অতিথির থাকা বাড়ানো সহজ।", s: ["২ দিনের মধ্যে চেকআউট করবেন এমন সব অতিথির তালিকা করুন।", "প্রত্যেককে বলুন: \"থাকা বাড়াতে চান? আমাদের সাপ্তাহিক ও মাসিক রেট আছে\"।", "জিজ্ঞাসা করুন: কোনো আত্মীয় বা বন্ধু সালালায় আসছেন? অনুমতি নিয়ে নম্বর নিন।", "প্রতিটি অতিথির ফল লিখুন।"], g: "১টি বাড়ানো + ২টি নতুন নম্বর", p: "তালিকা ও প্রতিটি অতিথির ফল" } }],
    ["2026-12-27", "🤝", {
      ar: { t: "جيران الحصيلة", w: "المحلات حولنا يمر عليها زوار كل يوم. نخليهم يدلّونهم علينا.", s: ["اختر 3 محلات قريبة: مطعم، مغسلة سيارات، مكتب تأجير سيارات، صالون.", "اتفق معهم: يضعون كرت الحصيلة عندهم، وأنت ترشّح ضيوفك لهم.", "صوّر الكرت في كل محل وخذ رقم صاحبه."], g: "3 محلات شريكة", p: "صورة الكرت في كل محل" },
      en: { t: "Haseelah's neighbours", w: "Shops around us see visitors every day. Let them point visitors to us.", s: ["Pick 3 nearby shops: a restaurant, car wash, car rental office, salon.", "Agree: they keep Haseelah cards, and you recommend them to your guests.", "Photograph the card in each shop and take the owner's number."], g: "3 partner shops", p: "Photo of the card in each shop" },
      bn: { t: "হাসিলার প্রতিবেশী", w: "আশেপাশের দোকানে প্রতিদিন দর্শনার্থী আসে। তারা আমাদের কথা বলুক।", s: ["কাছের ৩টি দোকান বাছুন: রেস্টুরেন্ট, কার ওয়াশ, গাড়ি ভাড়া, সেলুন।", "চুক্তি করুন: তারা হাসিলার কার্ড রাখবে, আপনি অতিথিদের তাদের কথা বলবেন।", "প্রতিটি দোকানে কার্ডের ছবি তুলুন ও মালিকের নম্বর নিন।"], g: "৩টি অংশীদার দোকান", p: "প্রতিটি দোকানে কার্ডের ছবি" } }],
    ["2026-12-28", "🚖", {
      ar: { t: "سفراء الطريق", w: "سائق التاكسي أول من يسأله الزائر: وين أسكن؟", s: ["تعرّف على 5 سائقين (المطار، محطة الباصات، قرب الفرع).", "أعطِ كل واحد كروت الحصيلة ورقم واتساب الفرع.", "اتفق معه: كل ضيف يجيبه يُسجَّل باسمه، والمكافأة تحددها الإدارة."], g: "5 سفراء", p: "صورة مع الكروت + أسماء السائقين" },
      en: { t: "Road ambassadors", w: "A taxi driver is the first person a visitor asks: where should I stay?", s: ["Meet 5 drivers (airport, bus station, near the branch).", "Give each Haseelah cards and the branch WhatsApp number.", "Agree: every guest they bring is recorded in their name; management sets the reward."], g: "5 ambassadors", p: "Photo with the cards + drivers' names" },
      bn: { t: "রাস্তার দূত", w: "ট্যাক্সি চালককেই দর্শনার্থী প্রথম জিজ্ঞাসা করেন: কোথায় থাকব?", s: ["৫ জন চালকের সাথে পরিচিত হন (বিমানবন্দর, বাস স্টেশন, শাখার কাছে)।", "প্রত্যেককে হাসিলার কার্ড ও শাখার হোয়াটসঅ্যাপ নম্বর দিন।", "চুক্তি: তাদের আনা প্রতিটি অতিথি তাদের নামে লেখা হবে, পুরস্কার ব্যবস্থাপনা ঠিক করবে।"], g: "৫ জন দূত", p: "কার্ডসহ ছবি + চালকদের নাম" } }],
    ["2026-12-29", "📅", {
      ar: { t: "يناير بالشهر", w: "حجز شهري واحد يغني عن عشرات الليالي المتفرقة.", s: ["راجع كل من سأل عن سعر شهري ولم يحجز.", "اتصل بهم واعرض حجز يناير بسعر الإقامة الشهرية.", "أرسل العرض لـ 10 أرقام جديدة (عمال، موظفون جدد، طلاب)."], g: "حجز شهري مؤكد", p: "قائمة الاتصالات + النتيجة" },
      en: { t: "January by the month", w: "One monthly booking beats dozens of scattered nights.", s: ["Review everyone who asked for a monthly price and didn't book.", "Call them and offer a January booking at the monthly rate.", "Send the offer to 10 new numbers (workers, new staff, students)."], g: "1 confirmed monthly booking", p: "Call list + result" },
      bn: { t: "জানুয়ারি মাসিক ভাড়া", w: "একটি মাসিক বুকিং অনেক আলাদা রাতের চেয়ে ভালো।", s: ["মাসিক দাম জিজ্ঞাসা করে বুক করেননি এমন সবাইকে দেখুন।", "তাদের কল করে মাসিক রেটে জানুয়ারির বুকিং প্রস্তাব দিন।", "১০টি নতুন নম্বরে প্রস্তাব পাঠান (শ্রমিক, নতুন কর্মী, ছাত্র)।"], g: "১টি নিশ্চিত মাসিক বুকিং", p: "কলের তালিকা + ফল" } }],
    ["2026-12-30", "🧳", {
      ar: { t: "مكاتب السفر في صلالة", w: "مكتب سفر واحد يرسل ضيوفاً طوال السنة.", s: ["زر 3 مكاتب سفر وسياحة في صلالة.", "عرّفهم على الحصيلة وصورها، وعلى برنامج عمولة مكاتب السفر المعتمد في الشركة.", "خذ اسم المسؤول ورقمه، وأرسل له الصور على الواتساب."], g: "3 مكاتب مهتمة", p: "صور الزيارات + أسماء المكاتب" },
      en: { t: "Travel offices in Salalah", w: "One travel office can send guests all year.", s: ["Visit 3 travel and tourism offices in Salalah.", "Introduce Haseelah and its photos, and the company's approved travel-agent commission program.", "Take the contact's name and number and send the photos on WhatsApp."], g: "3 interested offices", p: "Visit photos + office names" },
      bn: { t: "সালালার ট্রাভেল অফিস", w: "একটি ট্রাভেল অফিস সারা বছর অতিথি পাঠাতে পারে।", s: ["সালালার ৩টি ট্রাভেল ও ট্যুরিজম অফিসে যান।", "হাসিলা ও তার ছবি এবং কোম্পানির অনুমোদিত ট্রাভেল-এজেন্ট কমিশন প্রোগ্রামের কথা বলুন।", "দায়িত্বশীলের নাম ও নম্বর নিন এবং হোয়াটসঅ্যাপে ছবি পাঠান।"], g: "৩টি আগ্রহী অফিস", p: "ভিজিটের ছবি + অফিসের নাম" } }],
    ["2026-12-31", "🏁", {
      ar: { t: "يوم الحسم", w: "آخر يوم: لا تترك استفساراً معلقاً.", s: ["اتصل بكل استفسار هذا الأسبوع لم يُحسم.", "أكّد الحجوزات القادمة وجهّز الشقق الفاضية لاستقبال الضيوف.", "اكتب للمدير 5 أسطر: ما الذي نجح، وما الذي لم ينجح، و3 أفكار للحصيلة في يناير."], g: "إغلاق كل الاستفسارات المفتوحة", p: "القائمة + تقرير الأسطر الخمسة" },
      en: { t: "Decision day", w: "Last day: leave no inquiry open.", s: ["Call every inquiry from this week that wasn't closed.", "Confirm upcoming bookings and get the vacant units ready for guests.", "Write 5 lines to the manager: what worked, what didn't, and 3 ideas for Haseelah in January."], g: "Close every open inquiry", p: "The list + the 5-line report" },
      bn: { t: "চূড়ান্ত দিন", w: "শেষ দিন: কোনো জিজ্ঞাসা ঝুলিয়ে রাখবেন না।", s: ["এই সপ্তাহের যে জিজ্ঞাসাগুলো শেষ হয়নি সবগুলোতে কল করুন।", "আসন্ন বুকিং নিশ্চিত করুন ও খালি অ্যাপার্টমেন্ট অতিথির জন্য প্রস্তুত করুন।", "ম্যানেজারকে ৫ লাইন লিখুন: কী কাজ করেছে, কী করেনি, এবং জানুয়ারিতে হাসিলার জন্য ৩টি আইডিয়া।"], g: "সব খোলা জিজ্ঞাসা বন্ধ করুন", p: "তালিকা + ৫ লাইনের রিপোর্ট" } }]
  ].map(r => ({ d: r[0], ic: r[1], id: fid(r[0]), L: r[2] }));


  /* ---------- مبادرات الحصيلة الخاصة (منطقة صناعية قريبة من الشركات) ----------
     كل مبادرة: خطوات + إثبات + ناتج يُكتب في الملاحظة. تُعتمد من الإدارة، ونقاطها لرصيد فؤاد فقط (لا تدخل الحصاد ولا الدوري). */
  const HI = [
    { id: "fh_visit", ic: "🏭", k: "field", pts: 4, cap: 6, L: {
      ar: { t: "زيارة شركة أو ورشة في المنطقة الصناعية", s: "انزل للموقع، قابل المسؤول، اترك كرت الحصيلة واعرض السكن الشهري لموظفيهم.", p: "صورة في الموقع أو مع الكرت", r: "الجهة: \nالمسؤول ورقمه: \nعدد موظفيهم المحتاجين سكن: \nالنتيجة: " },
      en: { t: "Visit a company or workshop in the industrial area", s: "Go on site, meet the person in charge, leave the Haseelah card and offer monthly staff housing.", p: "Photo on site or with the card", r: "Company: \nContact & number: \nStaff needing housing: \nResult: " },
      bn: { t: "শিল্প এলাকায় কোম্পানি বা ওয়ার্কশপ পরিদর্শন", s: "সাইটে যান, দায়িত্বশীলের সাথে দেখা করুন, হাসিলার কার্ড দিন ও কর্মীদের মাসিক আবাসনের প্রস্তাব দিন।", p: "সাইটে বা কার্ডসহ ছবি", r: "প্রতিষ্ঠান: \nদায়িত্বশীল ও নম্বর: \nআবাসন দরকার কর্মী: \nফল: " } } },
    { id: "fh_call", ic: "📞", k: "sales", pts: 2, cap: 10, L: {
      ar: { t: "اتصال بمسؤول الموارد البشرية أو السكن في شركة", s: "اتصل، عرّف بالحصيلة وقربها من المنطقة الصناعية، واطلب موعد زيارة أو بريد لعرض السعر.", p: "لقطة سجل المكالمات", r: "الجهة: \nالمسؤول ورقمه: \nالنتيجة (موعد / عرض سعر / لاحقاً / لا): " },
      en: { t: "Call a company's HR or housing person", s: "Call, introduce Haseelah and how close it is to the industrial area, ask for a visit or an email for a quote.", p: "Call log screenshot", r: "Company: \nContact & number: \nResult (visit / quote / later / no): " },
      bn: { t: "কোম্পানির এইচআর বা আবাসন দায়িত্বশীলকে কল", s: "কল করুন, হাসিলা ও শিল্প এলাকার কাছে থাকার কথা বলুন, ভিজিট বা দামের জন্য ইমেইল চান।", p: "কল লগের স্ক্রিনশট", r: "প্রতিষ্ঠান: \nদায়িত্বশীল ও নম্বর: \nফল (ভিজিট / দাম / পরে / না): " } } },
    { id: "fh_quote", ic: "📄", k: "sales", pts: 6, cap: 3, L: {
      ar: { t: "إرسال عرض سعر سكن شهري لشركة", s: "جهّز العرض بالأسعار المعتمدة (عدد الشقق والمدة) وأرسله للمسؤول، وتابعه بعد يومين.", p: "لقطة العرض المرسل", r: "الجهة: \nعدد الشقق والمدة: \nقيمة العرض: \nموعد المتابعة: " },
      en: { t: "Send a monthly housing quote to a company", s: "Prepare the quote with approved prices (units and period), send it, and follow up after 2 days.", p: "Screenshot of the sent quote", r: "Company: \nUnits & period: \nQuote value: \nFollow-up date: " },
      bn: { t: "কোম্পানিকে মাসিক আবাসনের দাম পাঠান", s: "অনুমোদিত দামে প্রস্তাব তৈরি করুন (অ্যাপার্টমেন্ট ও সময়), পাঠান, ২ দিন পর খোঁজ নিন।", p: "পাঠানো প্রস্তাবের স্ক্রিনশট", r: "প্রতিষ্ঠান: \nঅ্যাপার্টমেন্ট ও সময়: \nমূল্য: \nখোঁজের তারিখ: " } } },
    { id: "fh_deal", ic: "✍️", k: "sales", pts: 20, cap: 3, L: {
      ar: { t: "توقيع عقد سكن مع شركة", s: "عقد شهري أو أطول مع شركة. أضف العقد أيضاً في «المبيعات والعقود» ليدخل في الإيراد.", p: "صورة العقد", r: "الجهة: \nعدد الشقق: \nالمدة والقيمة: \nرقم العقد: " },
      en: { t: "Sign a housing contract with a company", s: "Monthly or longer contract with a company. Also add it in Sales & contracts so it counts in revenue.", p: "Contract photo", r: "Company: \nUnits: \nPeriod & value: \nContract no.: " },
      bn: { t: "কোম্পানির সাথে আবাসন চুক্তি", s: "কোম্পানির সাথে মাসিক বা দীর্ঘ চুক্তি। আয়ে গণনার জন্য \"বিক্রি ও চুক্তি\"-তেও যোগ করুন।", p: "চুক্তির ছবি", r: "প্রতিষ্ঠান: \nঅ্যাপার্টমেন্ট: \nসময় ও মূল্য: \nচুক্তি নং: " } } },
    { id: "fh_leads", ic: "🗂️", k: "field", pts: 5, cap: 1, L: {
      ar: { t: "قائمة 10 جهات جديدة في المنطقة الصناعية", s: "امشِ في المنطقة واكتب 10 شركات وورش ومخازن: الاسم، النشاط، الرقم، اسم المسؤول. هذه قائمة اتصالاتك القادمة.", p: "صورة القائمة أو لقطة الملف", r: "عدد الجهات: \nأهم 3 جهات: " },
      en: { t: "List 10 new places in the industrial area", s: "Walk the area and list 10 companies, workshops and stores: name, activity, number, contact. This is your next call list.", p: "Photo of the list or file screenshot", r: "Number of places: \nTop 3: " },
      bn: { t: "শিল্প এলাকার ১০টি নতুন প্রতিষ্ঠানের তালিকা", s: "এলাকায় হেঁটে ১০টি কোম্পানি, ওয়ার্কশপ ও গুদামের নাম, কাজ, নম্বর, দায়িত্বশীল লিখুন।", p: "তালিকার ছবি", r: "প্রতিষ্ঠানের সংখ্যা: \nসেরা ৩টি: " } } },
    { id: "fh_board", ic: "📣", k: "mkt", pts: 3, cap: 3, L: {
      ar: { t: "إعلان الحصيلة حيث يتجمّع العمال والشركات", s: "علّق إعلاناً في بقالة أو مقهى أو مسجد قريب (بإذن صاحب المكان)، أو انشره في مجموعة واتساب لعمال أو شركات المنطقة.", p: "صورة الإعلان في مكانه أو لقطة النشر", r: "المكان أو المجموعة: \nعدد المتابعين تقريباً: " },
      en: { t: "Haseelah ad where workers and companies gather", s: "Put up an ad in a nearby grocery, café or mosque (with permission), or post it in a WhatsApp group of local workers or companies.", p: "Photo of the ad in place or post screenshot", r: "Place or group: \nApprox. audience: " },
      bn: { t: "শ্রমিক ও কোম্পানি যেখানে জড়ো হয় সেখানে বিজ্ঞাপন", s: "কাছের দোকান, ক্যাফে বা মসজিদে (অনুমতি নিয়ে) বিজ্ঞাপন দিন, বা এলাকার শ্রমিক/কোম্পানির হোয়াটসঅ্যাপ গ্রুপে দিন।", p: "বিজ্ঞাপনের ছবি বা পোস্টের স্ক্রিনশট", r: "জায়গা বা গ্রুপ: \nআনুমানিক দর্শক: " } } },
    { id: "fh_coop_in", ic: "🤝", k: "coop", pts: 5, cap: 5, L: {
      ar: { t: "ضيف حوّله فرع آخر وسكن في الحصيلة", s: "استقبل الضيف المحوّل، أكّد الحجز، وشكر الفرع الذي حوّله. (التحويل يُحسب للفرع الآخر ×2 في الدوري)", p: "صورة العقد أو الحجز", r: "الفرع الذي حوّل: \nاسم الضيف: \nالمدة والقيمة: " },
      en: { t: "Guest referred by another branch who stayed at Haseelah", s: "Receive the referred guest, confirm the booking, and thank the referring branch. (The referral counts ×2 for that branch in the league)", p: "Contract or booking photo", r: "Referring branch: \nGuest: \nPeriod & value: " },
      bn: { t: "অন্য শাখা থেকে আসা অতিথি হাসিলায় থাকলেন", s: "অতিথিকে গ্রহণ করুন, বুকিং নিশ্চিত করুন, পাঠানো শাখাকে ধন্যবাদ দিন। (লিগে সেই শাখা ×২ পায়)", p: "চুক্তি বা বুকিংয়ের ছবি", r: "পাঠানো শাখা: \nঅতিথি: \nসময় ও মূল্য: " } } },
    { id: "fh_coop_team", ic: "👥", k: "coop", pts: 4, cap: 2, L: {
      ar: { t: "نزول مشترك مع فرع آخر للشركات", s: "اتفق مع موظف فرع قريب: تزوران الشركات معاً أو تتبادلان قائمة الجهات. كل فرع يعرض ما يناسبه.", p: "صورة النزول المشترك", r: "الفرع الشريك: \nالجهات التي زرتموها: \nالنتيجة: " },
      en: { t: "Joint company visits with another branch", s: "Agree with a nearby branch's staff: visit companies together or swap contact lists. Each branch offers what suits it.", p: "Photo of the joint visit", r: "Partner branch: \nPlaces visited: \nResult: " },
      bn: { t: "অন্য শাখার সাথে যৌথ কোম্পানি পরিদর্শন", s: "কাছের শাখার কর্মীর সাথে একসাথে কোম্পানিতে যান বা তালিকা বিনিময় করুন।", p: "যৌথ পরিদর্শনের ছবি", r: "অংশীদার শাখা: \nপরিদর্শিত প্রতিষ্ঠান: \nফল: " } } }
  ];
  const HK = { field: { ar: "نزول ميداني", en: "Field", bn: "মাঠে" }, sales: { ar: "عزّز المبيعات", en: "Boost sales", bn: "বিক্রি বাড়ান" }, coop: { ar: "عزّز التعاون", en: "Boost teamwork", bn: "সহযোগিতা" }, mkt: { ar: "تسويق", en: "Marketing", bn: "মার্কেটিং" } };

  const TX = {
    ar: { h: "تحدي", sub: "11 يوماً لتتميّز · المدير العام يتابعك بنفسه", reward: "🎯 نراهن عليك، وأنت قدّها 💪", soon: "يبدأ تحديك يوم 21 ديسمبر. هذه أول مهمة:", over: "انتهى التحدي. شكراً على جهدك، والنتيجة عند المدير.", today: "مهمة اليوم", why: "ليش؟", goal: "هدف اليوم", proof: "الإثبات", send: "📷 أرسل إثبات المهمة", resend: "📷 أرسلها من جديد", late: "أنجزها متأخرة (+5)", pend: "⏳ أرسلتها، بانتظار الاعتماد", ok: "✅ معتمدة", rej: "✗ رُفضت، أرسلها من جديد", miss: "فاتت", fut: "لم تبدأ", pts: "نقطة", myPts: "رصيدي", lvl: "المستوى", streak: "سلسلة المهام", mDone: "المهام", hitD: "أيام الهدف", bk: "حجوزات جديدة", rev: "إيراد الحصيلة منذ 21 ديسمبر", of: "من", tgtD: "هدف اليوم للحصيلة", vac: "الشقق الفاضية اليوم", rules: "كيف تُحسب نقاطك", r1: "مهمة معتمدة في يومها +10 · متأخرة +5", r2: "كل يوم تحقق فيه الحصيلة هدفها اليومي +5", r3: "كل حجز جديد: يومي +3 · أسبوعي +6 · شهري +10", days: "أيامك", wait: "المهمة لم تُفعَّل بعد من الإدارة", pv: "معاينة: لا يُرسل", omr: "ر.ع", next: "للمستوى التالي", bet: "🎯 الرهان", betQ: "الحصيلة تحقق", betW: "من 21 إلى 31 ديسمبر", betL: "باقي", betN: "المطلوب كل يوم من اليوم", betWon: "🏆 كسبت الرهان!", ind: "📍 مؤشر اليوم", indM: "المهمة", indR: "إيراد اليوم حتى الآن", indB: "الرهان", done: "تم", hiH: "🏭 مبادرات الحصيلة الخاصة", hiS: "الحصيلة قريبة من المنطقة الصناعية والشركات. كل مبادرة تُعتمد من الإدارة وتضيف لرصيدك.", hiDo: "سجّل", hiToday: "اليوم", hiOk: "معتمدة", hiCo: "شركات زرتها", hiCall: "اتصالات", hiQ: "عروض أسعار", hiDeal: "عقود شركات", hiFull: "اكتمل اليوم" },
    en: { h: "Challenge", sub: "11 days to shine · the GM follows you personally", reward: "🎯 We are betting on you, and you can do it 💪", soon: "Your challenge starts on Dec 21. Here is the first mission:", over: "The challenge has ended. Thank you; the result is with the GM.", today: "Today's mission", why: "Why?", goal: "Today's goal", proof: "Proof", send: "📷 Send mission proof", resend: "📷 Send it again", late: "Do it late (+5)", pend: "⏳ Sent, waiting for approval", ok: "✅ Approved", rej: "✗ Rejected, send it again", miss: "Missed", fut: "Not started", pts: "pts", myPts: "My points", lvl: "Level", streak: "Mission streak", mDone: "Missions", hitD: "Target days", bk: "New bookings", rev: "Haseelah revenue since Dec 21", of: "of", tgtD: "Haseelah's target today", vac: "Vacant units today", rules: "How your points work", r1: "Mission approved on its day +10 · late +5", r2: "Every day Haseelah hits its daily target +5", r3: "Each new booking: daily +3 · weekly +6 · monthly +10", days: "Your days", wait: "Not activated yet by management", pv: "Preview: not sent", omr: "OMR", next: "to next level", bet: "🎯 The bet", betQ: "Haseelah reaches", betW: "from Dec 21 to 31", betL: "Left", betN: "Needed per day from today", betWon: "🏆 You won the bet!", ind: "📍 Today's indicator", indM: "Mission", indR: "Today's revenue so far", indB: "Bet", done: "Done", hiH: "🏭 Haseelah special initiatives", hiS: "Haseelah is close to the industrial area and companies. Each approved initiative adds to your points.", hiDo: "Log", hiToday: "today", hiOk: "approved", hiCo: "Companies visited", hiCall: "Calls", hiQ: "Quotes", hiDeal: "Company deals", hiFull: "Done for today" },
    bn: { h: "চ্যালেঞ্জ", sub: "উজ্জ্বল হওয়ার ১১ দিন · জেনারেল ম্যানেজার নিজে দেখছেন", reward: "🎯 আমরা আপনার উপর বাজি ধরছি, আপনি পারবেন 💪", soon: "আপনার চ্যালেঞ্জ ২১ ডিসেম্বর শুরু। প্রথম কাজ:", over: "চ্যালেঞ্জ শেষ। ধন্যবাদ, ফলাফল ম্যানেজারের কাছে।", today: "আজকের কাজ", why: "কেন?", goal: "আজকের লক্ষ্য", proof: "প্রমাণ", send: "📷 প্রমাণ পাঠান", resend: "📷 আবার পাঠান", late: "দেরিতে করুন (+৫)", pend: "⏳ পাঠানো হয়েছে, অনুমোদনের অপেক্ষায়", ok: "✅ অনুমোদিত", rej: "✗ বাতিল, আবার পাঠান", miss: "বাদ গেছে", fut: "শুরু হয়নি", pts: "পয়েন্ট", myPts: "আমার পয়েন্ট", lvl: "লেভেল", streak: "কাজের ধারা", mDone: "কাজ", hitD: "লক্ষ্যের দিন", bk: "নতুন বুকিং", rev: "২১ ডিসেম্বর থেকে হাসিলার আয়", of: "এর মধ্যে", tgtD: "আজ হাসিলার লক্ষ্য", vac: "আজ খালি অ্যাপার্টমেন্ট", rules: "পয়েন্ট কীভাবে গণনা হয়", r1: "নিজের দিনে অনুমোদিত কাজ +১০ · দেরিতে +৫", r2: "যেদিন হাসিলা দৈনিক লক্ষ্য পূরণ করে +৫", r3: "প্রতিটি নতুন বুকিং: দৈনিক +৩ · সাপ্তাহিক +৬ · মাসিক +১০", days: "আপনার দিনগুলো", wait: "ব্যবস্থাপনা এখনো চালু করেনি", pv: "প্রিভিউ: পাঠানো হবে না", omr: "রিয়াল", next: "পরের লেভেলের জন্য", bet: "🎯 বাজি", betQ: "হাসিলা অর্জন করবে", betW: "২১ থেকে ৩১ ডিসেম্বর", betL: "বাকি", betN: "আজ থেকে প্রতিদিন দরকার", betWon: "🏆 আপনি বাজি জিতেছেন!", ind: "📍 আজকের সূচক", indM: "কাজ", indR: "আজকের আয় এখন পর্যন্ত", indB: "বাজি", done: "সম্পন্ন", hiH: "🏭 হাসিলার বিশেষ উদ্যোগ", hiS: "হাসিলা শিল্প এলাকা ও কোম্পানির কাছে। প্রতিটি অনুমোদিত উদ্যোগ আপনার পয়েন্টে যোগ হয়।", hiDo: "লিখুন", hiToday: "আজ", hiOk: "অনুমোদিত", hiCo: "কোম্পানি পরিদর্শন", hiCall: "কল", hiQ: "দামের প্রস্তাব", hiDeal: "কোম্পানি চুক্তি", hiFull: "আজকের সীমা পূর্ণ" }
  };

  /* ---------- الإعدادات ---------- */
  function cfg(D) {
    const r = ((D && D.actions) || []).find(a => a.id === "fqcfg"); let o = {}; try { o = JSON.parse((r && r.ar) || "{}") || {}; } catch (e) { o = {}; }
    return { on: o.on === 0 ? 0 : 1, name: o.name || "فؤاد", br: o.br || "b1", reward: o.reward || "", tgt: N(o.tgt), bet: N(o.bet), nsT: o.nsT === undefined ? NS0.t : N(o.nsT), nsA0: o.nsA0 === undefined ? NS0.a : N(o.nsA0), nsNow: N(o.nsNow), nsAt: o.nsAt || "" };
  }
  /* بطاقة الموظف لا تظهر إلا بعد فتح الحصاد من لوحة الإدارة */
  const open = D => String(CP.lgCfg(D).hv) === "1";
  const saveCfg = (A, g) => A("upsert", { table: "Actions", row: { id: "fqcfg", ic: "⭐", ar: JSON.stringify(g), en: "إعدادات تحدي فؤاد — لا تُعدَّل يدوياً", bn: "", pts: 0, cap: 0, cat: "auto", proof: "any", active: 0, order: 999 } });
  const hiRow = x => ({ id: x.id, ic: x.ic, ar: "🏭 مبادرة الحصيلة: " + x.L.ar.t, en: "Haseelah initiative: " + x.L.en.t, bn: "হাসিলা উদ্যোগ: " + x.L.bn.t, pts: 0, cap: x.cap, cat: "book", proof: "img", active: 1, order: 996 });
  const missing = D => M.concat(HI).filter(m => !((D && D.actions) || []).some(a => a.id === m.id));
  const actRow = m => ({ id: m.id, ic: m.ic, ar: "⭐ مهمة " + m.d.slice(8) + " ديسمبر: " + m.L.ar.t, en: "Special mission: " + m.L.en.t, bn: "বিশেষ কাজ: " + m.L.bn.t, pts: 0, cap: 1, cat: "book", proof: "img", active: 1, order: 997 });
  /* يُستدعى عند فتح لوحة الإدارة: يضيف بنود المهام الناقصة (نقاطها 0) حتى يستطيع الفرع إرسال الإثبات */
  async function sync(D, A) { if (!cfg(D).on) return 0; const ms = missing(D); for (const m of ms) await A("upsert", { table: "Actions", row: m.d ? actRow(m) : hiRow(m) }).catch(() => {}); return ms.length; }

  /* ---------- الحساب ---------- */
  const todayOf = D => (D && D.today) || CP.today();
  const missionOf = d => M.find(m => m.d === d);
  function stats(D, ents) {
    const g = cfg(D), br = g.br, td = todayOf(D), R = CP.revenue(D).rev, days = M.map(m => m.d), n = days.length;
    const bm = (D.branches || []).find(b => b.id === br) || {}, monthly = N(bm.monthly);
    const nsGap = g.nsT - g.nsA0;
    let tgt = g.tgt > 0 ? g.tgt * n : nsGap > 0 ? nsGap : monthly - CP.range("2026-12-01", BASE).reduce((s, d) => s + (R[br + "|" + d] || 0), 0);
    if (!(tgt > 0)) tgt = monthly / 31 * n;
    const dT = tgt / n, E = (ents || D.entries || []).filter(e => e.branchId === br && /^fq_/.test(e.refId || ""));
    const rank = { ok: 3, pending: 2, rejected: 1 };
    const K = (D.contracts || []).filter(k => k.branchId === br && N(k.isNew) === 1 && k.status !== "void" && String(k.createdDate || "").slice(0, 10) >= FROM && String(k.createdDate || "").slice(0, 10) <= TO);
    const kPts = k => (k.kind === "month" || N(k.days) >= 28) ? P.month : (k.kind === "week" || N(k.days) >= 7) ? P.week : P.night;
    const rows = M.map(m => {
      const es = E.filter(e => e.refId === m.id && e.status !== "void").sort((a, b) => (rank[b.status] || 0) - (rank[a.status] || 0) || String(b.createdAt || "").localeCompare(String(a.createdAt || "")));
      const e = es[0] || null, st = e ? e.status : (m.d < td ? "miss" : m.d === td ? "today" : "fut"), late = !!(e && String(e.date).slice(0, 10) > m.d);
      const closed = m.d < td, rev = R[br + "|" + m.d] || 0, hit = closed && dT > 0 && rev >= dT;
      const bks = K.filter(k => String(k.createdDate).slice(0, 10) === m.d), bkP = bks.reduce((s, k) => s + kPts(k), 0);
      const mp = st === "ok" ? (late ? P.late : P.on) : 0;
      return { m, e, st, late, closed, rev, hit, bk: bks.length, bkP, mp, pts: mp + (hit ? P.hit : 0) + bkP };
    });
    const done = r => r.st === "ok" || r.st === "pending";
    let streak = 0; { let i = rows.findIndex(r => r.m.d === td); if (i < 0) i = td > TO ? rows.length - 1 : -1; if (i >= 0 && !done(rows[i])) i--; while (i >= 0 && done(rows[i])) { streak++; i--; } }
    const HE = (ents || D.entries || []).filter(e => e.branchId === br && /^fh_/.test(e.refId || "") && e.status !== "void" && e.status !== "rejected" && String(e.date).slice(0, 10) >= FROM && String(e.date).slice(0, 10) <= TO);
    const hi = HI.map(x => { const es = HE.filter(e => e.refId === x.id), okN = es.filter(e => e.status === "ok").length; return { x, ok: okN, pend: es.length - okN, today: es.filter(e => String(e.date).slice(0, 10) === td).length, pts: okN * x.pts }; });
    const hiPts = hi.reduce((s, r) => s + r.pts, 0), hiN = id => { const r = hi.find(z => z.x.id === id); return r ? r.ok + r.pend : 0; };
    const pts = rows.reduce((s, r) => s + r.pts, 0) + hiPts, closedN = rows.filter(r => r.closed).length;
    const revDone = rows.filter(r => r.closed).reduce((s, r) => s + r.rev, 0), revAll = rows.reduce((s, r) => s + r.rev, 0);
    const lv = LV.find(x => pts >= x[0]), nx = LV.slice().reverse().find(x => x[0] > pts);
    const fromNs = g.nsNow > 0, betRev = fromNs ? Math.max(0, g.nsNow - g.nsA0) : revAll;
    const bet = Math.round(g.bet > 0 ? g.bet : tgt), left = Math.max(0, bet - betRev), dl = rows.filter(r => r.m.d >= td).length, todayR = rows.find(r => r.m.d === td);
    const betPct = bet ? Math.min(1, betRev / bet) : 0, need = dl ? left / dl : 0;
    return { hi, hiPts, hiN, hiPend: hi.reduce((s, r) => s + r.pend, 0), bet, left, dl, need, betPct, won: bet > 0 && betRev >= bet, betRev, fromNs, todayR, g, td, rows, n, pts, pend: rows.filter(r => r.st === "pending").length + hi.reduce((s, r) => s + r.pend, 0), mDone: rows.filter(r => r.st === "ok").length, hitN: rows.filter(r => r.hit).length, closedN, bkN: K.length, bkPts: K.reduce((s, k) => s + kPts(k), 0), revDone, revAll, revT: dT * closedN, tgt, dT, streak, lv, nx, started: td >= FROM, ended: td > TO };
  }
  const vacOf = (D, br) => { const v = (CP.lgCfg(D).vac || {})[br]; return v ? { n: (v.free || []).length, d: v.d } : null; };

  /* ---------- الشكل ---------- */
  function css() {
    if (document.getElementById("fqcss")) return; const s = document.createElement("style"); s.id = "fqcss";
    s.textContent = `.fq{border:3px solid #f2b544;background:linear-gradient(160deg,#fffaf0,#fff);border-radius:18px;padding:14px;margin:12px 0;position:relative;overflow:hidden}
.fq .fqh{display:flex;gap:10px;align-items:center}.fq .fqh .fqi{font-size:34px;line-height:1}.fq h2{margin:0;color:#155e5c;font-size:19px}.fq .fqs{margin:2px 0 0;font-size:12.5px;color:#7a5a12;font-weight:700}
.fq .fqr{background:#155e5c;color:#ffe7ae;border-radius:12px;padding:7px 10px;font-size:13px;font-weight:700;margin:10px 0}
.fq .fqk{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:8px 0}.fq .fqk div{background:#fff;border:1px solid #f0d9a8;border-radius:12px;padding:6px 4px;text-align:center}.fq .fqk b{display:block;font-size:18px;color:#155e5c}.fq .fqk small{font-size:11px;color:#6b6b6b}
.fq .fqm{background:#fff;border:2px dashed #155e5c55;border-radius:14px;padding:10px 12px;margin:10px 0}.fq .fqm h3{margin:0 0 4px;font-size:16px}.fq .fqm ol{margin:6px 0;padding-inline-start:20px;line-height:1.85}.fq .fqm .fqw{color:#555;font-size:13px;margin:0}
.fq .fqtag{display:inline-block;background:#eef7f3;border-radius:99px;padding:3px 10px;font-size:12.5px;margin:2px 0 2px 4px}
.fq .fqbar{height:10px;background:#eee;border-radius:99px;overflow:hidden;margin:4px 0}.fq .fqbar i{display:block;height:100%;background:linear-gradient(90deg,#2e9d57,#f2b544);border-radius:99px}
.fq .fqd{display:flex;gap:4px;overflow-x:auto;padding:4px 0}.fq .fqd button{flex:0 0 auto;min-width:46px;border:1px solid #ddd;background:#fff;border-radius:10px;padding:4px 2px;font:inherit;font-size:11px;cursor:pointer;line-height:1.3}.fq .fqd button.on{border:2px solid #155e5c}.fq .fqd button b{display:block;font-size:15px}
.fq .fqbet{background:#155e5c;color:#fff;border-radius:16px;padding:12px;margin:10px 0}.fq .fqbet .big{font-size:26px;font-weight:800;color:#ffd98a}.fq .fqbet .fqbar{background:#ffffff33;height:14px}.fq .fqbet small{color:#d9efe9}
.fq .fqin{display:grid;grid-template-columns:repeat(2,1fr);gap:6px;background:#eef7f3;border-radius:14px;padding:8px;margin:8px 0}.fq .fqin div{font-size:12.5px}.fq .fqin b{font-size:15px;color:#155e5c}
.fq .fqhi{background:#fff;border:2px solid #155e5c33;border-radius:14px;padding:10px;margin:10px 0}.fq .fqrow{display:flex;gap:8px;align-items:center;border-top:1px solid #eee;padding:7px 0}.fq .fqri{font-size:24px}.fq .fqrt{flex:1;line-height:1.4}.fq .fqrt b{font-size:13.5px}.fq .fqrt small{display:block;font-size:11.5px;color:#777}
.fq .fqst{font-weight:800;margin:6px 0}.fq details{margin-top:8px;font-size:12.5px;line-height:1.8}.fq .fqgo{width:100%;margin-top:6px}
.fqa table{width:100%;border-collapse:collapse;font-size:13px}.fqa th,.fqa td{border-bottom:1px solid #eee;padding:6px 4px;text-align:start;vertical-align:top}.fqa th{background:#f6f1e4}
.fqa .fqp{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0}.fqa .fqp img{width:84px;height:84px;object-fit:cover;border-radius:8px;border:1px solid #ddd}
.fqa .fqf{display:grid;grid-template-columns:1fr 1fr;gap:8px}.fqa .fqf label{font-size:12.5px;font-weight:700}.fqa .fqf input,.fqa .fqf select{width:100%}
.fqa textarea{width:100%;min-height:170px;font:inherit;font-size:13px;line-height:1.7}`;
    document.head.appendChild(s);
  }
  const stIc = { ok: "✅", pending: "⏳", rejected: "✗", miss: "—", today: "⭕", fut: "🔒" };
  const LT = (m, lang) => m.L[lang] || m.L.ar;
  let SEL = "";

  /** بطاقة الموظف داخل صفحة الفرع. o: {entries, pv} */
  function box(D, lang, S, o) {
    o = o || {}; if (!D || !S || S.role !== "sales") return "";
    const g = cfg(D); if (!g.on || S.id !== g.br || !(open(D) || o.pv)) return "";
    css(); const X = TX[lang] || TX.ar, st = stats(D, o.entries), F = v => CP.fmt(Math.round(v));
    const vac = vacOf(D, g.br), defD = st.started ? (st.ended ? TO : st.td) : FROM; if (!SEL || !missionOf(SEL)) SEL = defD;
    const r = st.rows.find(x => x.m.d === SEL) || st.rows[0], m = r.m, L = LT(m, lang), has = (D.actions || []).some(a => a.id === m.id);
    const head = `<div class="fqh"><span class="fqi">⭐</span><div><h2>${X.h} ${esc(g.name)}</h2><p class="fqs">${X.sub}</p></div></div><div class="fqr">${X.reward}</div>`;
    if (st.ended && !o.pv) return `<div class="fq" id="fqbox">${head}<p>${X.over}</p><div class="fqk"><div><b>${st.pts}</b><small>${X.myPts}</small></div><div><b>${st.mDone}/${st.n}</b><small>${X.mDone}</small></div><div><b>${st.hitN}</b><small>${X.hitD}</small></div><div><b>${st.bkN}</b><small>${X.bk}</small></div></div></div>`;
    const btn = () => {
      if (r.st === "fut") return "";
      if (r.st === "ok") return `<div class="fqst">${X.ok}${r.late ? " · +5" : ""}</div>`;
      if (r.st === "pending") return `<div class="fqst">${X.pend}</div>`;
      if (!has) return `<div class="fqst">🔒 ${X.wait}</div>`;
      const lbl = r.st === "rejected" ? X.resend : r.st === "miss" ? X.late : X.send;
      return `${r.st === "rejected" ? `<div class="fqst" style="color:#c0392b">${X.rej}</div>` : ""}<button class="btn fqgo" data-fqgo="${m.id}">${lbl}</button>`;
    };
    const pc = st.revT ? Math.min(100, Math.round(st.revDone / st.revT * 100)) : 0, bp = Math.round(st.betPct * 100), tr = st.todayR;
    const betH = `<div class="fqbet"><b>${X.bet}</b><div>${X.betQ} <span class="big">${F(st.bet)}</span> ${X.omr} ${X.betW}</div>${st.started ? `<div class="fqbar"><i style="width:${bp}%"></i></div><small>${st.won ? X.betWon : `${bp}% · ${X.betL} ${F(st.left)} ${X.omr} · ${X.betN}: <b style="color:#ffd98a">${F(st.need)}</b>`}</small>` : ""}</div>`;
    const indH = st.started && tr ? `<div class="fqin"><div>${X.indM}<br><b>${stIc[tr.st] || ""} ${tr.st === "ok" || tr.st === "pending" ? X.done : tr.m.ic}</b></div><div>${X.indR}<br><b>${F(tr.rev)} / ${F(st.dT)}</b></div><div>${X.streak}<br><b>🔥 ${st.streak}</b></div><div>${X.indB}<br><b>${bp}%</b></div></div>` : "";
    return `<div class="fq" id="fqbox">${head}${betH}${indH ? `<small class="mut">${X.ind}</small>${indH}` : ""}
    ${st.started ? `<div class="fqk"><div><b>${st.pts}</b><small>${X.myPts}</small></div><div><b>${st.lv[1]}</b><small>${st.lv[2][lang] || st.lv[2].ar}</small></div><div><b>🔥 ${st.streak}</b><small>${X.streak}</small></div><div><b>${st.mDone}/${st.n}</b><small>${X.mDone}</small></div></div>
    <div class="fqk"><div><b>${st.hitN}/${st.closedN}</b><small>${X.hitD}</small></div><div><b>${st.bkN}</b><small>${X.bk}</small></div><div><b>${F(st.dT)}</b><small>${X.tgtD}</small></div><div><b>${vac && vac.d === st.td ? vac.n : "—"}</b><small>${X.vac}</small></div></div>
    ${st.closedN ? `<small class="mut">${X.rev}: <b>${F(st.revDone)}</b> ${X.of} ${F(st.revT)} ${X.omr} (${pc}%)</small><div class="fqbar"><i style="width:${pc}%"></i></div>` : ""}
    ${st.nx ? `<small class="mut">${st.nx[1]} ${st.nx[0] - st.pts} ${X.pts} ${X.next}</small>` : ""}` : `<p style="margin:6px 0;font-weight:700">${X.soon}</p>`}
    <div class="fqm"><small class="mut">${SEL === st.td ? X.today : CP.dayName(m.d, lang) + " " + CP.short(m.d)} ${stIc[r.st] || ""}</small><h3>${m.ic} ${esc(L.t)}</h3><p class="fqw">💡 ${esc(L.w)}</p>
      <ol>${L.s.map(x => `<li>${esc(x)}</li>`).join("")}</ol>
      <span class="fqtag">🎯 ${X.goal}: <b>${esc(L.g)}</b></span><span class="fqtag">📷 ${X.proof}: ${esc(L.p)}</span>${btn()}</div>
    ${st.started ? `<div class="fqhi"><b>${X.hiH}</b><p class="fqw" style="margin:2px 0 6px">${X.hiS}</p><div class="fqk">${[["fh_visit", X.hiCo], ["fh_call", X.hiCall], ["fh_quote", X.hiQ], ["fh_deal", X.hiDeal]].map(z => `<div><b>${st.hiN(z[0])}</b><small>${z[1]}</small></div>`).join("")}</div>
      ${st.hi.map(r => { const L2 = r.x.L[lang] || r.x.L.ar, full = r.today >= r.x.cap; return `<div class="fqrow"><span class="fqri">${r.x.ic}</span><div class="fqrt"><b>${esc(L2.t)}</b><small>${HK[r.x.k][lang] || HK[r.x.k].ar} · +${r.x.pts} · ${X.hiToday} ${r.today}/${r.x.cap}${r.ok ? ` · ✅ ${r.ok}` : ""}${r.pend ? ` · ⏳ ${r.pend}` : ""}</small></div>${full ? `<small class="mut">${X.hiFull}</small>` : `<button class="btn sm" data-fhgo="${r.x.id}">${X.hiDo}</button>`}</div>`; }).join("")}</div>` : ""}
    <small class="mut">${X.days}</small><div class="fqd">${st.rows.map(x => `<button data-fqday="${x.m.d}" class="${x.m.d === SEL ? "on" : ""}"><b>${x.m.d === st.td && x.st === "today" ? x.m.ic : stIc[x.st] || ""}</b>${x.m.d.slice(8)}</button>`).join("")}</div>
    <details><summary>${X.rules}</summary>${X.r1}<br>${X.r2}<br>${X.r3}</details></div>`;
  }
  /** ctx: {D, lang, open(o), toast, pv, redraw} */
  function bind(root, ctx) {
    const R = root || document;
    R.querySelectorAll("[data-fqday]").forEach(b => b.onclick = () => { SEL = b.dataset.fqday; const el = R.querySelector("#fqbox"); if (el && ctx.redraw) { ctx.redraw(); const n = document.getElementById("fqbox"); if (n) n.scrollIntoView({ block: "nearest" }); } });
    R.querySelectorAll("[data-fhgo]").forEach(b => b.onclick = () => {
      const X = TX[ctx.lang] || TX.ar; if (ctx.pv) return ctx.toast(X.pv);
      const x = HI.find(z => z.id === b.dataset.fhgo); if (!x) return; if (!(ctx.D.actions || []).some(a => a.id === x.id)) return ctx.toast(X.wait);
      const L = x.L[ctx.lang] || x.L.ar; ctx.open({ kind: "action", refId: x.id, title: x.ic + " " + L.t, pts: x.pts, ptsLabel: "🏭 +" + x.pts + " " + X.myPts, ic: x.ic, hint: X.proof + ": " + L.p, needPhoto: true, how: L.s, note: L.r });
    });
    R.querySelectorAll("[data-fqgo]").forEach(b => b.onclick = () => {
      const X = TX[ctx.lang] || TX.ar; if (ctx.pv) return ctx.toast(X.pv);
      const m = M.find(x => x.id === b.dataset.fqgo); if (!m) return; const a = (ctx.D.actions || []).find(x => x.id === m.id); if (!a) return ctx.toast(X.wait);
      const L = LT(m, ctx.lang), late = m.d < todayOf(ctx.D);
      ctx.open({ kind: "action", refId: m.id, title: m.ic + " " + L.t, pts: late ? P.late : P.on, ptsLabel: "⭐ " + (late ? "+5" : "+10") + " " + X.myPts, ic: "⭐", hint: X.proof + ": " + L.p, needPhoto: true, how: L.s.map((x, i) => (i + 1) + ". " + x).join("\n") + "\n🎯 " + X.goal + ": " + L.g });
    });
  }

  /* ---------- لوحة الإدارة ---------- */
  function summary(D) {
    const st = stats(D), g = st.g, F = v => CP.fmt(Math.round(v)), pc = st.revT ? Math.round(st.revDone / st.revT * 100) : 0;
    const best = st.rows.filter(r => r.closed).sort((a, b) => b.rev - a.rev)[0];
    const lines = [`⭐ تحدي ${g.name} · الحصيلة — حتى ${CP.short(st.td)}`, `🎯 الرهان: ${F(st.bet)} ر.ع من 21 إلى 31 ديسمبر · المحقق ${F(st.betRev)}${st.fromNs ? " (نت سويت " + CP.short(g.nsAt || st.td) + ")" : ""} (${Math.round(st.betPct * 100)}%)${st.won ? " 🏆 تحقق الرهان" : ` · الباقي ${F(st.left)} ر.ع`}`, `• المهام المعتمدة: ${st.mDone} من ${st.n}${st.pend ? ` (+${st.pend} بانتظار الاعتماد)` : ""}`, `• سلسلة المهام: ${st.streak} يوم`, `• أيام تحقيق الهدف: ${st.hitN} من ${st.closedN}`, `• حجوزات جديدة منذ 21 ديسمبر: ${st.bkN}`, `• الشركات: ${st.hiN("fh_visit")} زيارة · ${st.hiN("fh_call")} اتصال · ${st.hiN("fh_quote")} عرض سعر · ${st.hiN("fh_deal")} عقد`, `• تعاون الفروع: ${st.hiN("fh_coop_in")} ضيف محوّل · ${st.hiN("fh_coop_team")} نزول مشترك`, `• إيراد الحصيلة: ${F(st.revDone)} ر.ع من هدف ${F(st.revT)} ر.ع للأيام المنتهية (${pc}%)`, `• الرصيد: ${st.pts} نقطة · المستوى ${st.lv[1]} ${st.lv[2].ar}`];
    if (best) lines.push(`• أفضل يوم: ${CP.short(best.m.d)} بإيراد ${F(best.rev)} ر.ع`);
    const nx = st.rows.find(r => r.m.d === st.td); if (nx) lines.push(`• مهمة اليوم: ${nx.m.ic} ${nx.m.L.ar.t}`);
    return lines.join("\n");
  }
  /** ctx: {getD, A, toast, hero, bindHero, refresh, back} */
  function admin(ctx) {
    css(); let busy = false;
    const draw = () => {
      const D = ctx.getD(); if (!D) return; const st = stats(D), g = st.g, F = v => CP.fmt(Math.round(v)), ms = missing(D), td = st.td;
      const bs = (D.branches || []).filter(b => /^b\d+$/.test(b.id));
      const pend = (D.entries || []).filter(e => e.branchId === g.br && /^f[qh]_/.test(e.refId || "") && e.status === "pending").sort((a, b) => String(a.createdAt || "").localeCompare(String(b.createdAt || "")));
      const pc = st.revT ? Math.round(st.revDone / st.revT * 100) : 0, stTx = { ok: "✅ معتمدة", pending: "⏳ بانتظارك", rejected: "✗ مرفوضة", miss: "— فاتت", today: "⭕ اليوم", fut: "🔒" };
      document.getElementById("app").innerHTML = ctx.hero("⭐ تحدي " + g.name + " · الحصيلة") + `<main class="wrap fqa"><p><button class="btn sec sm" id="fqback">↩ القوالب</button></p>
      <div class="card" style="border:2px solid ${g.on ? "#2e9d57" : "#bbb"}"><h2>⭐ تحدي ${esc(g.name)} · نظام جانبي خاص <small style="font-size:13px">${!g.on ? "⏸️ مخفي" : open(D) ? "🟢 ظاهر في صفحة الفرع" : "🔒 يظهر للفرع مع فتح الحصاد"}</small></h2>
        <p class="sub" style="line-height:1.9">مهمة يومية واحدة من 21 إلى 31 ديسمبر تستهدف الشقق الفاضية في الحصيلة. يرسل ${esc(g.name)} الإثبات بالصورة من صفحة الفرع، وتعتمده أنت هنا. هذه المهام <b>منفصلة تماماً</b> عن الحصاد والدوري: نقاطها في النظام صفر ولا تغيّر ترتيب أي فرع. الرصيد هنا شخصي لـ ${esc(g.name)} فقط.</p>
        ${ms.length ? `<p style="color:#c0392b;font-weight:700">⚠️ ${ms.length} من مهام التحدي لم تُضف بعد للنظام، فلن يستطيع الفرع إرسالها. <button class="btn sm" id="fqseed">🌱 إضافة المهام الآن</button></p>` : `<p class="mut">✅ المهام الـ 11 ومبادرات الحصيلة الـ ${HI.length} جاهزة في النظام.</p>`}</div>
      <div class="card"><h2>📊 النتيجة حتى ${CP.short(td)}</h2><div class="kpis" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px">
        ${[["🎯 الرهان", F(st.bet) + " ر.ع"], ["المحقق من الرهان", F(st.betRev) + " (" + Math.round(st.betPct * 100) + "%)" + (st.fromNs ? " · نت سويت" : " · من العقود")], ["المطلوب يومياً للرهان", F(st.need)], ["الرصيد", st.pts + " نقطة"], ["المستوى", st.lv[1] + " " + st.lv[2].ar], ["المهام المعتمدة", st.mDone + " / " + st.n], ["بانتظار اعتمادك", st.pend], ["سلسلة المهام", "🔥 " + st.streak], ["أيام الهدف", st.hitN + " / " + st.closedN], ["حجوزات جديدة", st.bkN], ["الإيراد مقابل الهدف", F(st.revDone) + " / " + F(st.revT) + " (" + pc + "%)"]].map(k => `<div style="background:#f6f1e4;border-radius:12px;padding:8px;text-align:center"><small class="mut">${k[0]}</small><b style="display:block;font-size:17px">${k[1]}</b></div>`).join("")}</div>
        <p class="mut" style="font-size:12.5px;margin:8px 0 0">هدف الحصيلة اليومي في التحدي: <b>${F(st.dT)} ر.ع</b> ${g.tgt ? "(محدد يدوياً)" : "(الرهان ÷ 11)"}. النقاط: مهمة في يومها 10، متأخرة 5، يوم هدف 5، حجز جديد 3 / أسبوعي 6 / شهري 10.</p></div>
      <div class="card"><h2>✅ إثباتات بانتظار الاعتماد (${pend.length})</h2>${pend.length ? pend.map(e => { const m = M.find(x => x.id === e.refId) || HI.find(x => x.id === e.refId) || { ic: "⭐", L: { ar: { t: e.refId } }, d: "" }, ph = String(e.proofs || "").split("|").filter(Boolean);
        return `<div style="border:1px solid #eee;border-radius:12px;padding:10px;margin:8px 0"><b>${m.ic} ${esc(m.L.ar.t)}</b> <small class="mut">${m.d ? "مهمة " + CP.short(m.d) : "مبادرة الحصيلة +" + m.pts} · أُرسلت ${CP.short(String(e.date).slice(0, 10))}${m.d && String(e.date).slice(0, 10) > m.d ? " · متأخرة" : ""}${e.by ? " · " + esc(e.by) : ""}</small>${e.note ? `<p style="white-space:pre-line;margin:6px 0">${esc(e.note)}</p>` : ""}<div class="fqp">${ph.map(p => `<a href="${esc(CP.proofLink(p))}" target="_blank" rel="noopener"><img src="${esc(CP.proofUrl(p, 300))}" alt=""></a>`).join("")}</div><div style="display:flex;gap:8px"><button class="btn sm" data-fqok="${esc(e.id)}">✅ اعتماد</button><button class="btn sm sec" style="color:#c0392b" data-fqno="${esc(e.id)}">✗ رفض</button></div></div>`; }).join("") : `<p class="mut">لا شيء بانتظارك.</p>`}</div>
      <div class="card"><h2>🗓️ سجل ${esc(g.name)} يوماً بيوم</h2><div style="overflow-x:auto"><table><tr><th>اليوم</th><th>المهمة</th><th>الحالة</th><th>الإيراد / الهدف</th><th>حجوزات</th><th>نقاط</th></tr>
        ${st.rows.map(r => `<tr${r.m.d === td ? ' style="background:#fffaf0"' : ""}><td>${CP.dayName(r.m.d, "ar")} ${CP.short(r.m.d)}</td><td>${r.m.ic} ${esc(r.m.L.ar.t)}</td><td>${stTx[r.st] || r.st}${r.late && r.st === "ok" ? " (متأخرة)" : ""}</td><td>${r.closed ? `${F(r.rev)} / ${F(st.dT)} ${r.hit ? "✅" : "❌"}` : r.m.d === td ? `${F(r.rev)} حتى الآن` : "—"}</td><td>${r.bk || "—"}</td><td><b>${r.pts || "—"}</b></td></tr>`).join("")}
        <tr style="font-weight:800"><td colspan="3">المجموع</td><td>${F(st.revDone)} / ${F(st.revT)}</td><td>${st.bkN}</td><td>${st.pts}</td></tr></table></div></div>
      <div class="card"><h2>🏭 مبادرات الحصيلة الخاصة</h2><p class="mut" style="font-size:12.5px">للحصيلة فقط. تُعتمد هنا، ونقاطها لرصيد ${esc(g.name)} الشخصي، ولا تدخل الحصاد ولا الدوري.</p><div style="overflow-x:auto"><table><tr><th>المبادرة</th><th>النوع</th><th>نقاط</th><th>حد يومي</th><th>معتمدة</th><th>بانتظارك</th></tr>${st.hi.map(r => `<tr><td>${r.x.ic} ${esc(r.x.L.ar.t)}</td><td>${HK[r.x.k].ar}</td><td>+${r.x.pts}</td><td>${r.x.cap}</td><td><b>${r.ok}</b></td><td>${r.pend || "—"}</td></tr>`).join("")}<tr style="font-weight:800"><td colspan="4">نقاط المبادرات</td><td colspan="2">${st.hiPts}</td></tr></table></div></div>
      <div class="card"><h2>📝 ملخص للمدير العام</h2><p class="mut" style="font-size:12.5px">جاهز للنسخ إلى الواتساب.</p><textarea id="fqsum" readonly>${esc(summary(D))}</textarea><button class="btn sm" id="fqcopy">📋 نسخ الملخص</button></div>
      <div class="card"><h2>⚙️ الإعدادات</h2><div class="fqf">
        <div><label>إظهار التحدي في صفحة الفرع</label><select id="fq_on"><option value="1"${g.on ? " selected" : ""}>🟢 يظهر مع فتح الحصاد</option><option value="0"${g.on ? "" : " selected"}>⏸️ مخفي</option></select></div>
        <div><label>اسم الموظف</label><input id="fq_name" value="${esc(g.name)}" maxlength="40"></div>
        <div><label>الفرع</label><select id="fq_br">${bs.map(b => `<option value="${b.id}"${b.id === g.br ? " selected" : ""}>${esc(b.name_ar)}</option>`).join("")}</select></div>
        <div><label>هدف ديسمبر للحصيلة في نت سويت (ر.ع)</label><input id="fq_nsT" type="number" min="0" inputmode="decimal" value="${g.nsT || ""}"></div>
        <div><label>المحقق في نت سويت يوم 20 ديسمبر (بداية التحدي)</label><input id="fq_nsA0" type="number" min="0" inputmode="decimal" value="${g.nsA0 || ""}"></div>
        <div style="grid-column:1/-1;background:#eef7f3;border-radius:12px;padding:8px"><label>📊 المحقق في نت سويت اليوم (من تقرير «محقق وأهداف البنايات») · حدّثه كل صباح ليتحرك الرهان بأرقام الإدارة</label><input id="fq_nsNow" type="number" min="0" inputmode="decimal" value="${g.nsNow || ""}" placeholder="مثال: 8900.50"><small class="mut">${g.nsNow ? "آخر تحديث " + CP.short(g.nsAt) : "فارغ = يُحسب من العقود المسجلة في النظام"}</small></div>
        <div><label>مبلغ الرهان يدوياً (ر.ع) · فارغ = هدف نت سويت − المحقق يوم 20</label><input id="fq_bet" type="number" min="0" inputmode="decimal" value="${g.bet || ""}"></div>
        <div><label>هدف يومي يدوي (ر.ع) · اتركه فارغاً للحساب التلقائي</label><input id="fq_tgt" type="number" min="0" inputmode="decimal" value="${g.tgt || ""}"></div></div>
        <p><button class="btn" id="fqsave">💾 حفظ الإعدادات</button></p></div>
      <div class="card"><h2>📋 خطة المهام الـ 11</h2>${M.map(m => `<details style="margin:6px 0"><summary><b>${CP.short(m.d)}</b> ${m.ic} ${esc(m.L.ar.t)}</summary><p class="mut" style="margin:4px 0">💡 ${esc(m.L.ar.w)}</p><ol style="line-height:1.8">${m.L.ar.s.map(x => `<li>${esc(x)}</li>`).join("")}</ol><small>🎯 ${esc(m.L.ar.g)} · 📷 ${esc(m.L.ar.p)}</small></details>`).join("")}</div>
      </main>`;
      if (ctx.bindHero) try { ctx.bindHero(); } catch (e) {}
      const $ = s => document.querySelector(s), run = async (fn, msg) => { if (busy) return; busy = true; try { const ok = await fn(); if (ok !== false) { ctx.toast(msg); await ctx.refresh(); } } finally { busy = false; draw(); window.scrollTo({ top: 0 }); } };
      $("#fqback").onclick = () => ctx.back();
      const sd = $("#fqseed"); if (sd) sd.onclick = () => run(() => sync(D, ctx.A), "🌱 أُضيفت المهام");
      $("#fqsave").onclick = () => run(async () => { const r = await saveCfg(ctx.A, { on: $("#fq_on").value === "1" ? 1 : 0, name: $("#fq_name").value.trim() || "فؤاد", br: $("#fq_br").value, reward: "", tgt: N($("#fq_tgt").value), bet: N($("#fq_bet").value), nsT: N($("#fq_nsT").value), nsA0: N($("#fq_nsA0").value), nsNow: N($("#fq_nsNow").value), nsAt: N($("#fq_nsNow").value) !== g.nsNow ? CP.today() : g.nsAt }); if (!(r && r.ok)) { ctx.toast("⚠️ لم يُحفظ"); return false; } }, "تم الحفظ ✅");
      $("#fqcopy").onclick = () => { const t = $("#fqsum"); t.select(); try { navigator.clipboard.writeText(t.value).then(() => ctx.toast("📋 نُسخ"), () => { document.execCommand("copy"); ctx.toast("📋 نُسخ"); }); } catch (e) { document.execCommand("copy"); ctx.toast("📋 نُسخ"); } };
      document.querySelectorAll("[data-fqok]").forEach(b => b.onclick = () => run(async () => { const r = await ctx.A("review", { ids: [b.dataset.fqok], status: "ok" }); if (!(r && r.ok)) { ctx.toast("⚠️ لم يُعتمد"); return false; } }, "✅ اعتُمدت"));
      document.querySelectorAll("[data-fqno]").forEach(b => b.onclick = () => { const why = (prompt("سبب الرفض (يظهر للموظف):") || "").trim(); if (!why) return; run(async () => { const r = await ctx.A("review", { ids: [b.dataset.fqno], status: "rejected", reviewNote: why }); if (!(r && r.ok)) { ctx.toast("⚠️ لم يُرفض"); return false; } }, "تم الرفض"); });
    };
    draw();
    const D0 = ctx.getD(); if (D0 && missing(D0).length && cfg(D0).on) sync(D0, ctx.A).then(n => { if (n) ctx.refresh().then(draw); });
    return draw;
  }

  /* بنود التحدي بنود نظامية: لا تظهر في قوائم المبادرات ولا تُحسب في الحصاد */
  if (window.CPL && typeof CPL.SYS === "function" && !CPL.SYS.fq) { const o = CPL.SYS; CPL.SYS = id => o(id) || /^f[qh]/.test(id || ""); CPL.SYS.fq = 1; }

  window.CPF = { M, HI, FROM, TO, P, cfg, stats, box, bind, admin, summary, sync, missing };
})();
