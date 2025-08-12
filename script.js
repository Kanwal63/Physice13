document.addEventListener('DOMContentLoaded', () => {
    // === NEW DATA FOR CHAPTER 13: ELECTROSTATICS ===
    const questions_data = [
        {"question": "A positive electric charge:", "urdu_question": "ایک مثبت الیکٹرک چارج:", "options": [["attracts other positive charge", "دوسرے مثبت چارج کو کھینچتا ہے"], ["repels other positive charge", "دوسرے مثبت چارج کو دفع کرتا ہے"], ["attracts a neutral charge", "نیوٹرل چارج کو کھینچتا ہے"], ["repels a neutral charge", "نیوٹرل چارج کو دفع کرتا ہے"]], "answer": "repels other positive charge"},
        {"question": "An object gains excess negative charge after being rubbed against another object, which is:", "urdu_question": "ایک جسم دوسرے جسم سے رگڑنے کے بعد اضافی منفی چارج حاصل کرتا ہے، جو کہ ہے:", "options": [["neutral", "نیوٹرل"], ["negatively charged", "منفی چارج شدہ"], ["positively charged", "مثبت چارج شدہ"], ["either a, b or c", "a, b یا c میں سے کوئی ایک"]], "answer": "negatively charged"},
        {"question": "When you rub a plastic rod against your hair, the rod acquires:", "urdu_question": "جب آپ پلاسٹک کی راڈ کو اپنے بالوں سے رگڑتے ہیں، تو راڈ پر کونسا چارج آتا ہے؟", "options": [["a positive charge", "ایک مثبت چارج"], ["a negative charge", "ایک منفی چارج"], ["no charge", "کوئی چارج نہیں"], ["both positive and negative charge", "مثبت اور منفی دونوں چارج"]], "answer": "a negative charge"},
        {"question": "According to Coulomb's law, as the distance between two charges increases, the force between them:", "urdu_question": "کولمب کے قانون کے مطابق، جیسے جیسے دو چارجز کے درمیان فاصلہ بڑھتا ہے، ان کے درمیان قوت:", "options": [["increases", "بڑھتی ہے"], ["decreases", "کم ہوتی ہے"], ["remains unchanged", "تبدیل نہیں ہوتی"], ["cannot be determined", "معلوم نہیں کی جا سکتی"]], "answer": "decreases"},
        {"question": "Coulomb's law is valid for charges which are:", "urdu_question": "کولمب کا قانون کن چارجز کے لیے درست ہے؟", "options": [["moving and point charges", "متحرک اور نقطہ نما چارجز"], ["moving and non-point charges", "متحرک اور غیر نقطہ نما چارجز"], ["stationary and point charges", "ساکن اور نقطہ نما چارجز"], ["stationary and large size charges", "ساکن اور بڑے سائز کے چارجز"]], "answer": "stationary and point charges"},
        {"question": "Electric field lines:", "urdu_question": "الیکٹرک فیلڈ لائنز:", "options": [["always cross each other", "ہمیشہ ایک دوسرے کو قطع کرتی ہیں"], ["never cross each other", "کبھی ایک دوسرے کو قطع نہیں کرتیں"], ["cross in strong field regions", "مضبوط فیلڈ کے علاقوں میں قطع کرتی ہیں"], ["cross in weak field regions", "کمزور فیلڈ کے علاقوں میں قطع کرتی ہیں"]], "answer": "never cross each other"},
        {"question": "Capacitance is defined as:", "urdu_question": "کیپیسیٹینس کی تعریف اس طرح کی جاتی ہے:", "options": [["VC", "VC"], ["Q/V", "Q/V"], ["QV", "QV"], ["V/Q", "V/Q"]], "answer": "Q/V"},
        {"question": "The SI unit of electric charge is:", "urdu_question": "الیکٹرک چارج کی SI اکائی کیا ہے؟", "options": [["Ampere", "ایمپئیر"], ["Volt", "وولٹ"], ["Coulomb", "کولمب"], ["Ohm", "اوہم"]], "answer": "Coulomb"},
        {"question": "The process of charging a conductor by bringing a charged body near it is called:", "urdu_question": "ایک چارج شدہ جسم کو قریب لا کر کنڈکٹر کو چارج کرنے کا عمل کیا کہلاتا ہے؟", "options": [["Friction", "رگڑ"], ["Conduction", "کنڈکشن"], ["Electrostatic induction", "الیکٹروسٹیٹک انڈکشن"], ["Radiation", "تابکاری"]], "answer": "Electrostatic induction"},
        {"question": "A device used to detect the presence of electric charge is the:", "urdu_question": "الیکٹرک چارج کی موجودگی کا پتہ لگانے کے لیے استعمال ہونے والا آلہ ہے:", "options": [["Ammeter", "ایمیٹر"], ["Voltmeter", "وولٹ میٹر"], ["Galvanometer", "گیلوانومیٹر"], ["Electroscope", "الیکٹروسکوپ"]], "answer": "Electroscope"},
        {"question": "The force between two charges is 10 N. If the distance is halved, the new force will be:", "urdu_question": "دو چارجز کے درمیان قوت 10 نیوٹن ہے۔ اگر فاصلہ آدھا کر دیا جائے تو نئی قوت کیا ہوگی؟", "options": [["5 N", "5 نیوٹن"], ["10 N", "10 نیوٹن"], ["20 N", "20 نیوٹن"], ["40 N", "40 نیوٹن"]], "answer": "40 N"},
        {"question": "The unit of electric field intensity is:", "urdu_question": "الیکٹرک فیلڈ انٹینسٹی کی اکائی کیا ہے؟", "options": [["N/C", "N/C"], ["C/N", "C/N"], ["V/m", "V/m"], ["Both N/C and V/m", "N/C اور V/m دونوں"]], "answer": "Both N/C and V/m"},
        {"question": "Electric field lines originate from:", "urdu_question": "الیکٹرک فیلڈ لائنز کہاں سے شروع ہوتی ہیں؟", "options": [["Positive charges", "مثبت چارجز"], ["Negative charges", "منفی چارجز"], ["Neutral points", "نیوٹرل پوائنٹس"], ["Infinity", "لامحدود فاصلے سے"]], "answer": "Positive charges"},
        {"question": "The work done in moving a unit positive charge from one point to another in an electric field is:", "urdu_question": "الیکٹرک فیلڈ میں ایک یونٹ مثبت چارج کو ایک نقطہ سے دوسرے تک لے جانے میں کیا گیا کام کہلاتا ہے:", "options": [["Electric intensity", "الیکٹرک انٹینسٹی"], ["Electric potential", "الیکٹرک پوٹینشل"], ["Capacitance", "کیپیسیٹینس"], ["Potential difference", "پوٹینشل ڈفرنس"]], "answer": "Potential difference"},
        {"question": "The SI unit of capacitance is:", "urdu_question": "کیپیسیٹینس کی SI اکائی کیا ہے؟", "options": [["Volt", "وولٹ"], ["Coulomb", "کولمب"], ["Farad", "فیراڈ"], ["Ampere", "ایمپئیر"]], "answer": "Farad"},
        {"question": "When capacitors are connected in parallel, the total capacitance is:", "urdu_question": "جب کیپیسیٹرز کو متوازی جوڑا جاتا ہے تو کل کیپیسیٹینس ہوتی ہے:", "options": [["The sum of individual capacitances", "انفرادی کیپیسیٹینس کا مجموعہ"], ["The reciprocal of the sum", "مجموعے کا معکوس"], ["Smaller than the smallest", "سب سے چھوٹی سے بھی چھوٹی"], ["The same as one capacitor", "ایک کیپیسیٹر کے برابر"]], "answer": "The sum of individual capacitances"},
        {"question": "When capacitors are connected in series, the charge on each capacitor is:", "urdu_question": "جب کیپیسیٹرز کو سیریز میں جوڑا جاتا ہے تو ہر کیپیسیٹر پر چارج ہوتا ہے:", "options": [["The same", "ایک جیسا"], ["Divided among them", "ان میں تقسیم ہو جاتا ہے"], ["Different", "مختلف"], ["Zero", "صفر"]], "answer": "The same"},
        {"question": "The material placed between the plates of a capacitor is called:", "urdu_question": "کیپیسیٹر کی پلیٹوں کے درمیان رکھے گئے مواد کو کیا کہتے ہیں؟", "options": [["Conductor", "کنڈکٹر"], ["Insulator", "انسولیٹر"], ["Dielectric", "ڈائی الیکٹرک"], ["Semiconductor", "سیمی کنڈکٹر"]], "answer": "Dielectric"},
        {"question": "A variable capacitor is one whose capacitance:", "urdu_question": "ایک متغیر کیپیسیٹر وہ ہوتا ہے جس کی کیپیسیٹینس:", "options": [["Is very large", "بہت بڑی ہو"], ["Is very small", "بہت چھوٹی ہو"], ["Cannot be changed", "تبدیل نہیں کی جا سکتی"], ["Can be changed", "تبدیل کی جا سکتی ہے"]], "answer": "Can be changed"},
        {"question": "Lightning is a large-scale example of:", "urdu_question": "آسمانی بجلی کس چیز کی ایک بڑے پیمانے کی مثال ہے؟", "options": [["Electrostatic induction", "الیکٹروسٹیٹک انڈکشن"], ["Electric current", "الیکٹرک کرنٹ"], ["Static discharge", "ساکن ڈسچارج"], ["Capacitance", "کیپیسیٹینس"]], "answer": "Static discharge"},
        {"question": "If a glass rod is rubbed with a silk cloth, the glass rod becomes:", "urdu_question": "اگر شیشے کی راڈ کو ریشم کے کپڑے سے رگڑا جائے تو شیشے کی راڈ پر کونسا چارج آتا ہے؟", "options": [["Positively charged", "مثبت چارج شدہ"], ["Negatively charged", "منفی چارج شدہ"], ["Neutral", "نیوٹرل"], ["A conductor", "ایک کنڈکٹر"]], "answer": "Positively charged"},
        {"question": "The sure test of charge on a body is:", "urdu_question": "کسی جسم پر چارج کی موجودگی کا یقینی ٹیسٹ کیا ہے؟", "options": [["Attraction", "کشش"], ["Repulsion", "دفع"], ["Induction", "انڈکشن"], ["Conduction", "کنڈکشن"]], "answer": "Repulsion"},
        {"question": "One farad is equal to:", "urdu_question": "ایک فیراڈ کس کے برابر ہے؟", "options": [["Coulomb / Volt", "کولمب / وولٹ"], ["Volt / Coulomb", "وولٹ / کولمب"], ["Joule / Coulomb", "جول / کولمب"], ["Coulomb / Joule", "کولمب / جول"]], "answer": "Coulomb / Volt"},
        {"question": "In a series combination of capacitors, the total capacitance is:", "urdu_question": "کیپیسیٹرز کے سیریز کمبی نیشن میں، کل کیپیسیٹینس ہوتی ہے:", "options": [["Greater than the largest", "سب سے بڑی سے بھی بڑی"], ["Smaller than the smallest", "سب سے چھوٹی سے بھی چھوٹی"], ["The sum of all", "سب کا مجموعہ"], ["The average of all", "سب کا اوسط"]], "answer": "Smaller than the smallest"},
        {"question": "Which of the following is an application of static electricity?", "urdu_question": "درج ذیل میں سے کون سی ساکن بجلی کی ایک ایپلی کیشن ہے؟", "options": [["Electric motor", "الیکٹرک موٹر"], ["Generator", "جنریٹر"], ["Electrostatic paint spraying", "الیکٹروسٹیٹک پینٹ اسپرے"], ["Electric bulb", "بجلی کا بلب"]], "answer": "Electrostatic paint spraying"},
        {"question": "The value of Coulomb's constant 'k' in SI units is:", "urdu_question": "SI اکائیوں میں کولمب کانسٹنٹ 'k' کی قیمت کیا ہے؟", "options": [["9 x 10⁹ N m²/C²", "9 x 10⁹ N m²/C²"], ["6.67 x 10⁻¹¹ N m²/kg²", "6.67 x 10⁻¹¹ N m²/kg²"], ["8.85 x 10⁻¹² C²/N m²", "8.85 x 10⁻¹² C²/N m²"], ["1.6 x 10⁻¹⁹ C", "1.6 x 10⁻¹⁹ C"]], "answer": "9 x 10⁹ N m²/C²"},
        {"question": "The space around a charge where its influence can be felt is called:", "urdu_question": "ایک چارج کے گرد وہ جگہ جہاں اس کا اثر محسوس کیا جا سکتا ہے، کہلاتی ہے:", "options": [["Electric potential", "الیکٹرک پوٹینشل"], ["Electric field", "الیکٹرک فیلڈ"], ["Magnetic field", "مقناطیسی فیلڈ"], ["Gravitational field", "کشش ثقل کا میدان"]], "answer": "Electric field"},
        {"question": "Electric potential is a:", "urdu_question": "الیکٹرک پوٹینشل ایک ہے:", "options": [["Scalar quantity", "اسکیلر مقدار"], ["Vector quantity", "ویکٹر مقدار"], ["Base quantity", "بنیادی مقدار"], ["Derived vector", "ماخوذ ویکٹر"]], "answer": "Scalar quantity"},
        {"question": "The unit of electric potential is:", "urdu_question": "الیکٹرک پوٹینشل کی اکائی کیا ہے؟", "options": [["Ampere", "ایمپئیر"], ["Coulomb", "کولمب"], ["Joule", "جول"], ["Volt", "وولٹ"]], "answer": "Volt"},
        {"question": "One microfarad (µF) is equal to:", "urdu_question": "ایک مائیکرو فیراڈ (µF) کس کے برابر ہے؟", "options": [["10⁻³ F", "10⁻³ F"], ["10⁻⁶ F", "10⁻⁶ F"], ["10⁻⁹ F", "10⁻⁹ F"], ["10⁻¹² F", "10⁻¹² F"]], "answer": "10⁻⁶ F"},
        {"question": "When three 2F capacitors are in parallel, their equivalent capacitance is:", "urdu_question": "جب تین 2F کیپیسیٹرز متوازی ہوں، تو ان کی مساوی کیپیسیٹینس کیا ہوگی؟", "options": [["2 F", "2 F"], ["3 F", "3 F"], ["6 F", "6 F"], ["2/3 F", "2/3 F"]], "answer": "6 F"},
        {"question": "When three 6F capacitors are in series, their equivalent capacitance is:", "urdu_question": "جب تین 6F کیپیسیٹرز سیریز میں ہوں، تو ان کی مساوی کیپیسیٹینس کیا ہوگی؟", "options": [["18 F", "18 F"], ["6 F", "6 F"], ["3 F", "3 F"], ["2 F", "2 F"]], "answer": "2 F"},
        {"question": "What is the charge on an electron?", "urdu_question": "ایک الیکٹران پر کتنا چارج ہوتا ہے؟", "options": [["1.6 x 10⁻¹⁹ C", "1.6 x 10⁻¹⁹ C"], ["-1.6 x 10⁻¹⁹ C", "-1.6 x 10⁻¹⁹ C"], ["9.1 x 10⁻³¹ C", "9.1 x 10⁻³¹ C"], ["+1 C", "+1 C"]], "answer": "-1.6 x 10⁻¹⁹ C"},
        {"question": "Materials that do not allow charge to pass through them are called:", "urdu_question": "وہ مواد جو چارج کو اپنے اندر سے گزرنے نہیں دیتے، کہلاتے ہیں:", "options": [["Conductors", "کنڈکٹرز"], ["Insulators", "انسولیٹرز"], ["Semiconductors", "سیمی کنڈکٹرز"], ["Superconductors", "سپر کنڈکٹرز"]], "answer": "Insulators"},
        {"question": "The electric field inside a charged hollow sphere is:", "urdu_question": "ایک چارج شدہ کھوکھلے کرے کے اندر الیکٹرک فیلڈ ہوتی ہے:", "options": [["Maximum", "زیادہ سے زیادہ"], ["Minimum", "کم سے کم"], ["Zero", "صفر"], ["Uniform", "یکساں"]], "answer": "Zero"},
        {"question": "If we double both the charge and distance, the Coulomb force will:", "urdu_question": "اگر ہم چارج اور فاصلہ دونوں کو دوگنا کر دیں، تو کولمب قوت ہو جائے گی:", "options": [["Remain the same", "وہی رہے گی"], ["Be doubled", "دوگنی ہو جائے گی"], ["Be halved", "آدھی ہو جائے گی"], ["Become four times", "چار گنا ہو جائے گی"]], "answer": "Remain the same"},
        {"question": "The direction of the electric field is the direction of the force on a:", "urdu_question": "الیکٹرک فیلڈ کی سمت کس پر لگنے والی قوت کی سمت ہوتی ہے؟", "options": [["Positive test charge", "مثبت ٹیسٹ چارج"], ["Negative test charge", "منفی ٹیسٹ چارج"], ["Electron", "الیکٹران"], ["Proton", "پروٹون"]], "answer": "Positive test charge"},
        {"question": "A capacitor stores energy in the form of:", "urdu_question": "ایک کیپیسیٹر توانائی کو کس شکل میں ذخیرہ کرتا ہے؟", "options": [["Magnetic field", "مقناطیسی فیلڈ"], ["Electric field", "الیکٹرک فیلڈ"], ["Heat energy", "حرارتی توانائی"], ["Kinetic energy", "حرکی توانائی"]], "answer": "Electric field"},
        {"question": "Mica and paper are common examples of:", "urdu_question": "مائیکا اور کاغذ کس کی عام مثالیں ہیں؟", "options": [["Conductors", "کنڈکٹرز"], ["Dielectrics", "ڈائی الیکٹرکس"], ["Semiconductors", "سیمی کنڈکٹرز"], ["Superconductors", "سپر کنڈکٹرز"]], "answer": "Dielectrics"},
        {"question": "To protect buildings from lightning, what is used?", "urdu_question": "عمارتوں کو آسمانی بجلی سے بچانے کے لیے کیا استعمال کیا جاتا ہے؟", "options": [["Fuse", "فیوز"], ["Circuit breaker", "سرکٹ بریکر"], ["Lightning conductor", "لائٹننگ کنڈکٹر"], ["Capacitor", "کیپیسیٹر"]], "answer": "Lightning conductor"},
        {"question": "The process of neutralization of charge on an object by connecting it to Earth is called:", "urdu_question": "کسی جسم کو زمین سے جوڑ کر اس پر موجود چارج کو نیوٹرل کرنے کا عمل کہلاتا ہے:", "options": [["Induction", "انڈکشن"], ["Grounding or Earthing", "گراؤنڈنگ یا ارتھنگ"], ["Discharging", "ڈسچارجنگ"], ["Charging", "چارجنگ"]], "answer": "Grounding or Earthing"},
        {"question": "An electroscope can be charged by:", "urdu_question": "ایک الیکٹروسکوپ کو چارج کیا جا سکتا ہے:", "options": [["Conduction only", "صرف کنڈکشن سے"], ["Induction only", "صرف انڈکشن سے"], ["Both conduction and induction", "کنڈکشن اور انڈکشن دونوں سے"], ["Neither conduction nor induction", "نہ کنڈکشن نہ انڈکشن سے"]], "answer": "Both conduction and induction"},
        {"question": "In a parallel plate capacitor, capacitance increases with:", "urdu_question": "ایک متوازی پلیٹ کیپیسیٹر میں، کیپیسیٹینس کس کے ساتھ بڑھتی ہے؟", "options": [["Increasing the distance between plates", "پلیٹوں کے درمیان فاصلہ بڑھانے سے"], ["Decreasing the area of plates", "پلیٹوں کا رقبہ کم کرنے سے"], ["Increasing the area of plates", "پلیٹوں کا رقبہ بڑھانے سے"], ["Removing the dielectric", "ڈائی الیکٹرک کو ہٹانے سے"]], "answer": "Increasing the area of plates"},
        {"question": "Which of the following is a vector quantity?", "urdu_question": "درج ذیل میں سے کون سی ایک ویکٹر مقدار ہے؟", "options": [["Electric charge", "الیکٹرک چارج"], ["Electric potential", "الیکٹرک پوٹینشل"], ["Capacitance", "کیپیسیٹینس"], ["Electric field intensity", "الیکٹرک فیلڈ انٹینسٹی"]], "answer": "Electric field intensity"},
        {"question": "Two like charges will:", "urdu_question": "دو ایک جیسے چارجز کریں گے:", "options": [["Attract each other", "ایک دوسرے کو کھینچیں گے"], ["Repel each other", "ایک دوسرے کو دفع کریں گے"], ["Have no effect on each other", "ایک دوسرے پر کوئی اثر نہیں ڈالیں گے"], ["First attract, then repel", "پہلے کھینچیں گے، پھر دفع کریں گے"]], "answer": "Repel each other"},
        {"question": "The leaves of a charged electroscope are made of:", "urdu_question": "ایک چارج شدہ الیکٹروسکوپ کی پتیاں کس چیز سے بنی ہوتی ہیں؟", "options": [["Copper", "تانبا"], ["Aluminum", "ایلومینیم"], ["Gold foil", "سونے کا ورق"], ["Silver", "چاندی"]], "answer": "Gold foil"},
        {"question": "A photocopier machine works on the principles of:", "urdu_question": "ایک فوٹو کاپیئر مشین کس اصول پر کام کرتی ہے؟", "options": [["Magnetism", "مقناطیسیت"], ["Electrostatics", "الیکٹروسٹیٹکس"], ["Current electricity", "کرنٹ الیکٹریسٹی"], ["Nuclear physics", "نیوکلیئر فزکس"]], "answer": "Electrostatics"},
        {"question": "If you bring a negatively charged rod near a neutral electroscope, the leaves will:", "urdu_question": "اگر آپ ایک منفی چارج شدہ راڈ کو نیوٹرل الیکٹروسکوپ کے قریب لائیں تو پتیاں:", "options": [["Diverge", "پھیل جائیں گی"], ["Converge", "سکڑ جائیں گی"], ["Remain unchanged", "تبدیل نہیں ہوں گی"], ["First converge, then diverge", "پہلے سکڑیں گی، پھر پھیلیں گی"]], "answer": "Diverge"},
        {"question": "5 Joules of work is needed to move 10 C of charge. The potential difference is:", "urdu_question": "10 کولمب چارج کو منتقل کرنے کے لیے 5 جول کام کی ضرورت ہے۔ پوٹینشل ڈفرنس ہے:", "options": [["0.5 V", "0.5 وولٹ"], ["2 V", "2 وولٹ"], ["5 V", "5 وولٹ"], ["50 V", "50 وولٹ"]], "answer": "0.5 V"},
        {"question": "When combing dry hair, the comb gets charged due to:", "urdu_question": "خشک بالوں میں کنگھی کرنے پر، کنگھی کس وجہ سے چارج ہو جاتی ہے؟", "options": [["Friction", "رگڑ"], ["Induction", "انڈکشن"], ["Conduction", "کنڈکشن"], ["Radiation", "تابکاری"]], "answer": "Friction"},
        {"question": "The region where electric field lines are close together indicates a:", "urdu_question": "وہ خطہ جہاں الیکٹرک فیلڈ لائنز ایک دوسرے کے قریب ہوں، ظاہر کرتا ہے:", "options": [["Weak electric field", "کمزور الیکٹرک فیلڈ"], ["Strong electric field", "مضبوط الیکٹرک فیلڈ"], ["Uniform electric field", "یکساں الیکٹرک فیلڈ"], ["No electric field", "کوئی الیکٹرک فیلڈ نہیں"]], "answer": "Strong electric field"},
        {"question": "One coulomb contains approximately how many elementary charges?", "urdu_question": "ایک کولمب میں تقریباً کتنے بنیادی چارجز ہوتے ہیں؟", "options": [["6.25 x 10¹⁸", "6.25 x 10¹⁸"], ["1.6 x 10⁻¹⁹", "1.6 x 10⁻¹⁹"], ["1000", "1000"], ["One million", "دس لاکھ"]], "answer": "6.25 x 10¹⁸"},
        {"question": "When a dielectric is placed in an electric field, it becomes:", "urdu_question": "جب ایک ڈائی الیکٹرک کو الیکٹرک فیلڈ میں رکھا جاتا ہے، تو وہ ہو جاتا ہے:", "options": [["A conductor", "ایک کنڈکٹر"], ["Polarized", "پولرائزڈ"], ["Charged", "چارج شدہ"], ["Hot", "گرم"]], "answer": "Polarized"},
        {"question": "The equivalent capacitance of a parallel combination is always:", "urdu_question": "متوازی کمبی نیشن کی مساوی کیپیسیٹینس ہمیشہ ہوتی ہے:", "options": [["Less than the smallest individual capacitance", "سب سے چھوٹی انفرادی کیپیسیٹینس سے کم"], ["Greater than the largest individual capacitance", "سب سے بڑی انفرادی کیپیسیٹینس سے زیادہ"], ["Equal to the average capacitance", "اوسط کیپیسیٹینس کے برابر"], ["Equal to zero", "صفر کے برابر"]], "answer": "Greater than the largest individual capacitance"},
        {"question": "In a uniform electric field, the potential difference between two points depends on:", "urdu_question": "ایک یکساں الیکٹرک فیلڈ میں، دو نکات کے درمیان پوٹینشل ڈفرنس کا انحصار ہوتا ہے:", "options": [["The path taken between the points", "نکات کے درمیان لیے گئے راستے پر"], ["The separation between points parallel to the field", "فیلڈ کے متوازی نکات کے درمیان علیحدگی پر"], ["The charge moved", "منتقل کیے گئے چارج پر"], ["The strength of the field only", "صرف فیلڈ کی طاقت پر"]], "answer": "The separation between points parallel to the field"},
        {"question": "An electrolytic capacitor is often used for:", "urdu_question": "ایک الیکٹرولائٹک کیپیسیٹر اکثر استعمال ہوتا ہے:", "options": [["Storing small charges at high voltage", "زیادہ وولٹیج پر چھوٹے چارجز ذخیرہ کرنے کے لیے"], ["Storing large charges at low voltage", "کم وولٹیج پر بڑے چارجز ذخیرہ کرنے کے لیے"], ["High-frequency circuits", "ہائی فریکوئنسی سرکٹس کے لیے"], ["AC circuits only", "صرف AC سرکٹس کے لیے"]], "answer": "Storing large charges at low voltage"},
        {"question": "The force per unit charge is known as:", "urdu_question": "فی یونٹ چارج پر لگنے والی قوت کو کہا جاتا ہے:", "options": [["Electric Potential", "الیکٹرک پوٹینشل"], ["Electric Current", "الیکٹرک کرنٹ"], ["Electric Field Intensity", "الیکٹرک فیلڈ انٹینسٹی"], ["Capacitance", "کیپیسیٹینس"]], "answer": "Electric Field Intensity"},
        {"question": "A capacitor blocks:", "urdu_question": "ایک کیپیسیٹر روکتا ہے:", "options": [["AC only", "صرف AC کو"], ["DC only", "صرف DC کو"], ["Both AC and DC", "AC اور DC دونوں کو"], ["Neither AC nor DC", "نہ AC نہ DC کو"]], "answer": "DC only"},
        {"question": "If the leaves of a positively charged electroscope converge when a body is brought near it, the body is:", "urdu_question": "اگر ایک مثبت چارج شدہ الیکٹروسکوپ کی پتیاں کسی جسم کو قریب لانے پر سکڑ جائیں، تو جسم ہے:", "options": [["Positively charged", "مثبت چارج شدہ"], ["Negatively charged", "منفی چارج شدہ"], ["Neutral", "نیوٹرل"], ["A conductor", "ایک کنڈکٹر"]], "answer": "Negatively charged"}
    ];
    
    // --- State Variables ---
    let shuffledQuestions = [];
    let currentQuestionIndex = 0;
    let currentOptions = [];
    let score = 0;
    let correctAnswersCount = 0;
    let incorrectAnswersCount = 0;
    let userName = '';
    let phoneNumber = '';
    let timerId = null;

    // --- DOM Elements ---
    const loginScreen = document.getElementById('login-screen');
    const quizScreen = document.getElementById('quiz-screen');
    const nameEntry = document.getElementById('name-entry');
    const phoneEntry = document.getElementById('phone-entry');
    const startQuizBtn = document.getElementById('start-quiz-btn');
    
    const welcomeLabel = document.getElementById('welcome-label');
    const quizChapterTitle = document.getElementById('quiz-chapter-title');
    const progressLabel = document.getElementById('progress-label');
    const scoreLabel = document.getElementById('score-label');
    const questionEng = document.getElementById('question-eng');
    const questionUrdu = document.getElementById('question-urdu');
    const optionButtons = document.querySelectorAll('.option-btn');
    const feedbackLabel = document.getElementById('feedback-label');
    
    const viewRecordBtn = document.getElementById('view-record-btn');
    const recordModal = document.getElementById('record-modal');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const printRecordBtn = document.getElementById('print-record-btn');

    // --- Event Listeners ---
    startQuizBtn.addEventListener('click', startQuiz);
    optionButtons.forEach((button, index) => {
        button.addEventListener('click', () => checkAnswer(index));
    });
    viewRecordBtn.addEventListener('click', showRecordWindow);
    closeModalBtn.addEventListener('click', () => recordModal.style.display = 'none');
    printRecordBtn.addEventListener('click', printRecord);

    // --- Functions ---
    function startQuiz() {
        userName = nameEntry.value.trim();
        phoneNumber = phoneEntry.value.trim();

        if (!userName || !phoneNumber) {
            alert("Please enter both your name and phone number.");
            return;
        }

        if (!/^\d+$/.test(phoneNumber)) {
            alert("Phone number must contain only digits (0-9).");
            return;
        }

        // Reset state
        shuffledQuestions = [...questions_data].sort(() => Math.random() - 0.5);
        currentQuestionIndex = 0;
        score = 0;
        correctAnswersCount = 0;
        incorrectAnswersCount = 0;
        
        // Update UI
        welcomeLabel.textContent = `Welcome, ${userName}!`;
        quizChapterTitle.textContent = "Electrostatics - الیکٹروسٹیٹکس"; // Set chapter title
        scoreLabel.textContent = `Score: ${score}`;
        loginScreen.classList.remove('active');
        quizScreen.classList.add('active');
        
        displayQuestion();
    }

    function displayQuestion() {
        feedbackLabel.textContent = '';
        optionButtons.forEach(btn => {
            btn.disabled = false;
            btn.classList.remove('correct', 'wrong');
        });

        if (currentQuestionIndex < shuffledQuestions.length) {
            const qData = shuffledQuestions[currentQuestionIndex];
            progressLabel.textContent = `Question: ${currentQuestionIndex + 1} / ${shuffledQuestions.length}`;
            questionEng.textContent = qData.question;
            questionUrdu.textContent = qData.urdu_question;

            currentOptions = [...qData.options].sort(() => Math.random() - 0.5);
            
            optionButtons.forEach((button, i) => {
                const optionTuple = currentOptions[i];
                button.textContent = `${optionTuple[0]}      (${optionTuple[1]})`;
            });
        } else {
            showFinalResults();
        }
    }

    function checkAnswer(selectedIndex) {
        clearTimeout(timerId);
        optionButtons.forEach(btn => btn.disabled = true);

        const selectedEngOpt = currentOptions[selectedIndex][0];
        const correctAns = shuffledQuestions[currentQuestionIndex].answer;

        if (selectedEngOpt === correctAns) {
            score += 5;
            correctAnswersCount++;
            optionButtons[selectedIndex].classList.add('correct');
            feedbackLabel.textContent = 'Correct!';
            feedbackLabel.style.color = 'var(--color-correct)';
        } else {
            incorrectAnswersCount++;
            optionButtons[selectedIndex].classList.add('wrong');
            feedbackLabel.textContent = `Wrong! The correct answer was: ${correctAns}`;
            feedbackLabel.style.color = 'var(--color-wrong)';

            const correctIndex = currentOptions.findIndex(opt => opt[0] === correctAns);
            if (correctIndex !== -1) {
                optionButtons[correctIndex].classList.add('correct');
            }
        }
        
        scoreLabel.textContent = `Score: ${score}`;
        timerId = setTimeout(nextQuestion, 3000);
    }
    
    function nextQuestion() {
        currentQuestionIndex++;
        displayQuestion();
    }

    function showFinalResults() {
        const totalQs = shuffledQuestions.length;
        const message = `Quiz Complete, ${userName}!\n\n` +
                        `Your Final Score: ${score} / ${totalQs * 5}\n` +
                        `کیا آپ مین مینو پر واپس جانا چاہتے ہیں؟ (Do you want to return to the main menu?)`;
        
        if (confirm(message)) {
            loginScreen.classList.add('active');
            quizScreen.classList.remove('active');
            nameEntry.value = '';
            phoneEntry.value = '';
        } else {
            alert('Thanks for playing! You can close the window now.');
        }
    }

    function showRecordWindow() {
        const totalQuestionsAttempted = currentQuestionIndex;
        const percentageScore = totalQuestionsAttempted > 0 ? (score / (totalQuestionsAttempted * 5)) * 100 : 0;

        document.getElementById('record-name').textContent = `Player Name: ${userName}`;
        document.getElementById('record-phone').textContent = `Phone Number: ${phoneNumber}`;
        document.getElementById('record-attempted').textContent = `Questions Attempted: ${totalQuestionsAttempted}`;
        document.getElementById('record-correct').textContent = `Correct Answers: ${correctAnswersCount}`;
        document.getElementById('record-incorrect').textContent = `Incorrect Answers: ${incorrectAnswersCount}`;
        document.getElementById('record-score').textContent = `Current Score: ${score}`;
        document.getElementById('record-percentage').textContent = `Percentage Score: ${percentageScore.toFixed(2)}%`;
        
        recordModal.style.display = 'flex';
    }

    function printRecord() {
        const totalQuestionsAttempted = currentQuestionIndex;
        const percentageScore = totalQuestionsAttempted > 0 ? (score / (totalQuestionsAttempted * 5)) * 100 : 0;
        
        const fileContent = `--- Player Quiz Record ---\n` +
            `Player Name: ${userName}\n` +
            `Phone Number: ${phoneNumber}\n` +
            `Questions Attempted: ${totalQuestionsAttempted}\n` +
            `Correct Answers: ${correctAnswersCount}\n` +
            `Incorrect Answers: ${incorrectAnswersCount}\n` +
            `Current Score: ${score}\n` +
            `Percentage Score: ${percentageScore.toFixed(2)}%\n` +
            `--------------------------\n`;

        const blob = new Blob([fileContent], { type: 'text/plain;charset=utf-8' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = 'player_record.txt';
        
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        alert("Player record saved to 'player_record.txt'. You can now open this file from your downloads and print it.");
    }
});