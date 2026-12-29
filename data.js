/* ============================================================
   بيانات التطبيق: الأقسام والفيديوهات.
   ده الملف الوحيد اللي بيتغيّر لما نضيف محتوى أو نغيّر مصدر الفيديو.

   fbUrl: رابط الفيديو على صفحته على فيسبوك.
          لو null → المشغّل بيعرض «الفيديو هيتضاف قريبًا» بدل فريم مكسور.
   provider: 'facebook' (الحالي) أو 'youtube' أو أي هوست تاني.
          المشغّل بيبني رابط التضمين بنفسه حسب provider،
          فتبديل المصدر = تغيير السطرين دول بس، من غير أي تعديل في الكود.

   ⚠️ الفيديوهات اللي في الأقسام المسموحة (رومانسية / كرتون / روايات / رعب)
      كلها نماذج placeholder كتبها الوكيل عشان يبان شكل التطبيق.
      مش محتوى حقيقي، ومفيش ملفات فيديو — امسحهم وحط بتوعك.

   ⚠️ قسم «قرآن» و«دينية»: مفيش أي نص أو قصة مكتوبة هنا عن قصد.
      المحتوى بتاعهم لازم ييجي من مصدر موثّق (راجع ملاحظة كل قسم تحت).
   ============================================================ */

// رابط صفحة الفيسبوك بتاعته — مكانه هنا وبس.
// سيبه فاضي لحد ما يبعت الرابط، وساعتها بيتحط هنا وبس:
var PAGE_URL = '';

var CATEGORIES = [
  {
    id: 'ramadan',
    name: 'قصص رمضان',
    accent: '#2c6b4c',
    icon: 'lantern',
    desc: 'حكايات الشهر من مصادر مسمّاة',
    eyebrow: 'موسم رمضان',
    leadArt: 'assets/covers/lead-ramadan.svg',
    // ⚠️ قسم ديني/رمضاني: مفيش قصص مكتوبة هنا عن قصد.
    // المحتوى لازم ييجي من مصدر مسمّى ومكتوب في التطبيق.
    placeholder: 'ramadan'
  },
  {
    id: 'deeniya',
    name: 'دينية',
    accent: '#3f6b58',
    icon: 'arch',
    desc: 'قصص من مصادر مسمّاة',
    // مفيش محتوى ديني مكتوب في النسخة دي — مكان القسم بس
    placeholder: 'deeniya'
  },
  {
    id: 'romance',
    name: 'رومانسية',
    accent: '#b4643c',
    icon: 'heart',
    desc: 'حكايات حب هادية'
  },
  {
    id: 'cartoon',
    name: 'قصص كرتون',
    accent: '#c8912f',
    icon: 'star',
    desc: 'حكايات خفيفة ومرحة'
  },
  {
    id: 'quran',
    name: 'قرآن',
    accent: '#3f4d7a',
    icon: 'book',
    desc: 'نص وتلاوة من مصدر موثّق',
    // ممنوع أي نص قرآني مولّد — المكان محجوز للمصدر الموثّق
    placeholder: 'quran'
  },
  {
    id: 'novels',
    name: 'روايات',
    accent: '#6f7f55',
    icon: 'books',
    desc: 'حكايات أطول'
  },
  {
    id: 'horror',
    name: 'قصص رعب',
    accent: '#6b3f52',
    icon: 'moon',
    desc: 'حكايات تخض'
  }
];

var VIDEOS = [
  /* ---------- رومانسية (نماذج) ---------- */
  {
    id: 'v-romance-1',
    category: 'romance',
    title: 'قهوة على الناصية',
    desc: 'بنت على الكاشير بتحفظ طلبه من غير ما يسأل. وهو بيجي كل يوم الصبح، مش عشان القهوة.',
    duration: '1:10',
    cover: 'assets/covers/cover-4.svg',
    provider: 'facebook',
    fbUrl: null,
    placeholder: true
  },
  {
    id: 'v-romance-2',
    category: 'romance',
    title: 'آخر كوباية قبل ما تمشي',
    desc: 'آخر مرة يقعدوا على نفس الترابيزة، والكلام اللي اتقال في الآخر.',
    duration: '0:55',
    cover: 'assets/covers/cover-7.svg',
    provider: 'facebook',
    fbUrl: null,
    placeholder: true
  },

  /* ---------- قصص كرتون (نماذج) ---------- */
  {
    id: 'v-cartoon-1',
    category: 'cartoon',
    title: 'عصام والدراجة',
    desc: 'دراجة قديمة وجرس بيرن لوحده. حد في الشارع بيعرف يكتب، ومحدش عارف مين.',
    duration: '1:30',
    cover: 'assets/covers/cover-6.svg',
    provider: 'facebook',
    fbUrl: null,
    placeholder: true
  },
  {
    id: 'v-cartoon-2',
    category: 'cartoon',
    title: 'القط اللي بيفهم',
    desc: 'قط بيدخل البيت كل يوم الساعة خمسة، ومبياكلش. عايز حاجة تانية.',
    duration: '1:05',
    cover: 'assets/covers/cover-8.svg',
    provider: 'facebook',
    fbUrl: null,
    placeholder: true
  },

  /* ---------- روايات (نماذج) ---------- */
  {
    id: 'v-novels-1',
    category: 'novels',
    title: 'الرصيف اللي قصاد البيت',
    desc: 'كل يوم يقف تحت البيت يستنى أبوه. في يوم سأله سؤال غيّر الحكاية.',
    duration: '1:45',
    cover: 'assets/covers/cover-1.svg',
    provider: 'facebook',
    fbUrl: null,
    placeholder: true
  },
  {
    id: 'v-novels-2',
    category: 'novels',
    title: 'آخر يوم في الفصل',
    desc: 'الجرس ضرب، الكل خرج زحمة، وواحد فضل واقف عند الباب.',
    duration: '2:10',
    cover: 'assets/covers/cover-3.svg',
    provider: 'facebook',
    fbUrl: null,
    placeholder: true
  },

  /* ---------- قصص رعب (نماذج) ---------- */
  {
    id: 'v-horror-1',
    category: 'horror',
    title: 'الطرقة التالتة',
    desc: 'طرقة واحدة، وبعدين اتنين. والتالتة لسه جاية.',
    duration: '1:20',
    cover: 'assets/covers/cover-5.svg',
    provider: 'facebook',
    fbUrl: null,
    placeholder: true
  },
  {
    id: 'v-horror-2',
    category: 'horror',
    title: 'البيت اللي بيقفل لوحده',
    desc: 'بيت فاضي، صوت كرسي بيتزحزح، وباب مقفول بالمفتاح.',
    duration: '0:50',
    cover: 'assets/covers/cover-10.svg',
    provider: 'facebook',
    fbUrl: null,
    placeholder: true
  }
];
