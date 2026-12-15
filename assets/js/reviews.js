/* Al-Riadah — real Google reviews (never invented).
   One place for the rating and the reviews. Used by the home page reviews strip
   and by the reviews album on the team page.

   GOOGLE   The rating and number of reviews exactly as shown on Google Maps.
   REVIEWS  Copy each review from Google as written. "tech" lists the ids of the team
            members the customer mentions by name (see TEAM in team.js):
              ahmed · nazir · asad · shabir
            Leave tech empty ([]) when no one is named; the review still shows under "All".

   date is the month the review was posted (YYYY-MM). Texts are copied exactly as written on
   Google (from Emad's screenshots, 15 Dec 2026), newest first. Ahmed = Emad = أبو عبدالرحمن.

   Reviews that name nobody are shown under "The workshop" (عن الورشة).
   GOOGLE.rating stays null until Emad confirms the exact number shown on Google; until then
   only the review count is shown, never a score. */
window.RIADAH_REVIEWS = {
  GOOGLE: { rating: null, count: 115 }, // total from Emad, 15 Dec 2026; rating still to confirm,
  REVIEW_URL: 'https://g.page/r/CZpqO-datVASEAE/review',
  REVIEWS: [
    {"name": "sami ahmd", "stars": 5, "date": "2026-12", "text": "نزير والله شغله مضبوط انصح فيه 👍", "tech": ["nazir"]},
    {"name": "Muhammad Faheem", "stars": 5, "date": "2026-12", "text": "Great workshop with honest and knowledgeable staff. They diagnosed the issue quickly and got everything running smoothly again. Special thanks to Nazeer for his professionalism, and excellent service—he made the whole visit completely stress-free.", "tech": ["nazir"]},
    {"name": "Ahmed Bashir", "stars": 5, "date": "2026-12", "text": "تجربة ممتازة مع ورشة حلول الريادة لصيانة السيارات ، تعامل راقٍ وخدمة احترافية واهتمام كبير بالعملاء.", "tech": []},
    {"name": "Adewale Abiola", "stars": 5, "date": "2026-12", "text": "Nazir is an expert and he’s professional, he repaired my Peugeot issues at affordable price. I found this place on google after searching for 6months. They are all very professional", "tech": ["nazir"]},
    {"name": "Irfan Mirza", "stars": 5, "date": "2026-11", "text": "I had good experience of the car repair Mr.Asad and teams are good working. They have a good experience and have excellent working of the repairing all the vehicles in khobar ksa.", "tech": ["asad"]},
    {"name": "Siraj Umar", "stars": 5, "date": "2026-11", "text": "حسن العمل والتعامل ومعجب جدا بنظام المتابعه من خلال النظام الخاص بالشركة من فحص و ارسال تقارير عن حالة السياره\nالمهندس شمبير والمهندس نزير بقسم المكانيك\nوالمهندس اسد في قسم الكهرباء\n\nThe company’s system for inspecting and submitting reports on vehicle condition:\nEngineer Shambir and Engineer Nazir in the Mechanical Department,\nand Engineer Asad in the Electrical Department.", "tech": ["shabir", "nazir", "asad"]},
    {"name": "Arshad Mahmood", "stars": 5, "date": "2026-11", "text": "اشكرك الاداره على حسن تعاملهم واتقان العمل\nالمهندس شمير و المهندس نزير", "tech": ["shabir", "nazir"]},
    {"name": "Ahmed Zubaidi", "stars": 5, "date": "2026-11", "text": "تبارك الرحمن شغلهم منظم ونظام العمل والمتابعه من المهندس نزير جداً جميل ونشكرهم على حرصهم", "tech": ["nazir"]},
    {"name": "hamood essa", "stars": 5, "date": "2026-11", "text": "شغل وتعاون فوق الممتاز لا من العاملين من نزير ولي معه وابو عبدالرحمن تعامل ممتاز جدا ورشه بطله من الاخير", "tech": ["nazir", "ahmed"]},
    {"name": "nasser baarmah", "stars": 5, "date": "2026-11", "text": "الورشة ممتازة و معتمدة لها خصم خاص في الموزع الرسمي لقطع غيار فورد ( التوكيلات)\n\nو المهندس نذير Nazir أمين و شغله ممتاز و أمين و سريع، غيرت عندهم العكوس و اتضح انه احدهم ما يحتاج له تغيير و نبهني و رجعته و وفرت فلوس.", "tech": ["nazir"]},
    {"name": "Mohammed Zainuddin", "stars": 5, "date": "2026-11", "text": "ماشاءالله عليهم، خدمة ممتازه ومهندسين شاطرين جداً، هده المره الثانية، وعندهم التوثيق", "tech": []},
    {"name": "Md Faisal", "stars": 5, "date": "2026-11", "text": "Great service! A special thanks to mechanic Shabbir—he is very talented, knowledgeable, and genuinely helpful. Highly recommend this shop!\"", "tech": ["shabir"]},
    {"name": "Muhammad Abdal", "stars": 5, "date": "2026-11", "text": "Great experience very reasonable price as Mr naser did a good job step by step he diagnosed everything then start work of car (Nissan pickup)\nOver all complete team is good", "tech": ["nazir"]},
    {"name": "محمد الشافعي", "stars": 5, "date": "2026-11", "text": "Mr. Nazir was very good and cooperative. The work is 100%", "tech": ["nazir"]},
    {"name": "أبوعبدالله ٤٢٤", "stars": 5, "date": "2026-11", "text": "ورشة ممتاز وتعامل راقي مع ابو عبدالرحمن والمكانيكي نذير ماتروح من عندهم إلا وانت راضي", "tech": ["ahmed", "nazir"]},
    {"name": "mkas 707", "stars": 5, "date": "2026-11", "text": "تعجبني الورشه الفاهمه الى تعطي الزبون اكثر من فكره جامدين جدا العامل أسد حي عينه", "tech": ["asad"]},
    {"name": "Obeid Elobeid", "stars": 5, "date": "2026-11", "text": "ما شاء الله تبارك الله- عمل احترافي بكل المقاييس ( جيت لعندهم من الدوحة بسبب مشكلة في فرامل اليد لاتعمل مع المشكله واصلاح ال ABS خلال فتره وجيزه مع العلم ان مشكله السياره مرت على اكثر من مبرمج و مراكز صيانه ولم يتم حل المشكله ) كل الشكر و التقدير للادارة تتمثل في المهندس عماد و طاقم العمل على هذه العمل الإحترافي وتوثيق الاصلاح وشرح المشكله بكل صدر رحب شكرا لكم", "tech": ["ahmed"]},
    {"name": "Hassan Alaseeri", "stars": 5, "date": "2026-10", "text": "بسم الله الرحمن الرحيم\nالأخ ابو عبدالرحمن صاحب المنشأة لك كل التقدير والاحترام\nتعامل راقي وجميل\nأمانه في الشغل وجوده في المنتج بصراحه وانت ببيتك تتابع سيارتك وكأنك بالمركز عندهم\nالفنيين مبدعين وإتقان بشكل كبير في العمل\nوعلى رأسهم الفني نذير\nانصح الجميع ولكل من يبحث عن الصدق والامانه والاتقان والجوده بالتعامل معهم مباشرة", "tech": ["ahmed", "nazir"]},
    {"name": "Mohammed Almuqrn", "stars": 5, "date": "2026-10", "text": "خدمة نازير ممتازة واسلوبه عسل وامين واسعار معقوله 👍👍", "tech": ["nazir"]},
    {"name": "Mirza Jugnu", "stars": 5, "date": "2026-10", "text": "Excellent work", "tech": []},
    {"name": "samir tobeh", "stars": 5, "date": "2026-10", "text": "Nazir was professional, courteous and honest. Prices were reasonable and done right the first time. Well done!", "tech": ["nazir"]},
    {"name": "Emad Mohammad", "stars": 5, "date": "2026-10", "text": "الورشة جيدة جداً وتقدم خدمات متكاملة وعندهم نظام متابعة ممتاز لجميع الصيانات التي تتم علي السيارة مسجل بها جميع البيانات والمهندس عماد شخص محترم جدا ويتابع بنفسه جميع اعمال الصيانة", "tech": ["ahmed"]},
    {"name": "Ahmed Imad", "stars": 5, "date": "2026-10", "text": "ورشة جدا ممتازة سرعة و جودة في العمل و التعامل فوق الرائع. الفني اسد ممتاز و امين في شغله", "tech": ["asad"]},
    {"name": "ROK", "stars": 5, "date": "2026-09", "text": "Thank you Nazir. Excellent work", "tech": ["nazir"]},
    {"name": "بن هزاع", "stars": 5, "date": "2026-09", "text": "جميل جدا عندهم فلبيني كهربائي مجنون وسلمتكم والمبرمج ابو فيصل يعجز اللسان عن التعبير عنه وعن شغله صراحه 👍👍👍👍", "tech": []},
    {"name": "A", "stars": 5, "date": "2026-09", "text": "صراحه فنايين بالذات المهندس نظير فحص الكمبيوتر عندهم اكتشفو حساس الكرنك سياره كيا واصلحوه من عندهم حساس مستعمل بس شغل محترم اشكرهم", "tech": ["nazir"]},
    {"name": "Mido Atef", "stars": 5, "date": "2026-08", "text": "انصحكم جدا في الورشه دي والله ..تعامل واخلاق وشغل اقسم بالله لا يوصف ..مشاالله بجد ..الفني نزيه الله يباركله شاطر جدا!!!! جدا!!!!", "tech": ["nazir"]},
    {"name": "fayez alenezi", "stars": 5, "date": "2026-08", "text": "تعامل راقي", "tech": []},
    {"name": "Khalid Mukhtar", "stars": 5, "date": "2026-08", "text": "Great service what a cooperative team and work with honest and with energy\nReally appreciated", "tech": []},
    {"name": "Mohim Uddin", "stars": 4, "date": "2026-08", "text": "I had a very good experience with the car service. Special thanks to Mr. Nazir for his excellent support and professional service. He was very helpful, polite, and made sure everything was handled smoothly. I truly appreciate his efforts and dedication. Highly recommended!", "tech": ["nazir"]},
    {"name": "Syed’s Faisal", "stars": 4, "date": "2026-07", "text": "I’ve disturbance in my vehicle fuel consumption, I got inspected from them & fix the diagnoses issue. Specially Mr. Emad very supportive & helpful. Even after sale service.👍", "tech": ["ahmed"]},
    {"name": "Muhammad Afzal Toor", "stars": 5, "date": "2026-07", "text": "I had an excellent experience with this workshop. The owner is very honest, knowledgeable, and has outstanding expertise in vehicle repairs and mechanical engineering. He is an engineer and very cooperative person.\n\nThe technicians are skilled and professional, and completed the work with great attention to detail.\nThe service was transparent,\n\nThey take the time to diagnose the actual problem instead of suggesting unnecessary repairs or replacing parts that don’t need changing.\nYou can trust them to recommend only what is genuinely required, which saves both time and money.\n\nIt’s refreshing to find a workshop that values honesty, integrity, and customer satisfaction. I highly recommend this workshop to anyone looking for reliable and trustworthy vehicle repairs.", "tech": []},
    {"name": "سعود الحسن", "stars": 5, "date": "2026-07", "text": "والله أفضل الورش الي تعاملت معهم وللأمانه شغلهم ميكانيكا وكهرباء ممتاز واسعارهم جدا رخيصه ومعقوله كان عندي مشكله شيك انج ورحت لكذا ورشه غيرت كذا شي وترجع لي لين جيت عندهم وحلوا لي المشكله وتعاملت معهم كذا مره وجبت سيارات الأقارب والأصدقاء وصلحوا لهم سيارتهم بأقل التكاليف ومدير الورشه المهندس ابوعبدالرحمن سوري يتابع الشغل اول بأول له مني جزيل الشكر محترم ومتساعد جدا وفاهم الشغل زين انصح التعامل معهم وبقوه الله يوفقهم", "tech": ["ahmed"]},
    {"name": "Haitham Hamdi", "stars": 5, "date": "2026-05", "text": "الصراحه فوق الممتاز والناس متعاونه جدا وخصوصا نازير", "tech": ["nazir"]},
    {"name": "Mahmoud Abdelzaher", "stars": 5, "date": "2026-05", "text": "Everything things and dealing with them is v-good really.specially nazir the technician", "tech": ["nazir"]},
    {"name": "Muhammad Shah", "stars": 5, "date": "2026-05", "text": "I recently brought my Nissan Pathfinder to this workshop for an oil change, fuel filter replacement, throttle body cleaning, and spark plug installation. I was really impressed by the professionalism and quality of work.\n\nEngr. Nazir and his team handled everything very efficiently and completed the job without any delay. The staff were respectful, experienced, and very helpful throughout the process. What I liked most was their professionalism & reasonable pricing compared to many other workshops.\n\nIf you are looking for a reliable and professional car workshop in Khobar, I definitely recommend this place.", "tech": ["nazir"]},
    {"name": "Sohail Khan Bahadur", "stars": 5, "date": "2026-05", "text": "Very nice service and specially Mr. NAZEER is very techincal and experianced mechanic", "tech": ["nazir"]},
    {"name": "Bhatti.Ki. Mehfil", "stars": 5, "date": "2026-05", "text": "Car AC repair Service", "tech": []},
    {"name": "NR", "stars": 5, "date": "2026-04", "text": "تعامل ممتاز وخبره وسعر كويس\n\nشكرا للعامل نظير", "tech": ["nazir"]},
    {"name": "Niño Rielle Ferraris", "stars": 5, "date": "2026-04", "text": "Your workshop truly stands out for its exceptional professionalism and dedication. The management is highly organized, responsive, and clearly committed to customer satisfaction, making every interaction smooth and reassuring. At the same time, the mechanics demonstrate outstanding skill, attention to detail, and genuine expertise, ensuring that every job is done right.\n\n-Chery Arizzo", "tech": []},
    {"name": "Mohamd Bawazeer", "stars": 5, "date": "2026-03", "text": "ورشة حلول الريادة الأفضل على الإطلاق\nتعامل أكثر من ممتاز وأسعار ولا أروع وعمل بكل ثقة وأمانه 👍", "tech": []},
    {"name": "om khalifa", "stars": 5, "date": "2026-03", "text": "ماشاء الله تبارك الرحمن تعامل العاملين بالورشه رائع جدا وخدماتهم ايضاً رائعه وتوجد لديهم الامانه وسرعه الإنجاز في كل شي اشكرهم جزيل الشكر", "tech": []},
    {"name": "ahmed ayashi", "stars": 5, "date": "2026-03", "text": "اقسم بالله دخلت سيارتي باختصار(تشليح)\nطلعتها وكاله\nيفكون السياره قطعه قطعه وعندهم ميزه يصورون كل شغلهم ويرسلون كل التفاصيل بمتابعه السعودي صاحب الورشه وكانك عندهم في الورشه والقطع يجيبون وكاله وارخص من السوق\n\nالله يبارك لهم", "tech": []},
    {"name": "Amer Alomarih", "stars": 5, "date": "2026-03", "text": "ورشة اكثر من رائعه واخص بالذكر مدير الورشه السيد ابو عبد الرحمن تعامل اكثر من راقي وامانة وتوثيق عمل بشكل احترافي ورشة انصح فيها للجميع ربنا يرزقهم من اوسع ابوابه.\nانصح بها بشدة تعامل حتى بعد الاصلاح متابعه ورد سريع", "tech": ["ahmed"]},
    {"name": "medo hnke", "stars": 5, "date": "2026-03", "text": "أسعارهم ممتازه وشغله مرتب خاصه مهندس نزير", "tech": ["nazir"]},
    {"name": "Lorena Morejon", "stars": 5, "date": "2026-02", "text": "Great support and attention from Emad and Assad.Highly recommended", "tech": ["ahmed", "asad"]},
    {"name": "Sayed Serag", "stars": 5, "date": "2026-01", "text": "جزاهم الله خيرا\nمعاملة طيبة وسرعة وانجاز مع الدقة", "tech": []},
    {"name": "Nadeem Ahmed", "stars": 5, "date": "2026-01", "text": "This workshop is well specially Mr nazeer pakistani behaviour is very good cooperative man", "tech": ["nazir"]},
    {"name": "Abeir Omar", "stars": 5, "date": "2026-01", "text": "افضل ورشه في صناعية الثقبه انصح بها بشده ابو عبدالرحمن ممتاز جدا في التعامل و المهندس نذير شاطر جدا أوصي به بشده\nوأسعارهم جيده جدا مناسبة ب السوق\nشكرا لحسن تعاملكم", "tech": ["ahmed", "nazir"]},
    {"name": "Mohamed Alfatih", "stars": 5, "date": "2026-01", "text": "ماشاء الله شغلهم ممتاز وامانه وصدق في التعامل ..اوصي بهم", "tech": []},
    {"name": "أحمد الهلالي", "stars": 5, "date": "2026-01", "text": "تعامل ممتاز وراقي خاص ابو عبدالرحمن. وشغلهم وأسعارهم جدا ممتازه", "tech": ["ahmed"]},
    {"name": "D ALSHEHRI", "stars": 5, "date": "2026-01", "text": "بصراحةً مصداقية\nالسعر جدا منافس والعمل متقن وصاحب الحلال متابع\nاللهم بارك له وزده من فضلك يا كريم", "tech": []},
    {"name": "Mohammad", "stars": 5, "date": "2026-01", "text": "خدمة ممتازة ومعاملة راقيه", "tech": []},
    {"name": "mohamed taha", "stars": 5, "date": "2025-12", "text": "امناء ويقدموا خدمة ممتازة", "tech": []},
    {"name": "Aazib Khot Fire Protection Engineer", "stars": 5, "date": "2025-12", "text": "Good workshop for car maintenance, experienced workers,\nReasonable price.", "tech": []},
    {"name": "STARS", "stars": 5, "date": "2025-12", "text": "ادارة ناجحه وامانه عاليه، يستاهلون صراحه بالتوفيق", "tech": []},
    {"name": "Mohamed Rezk", "stars": 5, "date": "2025-12", "text": "ماشاءالله تبارك الله شغل احترافي ومواعيد مظبوطه وأمانه", "tech": []},
    {"name": "Ghaleb Alkhaled", "stars": 5, "date": "2025-12", "text": "ورشه ممتازه جدا ماشاء الله تبارك الله نظافه واتقان وفنيين ومهندسين أشكركم جزيل الشكر", "tech": []},
    {"name": "Ali ferfer", "stars": 5, "date": "2025-11", "text": "تعاملهم راقي،وطيب ارجوا توفير قطع غيار. في الورشة", "tech": []},
    {"name": "Abdullah Alamri", "stars": 5, "date": "2025-11", "text": "جزاكم الله خير ،،حدث عطل بالسيارة ووفروا سطحه لنقل السيارة للورشة و قام الفني باصلاح السيارة حتى بعد انتهاء وقت الدوام ..\n\nبارك الله فيكم خدمات مميزة وممتازة كل الشكر لهم", "tech": []},
    {"name": "Saud xisv", "stars": 5, "date": "2025-11", "text": "بكل أمانة من أفضل الورشات اللي تعاملت معهم! ركّبت عندهم هدرز وديّة، وشغلهم فوق الممتاز 🔥\nاللحام متقن والقواعد موزونة صح، ما فيه أي اهتزاز أو صوت، وكل التفاصيل متعوب عليها.\nالعمال فاهمين شغلهم والاهتمام في السيارة واضح من البداية للنهاية.\nأنصح فيهم وبقوة، يستاهلون كل نجمة", "tech": []},
    {"name": "saad I سعد", "stars": 5, "date": "2025-10", "text": "الخدمه ممتاز جدا جدا مايعتبر عميل بس مثل العميل واكثر ماقصروا بيض وجهم شغل و سعره ولا بالخيل", "tech": []},
    {"name": "MOHAMED FARZAN", "stars": 5, "date": "2025-10", "text": "In my 20 years in my experience in soudi Arabia first time I found best vehicles car maintenance shop ever. you can ask any questions about your car they are ready to explain and ✅ free .and good friendly and specially labour cost vary reasonable .I highly recommend this place.thanks for asad.nasir.and boss thank you", "tech": ["asad", "nazir"]},
    {"name": "Keni Lim", "stars": 5, "date": "2025-09", "text": "Repaired broken headlight and a dent in the side of my car. The workshop was very efficient, easy to communicate with and they recommended solutions in my best interest.", "tech": []},
    {"name": "Hammad Khalid", "stars": 5, "date": "2025-09", "text": "They provide very good, reliable and very economical car repair and maintainance services. The staff is very polite and respectful. They are very honest and brief their customer in detail and step by step about the issue and charge a nominal amount. Recommended.", "tech": []},
    {"name": "Emad Alejeemy", "stars": 5, "date": "2025-08", "text": "ورشة جيدة التعامل هادىء وفني ميكانيكي نذير ممتاز الأسعار جيدة", "tech": ["nazir"]},
    {"name": "Noor Fahad", "stars": 5, "date": "2025-08", "text": "I visit first time Mechanic Nazir is very good guy Walla excellent work Thank you Nazir I highly recommend this shop", "tech": ["nazir"]},
    {"name": "Shaik Tharim", "stars": 5, "date": "2025-08", "text": "I had my Camry’s AC compressor, condenser, and evaporator replaced here, and I’m extremely satisfied with the service. The quality of work is excellent, and the team is very professional. The owner personally followed up on the repair and kept me regularly updated, which I really appreciated. They delivered the car much quicker than expected, and the entire service was very cost-effective. Highly recommended for any kind of car service or maintenance!", "tech": []},
    {"name": "Gamal Zaki", "stars": 5, "date": "2025-08", "text": "الورشه ممتازه اسد الكهربائي فنننان", "tech": ["asad"]},
    {"name": "Ahsan Zubair", "stars": 5, "date": "2025-07", "text": "Great electrician name is Asad. Honest and loyal person.\nRecommend to work from him", "tech": ["asad"]},
    {"name": "Fawaz Kanaan", "stars": 5, "date": "2025-07", "text": "خدمة ممتازة و سرعة بالإنجاز و المصداقية عالية", "tech": []},
    {"name": "خالد", "stars": 5, "date": "2025-05", "text": "الورشة بالفعل جيدة وشغلهم مرتب ويتم التواصل معك أول بأول وجودة بالشغل واشكر ابوعبدالرحمن متابع للشغل.", "tech": ["ahmed"]},
    {"name": "Turki", "stars": 5, "date": "2025-04", "text": "ورشة تحت ادارة سعودية\nالله يوفقهم ويبارك لهم في حلالهم\nوانصح بتعامل معهم تعاملهم بذمة الله يوفقهم ويبارك لهم ان شاء الله", "tech": []},
    {"name": "Baqir Alsadiq", "stars": 5, "date": "2025-04", "text": "خدمتهم ممتازة جدًا. استلموا سيارتي من السطحة بدون حضوري، وحرصوا على توثيق كل شيء بالفيديو وإرسال الخيارات لي قبل بدء الإصلاح. تعاملهم كان محترم جدًا، مرنين وفاهمين شغلهم بوضوح. خلصوا تصليح السيارة في نفس اليوم بكل احترافية. أنصح بالتعامل معهم بشدة", "tech": []},
    {"name": "Khaled Khaleel", "stars": 5, "date": "2025-04", "text": "العمل بتقنيات واجهزه متطورة للتكيف و لتنظيف البخاخات .. شكراً لكم", "tech": []},
    {"name": "Mohamed Heneidy", "stars": 5, "date": "2025-04", "text": "الخدمة ممتازة .. وشكرا جزيلا", "tech": []},
    {"name": "goot alghtani", "stars": 5, "date": "2025-03", "text": "بصراحه تقدر تسلمهم السياره وماتشيل هم جوده بكل الشغل", "tech": []},
    {"name": "Yazeed Aljary", "stars": 5, "date": "2025-03", "text": "ممتازين و متقنين", "tech": []},
    {"name": "Samir Mahmoud", "stars": 5, "date": "2025-03", "text": "مكان ممتاز ما شاء الله، خدمة صيانة احترافية وموثوقة بجودة عالية وأسعار مناسبة. متابعة ممتازة لآخر لحظة والتعامل راقٍ جدًا، موفقين 🌹🌹", "tech": []},
    {"name": "M Shahid", "stars": 5, "date": "2025-03", "text": "First time I visited this garage young Pakistani electrician was quite helpful gave me honest opinion", "tech": []},
    {"name": "Zoheb AR Shaikh", "stars": 4, "date": "2025-03", "text": "Very good & prompt service centre. Recommended to everyone.", "tech": []},
    {"name": "أبو ريـم الغزواني", "stars": 5, "date": "2025-03", "text": "عمل ممتاز وإنجاز سريع.", "tech": []},
    {"name": "Lazarus Chinjekure", "stars": 5, "date": "2025-03", "text": "Excellent work from the team. I recommend Abeer Workshop for their good customer service and excellent work done on my car.", "tech": []},
    {"name": "Shahsawar Kaka", "stars": 5, "date": "2025-03", "text": "Great work with minimum price", "tech": []},
    {"name": "Marshal", "stars": 5, "date": "2025-02", "text": "ورشة حلول الريادة افضل ورشة ممكن تتعامل معها\n\nالمدير السعودي متفهم ومتعاون ويراجعك باخبار تصليح السيارة اول باول ومتميز بشغله سريع وسعر متميز افضل من باقي المحلات\n\nكمان الموظف الفني عندهم متقن بعمله ويتكلم اللغة العربية بطلاقة وفاهم انظمة المرور والفحص الدوري اسأل الله ان ربي يوفقكم كلكم\n\nسيارتي في خلال اقل من ساعتين رجعت كانها وكالة ماشاء الله تبارك الله", "tech": []},
    {"name": "Mohammad ALKHASHANI", "stars": 5, "date": "2025-02", "text": "It is a very good workshop and professional as well with a reasonable price", "tech": []}
  ]
};
