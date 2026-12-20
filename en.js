// الترجمة الإنجليزية للتطبيق — تشتغل بس لما تختارين English من الإعدادات ← المزيد ← اللغة
// النصوص العربية هي المفتاح، والإنجليزي هو اللي يطلع بدالها
(function () {
  const AR = /[\u0600-\u06FF]/;
  const DAY = { 'الأحد': 'Sun', 'الاثنين': 'Mon', 'الإثنين': 'Mon', 'الثلاثاء': 'Tue', 'الأربعاء': 'Wed', 'الخميس': 'Thu', 'الجمعة': 'Fri', 'السبت': 'Sat' };
  const DAYF = { 'الأحد': 'Sunday', 'الاثنين': 'Monday', 'الإثنين': 'Monday', 'الثلاثاء': 'Tuesday', 'الأربعاء': 'Wednesday', 'الخميس': 'Thursday', 'الجمعة': 'Friday', 'السبت': 'Saturday' };
  const MEALTO = { 'للفطور': 'breakfast', 'للغداء': 'lunch', 'للعشاء': 'dinner', 'للسناك': 'snacks' };
  const MET = {
    'مشي عادي': 'Walking', 'مشي سريع': 'Brisk walking', 'جري': 'Running', 'دراجة': 'Cycling', 'سباحة': 'Swimming',
    'وزن الحديد': 'Weight training', 'تمارين HIIT': 'HIIT', 'إيروبكس / زومبا': 'Aerobics / Zumba', 'نط حبل': 'Jump rope',
    'بيلاتس': 'Pilates', 'يوغا': 'Yoga', 'إطالة ومرونة': 'Stretching', 'بادل / تنس': 'Padel / tennis', 'هايكنغ': 'Hiking',
    'تمارين منزلية': 'Home workout', 'شغل البيت': 'Housework'
  };
  const INT = { 'عالية': 'high', 'خفيفة': 'light', 'متوسطة': 'moderate' };

  const X = Object.assign({}, DAY, MET, {
    // عام
    'سعراتي': 'Sa3rati', 'الإعدادات': 'Settings', 'لحظة…': 'One moment…', 'الأقسام': 'Sections', 'نافذة': 'Dialog',
    'اليوم': 'Today', 'أمس': 'Yesterday', 'صيامي': 'Fasting', 'تماريني': 'Workouts', 'وصفاتي': 'Recipes', 'تقدمي': 'Progress', 'المدرب': 'Coach',
    'الفطور': 'Breakfast', 'الغداء': 'Lunch', 'العشاء': 'Dinner', 'سناك': 'Snack',
    'خامل (شغل مكتبي بدون رياضة)': 'Sedentary (desk job, no exercise)',
    'خفيف (رياضة ١–٣ أيام بالأسبوع)': 'Light (exercise 1–3 days a week)',
    'متوسط (٣–٥ أيام بالأسبوع)': 'Moderate (3–5 days a week)',
    'نشيط (٦–٧ أيام بالأسبوع)': 'Active (6–7 days a week)',
    'نشيط جداً (شغل بدني ورياضة)': 'Very active (physical job + exercise)',
    'تنزيل وزن': 'Lose weight', 'محافظة على وزني': 'Maintain my weight', 'بناء عضل': 'Build muscle',
    'هادي (ربع كيلو بالأسبوع)': 'Gentle (¼ kg a week)', 'متوسط (نص كيلو بالأسبوع)': 'Moderate (½ kg a week)', 'سريع (٣/٤ كيلو بالأسبوع)': 'Fast (¾ kg a week)',
    'خضار وفواكه': 'Fruits & vegetables', 'لحوم وأسماك': 'Meat & fish', 'ألبان وأجبان': 'Dairy & cheese',
    'حبوب ومخبوزات': 'Grains & bakery', 'بهارات وصلصات': 'Spices & sauces', 'أخرى': 'Other',
    'الجوع': 'Hunger', 'خفيف': 'Light', 'متوسط': 'Medium', 'شديد': 'Strong', 'الطاقة': 'Energy', 'منخفضة': 'Low',
    'متوسطة': 'Medium', 'عالية': 'High', 'خفيفة': 'Light', 'المزاج': 'Mood', 'رايقة': 'Great', 'عادي': 'Okay', 'متضايقة': 'Down',
    'شنو آكل على العشا بالسعرات اللي باقية لي؟': 'What should I eat for dinner with my remaining calories?',
    'حلّلي أكلي اليوم': 'Analyze what I ate today', 'عطيني ٣ أفكار سناك صحي': 'Give me 3 healthy snack ideas',
    'ليش وزني ثابت؟ شنو أسوي؟': "Why isn't my weight moving? What should I do?", 'كيف أوصل لهدف البروتين؟': 'How do I hit my protein goal?',

    // التخزين والمزامنة
    'ما قدرت أحفظ على الجهاز': "Couldn't save on this device",
    'في تغييرات ما تزامنت بعد — بحاول مرة ثانية': "Some changes haven't synced yet — retrying",
    'ما قدرت أجيب بياناتج من السحابة': "Couldn't load your data from the cloud",
    'بياناتج على هالجهاز بس — فعّلي المزامنة بين أجهزتج': 'Your data is only on this device — turn on sync between devices',
    'سكّري': 'Close', 'جاري حفظ الصورة…': 'Saving photo…', 'انحفظت الصورة': 'Photo saved', 'ما قدرت أحفظ الصورة': "Couldn't save the photo",

    // أول مرة
    'هلا! خلّينا نجهّز خطتج': "Hi! Let's set up your plan",
    'جاوبي على أسئلة بسيطة عن جسمج ونشاطج وهدفج، وسعراتي يحسب لج احتياجج اليومي من السعرات والبروتين والكارب والدهون': 'Answer a few simple questions about your body, activity and goal, and Sa3rati will work out your daily calories, protein, carbs and fat',
    'عندج حساب من قبل': 'Already have an account', 'سجّلي دخول وجيبي بياناتج': 'Sign in and get your data',
    'حطيه مرة وحدة من الإعدادات على كل جهاز': 'Add it once in Settings on each device', 'حطي المفتاح': 'Add key',
    'الحساب بالذكاء الاصطناعي': 'AI calorie counting', 'اقتراح الوصفات': 'Recipe suggestions',

    // اليوم
    'بروتين': 'Protein', 'كارب': 'Carbs', 'دهون': 'Fat', 'اليوم السابق': 'Previous day', 'اليوم التالي': 'Next day',
    'أكلتي': 'eaten', 'حرقتي': 'burned', 'سعرة زيادة عن هدفج': 'kcal over your goal', 'من': 'of',
    'تناول الطعام': 'Food', 'لا توجد عناصر مسجلة بعد': 'Nothing logged yet', 'المفضلة': 'Favorites', 'امسحي': 'Delete',
    'يومج': 'Your day', 'الماي': 'Water', 'كوب': 'glass', 'شيلي كوب': 'Remove a glass', 'زيدي كوب': 'Add a glass',
    'الخطوات': 'Steps', 'عدد الخطوات': 'Number of steps', 'سجّلي': 'Save', 'انقلي الرقم من تطبيق الصحة بجوالج': "Copy the number from your phone's health app",
    'التمارين': 'Workouts', 'ما سجلتي تمرين': 'No workouts logged', 'أضيفي تمرين': 'Add workout',
    'الوزن': 'Weight', 'سجّلي وزنج': 'Log your weight', 'كغ': 'kg', 'الوزن بالكيلو': 'Weight in kg',
    'دفتر اليوم': 'Daily journal', 'يومياتج وجوعج وطاقتج ومزاجج ومهامج': 'Your notes, hunger, energy, mood and tasks',
    'يومياتي': 'My notes', 'شصار في يومج؟ كيف حالتج؟ ملاحظاتج عن جوعج وطاقتج…': 'How was your day? How do you feel? Notes on hunger and energy…',
    'مهام اليوم': "Today's tasks", 'مثلاً: أمشي ٣٠ دقيقة': 'e.g. walk 30 minutes', 'مهمة جديدة': 'New task', 'إضافة': 'Add',

    // الوصفات والتسوق
    'المقادير': 'Ingredients', 'الطريقة': 'Method',
    'وصفات على مقاس سعراتج ونظامج، وقائمة تسوق تترتب بروحها': 'Recipes that fit your calories and diet, plus a shopping list that sorts itself',
    'اقترحي لي وصفة': 'Suggest a recipe', 'على اللي باقي لج اليوم أو اللي بثلاجتج': "Based on what's left today or what's in your fridge",
    'استيراد وصفة': 'Import a recipe', 'الصقي كابشن ريل أو تيك توك أو أي وصفة مكتوبة': 'Paste a Reel or TikTok caption, or any written recipe',
    'القسم': 'Section', 'قائمة التسوق': 'Shopping list', 'ما عندج وصفات محفوظة بعد': 'No saved recipes yet',
    'اطلبي وصفة من فوق، أو الصقي وصفة شفتيها في ريل': 'Ask for a recipe above, or paste one you saw in a Reel',
    'أضيفي غرض': 'Add an item', 'غرض جديد': 'New item', 'امسحي اللي اشتريتيه': 'Clear bought items', 'القائمة فاضية': 'The list is empty',
    'افتحي أي وصفة واضغطي «أضيفي المكونات للتسوق»، أو أضيفي أغراضج بنفسج': 'Open any recipe and tap “Add ingredients to shopping”, or add items yourself',

    // تقدمي
    'وصلتي هدفج! مبروك': 'You reached your goal! Congrats', 'بداية الرحلة': 'The journey starts here', 'كغ الحين': 'kg now',
    'من البداية': 'Since start', 'باقي للهدف': 'To goal', 'توصلين تقريباً': 'Expected by', 'وصلتي': 'Reached',
    'التوقع حسب اتجاه وزنج آخر ٣٠ يوم': 'Forecast based on your weight trend over the last 30 days',
    'التوقع حسب خطة سعراتج، ويصير أدق كل ما سجلتي وزنج': 'Forecast based on your calorie plan — it gets more accurate as you log your weight',
    'سجّلي وزنج كم مرة بالأسبوع عشان يطلع التوقع': 'Log your weight a few times a week to see a forecast',
    'حطي وزنج المستهدف من الإعدادات': 'Set your target weight in Settings', 'وزنج مع الوقت': 'Your weight over time', 'رسم الوزن': 'Weight chart',
    'سجّلي أكلج عشان تشوفين التزامج': "Log your food to see how you're doing",
    'صور قبل / بعد': 'Before / after photos', 'تشوفين التغيير حتى لو الميزان ما يوضحه': "See the change even when the scale doesn't",
    'أضيفي صورة': 'Add photo', 'صورة قبل': 'Before photo', 'صورة بعد': 'After photo', 'قبل': 'Before', 'بعد': 'After',
    'صورة «بعد»': '“After” photo', 'أضيفيها بعد كم أسبوع وقارني': 'Add it in a few weeks and compare',
    'صوري نفسج بنفس المكان والإضاءة، وكرري كل أسبوعين': 'Take photos in the same place and light, and repeat every two weeks',
    'صوري نفسج بنفس المكان والإضاءة، وكرري كل أسبوعين. الصور تنحفظ على هالجهاز لين تفعلين المزامنة': 'Take photos in the same place and light, and repeat every two weeks. Photos stay on this device until you turn on sync',
    'امسحي الصورة': 'Delete photo', 'سجل الوزن': 'Weight log', 'ما في أوزان مسجلة': 'No weights logged',
    'سجّلي وزنج يومين أو أكثر عشان يطلع الرسم': 'Log your weight on 2+ days to see the chart',

    // المدرب
    'مدربج الذكي': 'Your smart coach',
    'يعرف هدفج وأكلج اليوم وآخر أسبوع ونظامج الغذائي — اسأليه أي شي عن التغذية والدايت': 'Knows your goal, what you ate today and this week, and your diet — ask anything about nutrition',
    'تكلمي': 'Speak', 'اكتبي سؤالج…': 'Type your question…', 'سؤالج': 'Your question', 'إيقاف': 'Stop', 'إرسال': 'Send',
    'جربي تسأليني': 'Try asking me', 'يفكر…': 'Thinking…', 'محادثة جديدة': 'New chat',

    // خطتي
    'الاسم': 'Name', 'اسمج': 'Your name', 'الجنس': 'Sex', 'أنثى': 'Female', 'ذكر': 'Male', 'العمر': 'Age', 'سنة': 'years',
    'الطول (سم)': 'Height (cm)', 'وزنج الحين (كغ)': 'Current weight (kg)', 'الوزن اللي تبينه (كغ)': 'Target weight (kg)',
    'نشاطج اليومي': 'Daily activity', 'هدفج': 'Goal', 'سرعة التنزيل': 'Weight-loss pace', 'هدف الماي (لتر)': 'Water goal (L)',
    'هدف الخطوات': 'Steps goal', 'نظامج الغذائي': 'Your diet', 'مثلاً: نظام الطيبات، كيتو، صيام متقطع': 'e.g. keto, intermittent fasting, Mediterranean',
    'المدرب والوصفات يلتزمون فيه': 'The coach and recipes will follow it',
    'سعرات مخصصة (اختياري — إذا عندج رقم من أخصائية)': 'Custom calories (optional — if a dietitian gave you a number)',
    'اتركيه فاضي للحساب التلقائي': 'Leave empty to calculate automatically', 'احفظي': 'Save',
    'عبّي العمر والطول والوزن عشان أحسب لج': 'Fill in age, height and weight to calculate', 'الحرق الأساسي': 'BMR', 'احتياجج اليومي': 'Daily needs',
    'وقفت الحسبة عند الحد الأدنى الصحي للسعرات': 'Capped at the healthy minimum calories',
    'اكتبي عمر صحيح': 'Enter a valid age', 'اكتبي الطول بالسنتيمتر': 'Enter height in cm', 'اكتبي الوزن بالكيلو': 'Enter weight in kg',
    'اكتبي الوزن المستهدف بالكيلو': 'Enter target weight in kg', 'انحفظت الإعدادات': 'Settings saved', 'خطتج جاهزة! بالتوفيق': 'Your plan is ready! Good luck',

    // المزامنة
    'مكتبة المزامنة ما انحملت — تأكدي من الإنترنت وافتحي التطبيق من جديد': "The sync library didn't load — check your internet and reopen the app",
    'المزامنة تخلي بياناتج نفسها على الفولد والآيفون، وتحفظها لو ضاع الجوال. تحتاج مشروع مجاني في Supabase (الخطوات في ملف README بالريبو)': 'Sync keeps your data the same on all your devices and safe if you lose your phone. It needs a free Supabase project (steps in the repo README)',
    'رابط المشروع (Project URL)': 'Project URL', 'المفتاح العام (anon / publishable)': 'Public key (anon / publishable)', 'غيري المشروع': 'Change project',
    'المزامنة شغالة': 'Sync is on', 'الحساب': 'Account', 'في تغييرات تنتظر الإنترنت': 'Some changes are waiting for internet', 'كل شي متزامن': 'Everything is synced',
    'زامني الحين': 'Sync now', 'تسجيل خروج': 'Sign out',
    'سجّلي دخول بنفس الإيميل على كل أجهزتج. أول مرة اضغطي «حساب جديد»': 'Sign in with the same email on all your devices. The first time, tap “New account”',
    'الإيميل': 'Email', 'كلمة السر': 'Password', 'دخول': 'Sign in', 'حساب جديد': 'New account',

    // الذكاء
    'اختاري أي ذكاء اصطناعي يشتغل في التطبيق': 'Choose which AI the app uses', 'Muse من ميتا': 'Muse by Meta',
    'ادخلي موقع': 'Go to', 'وسجّلي دخول': 'and sign in', 'سوي مفتاح API جديد وانسخيه': 'Create a new API key and copy it', 'الصقيه هني': 'Paste it here',
    'Muse جديد، وإذا ميتا ما تسمح بالاتصال المباشر من المتصفح بيطلع لج خطأ — وقتها ارجعي لـ Claude': "Muse is new — if Meta doesn't allow direct browser access you'll get an error; then switch back to Claude",
    'ادخلي': 'Go to', 'وسوي حساب': 'and create an account', 'اشحني رصيد من Billing': 'Add credit under Billing', 'من API Keys سوي مفتاح جديد وانسخيه': 'Under API Keys, create a new key and copy it',
    'تحليل الأكل بالصورة والمدرب واقتراح الوصفات تشتغل بمفتاح خاص فيج، وتدفعين حسب الاستخدام': 'Photo analysis, the coach and recipe suggestions run on your own key, and you pay per use',
    'المفتاح ينحفظ على هالجهاز بس — ما يروح لجيتهب ولا لأي مكان ثاني. لا ترسلينه لأحد': "The key is saved on this device only — it never goes to GitHub or anywhere else. Don't share it with anyone",
    'جربي المفتاح': 'Test key', 'امسحي المفتاح': 'Delete key', 'احفظي المفتاح': 'Save key',

    // المزيد
    'التطبيق مثبت على شاشتج': 'The app is installed on your home screen', 'ثبتي التطبيق على الشاشة': 'Install the app',
    'من سفاري: اضغطي زر المشاركة': 'In Safari: tap the Share button', '«إضافة إلى الشاشة الرئيسية»': '“Add to Home Screen”',
    'من قائمة المتصفح': 'From the browser menu', '«تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية»': '“Install app” or “Add to Home screen”',
    'تثبيت التطبيق': 'Install the app', 'نسخة احتياطية': 'Backup',
    'تنزلين ملف فيه كل بياناتج (بدون الصور)، وتقدرين ترجعينه بأي وقت': 'Download a file with all your data (without photos) and restore it anytime',
    'نزّلي نسخة': 'Download backup', 'رجّعي نسخة': 'Restore backup', 'إعداداتي': 'Settings', 'خطتي': 'My plan',
    'المزامنة': 'Sync', 'الذكاء': 'AI', 'المزيد': 'More', 'اللغة': 'Language', 'جهّزي خطتج من الصفحة الرئيسية أول': 'Set up your plan from the home screen first',

    // أخطاء الذكاء الاصطناعي
    'ما في إنترنت': 'No internet connection',
    'ما قدرت أوصل لـ Muse — على الأغلب ميتا ما تسمح بالاتصال المباشر من المتصفح. ارجعي لـ Claude من الإعدادات ← الذكاء': "Couldn't reach Muse — Meta probably doesn't allow direct browser access. Switch back to Claude in Settings → AI",
    'ما قدرت أوصل لـ Claude، تأكدي من الإنترنت وجربي مرة ثانية': "Couldn't reach Claude — check your internet and try again",
    'ما فهمت الرد، جربي مرة ثانية': "Couldn't read the reply, please try again",
    'طلبات كثيرة ورا بعض، انتظري شوي وجربي': 'Too many requests in a row — wait a little and try again',
    'الخدمة زحمة الحين، جربي بعد شوي': 'The service is busy right now, try again shortly', 'الموديل مو متاح لحسابج': "The model isn't available for your account",
    'الطلب ما انقبل، جربي صورة ثانية أو اختصري الكلام': 'The request was rejected — try another photo or shorter text', 'صار خطأ بالاتصال، جربي مرة ثانية': 'Connection error, please try again',

    // إضافة أكل
    'صورة': 'Photo', 'كلام': 'Describe', 'باركود': 'Label', 'يدوي': 'Manual', 'طريقة التسجيل': 'Logging method',
    'الصورة المختارة': 'Selected photo', 'اضغطي لتغيير الصورة': 'Tap to change the photo',
    'صوّري ملصق القيم الغذائية أو الغلاف': 'Snap the nutrition label or packaging', 'صوّري وجبتج أو اختاري صورة': 'Snap your meal or choose a photo',
    'يقرأ القيم من الملصق ويحسبها': 'Reads the values from the label', 'الذكاء الاصطناعي يحدد المكونات والسعرات': 'AI identifies the items and calories',
    'ملاحظة (اختياري)': 'Note (optional)', 'مثلاً: أكلت نص الصحن، بدون صوص': 'e.g. ate half the plate, no sauce', 'حلّلي الوجبة': 'Analyze meal',
    'كم حصة أكلتي': 'How many servings did you eat', 'اقري الملصق': 'Read label', 'اكتبي أو قولي شنو أكلتي': 'Type or say what you ate',
    'اكتبي شنو أكلتي': 'Type what you ate', 'مثلاً: صحن مجبوس لحم متوسط وسلطة خضرا وكوب لبن': 'e.g. a medium plate of machboos, green salad and a glass of laban',
    'احسبي السعرات': 'Calculate calories', 'شيلي من المفضلة': 'Remove from favorites', 'أضيفي': 'Add',
    'ما عندج مفضلة بعد — اضغطي النجمة جنب أي أكلة مسجلة عشان تنحفظ هني': 'No favorites yet — tap the star next to any logged food to save it here',
    'من وصفاتي (حصة وحدة)': 'From my recipes (one serving)', 'اسم الأكلة': 'Food name', 'مثلاً: تمر ٣ حبات': 'e.g. 3 dates', 'السعرات': 'Calories',
    'الوزن (غ) اختياري': 'Weight (g) optional', 'بروتين (غ)': 'Protein (g)', 'كارب (غ)': 'Carbs (g)', 'دهون (غ)': 'Fat (g)',
    'جاري التحليل… ممكن ياخذ كم ثانية': 'Analyzing… this can take a few seconds', 'النتيجة — عدّلي الكمية إذا تبين': 'Result — adjust the amount if you like',
    'الكمية': 'Amount', 'شيلي': 'Remove', 'اختاري صورة أول': 'Choose a photo first',
    'ما لقيت أكل واضح، جربي مرة ثانية': "Couldn't find any food, please try again", 'ما قدرت أقرأ الصورة، جربي صورة ثانية': "Couldn't read the photo, try another one",

    // اقتراح واستيراد الوصفات
    'لأي وجبة': 'Which meal', 'فطور': 'Breakfast', 'غداء': 'Lunch', 'عشاء': 'Dinner', 'حلى صحي': 'Healthy dessert', 'مشروب أو سموذي': 'Drink or smoothie',
    'شنو خاطرج فيه أو شنو عندج بالثلاجة؟ (اختياري)': "What are you craving, or what's in your fridge? (optional)",
    'مثلاً: عندي سمك وكوسة وطماط، أبي شي خفيف': 'e.g. I have fish, zucchini and tomatoes, want something light',
    'على السعرات اللي باقية لي اليوم': 'Fit my remaining calories today', 'اقترحي': 'Suggest',
    'انسخي كابشن الريل أو التيك توك (أو أي وصفة مكتوبة) والصقيه هني، وأنا أرتبها وأحسب سعراتها': "Copy a Reel or TikTok caption (or any written recipe) and paste it here — I'll organize it and count the calories",
    'نص الوصفة': 'Recipe text', 'الصقي نص الوصفة هني': 'Paste the recipe text here', 'رتّبيها واحسبي السعرات': 'Organize & count calories',
    'جاري التحضير…': 'Preparing…', 'احفظيها بوصفاتي': 'Save to my recipes', 'وحدة ثانية': 'Another one', 'الصقي نص الوصفة أول': 'Paste the recipe text first',
    'ما قدرت أطلع وصفة، جربي مرة ثانية': "Couldn't create a recipe, please try again", 'الوصفة': 'Recipe', 'الوصفة انمسحت': 'This recipe was deleted',
    'أضيفي المكونات للتسوق': 'Add ingredients to shopping', 'امسحي الوصفة': 'Delete recipe',

    // التمرين
    'نوع التمرين': 'Workout type', 'المدة (دقيقة)': 'Duration (min)', 'الشدة': 'Intensity', 'أضيفي التمرين': 'Add workout',

    // جدول التمارين
    'الملف مو جدول تمارين': "This file isn't a workout plan", 'ما لقيت تمارين بالملف': 'No exercises found in the file',
    'جدول الأسبوع': 'Weekly plan', 'يوم راحة': 'Rest day', 'أوف': 'Off', 'إحماء': 'Warm-up', 'ختام': 'Cool-down',
    'الملف كبير وايد': 'The file is too big', 'جاري تجهيز الجدول… لحظة': 'Preparing your plan… one moment',
    'ما قدرت أحفظ الجدول على الجهاز': "Couldn't save the plan on this device", 'انضاف جدول الأسبوع': 'Weekly plan added',
    'ما قدرت أقرا الملف — اختاري ملف جدول التمارين': "Couldn't read the file — choose the workout plan file",
    'حطي جدول تمارين الأسبوع هني: كل يوم تمارينه بالصور، تأشرين على اللي خلصتيه، وتسجلين التمرين ويتحسب حرقه': 'Add your weekly workout plan here: every day with photos, tick off what you finish, and log the workout to count the calories burned',
    'ما في جدول للحين': 'No plan yet', 'اختاري ملف الجدول (HTML) من جوالج، مثلاً من الواتساب أو التنزيلات': 'Choose the plan file (HTML) from your phone, e.g. from WhatsApp or Downloads',
    'اختاري ملف الجدول': 'Choose plan file', 'كبّري الصورة': 'Enlarge photo', 'خلصته': 'Done', 'سجّلي التمرين': 'Log workout',
    'أيام الأسبوع': 'Days of the week', 'كفو! خلصتي كل التمارين': 'Great job! All exercises done', 'ملاحظات للأسبوع': 'Notes for the week',
    'جدول أسبوع جديد': 'New weekly plan', 'المطلوب بس ٣ خانات: العمر والطول والوزن، وبعدها اضغطي «احفظي» تحت': 'Only 3 fields are needed: age, height and weight. Then tap “Save” below', 'شوفي تمارينج الحين': 'See your workouts now', 'جهّزي معلوماتج عشان ينحسب حرق التمارين': 'Add your details so workout calories are counted', 'حمّلي جدول الأسبوع الجاهز': 'Load the ready weekly plan', 'أو اختاري ملف الجدول': 'or choose the plan file',
    'ما لقيت جدول الأسبوع الجاهز': "Couldn't find the ready weekly plan", 'وصلج جدول الأسبوع الجديد': 'Your new weekly plan arrived', 'ما قدرت أجيب الجدول، جربي مرة ثانية': "Couldn't load the plan, please try again", 'امسحي الجدول': 'Delete plan', 'كفو! خلصتي تمرين اليوم': "Great job! Today's workout is done", 'انمسح الجدول': 'Plan deleted',

    // تنبيهات
    'اسمحي بالمايك من إعدادات المتصفح': 'Allow the microphone in your browser settings', 'تراجعي': 'Undo', 'متأكدة': 'Sure',
    'رجعت النسخة الاحتياطية': 'Backup restored', 'الملف مو نسخة من سعراتي': "This file isn't a Sa3rati backup",
    'تأكدي من الرابط والمفتاح': 'Check the URL and key', 'اكتبي الإيميل وكلمة السر': 'Enter your email and password', 'جاري جلب بياناتج…': 'Loading your data…',
    'أكدي إيميلج أول من الرسالة اللي وصلتج': 'Confirm your email first from the message you received', 'الإيميل أو كلمة السر غلط': 'Wrong email or password',
    'كلمة السر لازم ٦ حروف أو أكثر': 'Password must be at least 6 characters',
    'وصلج إيميل تأكيد — افتحيه واضغطي الرابط، وبعدين ارجعي هني واضغطي «دخول»': 'We sent you a confirmation email — open it and tap the link, then come back and tap “Sign in”',
    'ما قدرت أسوي الحساب': "Couldn't create the account", 'طلعتي — بياناتج باقية على هالجهاز': 'Signed out — your data is still on this device',
    'جاري المزامنة…': 'Syncing…', 'تأكدي إنج نسختي المفتاح كامل': 'Make sure you copied the whole key', 'جاري التجربة…': 'Testing…', 'المفتاح شغال': 'The key works',
    'اكتبي الاسم والسعرات': 'Enter the name and calories', 'انشالت من المفضلة': 'Removed from favorites', 'انحفظت بالمفضلة': 'Saved to favorites',
    'رقم الخطوات مو منطقي': "That step count doesn't look right", 'انحفظت الخطوات': 'Steps saved', 'انحفظ الوزن': 'Weight saved', 'اكتبي المدة': 'Enter the duration',
    'انضاف التمرين': 'Workout added', 'انحفظت الوصفة': 'Recipe saved', 'انضافت المكونات لقائمة التسوق': 'Ingredients added to the shopping list', 'انمسحت الوصفة': 'Recipe deleted'
  });

  const R = (re, f) => s => { const m = s.match(re); return m ? f(m) : null };
  const sub = s => tx(s);
  const N = '([\\d.,+\\-−]+)';
  const P = [
    R(new RegExp('^متبقي من ' + N + '$'), m => 'left of ' + m[1]),
    R(new RegExp('^' + N + '\\s?غ$'), m => m[1] + 'g'),
    R(new RegExp('^باقي ' + N + '\\s?غ$'), m => m[1] + 'g left'),
    R(new RegExp('^زيادة ' + N + '\\s?غ$'), m => m[1] + 'g over'),
    R(new RegExp('^' + N + ' سعرة$'), m => m[1] + ' kcal'),
    R(new RegExp('^' + N + ' سعرة محروقة$'), m => m[1] + ' kcal burned'),
    R(new RegExp('^' + N + ' سعرة/حصة$'), m => m[1] + ' kcal/serving'),
    R(new RegExp('^' + N + ' سعرة · بروتين ' + N + '$'), m => m[1] + ' kcal · protein ' + m[2]),
    R(new RegExp('^(?:' + N + ' غ · )?بروتين ' + N + ' · كارب ' + N + ' · دهون ' + N + '$'), m => (m[1] ? m[1] + 'g · ' : '') + 'protein ' + m[2] + ' · carbs ' + m[3] + ' · fat ' + m[4]),
    R(/^(بروتين|كارب|دهون) ([\d.,]+)غ$/, m => X[m[1]].toLowerCase() + ' ' + m[2] + 'g'),
    R(new RegExp('^' + N + ' دقيقة$'), m => m[1] + ' min'),
    R(new RegExp('^' + N + ' حصص$'), m => m[1] + ' servings'),
    R(/^(.+) دقائق$/, m => m[1] + ' min'),
    R(/^(.+) لتر$/, m => m[1] + ' L'),
    R(/^(\d+) أكواب$/, m => m[1] + ' glasses'),
    R(/^(\d+) من (\d+) أكواب$/, m => m[1] + ' of ' + m[2] + ' glasses'),
    R(new RegExp('^' + N + ' كغ$'), m => m[1] + ' kg'),
    R(/^وزن هاليوم (.+) كغ$/, m => "Today's weight: " + m[1] + ' kg'),
    R(/^آخر وزن (.+) كغ$/, m => 'Last weight: ' + m[1] + ' kg'),
    R(/^أضيفي (لل\S+)$/, m => MEALTO[m[1]] ? 'Add to ' + MEALTO[m[1]] : null),
    R(/^انضاف (لل\S+)$/, m => MEALTO[m[1]] ? 'Added to ' + MEALTO[m[1]] : null),
    R(new RegExp('^أضيفي ' + N + ' سعرة (لل\\S+)$'), m => 'Add ' + m[1] + ' kcal to ' + (MEALTO[m[2]] || m[2])),
    R(/^(.+) يحتاج مفتاح ذكاء اصطناعي \(Claude أو Muse\)$/, m => sub(m[1]) + ' needs an AI key (Claude or Muse)'),
    R(/^جدولج: (.+) · خلصتي (\d+) من (\d+)$/, m => 'Plan: ' + m[1] + ' · done ' + m[2] + ' of ' + m[3]),
    R(/^جدولج: (.+) — يوم راحة$/, m => 'Plan: ' + sub(m[1]) + ' — rest day'),
    R(new RegExp('^' + N + ' دقيقة · شدة (عالية|خفيفة|متوسطة)$'), m => m[1] + ' min · ' + INT[m[2]] + ' intensity'),
    s => { const i = s.indexOf(' — '), a = i > -1 ? s.slice(0, i) : s; return MET[a] ? MET[a] + (i > -1 ? ' — ' + s.slice(i + 3) : '') : null },
    R(/^وصفاتي \((\d+)\)$/, m => 'My recipes (' + m[1] + ')'),
    R(/^قائمة التسوق \((\d+)\)$/, m => 'Shopping list (' + m[1] + ')'),
    R(/^نزلتي (.+) كغ من البداية$/, m => 'Down ' + m[1] + ' kg since you started'),
    R(/^زدتي (.+) كغ من البداية$/, m => 'Up ' + m[1] + ' kg since you started'),
    R(/^وزنج زاد (.+) كغ من البداية$/, m => 'Your weight is up ' + m[1] + ' kg since you started'),
    R(/^التزامج هالأسبوع: (\d+) من 7$/, m => 'On target this week: ' + m[1] + ' of 7'),
    R(/^سجلتي (\d+) أيام\. الأخضر يعني ضمن ±10٪ من هدفج، والأصفر بعيد عنه، والخط هو هدفج ([\d,]+) سعرة\.?$/, m => 'You logged ' + m[1] + ' days. Green means within ±10% of your goal, yellow means off, and the line is your goal of ' + m[2] + ' kcal.'),
    R(/^الهدف ([\d.,]+)$/, m => 'Goal ' + m[1]),
    R(/^صورة (.+)$/, m => 'Photo ' + m[1]),
    R(/^هلا ?(.*)! أنا مدربج$/, m => 'Hi' + (m[1] ? ' ' + m[1] : '') + "! I'm your coach"),
    R(/^مثلاً (.+)$/, m => 'e.g. ' + m[1]),
    R(/^مفتاح (Claude|Muse) محفوظ$/, m => m[1] + ' key saved'),
    R(/^مفتاح (Claude|Muse)$/, m => m[1] + ' key'),
    R(/^الصقي مفتاح (Claude|Muse)$/, m => 'Paste your ' + m[1] + ' key'),
    R(/^حطي مفتاح (\S+) من الإعدادات عشان يشتغل الذكاء الاصطناعي$/, m => 'Add your ' + m[1] + ' key in Settings to use AI'),
    R(/^مفتاح (\S+) غلط أو ما عنده صلاحية — تأكدي منه بالإعدادات$/, m => 'Your ' + m[1] + ' key is wrong or has no access — check it in Settings'),
    R(/^رصيدج في (\S+) خلص — اشحني من موقعهم$/, m => 'Your ' + m[1] + ' credit has run out — top up on their site'),
    R(/^سجّلي حصة وحدة \((.+)\)$/, m => 'Log one serving (' + m[1] + ')'),
    R(/^سجّلي تمرين (.+)$/, m => 'Log workout: ' + m[1]),
    R(/^ينسجل في يوم (.+)$/, m => 'Will be logged on ' + m[1]),
    R(new RegExp('^تقريباً ' + N + ' سعرة$'), m => 'About ' + m[1] + ' kcal'),
    R(/^نسخة التطبيق (\S+)$/, m => 'App version ' + m[1]),
    R(/^الجدول وصوره محفوظين على هالجهاز بس · نسخة التطبيق (\S+)$/, m => 'The plan and its photos are stored on this device only · App version ' + m[1]),
    R(/^كبّري صورة (.+)$/, m => 'Enlarge photo: ' + m[1]),
    R(/^خلصتي (\d+) من (\d+)$/, m => 'Done ' + m[1] + ' of ' + m[2]),
    R(new RegExp('^انسجل: ' + N + ' دقيقة · ' + N + ' سعرة$'), m => 'Logged: ' + m[1] + ' min · ' + m[2] + ' kcal'),
    R(/^(الأحد|الاثنين|الإثنين|الثلاثاء|الأربعاء|الخميس|الجمعة|السبت) — (.+)$/, m => DAYF[m[1]] + ' — ' + sub(m[2])),
    R(/^المفتاح لازم يبدأ بـ (.+)$/, m => 'The key must start with ' + m[1]),
    R(/^انمسح (.+)$/, m => 'Deleted ' + m[1])
  ];
  function core(s) {
    if (Object.prototype.hasOwnProperty.call(X, s)) return X[s];
    for (const p of P) { const r = p(s); if (r != null) return r }
    return null;
  }
  const fixAff = a => a.replace(/،/g, ',').replace(/؟/g, '?').replace(/←/g, '→');
  function tx(s) {
    if (s == null) return s; s = String(s); if (!AR.test(s)) return s;
    const lead = s.match(/^\s*/)[0], trail = s.match(/\s*$/)[0], t = s.trim();
    let r = core(t); if (r != null) return lead + r + trail;
    if (/؟$/.test(t)) { r = core(t.slice(0, -1).trim()); if (r != null) return lead + r + '?' + trail }
    const m = t.match(/^([^\u0600-\u06FFA-Za-z0-9«(]*)([\s\S]*?)([^\u0600-\u06FFA-Za-z0-9)»]*)$/);
    if (m && (m[1] || m[3]) && m[2]) { r = core(m[2]); if (r != null) return lead + fixAff(m[1]) + r + fixAff(m[3]) + trail }
    return s;
  }
  window.SA3RATI_TX = tx;
})();
