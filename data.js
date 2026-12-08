const FM={"app-lughati-saghira.html": "8-app-lughati-saghira.html", "g1-madrasati-sheets.pdf": "9-g1-madrasati-sheets.pdf", "g1-quiz-3pages.pdf": "10-g1-quiz-3pages.pdf", "g2-imla-w15.pdf": "11-g2-imla-w15.pdf", "g2-imla-w16.pdf": "12-g2-imla-w16.pdf", "g2-math-training-p2.pdf": "13-g2-math-training-p2.pdf", "g2-math-tarh-tajmi3.pdf": "22-g2-math-tarh-tajmi3.pdf", "g2-selftrain-p2.pdf": "14-g2-selftrain-p2.pdf", "g2-taqweem4.html": "15-g2-taqweem4.html", "m1-math-sheets-a.pdf": "16-m1-math-sheets-a.pdf", "m1-math-sheets-q.pdf": "17-m1-math-sheets-q.pdf", "m1-sci-sheets-a.pdf": "18-m1-sci-sheets-a.pdf", "m1-sci-sheets-q.pdf": "19-m1-sci-sheets-q.pdf", "g1-video-madrasati.mp4": "1-g1-video-madrasati.mp4", "g2-video-lughati-review-p2.mp4": "2-g2-video-lughati-review-p2.mp4", "g2-video-who-am-i.mp4": "3-g2-video-who-am-i.mp4", "g2-video-taqweem4.mp4": "4-g2-video-taqweem4.mp4", "g2-video-lughati-worksheets-3-6.mp4": "5-g2-video-lughati-worksheets-3-6.mp4", "g2-video-math-review-p2.mp4": "6-g2-video-math-review-p2.mp4", "m1-video-science-explain.mp4": "7-m1-video-science-explain.mp4", "book-1-16-science-grade1-term1-worksheets.html": "8-book-1-16-science-grade1-term1-worksheets.html", "book-1-lughati-grade1-term1-quiz.html": "9-book-1-lughati-grade1-term1-quiz.html", "book-1-lughati-grade2-term2.html": "10-book-1-lughati-grade2-term2.html", "book-1-lughati-grade4-term1.html": "11-book-1-lughati-grade4-term1.html", "book-1-lughati-grade6-term1-full.html": "12-book-1-lughati-grade6-term1-full.html", "book-1-math-grade2-term2.html": "13-book-1-math-grade2-term2.html", "book-1-math-grade7-term1.html": "14-book-1-math-grade7-term1.html", "book-10-lughati-grade1-letters-game.html": "15-book-10-lughati-grade1-letters-game.html", "book-2-5-lughati-grade2-term1-worksheets-3-6.html": "16-book-2-5-lughati-grade2-term1-worksheets-3-6.html", "book-2-math-grade7-term1-worksheets.html": "17-book-2-math-grade7-term1-worksheets.html", "book-3-lughati-grade1-writing-booklet-fatha.html": "18-book-3-lughati-grade1-writing-booklet-fatha.html", "book-4-1-lughati-grade2-term1.html": "19-book-4-1-lughati-grade2-term1.html"};const P=f=>"files/"+(FM[f]||f);
const VID={"1ypAiuEHGtQCoLq0gBBt0wc8CnGYfkYAR": "g1-video-madrasati.mp4", "1b7Igxi6AktrATcjc7YwTCptLt0U9SscM": "g2-video-lughati-review-p2.mp4", "1yv2KqNl6bq3kG-6JpvHle1oKKblMsl6e": "g2-video-who-am-i.mp4", "17F0Y_vOkf6f35rPNo7qSijjGKqubK04V": "g2-video-taqweem4.mp4", "1l3KsHFgz_sCVlMFRD2pwyVWk-AXJ835S": "g2-video-lughati-worksheets-3-6.mp4", "1xO9G5tMvjlFqigQbq3y786hQ_yDLzUqr": "g2-video-math-review-p2.mp4", "1jMU5eWiosJgRudIC2w6yLyHHtJ5GOYAg": "m1-video-science-explain.mp4"};
/* محتوى المنصة: المرحلة > الصف > المادة > القسم. لإضافة ملف أضف سطرا {t:"العنوان",u:"الرابط",ty:"النوع"} في القسم المناسب */
const B=f=>P("book-"+f);
const V=id=>"player.html?f="+encodeURIComponent(P(VID[id]))+"&v=1";
const MUSHAF="https://m3m87a-cmyk.github.io/mushaf/";
const GAME_LS={t:"لغتي الصغيرة - ألعاب القراءة والإملاء",u:P("app-lughati-saghira.html"),ty:"لعبة"};
window.DATA={
sections:[
 {k:"books",n:"الكتب المدرسية",i:"book",c:"#1d5fa8"},
 {k:"sheets",n:"أوراق العمل",i:"sheet",c:"#c2570c"},
 {k:"videos",n:"الفيديوهات",i:"video",c:"#c0272d"},
 {k:"inter",n:"الدروس التفاعلية",i:"spark",c:"#0e7c66"},
 {k:"games",n:"الألعاب",i:"game",c:"#d4881a"}],
stages:[{k:"p",n:"المرحلة الابتدائية"},{k:"m",n:"المرحلة المتوسطة"}],
grades:[
 {id:"g1",st:"p",n:"الصف الأول الابتدائي",c:"#0e7c66",subjects:[
  {n:"لغتي",i:"read",items:{books:[],
   sheets:[{t:"أوراق عمل لغتي - وحدة مدرستي",u:P("g1-madrasati-sheets.pdf"),ty:"PDF"},{t:"اختبار قصير لغتي - ثلاث صفحات",u:P("g1-quiz-3pages.pdf"),ty:"PDF"}],
   videos:[{t:"فيديو لغتي - وحدة مدرستي (ص ف س ق ت ح)",u:V("1ypAiuEHGtQCoLq0gBBt0wc8CnGYfkYAR"),ty:"فيديو"}],
   explain:[],
   inter:[{t:"ملزمة تفاعلية - التطبيقات الكتابية - حركة الفتح",u:B("3-lughati-grade1-writing-booklet-fatha.html"),ty:"تفاعلي"},{t:"اختبار قصير تفاعلي - الفصل الأول",u:B("1-lughati-grade1-term1-quiz.html"),ty:"تفاعلي"}],
   games:[{t:"رحلة الحروف - وحدة مدرستي",u:B("10-lughati-grade1-letters-game.html"),ty:"لعبة"},GAME_LS]}},
  {n:"الرياضيات",i:"math",items:{books:[],
   sheets:[{t:"تدريبات رياضيات أول ابتدائي - الفترة الثانية",u:"files/21-g1-math-practice-p2.pdf",ty:"PDF",tm:1}],
   videos:[],explain:[],inter:[],games:[]}}]},
 {id:"g2",st:"p",n:"الصف الثاني الابتدائي",c:"#1d6fa5",subjects:[
  {n:"لغتي",i:"read",items:{
   books:[{t:"كتاب لغتي التفاعلي - الفترة الأولى",u:B("4-1-lughati-grade2-term1.html"),ty:"كتاب تفاعلي"},{t:"كتاب لغتي التفاعلي - الفترة الثانية",u:B("1-lughati-grade2-term2.html"),ty:"كتاب تفاعلي"}],
   sheets:[{t:"أوراق التدريب الذاتي - الفترة الثانية",u:P("g2-selftrain-p2.pdf"),ty:"PDF"},{t:"إملاء الأسبوع 16",u:P("g2-imla-w16.pdf"),ty:"PDF"},{t:"إملاء الأسبوع 15",u:P("g2-imla-w15.pdf"),ty:"PDF"}],
   videos:[{t:"مراجعة لغتي - الفترة الثانية",u:V("1b7Igxi6AktrATcjc7YwTCptLt0U9SscM"),ty:"فيديو"},{t:"فيديو درس من أنا",u:V("1yv2KqNl6bq3kG-6JpvHle1oKKblMsl6e"),ty:"فيديو"},{t:"فيديو التقويم التجميعي 4",u:V("17F0Y_vOkf6f35rPNo7qSijjGKqubK04V"),ty:"فيديو"}],
   explain:[{t:"شرح أوراق عمل لغتي (3 إلى 6)",u:V("1l3KsHFgz_sCVlMFRD2pwyVWk-AXJ835S"),ty:"فيديو شرح"}],
   inter:[{t:"درس تفاعلي - التقويم التجميعي 4",u:P("g2-taqweem4.html"),ty:"تفاعلي"},{t:"أوراق عمل تفاعلية (3 إلى 6) - الفترة الأولى",u:B("2-5-lughati-grade2-term1-worksheets-3-6.html"),ty:"تفاعلي"}],
   games:[GAME_LS]}},
  {n:"الرياضيات",i:"math",items:{
   books:[{t:"كتاب الرياضيات التفاعلي - الفترة الثانية",u:B("1-math-grade2-term2.html"),ty:"كتاب تفاعلي"}],
   sheets:[{t:"تدريبات الرياضيات - الفترة الثانية",u:P("g2-math-training-p2.pdf"),ty:"PDF"},{t:"الطرح بإعادة التجميع صـ (142 : 143) صف 2 ف 1 ط 2026",u:P("g2-math-tarh-tajmi3.pdf"),ty:"PDF"}],
   videos:[{t:"فيديو - الطرح بإعادة التجميع رياضيات ثاني",u:"player.html?y=Gt9_xRlApvc&v=1",yt:"https://youtu.be/Gt9_xRlApvc",ty:"فيديو",tm:1},{t:"فيديو مراجعة الرياضيات - الفترة الثانية",u:V("1xO9G5tMvjlFqigQbq3y786hQ_yDLzUqr"),ty:"فيديو"}],
   explain:[],inter:[{t:"درس تفاعلي - الطرح بإعادة التجميع رياضيات ثاني",u:P("20-g2-math-regroup-lesson.html"),ty:"تفاعلي",tm:1}],games:[]}}]},
 {id:"g3",st:"p",n:"الصف الثالث الابتدائي",c:"#2f8f3a",subjects:[]},
 {id:"g4",st:"p",n:"الصف الرابع الابتدائي",c:"#8a5a12",subjects:[
  {n:"لغتي",i:"read",items:{books:[{t:"كتاب لغتي التفاعلي - الفترة الأولى",u:B("1-lughati-grade4-term1.html"),ty:"كتاب تفاعلي"}],sheets:[],videos:[],explain:[],inter:[],games:[]}}]},
 {id:"g5",st:"p",n:"الصف الخامس الابتدائي",c:"#c2570c",subjects:[]},
 {id:"g6",st:"p",n:"الصف السادس الابتدائي",c:"#7a3f98",subjects:[
  {n:"لغتي",i:"read",items:{books:[{t:"الكتاب كاملا - الفصل الأول",u:B("1-lughati-grade6-term1-full.html"),ty:"كتاب تفاعلي"},{t:"الجزء الأول (ص 12 إلى 64)",u:B("1-lughati-grade6-term1-full.html"),ty:"كتاب تفاعلي"},{t:"الجزء الثاني (ص 65 إلى 121)",u:B("1-lughati-grade6-term1-full.html"),ty:"كتاب تفاعلي"},{t:"الجزء الثالث (ص 122 إلى 164)",u:B("1-lughati-grade6-term1-full.html"),ty:"كتاب تفاعلي"}],sheets:[],videos:[],explain:[],inter:[],games:[]}}]},
 {id:"m1",st:"m",n:"الصف الأول المتوسط",c:"#b23a48",subjects:[
  {n:"الرياضيات",i:"math",items:{
   books:[{t:"كتاب الرياضيات التفاعلي (ص 94 إلى 137)",u:B("1-math-grade7-term1.html"),ty:"كتاب تفاعلي"}],
   sheets:[{t:"عشر أوراق عمل - نسخة الأسئلة",u:P("m1-math-sheets-q.pdf"),ty:"PDF"},{t:"عشر أوراق عمل - نموذج الإجابة",u:P("m1-math-sheets-a.pdf"),ty:"PDF"}],
   videos:[],explain:[],
   inter:[{t:"أوراق العمل التفاعلية - عشر أوراق",u:B("2-math-grade7-term1-worksheets.html"),ty:"تفاعلي"}],games:[]}},
  {n:"العلوم",i:"sci",items:{books:[],
   sheets:[{t:"أوراق عمل علوم - الأسئلة",u:P("m1-sci-sheets-q.pdf"),ty:"PDF"},{t:"أوراق عمل علوم - الإجابات",u:P("m1-sci-sheets-a.pdf"),ty:"PDF"}],
   videos:[],explain:[{t:"شرح علوم (ص 78 إلى 129)",u:V("1jMU5eWiosJgRudIC2w6yLyHHtJ5GOYAg"),ty:"فيديو شرح"}],inter:[],games:[]}}]},
 {id:"m2",st:"m",n:"الصف الثاني المتوسط",c:"#a0306a",subjects:[]},
 {id:"m3",st:"m",n:"الصف الثالث المتوسط",c:"#3a4aa8",subjects:[]}
],
games:[
 {t:"رحلة الحروف",d:"لعبة لغتي - الصف الأول",u:B("10-lughati-grade1-letters-game.html"),i:"game",c:"#d4881a"},
 {t:"لغتي الصغيرة",d:"ألعاب القراءة والإملاء للصغار",u:P("app-lughati-saghira.html"),i:"abc",c:"#0e7c66"},
 {t:"مصحف المدينة التفاعلي",d:"للتلاوة والحفظ",u:MUSHAF,i:"quran",c:"#1d5fa8",r:"app/mushaf"}],
apps:[
 {t:"مصحف المدينة التفاعلي",d:"المصحف بتلاوة وتفسير وفواصل",u:MUSHAF,i:"quran",c:"#1d5fa8",r:"app/mushaf"},
 {t:"حصصي",d:"تطبيق إدارة الدروس الخصوصية",u:"https://hisasi.web.app",i:"cal",c:"#c2570c",r:"app/hisasi"}
],
appPages:{
 mushaf:{t:"مصحف المدينة التفاعلي",btn:"تطبيق مصحف المدينة",c:"#1d5fa8",desc:"المصحف بتلاوة وتفسير وفواصل، مجاني لوجه الله. شاهد الفيديو الذي يشرح التطبيق ثم افتحه.",vid:"WLI0nhypTUE",yt:"https://youtube.com/shorts/WLI0nhypTUE",url:MUSHAF,live:{u:"https://m3m87a-cmyk.github.io/mushaf/sw.js",re:"mushaf-madinah-(v\\d+)"}},
 hisasi:{t:"حصصي",btn:"تطبيق حصصي",c:"#c2570c",desc:"تطبيق لإدارة الدروس الخصوصية: متابعة الطلاب والحصص والمستحقات في مكان واحد. شاهد الفيديو الذي يشرح مميزاته ثم افتح التطبيق.",vid:"KecLJWRhtoM",yt:"https://youtube.com/shorts/KecLJWRhtoM",url:"https://hisasi.web.app"}},
extra:[]
};
/* دمج الشروحات في الفيديوهات (قرار 7 ديسمبر): لا يوجد قسم شروحات */
window.DATA.grades.forEach(g=>g.subjects.forEach(s=>{const ex=s.items.explain||[];if(ex.length){s.items.videos=s.items.videos||[];ex.forEach((it,j)=>{it.old="explain-"+j;s.items.videos.push(it)})}delete s.items.explain}));

/* فيديوهات القناة */
(function(){const L=[{"id": "pRhTGo0JInA", "g": "g2", "s": "لغتي", "tm": 1, "t": "تقويم تجميعي على الوحدة الثانية لمادة لغتي للصف الثاني الابتدائي للأستاذ محمد عبدالقادر البحيري", "ed": "1442هـ"}, {"id": "kTwv9V2WCRk", "g": "g2", "s": "لغتي", "tm": 1, "t": "لغتي التهيئة والاستعداد صـ 12+13", "ed": "1442هـ"}, {"id": "I_GXW07c2tQ", "g": "g2", "s": "لغتي", "tm": 1, "t": "عذرا يا جدي 43 : 45", "ed": "1442هـ"}, {"id": "WX7YFD7vsU0", "g": "g2", "s": "لغتي", "tm": 2, "t": "درس ( الطبيبة نورة ) لغتي للصف الثاني الابتدائي ف 2", "ed": "1441هـ"}, {"id": "iTujND1STiQ", "g": "g2", "s": "لغتي", "tm": 2, "t": "أحب أن أكون صـ 132 : 137 لغتي للصف الثاني الابتدائي ف 2", "ed": "1441هـ"}, {"id": "RfGg6PZRhpo", "g": "g2", "s": "لغتي", "tm": 2, "t": "أحب أن أكون صـ 127 : 131 لغتي للصف الثاني الابتدائي ف 2", "ed": "1441هـ"}, {"id": "jl2GFnyQUGY", "g": "g2", "s": "لغتي", "tm": 2, "t": "نص استماع الوحدة الثامنة (أحب العمل ) صـ ١٢٢ : ١٢٥ لغتي للصف الثاني الابتدائي ف ٢", "ed": "1441هـ"}, {"id": "bR-NIoyimds", "g": "g2", "s": "لغتي", "tm": 2, "t": "نشاطات تهيئة الوحدة الثامنة صـ ١١٩ : ١٢١ لغتي للصف الثاني الابتدائي ف ٢", "ed": "1441هـ"}, {"id": "5LM7711gDIo", "g": "g2", "s": "لغتي", "tm": 2, "t": "وسائل الاتصال صـ ١١٠ : ١١٣ لغتي الصف الثاني الابتدائي", "ed": "1441هـ"}, {"id": "R1fdB9OZ6D8", "g": "g2", "s": "لغتي", "tm": 2, "t": "درس وسائل التواصل صـ ١٠٢ : ١٠٦", "ed": "1441هـ"}, {"id": "F6RpfodkWuE", "g": "g2", "s": "لغتي", "tm": 2, "t": "الجمل والسيارة صـ ٩٩ : ١٠١", "ed": "1441هـ"}, {"id": "v3TMI6BdU-g", "g": "g2", "s": "لغتي", "tm": 2, "t": "الجمل والسيارة صـ ٩٦ : ٩٨", "ed": "1441هـ"}, {"id": "KVNqZqNntlQ", "g": "g2", "s": "لغتي", "tm": 2, "t": "الجمل والسيارة صـ ٩١ : ٩٥", "ed": "1441هـ"}, {"id": "BzShUdZLR6U", "g": "g2", "s": "لغتي", "tm": 2, "t": "نص استماع الوحدة السابعة وسائل المواصلات القديمة والحديثة صـ 86 : 89", "ed": "1441هـ"}, {"id": "lSjIeyBs3O8", "g": "g2", "s": "لغتي", "tm": 2, "t": "نشاطات تهيئة الوحدة السابعة صـ 80 : 85", "ed": "1441هـ"}, {"id": "4bXRbwExUco", "g": "g2", "s": "لغتي", "tm": 2, "t": "تقويم تجميعي على الوحدة (٧) صـ ١١٤ : ١١٦ للصف الثاني الابتدائي ف 2", "ed": "1441هـ"}, {"id": "ZxD4Y_uY37o", "g": "g2", "s": "لغتي", "tm": 2, "t": "شرح التقويم التجميعي صفحة ٨٠ للصف الثاني الابتدائي", "ed": "1441هـ"}, {"id": "KsD60UQTckU", "g": "g2", "s": "لغتي", "tm": 2, "t": "شرح التقويم التجميعي صفحة (٧٩) للصف الثاني الابتدائي", "ed": "1441هـ"}, {"id": "b6gMMEK8k88", "g": "g2", "s": "التوحيد", "tm": 1, "t": "مراتب الدين تقديم أ محمد عبدالقادر البحيري", "ed": "1442هـ"}, {"id": "PmsdZjx3N4M", "g": "g2", "s": "التوحيد", "tm": 1, "t": "ورقة عمل التوحيد صـ 1 صف 2 ف 1", "ed": "1443هـ"}, {"id": "d0rsmSjLR1o", "g": "g2", "s": "التوحيد", "tm": 2, "t": "القرآن الكريم صـ 26 : 28 توحيد للصف الثاني الابتدائي ف 2", "ed": "1441هـ"}, {"id": "kQhng9X1WI4", "g": "g2", "s": "التوحيد", "tm": 2, "t": "التشهد الأول والأخير صـ ٣٧ : ٤٠ توحيد للصف الثاني الابتدائي ف ٢", "ed": "1441هـ"}, {"id": "q41oPaM0JKA", "g": "g2", "s": "التوحيد", "tm": 2, "t": "تصديق الرسول صلى الله عليه وسلم وطاعته صـ ٢٢ : ٢٤ توحيد للصف الثاني الابتدائي ف ٢", "ed": "1441هـ"}, {"id": "YpfbLKpLaWM", "g": "g2", "s": "الفقه", "tm": 1, "t": "ورقة عمل الفقه صـ 5 صف 2 ف 1", "ed": "1443هـ"}, {"id": "NC9yPjQtSe8", "g": "g2", "s": "الفقه", "tm": 1, "t": "فقه الآداب (2) ص 11 : 16", "ed": "1442هـ"}, {"id": "LJmnlGbb7cA", "g": "g2", "s": "الفقه", "tm": 1, "t": "الإجابة عن ورقة عمل الفقه صـ 5 الآداب", "ed": "1442هـ"}, {"id": "Q_bWTXdWHvo", "g": "g2", "s": "الفقه", "tm": 2, "t": "التشهد والصلاة على النبي صلى الله عليه وسلم وما يشرع الاستعاذة منه قبل السلام", "ed": "1441هـ"}, {"id": "mZATP8_67K4", "g": "g2", "s": "الفقه", "tm": 2, "t": "دعاء الاستفتاح وما يقال بعد الرفع من الركوع صـ 42 : 47 فقه للصف الثاني الابتدائي ف 2", "ed": "1441هـ"}, {"id": "CeJTBfXKt7s", "g": "g2", "s": "الفقه", "tm": 2, "t": "الركعة الثانية صـ 35 + 36 فقه للصف الثاني الابتدائي ف 2", "ed": "1441هـ"}, {"id": "PI-dfYnUg68", "g": "g2", "s": "الفقه", "tm": 2, "t": "السجود والرفع منه", "ed": "1441هـ"}, {"id": "CcptZBzaglY", "g": "g2", "s": "الفقه", "tm": 2, "t": "الركوع والرفع منه صـ (٢٨ : ٣٠).", "ed": "1441هـ"}, {"id": "-Gzip5BtYWo", "g": "g2", "s": "الحاسب الآلي", "tm": 1, "t": "المعالجة (مفهوم معالجة البيانات)", "ed": "1443هـ"}, {"id": "gOpnPCPt2Z8", "g": "g2", "s": "الحاسب الآلي", "tm": 2, "t": "نشيد الحاسوب للصف الثاني الابتدائي ف 2 صـ 90", "ed": "1441هـ"}, {"id": "FaBIrOL4F0k", "g": "g2", "s": "القرآن الكريم", "tm": 2, "t": "سورة عبس من الآية ٢٤ إلى ٣٢ بصوت الشيخ المنشاوي رحمه الله", "ed": "1441هـ"}, {"id": "wae6h3XSlec", "g": "g2", "s": "القرآن الكريم", "tm": 2, "t": "سورة عبس من الآية ١٧ إلى ٢٣ بصوت الشيخ المنشاوي رحمه الله", "ed": "1441هـ"}, {"id": "zMftt0mhXZ0", "g": "g5", "s": "التجويد", "tm": 2, "t": "النون والميم المشددتان صـ ٩٢ : ٩٥ تجويد للصف الخامس الابتدائي ف ٢", "ed": "1441هـ"}, {"id": "Nyuic7khRNw", "g": "g5", "s": "التجويد", "tm": 2, "t": "حروف الإظهار الشفوي ف ق ك ل هـ صفحة 84 : 86", "ed": "1441هـ"}, {"id": "lBy9K03yoOY", "g": "g5", "s": "التجويد", "tm": 2, "t": "تجويد حروف الإظهار الشفوي (س ش ص ض ط ظ) صفحة 74 : 76", "ed": "1441هـ"}, {"id": "ZfgRMQIejJk", "g": "g5", "s": "القرآن الكريم", "tm": 2, "t": "سورة الزمر من الآية ٢٧ إلى ٣٢ بصوت الشيخ المنشاوي رحمه الله", "ed": "1441هـ"}];const D=window.DATA||DATA;L.forEach(v=>{const g=D.grades.find(x=>x.id==v.g);let s=g.subjects.find(x=>x.n==v.s);if(!s){s={n:v.s,i:"read",items:{books:[],sheets:[],videos:[],inter:[],games:[]}};g.subjects.push(s)}s.items.videos.push({t:v.t,u:"player.html?y="+v.id+"&v=1",yt:"https://youtu.be/"+v.id,ty:"فيديو",tm:v.tm,ed:v.ed})});
 const rep=(gid,sub,old,id)=>{const s=D.grades.find(x=>x.id==gid).subjects.find(x=>x.n==sub);const it=s.items.videos.find(x=>x.u.includes(old));if(it){it.u="player.html?y="+id+"&v=1";it.yt="https://youtu.be/"+id}};
 rep("g1","لغتي","1-g1-video-madrasati","Xrw4lx3NAyU");rep("m1","العلوم","7-m1-video-science-explain","HZd3AaBxy3A");})();
