/* ================= 10,000 chemistry stickers in 13 languages ================= */
const STK_LANGS = [['en', 'English'], ['ar', 'العربية'], ['fr', 'Français'], ['es', 'Español'], ['de', 'Deutsch'], ['tr', 'Türkçe'], ['zh', '中文'], ['ja', '日本語'], ['ru', 'Русский'], ['pt', 'Português'], ['it', 'Italiano'], ['ko', '한국어'], ['hi', 'हिन्दी']];
const LK = STK_LANGS.map(l => l[0]);
// phrase rows: en | ar | fr | es | de | tr | zh | ja | ru | pt | it | ko | hi
const STK_PHRASES = `Chemistry|كيمياء|Chimie|Química|Chemie|Kimya|化学|化学|Химия|Química|Chimica|화학|रसायन विज्ञान
I love chemistry|أحب الكيمياء|J'adore la chimie|Amo la química|Ich liebe Chemie|Kimyayı seviyorum|我爱化学|化学が大好き|Я люблю химию|Eu amo química|Amo la chimica|화학을 사랑해|मुझे रसायन पसंद है
Stay positive|خليك إيجابي|Reste positif|Mantente positivo|Bleib positiv|Pozitif kal|保持正能量|ポジティブでいよう|Будь позитивным|Seja positivo|Resta positivo|긍정적으로|सकारात्मक रहो
Safety first|السلامة أولاً|La sécurité d'abord|Seguridad primero|Sicherheit zuerst|Önce güvenlik|安全第一|安全第一|Безопасность прежде всего|Segurança em primeiro lugar|Prima la sicurezza|안전 제일|सुरक्षा पहले
Wear your goggles|البس النظارة الواقية|Mets tes lunettes|Usa tus gafas|Schutzbrille auf!|Gözlüğünü tak|戴好护目镜|ゴーグルを着けよう|Надень очки|Use os óculos|Metti gli occhiali|보안경 착용|चश्मा पहनो
Lab life|حياة المختبر|La vie de labo|Vida de laboratorio|Laborleben|Laboratuvar hayatı|实验室生活|ラボライフ|Жизнь в лаборатории|Vida de laboratório|Vita da laboratorio|실험실 라이프|लैब लाइफ
Trust me, I'm a chemist|ثق بي، أنا كيميائي|Fais-moi confiance, je suis chimiste|Confía en mí, soy químico|Vertrau mir, ich bin Chemiker|Güven bana, ben kimyagerim|相信我，我是化学家|信じて、私は化学者|Поверь мне, я химик|Confie em mim, sou químico|Fidati, sono un chimico|날 믿어, 난 화학자야|मुझ पर भरोसा करो, मैं रसायनज्ञ हूँ
Keep calm and titrate|اهدأ وعاير|Reste calme et titre|Mantén la calma y titula|Ruhig bleiben und titrieren|Sakin ol ve titre et|保持冷静，继续滴定|落ち着いて滴定しよう|Сохраняй спокойствие и титруй|Mantenha a calma e titule|Mantieni la calma e titola|침착하게 적정하자|शांत रहो और अनुमापन करो
You're overreacting|أنت تبالغ في التفاعل|Tu réagis trop|Estás sobrerreaccionando|Du überreagierst|Aşırı tepki veriyorsun|你反应过度了|反応しすぎ！|Ты слишком бурно реагируешь|Você está exagerando na reação|Stai reagendo troppo|과민반응이야|तुम ज़्यादा प्रतिक्रिया कर रहे हो
Good chemistry|كيمياء حلوة|Bonne chimie|Buena química|Die Chemie stimmt|İyi kimya|化学反应很好|相性抜群|Хорошая химия|Boa química|Buona chimica|케미 최고|अच्छी केमिस्ट्री
Science!|علم!|Science !|¡Ciencia!|Wissenschaft!|Bilim!|科学！|サイエンス！|Наука!|Ciência!|Scienza!|과학!|विज्ञान!
Eureka!|وجدتها!|Eurêka !|¡Eureka!|Heureka!|Buldum!|我找到了！|エウレカ！|Эврика!|Eureka!|Eureka!|유레카!|यूरेका!
Happy Mole Day|يوم مول سعيد|Joyeux jour de la mole|Feliz día del mol|Frohen Mol-Tag|Mol Günün kutlu olsun|摩尔日快乐|モルの日おめでとう|С Днём моля|Feliz Dia do Mol|Buon giorno della mole|몰의 날 축하해|मोल दिवस की शुभकामनाएँ
I need coffee|بدي قهوة|J'ai besoin de café|Necesito café|Ich brauche Kaffee|Kahveye ihtiyacım var|我需要咖啡|コーヒーが必要|Мне нужен кофе|Preciso de café|Ho bisogno di caffè|커피가 필요해|मुझे कॉफ़ी चाहिए
Think like a proton|فكّر مثل البروتون|Pense comme un proton|Piensa como un protón|Denk wie ein Proton|Proton gibi düşün|像质子一样思考|陽子のように考えよう|Думай как протон|Pense como um próton|Pensa come un protone|양성자처럼 생각해|प्रोटॉन की तरह सोचो
Don't lick the spoon|لا تلحس الملعقة|Ne lèche pas la cuillère|No chupes la cuchara|Nicht den Löffel ablecken|Kaşığı yalama|别舔勺子|スプーンをなめないで|Не облизывай ложку|Não lamba a colher|Non leccare il cucchiaio|숟가락 핥지 마|चम्मच मत चाटो
Bond. Chemical bond.|رابطة. رابطة كيميائية|Liaison. Liaison chimique.|Enlace. Enlace químico.|Bindung. Chemische Bindung.|Bağ. Kimyasal bağ.|键。化学键。|結合。化学結合。|Связь. Химическая связь.|Ligação. Ligação química.|Legame. Legame chimico.|결합. 화학 결합.|बंध। रासायनिक बंध।
React responsibly|تفاعل بمسؤولية|Réagis de façon responsable|Reacciona con responsabilidad|Verantwortungsvoll reagieren|Sorumlu tepki ver|负责任地反应|責任をもって反応しよう|Реагируй ответственно|Reaja com responsabilidade|Reagisci responsabilmente|책임감 있게 반응하자|ज़िम्मेदारी से प्रतिक्रिया करो
Chemist at work|كيميائي في العمل|Chimiste au travail|Químico trabajando|Chemiker bei der Arbeit|Kimyager iş başında|化学家工作中|化学者 作業中|Химик за работой|Químico trabalhando|Chimico al lavoro|화학자 작업 중|रसायनज्ञ काम पर
Nerd mode: ON|وضع الدحيح: شغّال|Mode geek : ON|Modo nerd: ON|Nerd-Modus: AN|İnek modu: AÇIK|学霸模式：开|オタクモード：ON|Режим ботаника: ВКЛ|Modo nerd: ON|Modalità nerd: ON|공부 모드: ON|नर्ड मोड: ऑन
Phase change|تحوّل طوري|Changement d'état|Cambio de fase|Phasenübergang|Faz değişimi|相变|相転移|Фазовый переход|Mudança de fase|Cambiamento di fase|상변화|अवस्था परिवर्तन
Stay hydrated|اشرب مي|Reste hydraté|Mantente hidratado|Trink genug Wasser|Su içmeyi unutma|多喝水|水分補給しよう|Пей воду|Beba água|Bevi acqua|물 마시자|पानी पीते रहो
Periodically awesome|رائع دورياً|Périodiquement génial|Periódicamente genial|Periodisch genial|Periyodik olarak harika|周期性地棒|周期的に最高|Периодически великолепен|Periodicamente incrível|Periodicamente fantastico|주기적으로 멋짐|आवर्त रूप से शानदार
Ask me about my molecules|اسألني عن جزيئاتي|Parle-moi de mes molécules|Pregúntame por mis moléculas|Frag mich nach meinen Molekülen|Bana moleküllerimi sor|问问我的分子|私の分子について聞いて|Спроси меня о моих молекулах|Pergunte sobre minhas moléculas|Chiedimi delle mie molecole|내 분자에 대해 물어봐|मेरे अणुओं के बारे में पूछो
Future chemist|كيميائي المستقبل|Futur chimiste|Futuro químico|Zukünftiger Chemiker|Geleceğin kimyageri|未来化学家|未来の化学者|Будущий химик|Futuro químico|Futuro chimico|미래의 화학자|भविष्य का रसायनज्ञ
Women in STEM|المرأة في العلوم|Les femmes en sciences|Mujeres en STEM|Frauen in MINT|Bilimde kadın|科学女性|理系女子|Женщины в науке|Mulheres na ciência|Donne nella scienza|과학하는 여성|विज्ञान में महिलाएँ
Exam tomorrow|بكرا امتحان|Examen demain|Examen mañana|Morgen Prüfung|Yarın sınav var|明天考试|明日は試験|Завтра экзамен|Prova amanhã|Esame domani|내일 시험|कल परीक्षा है
Results pending…|النتائج قيد الانتظار…|Résultats en attente…|Resultados pendientes…|Ergebnisse folgen…|Sonuçlar bekleniyor…|结果待定…|結果待ち…|Результаты ожидаются…|Resultados pendentes…|Risultati in attesa…|결과 대기 중…|परिणाम लंबित…
It worked!|نجحت التجربة!|Ça a marché !|¡Funcionó!|Es hat geklappt!|İşe yaradı!|成功了！|うまくいった！|Получилось!|Funcionou!|Ha funzionato!|성공했다!|काम कर गया!
Failed? Repeat!|فشلت؟ أعدها!|Raté ? Recommence !|¿Falló? ¡Repite!|Fehlgeschlagen? Wiederholen!|Başarısız mı? Tekrarla!|失败了？再来！|失敗？もう一回！|Не вышло? Повтори!|Falhou? Repita!|Fallito? Ripeti!|실패? 다시!|असफल? दोबारा करो!
Hello, chemists!|مرحبا يا كيميائيين!|Salut les chimistes !|¡Hola, químicos!|Hallo, Chemiker!|Merhaba kimyagerler!|你好，化学家们！|こんにちは、化学者たち！|Привет, химики!|Olá, químicos!|Ciao, chimici!|안녕, 화학자들!|नमस्ते रसायनज्ञों!
Thank you, teacher|شكراً يا دكتور|Merci professeur|Gracias, profe|Danke, Lehrer|Teşekkürler hocam|谢谢老师|先生ありがとう|Спасибо, учитель|Obrigado, professor|Grazie, prof|선생님 감사합니다|धन्यवाद, गुरुजी
Great job!|عمل رائع!|Bravo !|¡Buen trabajo!|Gut gemacht!|Harika iş!|干得好！|よくできました！|Отлично!|Ótimo trabalho!|Ottimo lavoro!|잘했어!|शाबाश!
Try again|حاول مرة ثانية|Réessaie|Inténtalo de nuevo|Versuch's nochmal|Tekrar dene|再试一次|もう一度|Попробуй ещё раз|Tente de novo|Riprova|다시 해봐|फिर कोशिश करो
Excellent!|ممتاز!|Excellent !|¡Excelente!|Ausgezeichnet!|Mükemmel!|优秀！|たいへんよくできました|Превосходно!|Excelente!|Eccellente!|훌륭해요!|उत्कृष्ट!
Check your units|انتبه للوحدات|Vérifie tes unités|Revisa tus unidades|Einheiten prüfen!|Birimlerini kontrol et|检查单位|単位を確認！|Проверь единицы|Confira as unidades|Controlla le unità|단위 확인!|इकाइयाँ जाँचो
Balance your equations|وازن معادلاتك|Équilibre tes équations|Balancea tus ecuaciones|Gleichungen ausgleichen|Denklemlerini denkleştir|配平你的方程式|反応式を合わせよう|Уравнивай реакции|Balanceie suas equações|Bilancia le equazioni|반응식을 맞춰|समीकरण संतुलित करो
Noble gas mood: no reaction|مزاج غاز نبيل: لا تفاعل|Humeur gaz noble : aucune réaction|Modo gas noble: sin reacción|Edelgas-Laune: keine Reaktion|Soygaz modu: tepki yok|惰性气体心情：不反应|貴ガス気分：無反応|Настроение инертного газа|Humor de gás nobre: sem reação|Umore da gas nobile: nessuna reazione|비활성 기체 모드: 무반응|उत्कृष्ट गैस मूड: कोई प्रतिक्रिया नहीं
Catalyst of good vibes|محفّز للطاقة الإيجابية|Catalyseur de bonnes ondes|Catalizador de buena vibra|Katalysator für gute Laune|İyi enerjinin katalizörü|好心情催化剂|いい気分の触媒|Катализатор хорошего настроения|Catalisador de boas vibrações|Catalizzatore di buone vibrazioni|좋은 기운의 촉매|अच्छे वाइब्स का उत्प्रेरक`.split('\n').map(r => r.split('|'));
// Arabic (Levantine / Jordanian) everyday expressions — [Arabic, English meaning]
const STK_ARABIC = [['دبري حالك', 'Manage on your own (f.)'], ['دبّر حالك', 'Manage on your own (m.)'], ['معلش', 'Never mind'], ['بنشوف', "We'll see"], ['يلا', "Let's go"], ['إن شاء الله', 'God willing'], ['ما في مشكلة', 'No problem'], ['على راسي', 'With pleasure'], ['تكرم', "You're welcome"], ['الله يعطيك العافية', 'Bless your effort'], ['يعطيك العافية دكتور', 'Thanks for your effort, Doctor'], ['خلص', 'Done / enough'], ['شو يعني؟', 'So what?'], ['ولا يهمك', "Don't worry"], ['بسيطة', 'Easy / no big deal'], ['يا ساتر', 'Oh my!'], ['زبطت!', 'It worked!'], ['ما زبطت', "Didn't work"], ['صبرك عليّ', 'Be patient with me'], ['مش فاهم إشي', "I don't get anything"], ['هلأ بنحلها', "We'll fix it now"], ['والله تعبت', "I'm so tired"], ['قهوة أول', 'Coffee first'], ['مين أخذ الماصّة؟', 'Who took the pipette?'], ['التفاعل خلص؟', 'Is the reaction done?'], ['بعدين بنكمل', "We'll finish later"], ['خلّيك إيجابي زي البروتون', 'Stay positive like a proton'], ['المختبر بيتي الثاني', 'The lab is my second home'], ['أنا والكيمياء قصة حب', 'Chemistry and me: a love story'], ['الامتحان بكرا والله يستر', 'Exam tomorrow, God help us'], ['عادي', 'No big deal'], ['ماشي', 'OK'], ['تمام', 'All good'], ['ما بعرف', "I don't know"], ['بدي أنام', 'I want to sleep'], ['مش مشكلتي', 'Not my problem'], ['ركّز معي', 'Focus with me'], ['خفّف تفاعلك', 'Calm your reaction'], ['شو هالتفاعل؟!', 'What a reaction!'], ['روق', 'Chill'], ['مبروك', 'Congrats'], ['نجحت يا جماعة!', 'I passed, guys!'], ['الله يسامحك', 'May God forgive you'], ['بحكيلك بعدين', "I'll tell you later"], ['حبيبي يا كيمياء', 'Chemistry, my love'], ['يا عيني', 'Oh my dear'], ['كله تمام', 'All is well'], ['لا تقلق', "Don't worry"], ['بالتوفيق', 'Good luck'], ['شغل نظيف', 'Clean work']];
const STK_MOLS = [['Caffeine', 'Cn1cnc2c1c(=O)n(C)c(=O)n2C', 'كافيين|Caféine|Cafeína|Koffein|Kafein|咖啡因|カフェイン|Кофеин|Cafeína|Caffeina|카페인|कैफ़ीन'], ['Dopamine', 'NCCc1ccc(O)c(O)c1', 'دوبامين|Dopamine|Dopamina|Dopamin|Dopamin|多巴胺|ドーパミン|Дофамин|Dopamina|Dopamina|도파민|डोपामाइन'], ['Serotonin', 'NCCc1c[nH]c2ccc(O)cc12', 'سيروتونين|Sérotonine|Serotonina|Serotonin|Serotonin|血清素|セロトニン|Серотонин|Serotonina|Serotonina|세로토닌|सेरोटोनिन'], ['Water', 'O', 'ماء|Eau|Agua|Wasser|Su|水|水|Вода|Água|Acqua|물|पानी'], ['Ethanol', 'CCO', 'إيثانول|Éthanol|Etanol|Ethanol|Etanol|乙醇|エタノール|Этанол|Etanol|Etanolo|에탄올|इथेनॉल'], ['Aspirin', 'CC(=O)Oc1ccccc1C(=O)O', 'أسبرين|Aspirine|Aspirina|Aspirin|Aspirin|阿司匹林|アスピリン|Аспирин|Aspirina|Aspirina|아스피린|एस्पिरिन'], ['Vitamin C', 'OCC(O)C1OC(=O)C(O)=C1O', 'فيتامين سي|Vitamine C|Vitamina C|Vitamin C|C vitamini|维生素C|ビタミンC|Витамин C|Vitamina C|Vitamina C|비타민 C|विटामिन सी'], ['Glucose', 'OCC1OC(O)C(O)C(O)C1O', 'جلوكوز|Glucose|Glucosa|Glucose|Glikoz|葡萄糖|グルコース|Глюкоза|Glicose|Glucosio|포도당|ग्लूकोज़'], ['Chocolate', 'Cn1cnc2c1c(=O)[nH]c(=O)n2C', 'شوكولاتة|Chocolat|Chocolate|Schokolade|Çikolata|巧克力|チョコレート|Шоколад|Chocolate|Cioccolato|초콜릿|चॉकलेट'], ['Adrenaline', 'CNCC(O)c1ccc(O)c(O)c1', 'أدرينالين|Adrénaline|Adrenalina|Adrenalin|Adrenalin|肾上腺素|アドレナリン|Адреналин|Adrenalina|Adrenalina|아드레날린|एड्रेनालाईन'], ['Benzene', 'c1ccccc1', 'بنزين|Benzène|Benceno|Benzol|Benzen|苯|ベンゼン|Бензол|Benzeno|Benzene|벤젠|बेंजीन'], ['Capsaicin', 'COc1cc(CNC(=O)CCCCC=CC(C)C)ccc1O', 'كابسيسين|Capsaïcine|Capsaicina|Capsaicin|Kapsaisin|辣椒素|カプサイシン|Капсаицин|Capsaicina|Capsaicina|캡사이신|कैप्साइसिन']];
const STK_GHS = [['flame', 'Flammable', 'قابل للاشتعال'], ['oxid', 'Oxidiser', 'مؤكسد'], ['bomb', 'Explosive', 'متفجر'], ['gas', 'Gas under pressure', 'غاز مضغوط'], ['corr', 'Corrosive', 'أكّال'], ['skull', 'Acute toxicity', 'سام'], ['excl', 'Irritant / harmful', 'مهيّج / ضار'], ['health', 'Health hazard', 'خطر صحي'], ['env', 'Environmental hazard', 'خطر على البيئة']];
const ELEM_NAMES = 'Hydrogen Helium Lithium Beryllium Boron Carbon Nitrogen Oxygen Fluorine Neon Sodium Magnesium Aluminium Silicon Phosphorus Sulfur Chlorine Argon Potassium Calcium Scandium Titanium Vanadium Chromium Manganese Iron Cobalt Nickel Copper Zinc Gallium Germanium Arsenic Selenium Bromine Krypton Rubidium Strontium Yttrium Zirconium Niobium Molybdenum Technetium Ruthenium Rhodium Palladium Silver Cadmium Indium Tin Antimony Tellurium Iodine Xenon Caesium Barium Lanthanum Cerium Praseodymium Neodymium Promethium Samarium Europium Gadolinium Terbium Dysprosium Holmium Erbium Thulium Ytterbium Lutetium Hafnium Tantalum Tungsten Rhenium Osmium Iridium Platinum Gold Mercury Thallium Lead Bismuth Polonium Astatine Radon Francium Radium Actinium Thorium Protactinium Uranium Neptunium Plutonium Americium Curium Berkelium Californium Einsteinium Fermium Mendelevium Nobelium Lawrencium Rutherfordium Dubnium Seaborgium Bohrium Hassium Meitnerium Darmstadtium Roentgenium Copernicium Nihonium Flerovium Moscovium Livermorium Tennessine Oganesson'.split(' ');
const ELEM_SYMS = 'H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og'.split(' ');
const ELEM_MASS = [1.008, 4.0026, 6.94, 9.0122, 10.81, 12.011, 14.007, 15.999, 18.998, 20.18, 22.99, 24.305, 26.982, 28.085, 30.974, 32.06, 35.45, 39.948, 39.098, 40.078, 44.956, 47.867, 50.942, 51.996, 54.938, 55.845, 58.933, 58.693, 63.546, 65.38, 69.723, 72.63, 74.922, 78.971, 79.904, 83.798, 85.468, 87.62, 88.906, 91.224, 92.906, 95.95, 98, 101.07, 102.91, 106.42, 107.87, 112.41, 114.82, 118.71, 121.76, 127.6, 126.9, 131.29, 132.91, 137.33, 138.91, 140.12, 140.91, 144.24, 145, 150.36, 151.96, 157.25, 158.93, 162.5, 164.93, 167.26, 168.93, 173.05, 174.97, 178.49, 180.95, 183.84, 186.21, 190.23, 192.22, 195.08, 196.97, 200.59, 204.38, 207.2, 208.98, 209, 210, 222, 223, 226, 227, 232.04, 231.04, 238.03, 237, 244, 243, 247, 247, 251, 252, 257, 258, 259, 266, 267, 268, 269, 270, 277, 278, 281, 282, 285, 286, 289, 290, 293, 294, 294];
function spellWithElements(word) {
  const w = word.toLowerCase().replace(/[^a-z]/g, ''), set = new Map(ELEM_SYMS.map((s, i) => [s.toLowerCase(), i])), memo = new Map();
  const go = i => { if (i === w.length) return []; if (memo.has(i)) return memo.get(i); let r = null; for (const L of [2, 1]) { const s = w.substr(i, L); if (s.length === L && set.has(s)) { const rest = go(i + L); if (rest) { r = [set.get(s), ...rest]; break; } } } memo.set(i, r); return r; };
  return w ? go(0) : null;
}
const STK_WORDS = ['sarcasm', 'bacon', 'genius', 'caffeine', 'honey', 'arsenic', 'coffee', 'love', 'life', 'hope', 'peace', 'bonds', 'ions', 'nice', 'hero', 'geek', 'boss', 'cool', 'music', 'yes', 'no', 'hi', 'hello', 'happy', 'brains', 'sushi', 'tacos', 'cheers', 'bravo', 'fun', 'win', 'wow', 'yay', 'sky', 'sun', 'snow', 'books', 'phone', 'crazy', 'chaos', 'kiss', 'thanks', 'friends', 'chemistry'].filter(w => spellWithElements(w));
// palettes: [liquid, accent, ink, paper]
const STK_PAL = [['#8b5cf6', '#f472b6', '#1f2937', '#fdf4ff'], ['#ec4899', '#fb7185', '#1f2937', '#fff1f2'], ['#22c55e', '#86efac', '#14532d', '#f0fdf4'], ['#3b82f6', '#93c5fd', '#1e3a8a', '#eff6ff'], ['#f97316', '#fdba74', '#431407', '#fff7ed'], ['#ef4444', '#fca5a5', '#450a0a', '#fef2f2'], ['#14b8a6', '#5eead4', '#134e4a', '#f0fdfa'], ['#eab308', '#fde047', '#422006', '#fefce8'], ['#0ea5e9', '#7dd3fc', '#0c4a6e', '#f0f9ff'], ['#a855f7', '#22d3ee', '#2e1065', '#faf5ff'], ['#10b981', '#f59e0b', '#064e3b', '#ecfdf5'], ['#111827', '#f43f5e', '#111827', '#ffffff']];
const STK_FACES = ['happy', 'wink', 'angry', 'cool', 'love', 'sleepy', 'wow'];
const STK_DESIGNS = ['flask', 'rbf', 'tube', 'beaker', 'badge', 'bubble', 'ribbon', 'atom', 'bulb', 'label', 'hexagon', 'drop', 'heart', 'cloud', 'stamp', 'burner', 'rack', 'tile'];

/* ---------- instances (phrase × language, Arabic expressions, molecules, elements, GHS) ---------- */
let STK_INST = null, STK_TOTAL = 10000;
function stkInstances() {
  if (STK_INST) return STK_INST;
  const I = [];
  STK_PHRASES.forEach((row, p) => LK.forEach((l, k) => I.push({ kind: 'phrase', cat: 'phrases', lang: l, text: row[k], en: row[0], p })));
  STK_ARABIC.forEach(([t, en], p) => I.push({ kind: 'phrase', cat: 'arabic', lang: 'ar', text: t, en, p: 100 + p }));
  STK_MOLS.forEach(([en, smi, tr], p) => { const names = [en, ...tr.split('|')]; LK.forEach((l, k) => I.push({ kind: 'mol', cat: 'molecules', lang: l, text: names[k], en, smi, p: 200 + p })); });
  ELEM_SYMS.forEach((s, i) => I.push({ kind: 'element', cat: 'elements', lang: 'en', text: ELEM_NAMES[i], en: ELEM_NAMES[i] + ' ' + s, z: i + 1, p: 300 + i }));
  STK_WORDS.forEach((w, i) => I.push({ kind: 'word', cat: 'elements', lang: 'en', text: w, en: w, tiles: spellWithElements(w), p: 500 + i }));
  STK_GHS.forEach(([g, en, ar], i) => { I.push({ kind: 'ghs', cat: 'safety', lang: 'en', text: en, en, g, p: 600 + i }); I.push({ kind: 'ghs', cat: 'safety', lang: 'ar', text: ar, en, g, p: 600 + i }); });
  STK_INST = I; return I;
}
function stkSpec(k) {
  const I = stkInstances(), N = I.length, inst = I[k % N], v = Math.floor(k / N), h = (inst.p * 31 + v * 17 + LK.indexOf(inst.lang) * 7);
  const designs = inst.kind === 'phrase' ? STK_DESIGNS : inst.kind === 'mol' ? ['molecule', 'molbadge', 'molcard'] : inst.kind === 'element' ? ['tile', 'tilecirc', 'tilefun'] : inst.kind === 'word' ? ['tiles', 'tilesbanner'] : ['ghs', 'ghscard'];
  return Object.assign({}, inst, { k, design: designs[(v + inst.p) % designs.length], pal: h % STK_PAL.length, face: STK_FACES[(inst.p + v * 3) % STK_FACES.length], tilt: ((h % 7) - 3) * 2 });
}

/* ---------- drawing helpers ---------- */
const STK_FONT = lang => lang === 'ar' ? "'Cairo','Noto Naskh Arabic','Segoe UI',Tahoma,sans-serif" : lang === 'zh' || lang === 'ja' || lang === 'ko' ? "'Noto Sans CJK SC','PingFang SC','Microsoft YaHei','Hiragino Sans','Malgun Gothic',sans-serif" : lang === 'hi' ? "'Noto Sans Devanagari','Nirmala UI','Mangal',sans-serif" : "'Fredoka','Baloo 2','Nunito','Segoe UI',Arial,sans-serif";
function stkWrap(text, lang, maxW, maxLines, size) {
  mctx.font = `700 ${size}px ${STK_FONT(lang)}`;
  const cjk = /^(zh|ja)$/.test(lang), words = cjk ? [...text] : text.split(/\s+/), lines = []; let cur = '';
  words.forEach(w => { const t = cur ? cur + (cjk ? '' : ' ') + w : w; if (mctx.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t; });
  if (cur) lines.push(cur);
  return lines;
}
function stkText(text, lang, cx, cy, maxW, maxH, col, opt = {}) {
  let size = opt.size || 30, lines;
  for (; size > 9; size -= 1.5) { lines = stkWrap(text, lang, maxW, 4, size); const w = Math.max(...lines.map(l => (mctx.font = `700 ${size}px ${STK_FONT(lang)}`, mctx.measureText(l).width))); if (lines.length * size * 1.15 <= maxH && w <= maxW && lines.length <= (opt.maxLines || 3)) break; }
  const lh = size * 1.12, y0 = cy - (lines.length - 1) * lh / 2 + size * 0.35;
  return lines.map((l, i) => `<text x="${f1(cx)}" y="${f1(y0 + i * lh)}" text-anchor="middle" font-family="${STK_FONT(lang)}" font-size="${f1(size)}" font-weight="700" fill="${col}"${lang === 'ar' ? ' direction="rtl"' : ''}${opt.stroke ? ` stroke="${opt.stroke}" stroke-width="${f1(size * 0.16)}" paint-order="stroke" stroke-linejoin="round"` : ''}>${esc(l)}</text>`).join('');
}
function stkFace(cx, cy, s, face, ink = '#1f2937') {
  const e = s * 0.32, ey = cy - s * 0.08, r = s * 0.075, W = `stroke="${ink}" stroke-width="${f1(s * 0.07)}" stroke-linecap="round" fill="none"`;
  let eyes;
  switch (face) {
    case 'wink': eyes = `<circle cx="${f1(cx - e)}" cy="${f1(ey)}" r="${f1(r)}" fill="${ink}"/><path d="M${f1(cx + e - r * 1.4)} ${f1(ey)}q${f1(r * 1.4)} ${f1(-r * 1.4)} ${f1(r * 2.8)} 0" ${W}/>`; break;
    case 'angry': eyes = `<circle cx="${f1(cx - e)}" cy="${f1(ey + r * 0.4)}" r="${f1(r)}" fill="${ink}"/><circle cx="${f1(cx + e)}" cy="${f1(ey + r * 0.4)}" r="${f1(r)}" fill="${ink}"/><path d="M${f1(cx - e - r * 1.8)} ${f1(ey - r * 2.2)}l${f1(r * 2.8)} ${f1(r * 1.3)}M${f1(cx + e + r * 1.8)} ${f1(ey - r * 2.2)}l${f1(-r * 2.8)} ${f1(r * 1.3)}" ${W}/>`; break;
    case 'cool': eyes = `<path d="M${f1(cx - e - r * 2.6)} ${f1(ey - r * 1.2)}h${f1(2 * e + r * 5.2)}l${f1(-r * 0.6)} ${f1(r * 2.2)}q${f1(-r * 2)} ${f1(r * 1.4)} ${f1(-r * 4)} 0l${f1(-r * 0.6)} ${f1(-r * 1.2)}h${f1(-(2 * e - r * 6.2))}l${f1(-r * 0.6)} ${f1(r * 1.2)}q${f1(-r * 2)} ${f1(r * 1.4)} ${f1(-r * 4)} 0z" fill="${ink}"/>`; break;
    case 'love': eyes = [-1, 1].map(sg => `<path d="M${f1(cx + sg * e)} ${f1(ey + r * 1.3)}c${f1(-r * 2.4)} ${f1(-r * 1.6)} ${f1(-r * 1.6)} ${f1(-r * 3.6)} 0 ${f1(-r * 2.2)}c${f1(r * 1.6)} ${f1(-r * 1.4)} ${f1(r * 2.4)} ${f1(r * 0.6)} 0 ${f1(r * 2.2)}z" fill="#ef4444"/>`).join(''); break;
    case 'sleepy': eyes = [-1, 1].map(sg => `<path d="M${f1(cx + sg * e - r * 1.3)} ${f1(ey)}q${f1(r * 1.3)} ${f1(r * 1.3)} ${f1(r * 2.6)} 0" ${W}/>`).join('') + `<text x="${f1(cx + s * 0.55)}" y="${f1(cy - s * 0.4)}" font-size="${f1(s * 0.28)}" font-family="Arial" font-weight="bold" fill="${ink}">z</text>`; break;
    case 'wow': eyes = `<circle cx="${f1(cx - e)}" cy="${f1(ey)}" r="${f1(r * 1.3)}" fill="#fff" stroke="${ink}" stroke-width="${f1(s * 0.05)}"/><circle cx="${f1(cx + e)}" cy="${f1(ey)}" r="${f1(r * 1.3)}" fill="#fff" stroke="${ink}" stroke-width="${f1(s * 0.05)}"/><circle cx="${f1(cx - e)}" cy="${f1(ey)}" r="${f1(r * 0.6)}" fill="${ink}"/><circle cx="${f1(cx + e)}" cy="${f1(ey)}" r="${f1(r * 0.6)}" fill="${ink}"/>`; break;
    default: eyes = `<circle cx="${f1(cx - e)}" cy="${f1(ey)}" r="${f1(r)}" fill="${ink}"/><circle cx="${f1(cx + e)}" cy="${f1(ey)}" r="${f1(r)}" fill="${ink}"/><circle cx="${f1(cx - e + r * 0.35)}" cy="${f1(ey - r * 0.35)}" r="${f1(r * 0.32)}" fill="#fff"/><circle cx="${f1(cx + e + r * 0.35)}" cy="${f1(ey - r * 0.35)}" r="${f1(r * 0.32)}" fill="#fff"/>`;
  }
  const my = cy + s * 0.16, mouth = face === 'angry' ? `<path d="M${f1(cx - s * 0.13)} ${f1(my + s * 0.06)}q${f1(s * 0.13)} ${f1(-s * 0.1)} ${f1(s * 0.26)} 0" ${W}/>` : face === 'wow' ? `<ellipse cx="${f1(cx)}" cy="${f1(my)}" rx="${f1(s * 0.06)}" ry="${f1(s * 0.08)}" fill="${ink}"/>` : face === 'sleepy' ? `<path d="M${f1(cx - s * 0.08)} ${f1(my)}h${f1(s * 0.16)}" ${W}/>` : face === 'cool' ? `<path d="M${f1(cx - s * 0.1)} ${f1(my)}q${f1(s * 0.14)} ${f1(s * 0.1)} ${f1(s * 0.22)} ${f1(-s * 0.04)}" ${W}/>` : `<path d="M${f1(cx - s * 0.13)} ${f1(my - s * 0.02)}q${f1(s * 0.13)} ${f1(s * 0.15)} ${f1(s * 0.26)} 0" ${W}/>`;
  const cheeks = face === 'happy' || face === 'love' || face === 'wink' ? `<ellipse cx="${f1(cx - e - r * 1.6)}" cy="${f1(my - s * 0.04)}" rx="${f1(r * 1.2)}" ry="${f1(r * 0.7)}" fill="#fb7185" opacity=".55"/><ellipse cx="${f1(cx + e + r * 1.6)}" cy="${f1(my - s * 0.04)}" rx="${f1(r * 1.2)}" ry="${f1(r * 0.7)}" fill="#fb7185" opacity=".55"/>` : '';
  return eyes + mouth + cheeks;
}
const bubbles = (cx, cy, col, n = 4, sc = 1) => Array.from({ length: n }, (_, i) => `<circle cx="${f1(cx + Math.sin(i * 2.3) * 14 * sc)}" cy="${f1(cy - i * 12 * sc)}" r="${f1((3 + (i % 3) * 2) * sc)}" fill="${col}" opacity=".85"/>`).join('');
const OUT = '#1f2937';
function stkArt(design, P, face) {
  const [liq, acc, ink] = P, glass = `fill="#f8fafc" stroke="${OUT}" stroke-width="4" stroke-linejoin="round"`;
  switch (design) {
    case 'flask': return `<path d="M82 14h36M86 14v40L52 108q-6 14 8 14h80q14 0 8-14l-34-54V14" ${glass}/><path d="M66 82h68l18 28q4 10-8 10H56q-12 0-8-10z" fill="${liq}"/><path d="M86 14v40L52 108q-6 14 8 14h80q14 0 8-14l-34-54V14" fill="none" stroke="${OUT}" stroke-width="4"/>${stkFace(100, 100, 46, face, ink)}${bubbles(108, 40, acc, 3)}`;
    case 'rbf': return `<path d="M88 12h24M90 12v34a42 42 0 1 0 20 0V12" ${glass}/><path d="M58 86a42 42 0 0 0 84 0z" fill="${liq}"/><path d="M90 12v34a42 42 0 1 0 20 0V12" fill="none" stroke="${OUT}" stroke-width="4"/>${stkFace(100, 84, 48, face, ink)}${bubbles(100, 30, acc, 3)}`;
    case 'tube': return `<g transform="rotate(-14 70 70)"><rect x="52" y="8" width="36" height="112" rx="18" ${glass}/><rect x="56" y="54" width="28" height="62" rx="14" fill="${liq}"/><rect x="48" y="4" width="44" height="10" rx="4" fill="${acc}" stroke="${OUT}" stroke-width="3"/>${stkFace(70, 84, 30, face, ink)}</g>`;
    case 'beaker': return `<path d="M54 18h92l-6 8v84q0 12-12 12H72q-12 0-12-12V26z" ${glass}/><path d="M64 66h72v42q0 8-8 8H72q-8 0-8-8z" fill="${liq}"/><path d="M68 40h14M68 52h10" stroke="${OUT}" stroke-width="3"/>${stkFace(100, 92, 44, face, ink)}${bubbles(118, 60, acc, 3, .8)}`;
    case 'atom': return `<g fill="none" stroke="${liq}" stroke-width="5"><ellipse cx="100" cy="66" rx="62" ry="22"/><ellipse cx="100" cy="66" rx="62" ry="22" transform="rotate(60 100 66)"/><ellipse cx="100" cy="66" rx="62" ry="22" transform="rotate(-60 100 66)"/></g><circle cx="100" cy="66" r="24" fill="${acc}" stroke="${OUT}" stroke-width="4"/>${stkFace(100, 68, 30, face, ink)}<circle cx="162" cy="66" r="7" fill="${OUT}"/><circle cx="69" cy="14" r="7" fill="${OUT}"/>`;
    case 'bulb': return `<path d="M100 14a44 44 0 0 0-26 80q6 6 6 16h40q0-10 6-16a44 44 0 0 0-26-80z" fill="#fef9c3" stroke="${OUT}" stroke-width="4"/><rect x="80" y="110" width="40" height="16" rx="4" fill="#94a3b8" stroke="${OUT}" stroke-width="3"/>${stkFace(100, 62, 44, face, ink)}<path d="M40 30l12 8M160 30l-12 8M30 66h14M170 66h-14" stroke="${liq}" stroke-width="5" stroke-linecap="round"/>`;
    case 'drop': return `<path d="M100 10C82 40 60 62 60 86a40 40 0 0 0 80 0c0-24-22-46-40-76z" fill="${liq}" stroke="${OUT}" stroke-width="4"/><path d="M80 70q-4 12 2 22" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none" opacity=".7"/>${stkFace(100, 88, 44, face, '#fff')}`;
    case 'heart': return `<path d="M100 122C40 84 44 40 72 34q18-4 28 14q10-18 28-14c28 6 32 50-28 88z" fill="${liq}" stroke="${OUT}" stroke-width="4"/>${stkFace(100, 72, 40, face, '#fff')}${bubbles(150, 40, acc, 3)}`;
    case 'burner': return `<path d="M100 18q-26 30-14 54q4 8 14 10q10-2 14-10q12-24-14-54z" fill="${acc}" stroke="${OUT}" stroke-width="3"/><path d="M100 42q-12 16-6 28q6 6 12 0q6-12-6-28z" fill="${liq}"/><rect x="90" y="82" width="20" height="30" fill="#94a3b8" stroke="${OUT}" stroke-width="3"/><path d="M66 112h68l6 12H60z" fill="#64748b" stroke="${OUT}" stroke-width="3"/>`;
    case 'rack': return [0, 1, 2, 3].map(i => `<rect x="${42 + i * 30}" y="${22 + (i % 2) * 6}" width="22" height="86" rx="11" ${glass}/><rect x="${45 + i * 30}" y="${60 - i * 8}" width="16" height="${45 + i * 8}" rx="8" fill="${STK_PAL[(i * 3 + 1) % STK_PAL.length][0]}"/>`).join('') + `<rect x="30" y="96" width="140" height="12" rx="3" fill="#a16207" stroke="${OUT}" stroke-width="3"/><rect x="34" y="108" width="8" height="18" fill="#a16207"/><rect x="158" y="108" width="8" height="18" fill="#a16207"/>`;
    case 'cloud': return `<path d="M52 92a22 22 0 0 1 4-42a30 30 0 0 1 56-12a26 26 0 0 1 42 20a20 20 0 0 1-2 34z" fill="${P[3]}" stroke="${OUT}" stroke-width="4"/><g transform="translate(70 52) scale(.6)"><path d="M30 0l26 15v30L30 60 4 45V15z" fill="none" stroke="${liq}" stroke-width="6"/><circle cx="30" cy="30" r="12" fill="none" stroke="${liq}" stroke-width="5"/></g>`;
    default: return '';
  }
}
/* ---------- GHS pictograms (simplified) ---------- */
function ghsSymbol(g) {
  const K = '#111';
  switch (g) {
    case 'flame': return `<path d="M100 52q-30 34-22 66q6 14 22 16q16-2 22-16q8-26-12-46q2 18-8 24q2-24-2-44z" fill="${K}"/><rect x="66" y="138" width="68" height="8" fill="${K}"/>`;
    case 'oxid': return `<circle cx="100" cy="118" r="20" fill="none" stroke="${K}" stroke-width="9"/><path d="M100 50q-24 28-16 52q4 8 16 10q12-2 16-10q8-24-16-52z" fill="${K}"/><rect x="66" y="144" width="68" height="7" fill="${K}"/>`;
    case 'bomb': return `<circle cx="96" cy="112" r="22" fill="${K}"/><path d="M60 72l12 18M100 56v22M140 72l-12 18M52 112h20M148 112h-20M64 150l12-14M136 150l-12-14" stroke="${K}" stroke-width="6" stroke-linecap="round"/>`;
    case 'gas': return `<rect x="60" y="92" width="80" height="34" rx="17" fill="none" stroke="${K}" stroke-width="7" transform="rotate(-20 100 109)"/><rect x="128" y="74" width="14" height="14" fill="${K}" transform="rotate(-20 135 81)"/>`;
    case 'corr': return `<path d="M64 62l26 8-4 12-26-8zM118 62l26-8 4 12-26 8z" fill="${K}"/><path d="M76 84v10M80 98v8M132 82v10M128 98v8" stroke="${K}" stroke-width="4"/><path d="M58 120h44v10H58zM112 122q20-6 34 6l-6 16q-16-4-28 2z" fill="${K}"/>`;
    case 'skull': return `<path d="M100 56q-28 0-28 28q0 16 10 22v12h36v-12q10-6 10-22q0-28-28-28z" fill="${K}"/><circle cx="90" cy="86" r="8" fill="#fff"/><circle cx="110" cy="86" r="8" fill="#fff"/><path d="M62 118l76 34M138 118l-76 34" stroke="${K}" stroke-width="9" stroke-linecap="round"/>`;
    case 'excl': return `<path d="M92 58h16l-3 62h-10z" fill="${K}"/><circle cx="100" cy="136" r="9" fill="${K}"/>`;
    case 'health': return `<circle cx="100" cy="66" r="12" fill="${K}"/><path d="M76 150q0-56 24-70q24 14 24 70z" fill="${K}"/><path d="M100 96l5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2z" fill="#fff"/>`;
    case 'env': return `<path d="M70 70v58M70 84l-14-10M70 96l14-12M70 108l-12-6" stroke="${K}" stroke-width="5" stroke-linecap="round"/><path d="M96 132q22-22 48 0q-26 18-48 0zM96 132l-10-8v16z" fill="${K}"/><path d="M60 146h84" stroke="${K}" stroke-width="5"/>`;
  }
  return '';
}

/* ---------- full sticker ---------- */
const MOLCACHE = new Map();
function stkMolSVG(smi, box) {
  let m = MOLCACHE.get(smi); if (!m) { try { m = parseSMILES(smi); layoutMol(m); } catch (_) { m = { atoms: [], bonds: [] }; } MOLCACHE.set(smi, m); }
  if (!m.atoms.length) return '';
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; m.atoms.forEach(a => { x0 = Math.min(x0, a.x); x1 = Math.max(x1, a.x); y0 = Math.min(y0, a.y); y1 = Math.max(y1, a.y); });
  const pad = BL * 0.7, w = x1 - x0 + 2 * pad, h = y1 - y0 + 2 * pad, k = Math.min(box.w / w, box.h / h);
  const prev = { c: S.style.colorAtoms, f: S.style.font, w: S.style.bondW }; S.style.colorAtoms = true; S.style.bondW = Math.min(9, 2.6 / Math.max(k, 0.2)); S.style.font = Math.min(40, Math.max(9, 15 / Math.max(k, 0.3)));
  let body; try { body = renderMolRaw({ atoms: m.atoms.map(a => ({ ...a })), bonds: m.bonds.map(b => ({ ...b })), items: [] }, { noHalo: true }); } finally { S.style.colorAtoms = prev.c; S.style.font = prev.f; S.style.bondW = prev.w; }
  return `<g transform="translate(${f1(box.x + (box.w - w * k) / 2)} ${f1(box.y + (box.h - h * k) / 2)}) scale(${f1(k * 100) / 100}) translate(${f1(-x0 + pad)} ${f1(-y0 + pad)})">${body}</g>`;
}
function stkTile(z, x, y, s, P, sub) {
  const sym = ELEM_SYMS[z], name = ELEM_NAMES[z], m = ELEM_MASS[z];
  return `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(s)}" height="${f1(s)}" rx="${f1(s * 0.08)}" fill="${P[3]}" stroke="${P[2]}" stroke-width="${f1(s * 0.04)}"/><text x="${f1(x + s * 0.08)}" y="${f1(y + s * 0.2)}" font-size="${f1(s * 0.15)}" font-family="Arial" font-weight="bold" fill="${P[2]}">${z + 1}</text><text x="${f1(x + s / 2)}" y="${f1(y + s * 0.66)}" font-size="${f1(s * (sym.length > 1 ? 0.44 : 0.5))}" font-family="Georgia,'Times New Roman',serif" font-weight="bold" text-anchor="middle" fill="${P[0] === '#111827' ? '#111827' : P[2]}">${sym}</text>${sub !== false ? `<text x="${f1(x + s / 2)}" y="${f1(y + s * 0.88)}" font-size="${f1(s * 0.11)}" font-family="Arial" text-anchor="middle" fill="${P[2]}">${esc(name)}</text>` : ''}`;
}
function stickerBody(sp) {
  const P = STK_PAL[sp.pal || 0], [liq, acc, ink, paper] = P, L = sp.lang || 'en', T = sp.text || '';
  const cap = (y, h, col = ink, w = 176) => stkText(T, L, 100, y, w, h, col, { stroke: '#fff' });
  switch (sp.design) {
    case 'badge': return `<circle cx="100" cy="100" r="88" fill="${liq}" stroke="${OUT}" stroke-width="5"/><circle cx="100" cy="100" r="74" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="6 5"/><g transform="translate(76 22) scale(.24)">${stkArt('atom', P, sp.face)}</g>${stkText(T, L, 100, 112, 124, 86, '#fff', { stroke: OUT })}`;
    case 'bubble': return `<path d="M24 22h152q14 0 14 14v66q0 14-14 14H96l-30 24 6-24H24q-14 0-14-14V36q0-14 14-14z" fill="${paper}" stroke="${OUT}" stroke-width="4"/>${stkText(T, L, 100, 68, 164, 80, ink)}<g transform="translate(6 120) scale(.48)">${stkArt('flask', P, sp.face)}</g>`;
    case 'ribbon': return `<g transform="translate(60 4) scale(.4)">${stkArt('cloud', P, sp.face)}</g><path d="M6 96l18-12h152l18 12-18 12 18 12H6l18-12z" fill="${liq}" stroke="${OUT}" stroke-width="4"/><rect x="24" y="78" width="152" height="54" rx="6" fill="${liq}" stroke="${OUT}" stroke-width="4"/>${stkText(T, L, 100, 105, 140, 48, '#fff', { stroke: OUT })}<g transform="translate(70 138) scale(.3)">${stkArt('atom', P, sp.face)}</g>`;
    case 'label': return `<rect x="30" y="16" width="140" height="170" rx="16" fill="${liq}" stroke="${OUT}" stroke-width="4"/><rect x="60" y="4" width="80" height="20" rx="5" fill="${acc}" stroke="${OUT}" stroke-width="4"/><rect x="40" y="52" width="120" height="104" rx="6" fill="#fff" stroke="${OUT}" stroke-width="3"/><path d="M40 62h120" stroke="${acc}" stroke-width="10"/>${stkText(T, L, 100, 108, 108, 80, ink)}`;
    case 'hexagon': return `<path d="M100 8l82 46v92l-82 46-82-46V54z" fill="${paper}" stroke="${liq}" stroke-width="8" stroke-linejoin="round"/><circle cx="100" cy="100" r="62" fill="none" stroke="${acc}" stroke-width="4" stroke-dasharray="10 8"/>${stkText(T, L, 100, 100, 120, 100, ink)}`;
    case 'stamp': { const short = T.length <= 22; return `<circle cx="100" cy="100" r="90" fill="${liq}" stroke="${OUT}" stroke-width="5"/><circle cx="100" cy="100" r="56" fill="#fff" stroke="${OUT}" stroke-width="4"/>${short ? `<path id="arc${sp.k || 0}" d="M30 100a70 70 0 0 1 140 0" fill="none"/><text font-family="${STK_FONT(L)}" font-weight="800" font-size="${Math.min(24, 300 / Math.max(6, T.length))}" fill="#fff" letter-spacing="1"${L === 'ar' ? ' direction="rtl"' : ''}><textPath href="#arc${sp.k || 0}" startOffset="50%" text-anchor="middle">${esc(T)}</textPath></text>` : stkText(T, L, 100, 30, 150, 34, '#fff')}<g transform="translate(64 62) scale(.36)">${stkArt('beaker', P, sp.face)}</g><text x="100" y="178" text-anchor="middle" font-size="12" font-family="Arial" font-weight="bold" fill="#fff">★ CHEM ★</text>`; }
    case 'tile': if (sp.kind !== 'element') return `<rect x="16" y="16" width="168" height="168" rx="18" fill="${paper}" stroke="${ink}" stroke-width="6"/><text x="30" y="44" font-size="20" font-family="Arial" font-weight="bold" fill="${ink}">${(sp.p % 118) + 1}</text>${stkText(T, L, 100, 112, 140, 110, liq)}`;
    // falls through for elements
    case 'tilecirc': case 'tilefun': {
      const z = sp.z - 1;
      if (sp.design === 'tilecirc') return `<circle cx="100" cy="100" r="88" fill="${liq}" stroke="${OUT}" stroke-width="5"/>${stkTile(z, 46, 46, 108, P)}`;
      if (sp.design === 'tilefun') return `${stkTile(z, 30, 20, 140, P)}${stkFace(100, 120, 40, sp.face, ink)}`;
      return stkTile(z, 18, 18, 164, P);
    }
    case 'tiles': case 'tilesbanner': {
      const t = sp.tiles || [], n = t.length, s = Math.min(54, 184 / Math.max(1, n)), x0 = 100 - n * s / 2;
      return `${sp.design === 'tilesbanner' ? `<rect x="4" y="${f1(100 - s / 2 - 12)}" width="192" height="${f1(s + 52)}" rx="12" fill="${liq}" stroke="${OUT}" stroke-width="4"/>` : ''}${t.map((z, i) => stkTile(z, x0 + i * s, 100 - s / 2, s, STK_PAL[(sp.pal + i) % STK_PAL.length], false)).join('')}<text x="100" y="${f1(100 + s / 2 + 28)}" font-family="Georgia,serif" font-style="italic" font-size="16" text-anchor="middle" fill="${sp.design === 'tilesbanner' ? '#fff' : ink}">${esc(T.charAt(0).toUpperCase() + T.slice(1))}</text>`;
    }
    case 'molecule': case 'molbadge': case 'molcard': {
      const box = sp.design === 'molbadge' ? { x: 36, y: 34, w: 128, h: 96 } : { x: 20, y: 16, w: 160, h: 120 };
      const bg = sp.design === 'molbadge' ? `<circle cx="100" cy="100" r="90" fill="${paper}" stroke="${liq}" stroke-width="8"/>` : sp.design === 'molcard' ? `<rect x="8" y="8" width="184" height="184" rx="20" fill="${paper}" stroke="${liq}" stroke-width="6"/>` : `<rect x="10" y="10" width="180" height="180" rx="40" fill="#fff" stroke="${OUT}" stroke-width="4"/>`;
      return bg + stkMolSVG(sp.smi, box) + stkText(T, L, 100, sp.design === 'molbadge' ? 150 : 162, sp.design === 'molbadge' ? 112 : 150, 34, liq, { stroke: '#fff' });
    }
    case 'ghs': case 'ghscard': {
      const d = `<path d="M100 18l82 82-82 82-82-82z" fill="#fff" stroke="#dc2626" stroke-width="12" stroke-linejoin="round"/><g transform="translate(100 104) scale(.78) translate(-100 -104)">${ghsSymbol(sp.g)}</g>`;
      return sp.design === 'ghscard' ? `<rect x="6" y="6" width="188" height="188" rx="16" fill="#fff" stroke="${OUT}" stroke-width="4"/><g transform="translate(26 4) scale(.74)">${d}</g>${stkText(T, L, 100, 170, 170, 30, '#991b1b')}` : d + stkText(T, L, 100, 196, 190, 22, '#991b1b', { stroke: '#fff', maxLines: 1 });
    }
    default: return `${stkArt(sp.design, P, sp.face)}${cap(160, 56)}`;
  }
}
const STK_OUTLINE = `<style>.stkol *{fill:#fff!important;stroke:#fff!important;stroke-width:13px!important;stroke-linejoin:round!important;stroke-dasharray:none!important;opacity:1!important}</style>`;
function stickerSVG(sp) { const b = stickerBody(sp); return `${STK_OUTLINE}<g filter="url(#msShadow)"><g class="stkol">${b}</g></g>${b}`; }
function stickerThumb(sp, size = 110) { return `<svg viewBox="-8 -8 216 216" width="${size}" height="${size}"><defs>${SHADOW_DEF}</defs>${stickerSVG(sp)}</svg>`; }

/* ---------- canvas item ---------- */
const stkOf = it => it.spec || stkSpec(it.k || 0);
const _renderItemST = renderItem;
renderItem = function (it) { if (it.type === 'sticker') { const s = (it.size || 120) / 200; return `<g transform="translate(${f1(it.x)},${f1(it.y)}) rotate(${it.rot || 0}) scale(${f1(s * 1000) / 1000}) translate(-100,-100)">${stickerSVG(stkOf(it))}</g>`; } return _renderItemST(it); };
const _itemBoxST = itemBox;
itemBox = function (it) { if (it.type === 'sticker') { const z = it.size || 120; return { x: it.x - z / 2, y: it.y - z / 2, w: z, h: z }; } return _itemBoxST(it); };
function placeSticker(sp) {
  const c = viewCenter(); snap(); const it = { id: D().nid++, type: 'sticker', x: c.x + (Math.random() - .5) * 40, y: c.y + (Math.random() - .5) * 40, size: 130, rot: sp.tilt || 0 };
  if (sp.custom) it.spec = sp; else it.k = sp.k;
  D().items.push(it); clearSel(); S.sel.items.add(it.id); setTool('select'); changed(); toast('Sticker added — drag the corner to resize, right-click to rotate');
}
const _showQuickST = showQuick;
showQuick = function (hit, cx, cy, ctx) {
  const it = hit && hit.type === 'item' && itemById(hit.id);
  if (!it || it.type !== 'sticker') return _showQuickST(hit, cx, cy, ctx);
  closeMenus(); clearSel(); S.sel.items.add(it.id); render();
  const m = document.createElement('div'); m.className = 'menu quick'; document.body.appendChild(m);
  const sp = stkOf(it);
  m.innerHTML = `<div class="qh">Sticker${sp.lang ? ' · ' + (STK_LANGS.find(l => l[0] === sp.lang) || [, ''])[1] : ''}</div><div class="qrow"><button data-a="rl">⟲ 10°</button><button data-a="rr">⟳ 10°</button><button data-a="r0">Straight</button><button data-a="sm">−</button><button data-a="lg">+</button></div>
    <div class="qrow"><button data-a="pal">🎨 Colours</button><button data-a="face">🙂 Face</button><button data-a="des">Design</button><button data-a="dup">Duplicate</button><button data-a="del">${ic('trash')}</button></div>${sp.en && sp.en !== sp.text ? `<div class="small" style="padding:4px 8px;max-width:260px">“${esc(sp.en)}”</div>` : ''}`;
  m.onclick = ev => {
    const a = ev.target.closest('button')?.dataset.a; if (!a) return; snap();
    const own = () => { if (!it.spec) { it.spec = Object.assign({}, stkSpec(it.k), { custom: true }); delete it.k; } return it.spec; };
    if (a === 'rl') it.rot = (it.rot || 0) - 10; if (a === 'rr') it.rot = (it.rot || 0) + 10; if (a === 'r0') it.rot = 0;
    if (a === 'sm') it.size = Math.max(30, (it.size || 120) / 1.15); if (a === 'lg') it.size = (it.size || 120) * 1.15;
    if (a === 'pal') { const s = own(); s.pal = (s.pal + 1) % STK_PAL.length; }
    if (a === 'face') { const s = own(); s.face = STK_FACES[(STK_FACES.indexOf(s.face) + 1) % STK_FACES.length]; }
    if (a === 'des') { const s = own(); if (s.kind === 'phrase') s.design = STK_DESIGNS[(STK_DESIGNS.indexOf(s.design) + 1) % STK_DESIGNS.length]; }
    if (a === 'dup') { const c = JSON.parse(JSON.stringify(it)); c.id = D().nid++; c.x += 30; c.y += 20; D().items.push(c); }
    if (a === 'del') { D().items = D().items.filter(x => x !== it); closeMenus(); changed(); return; }
    changed(); const r = m.getBoundingClientRect(); showQuick(hit, r.left - 10, r.top - 10);
  };
  m.style.left = Math.max(8, Math.min(innerWidth - m.offsetWidth - 8, cx + 10)) + 'px'; m.style.top = Math.max(8, Math.min(innerHeight - m.offsetHeight - 8, cy + 10)) + 'px';
  setTimeout(() => document.addEventListener('pointerdown', function h(ev) { if (!m.contains(ev.target)) { m.remove(); document.removeEventListener('pointerdown', h, true); } }, true), 0);
};
const _editItemST = editItem;
editItem = function (it) { if (it && it.type === 'sticker') { const b = itemBox(it), d = D(), r = svg().getBoundingClientRect(); return showQuick({ type: 'item', id: it.id }, r.left + (b.x + b.w) * d.zoom + d.pan.x, r.top + b.y * d.zoom + d.pan.y, true); } return _editItemST(it); };

/* ---------- sticker library panel ---------- */
const STK_CATS = [['all', 'All'], ['phrases', 'Chemistry phrases'], ['arabic', 'عامية · Arabic expressions'], ['molecules', 'Molecules'], ['elements', 'Elements & element words'], ['safety', 'GHS safety']];
const STKUI = { lang: 'all', cat: 'all', q: '', shown: 0, list: null };
function stkFilter() {
  const out = [], q = STKUI.q.trim().toLowerCase(), I = stkInstances(), N = I.length;
  const okInst = I.map(inst => (STKUI.lang === 'all' || inst.lang === STKUI.lang) && (STKUI.cat === 'all' || inst.cat === STKUI.cat) && (!q || inst.text.toLowerCase().includes(q) || (inst.en || '').toLowerCase().includes(q)));
  for (let k = 0; k < STK_TOTAL; k++) if (okInst[k % N]) out.push(k);
  return out;
}
function loadFonts() { if (document.getElementById('stkFonts')) return; const l = document.createElement('link'); l.id = 'stkFonts'; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Cairo:wght@700;800&family=Fredoka:wght@600;700&display=swap'; document.head.appendChild(l); }
function openStickers(opt = {}) {
  loadFonts(); if (opt.cat) STKUI.cat = opt.cat; if (opt.lang) STKUI.lang = opt.lang;
  openModal(`<span style="font-size:18px">🧪</span> Chemistry stickers <span class="tag">${STK_TOTAL.toLocaleString()}</span>`, `<div class="stkbar"><input class="field" id="stkQ" placeholder="Search any language… e.g. coffee, معلش, 化学, caffeine" value="${esc(STKUI.q)}"><button class="btn sm" id="stkRand">🎲 Random</button><button class="btn sm" id="stkMake">✏️ Make your own</button></div>
    <div class="stkchips" id="stkLangs">${[['all', 'All languages'], ...STK_LANGS].map(([k, n]) => `<button data-l="${k}" class="${STKUI.lang === k ? 'on' : ''}">${n}</button>`).join('')}</div>
    <div class="stkchips" id="stkCats">${STK_CATS.map(([k, n]) => `<button data-c="${k}" class="${STKUI.cat === k ? 'on' : ''}">${n}</button>`).join('')}</div>
    <div class="small" id="stkCount"></div><div class="stkgrid" id="stkGrid"></div><div id="stkMore" class="small" style="text-align:center;padding:10px">Loading…</div>`, { cls: 'wide stkmodal' });
  const grid = $('#stkGrid');
  const refill = () => { STKUI.list = stkFilter(); STKUI.shown = 0; grid.innerHTML = ''; $('#stkCount').textContent = `${STKUI.list.length.toLocaleString()} stickers — click one to add it to the canvas`; more(); };
  const more = () => {
    const end = Math.min(STKUI.list.length, STKUI.shown + 60), frag = document.createDocumentFragment();
    for (let i = STKUI.shown; i < end; i++) { const sp = stkSpec(STKUI.list[i]), b = document.createElement('button'); b.className = 'stk'; b.title = sp.en && sp.en !== sp.text ? `${sp.text} — ${sp.en}` : sp.text; b.dataset.k = sp.k; b.innerHTML = stickerThumb(sp, 112); frag.appendChild(b); }
    grid.appendChild(frag); STKUI.shown = end; $('#stkMore').textContent = end < STKUI.list.length ? 'Scroll for more…' : (STKUI.list.length ? 'That’s all for this filter.' : 'No stickers match.');
  };
  grid.onclick = e => { const b = e.target.closest('.stk'); if (!b) return; placeSticker(stkSpec(+b.dataset.k)); };
  const body = grid.closest('.mbody') || grid.parentElement;
  const io = new IntersectionObserver(es => { if (es.some(x => x.isIntersecting) && STKUI.list && STKUI.shown < STKUI.list.length) more(); }, { root: null, rootMargin: '400px' }); io.observe($('#stkMore'));
  $('#stkLangs').onclick = e => { const b = e.target.closest('[data-l]'); if (!b) return; STKUI.lang = b.dataset.l; $('#stkLangs').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); refill(); };
  $('#stkCats').onclick = e => { const b = e.target.closest('[data-c]'); if (!b) return; STKUI.cat = b.dataset.c; $('#stkCats').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); refill(); };
  let t; $('#stkQ').oninput = e => { clearTimeout(t); t = setTimeout(() => { STKUI.q = e.target.value; refill(); }, 200); };
  $('#stkRand').onclick = () => { const L = STKUI.list && STKUI.list.length ? STKUI.list : [0]; placeSticker(stkSpec(L[Math.floor(Math.random() * L.length)])); };
  $('#stkMake').onclick = () => openStickerMaker();
  refill();
}
function openStickerMaker() {
  loadFonts();
  const sp = { custom: true, kind: 'phrase', design: 'flask', pal: 0, face: 'happy', lang: 'ar', text: 'دبري حالك', en: '' };
  openModal('✏️ Make your own sticker', `<div class="stkmake"><div><label class="small">Text (any language)</label><input class="field" id="smT" value="${esc(sp.text)}">
    <label class="small">Or spell a word with element symbols</label><div style="display:flex;gap:6px"><input class="field" id="smW" placeholder="e.g. bacon, genius"><button class="btn sm" id="smWb">Spell</button></div><div class="small" id="smWmsg"></div>
    <label class="small">Design</label><div class="stkchips" id="smD">${STK_DESIGNS.map(d => `<button data-d="${d}">${d}</button>`).join('')}</div>
    <label class="small">Face</label><div class="stkchips" id="smF">${STK_FACES.map(f => `<button data-f="${f}">${f}</button>`).join('')}</div>
    <label class="small">Colours</label><div class="stkchips" id="smP">${STK_PAL.map((p, i) => `<button data-p="${i}" style="padding:0 6px"><span class="chip" style="background:${p[0]}"></span><span class="chip" style="background:${p[1]}"></span></button>`).join('')}</div></div>
    <div class="smprev" id="smPrev"></div></div>`, { cls: 'wide', foot: '<button class="btn" onclick="closeModal()">Cancel</button><button class="btn pri" id="smOk">Add sticker</button>' });
  const prev = () => { sp.lang = /[\u0600-\u06FF]/.test(sp.text) ? 'ar' : /[\u3040-\u30ff]/.test(sp.text) ? 'ja' : /[\u4e00-\u9fff]/.test(sp.text) ? 'zh' : /[\uac00-\ud7af]/.test(sp.text) ? 'ko' : /[\u0900-\u097F]/.test(sp.text) ? 'hi' : /[\u0400-\u04FF]/.test(sp.text) ? 'ru' : 'en'; $('#smPrev').innerHTML = stickerThumb(sp, 260); ['#smD [data-d]', '#smF [data-f]', '#smP [data-p]'].forEach(s => document.querySelectorAll(s).forEach(b => b.classList.toggle('on', b.dataset.d === sp.design || b.dataset.f === sp.face || (b.dataset.p != null && +b.dataset.p === sp.pal)))); };
  $('#smT').oninput = e => { sp.text = e.target.value; if (sp.kind !== 'phrase') { sp.kind = 'phrase'; sp.design = 'flask'; } prev(); };
  $('#smWb').onclick = () => { const w = $('#smW').value, t = spellWithElements(w); if (!t) { $('#smWmsg').textContent = `“${w}” can't be spelled with element symbols — try another word.`; return; } Object.assign(sp, { kind: 'word', design: 'tilesbanner', tiles: t, text: w }); $('#smWmsg').textContent = t.map(z => ELEM_SYMS[z]).join(' · '); prev(); };
  $('#smD').onclick = e => { const b = e.target.closest('[data-d]'); if (b) { sp.design = b.dataset.d; sp.kind = 'phrase'; prev(); } };
  $('#smF').onclick = e => { const b = e.target.closest('[data-f]'); if (b) { sp.face = b.dataset.f; prev(); } };
  $('#smP').onclick = e => { const b = e.target.closest('[data-p]'); if (b) { sp.pal = +b.dataset.p; prev(); } };
  $('#smOk').onclick = () => { closeModal(); placeSticker(JSON.parse(JSON.stringify(sp))); };
  prev();
}
const _buildBar2ST = buildBar2;
buildBar2 = function () {
  _buildBar2ST();
  const at = $('#bHL') || $('#bOrb'); if (at) at.insertAdjacentHTML('afterend', `<button class="ib txt" id="bStk" title="10,000 chemistry stickers in 13 languages">🧪 Stickers</button>`);
  if ($('#bStk')) $('#bStk').onclick = () => openStickers();
};
