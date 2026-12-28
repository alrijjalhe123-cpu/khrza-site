/* الترجمة الإنجليزية لموقع خرزة وخِيط.
   اليسار النص العربي كما يظهر في الموقع، واليمين ترجمته. عدّلي اليمين فقط.
   علامة # مكان رقم. أي نص بدون ترجمة هنا يبقى بالعربي. رسالة الطلب على واتساب تبقى بالعربي دائمًا. */
(() => {
const NAMES = { // أسماء المنتجات
'تعليقة جوال - جديلة الوطن':'Phone charm - National Braid',
'تعليقة جوال - نخيل الوطن':'Phone charm - National Palms',
'ميدالية مفاتيح وشنط - نخلة الوطن':'Key & bag charm - National Palm',
'توزيعات اليوم الوطني':'National Day giveaways',
'ميدالية شنط - سيفين ونخله':'Bag charm - Two Swords & Palm',
'اضافة تشارمز':'Add a charm',
'اساور حديد KSA':'KSA metal bracelets',
'ميدالية سياره KSA':'KSA car charm',
'سوار KSA baby':'KSA baby bracelet',
'ميدالية مفاتيح KSA':'KSA keychain',
'اساور ستان KSA':'KSA satin bracelets',
'سلسال (مطلي ذهب) - Amethyst Glow':'Necklace (gold-plated) - Amethyst Glow',
'سوار - Celestial Charm':'Bracelet - Celestial Charm',
'سوار - Clover Lumière':'Bracelet - Clover Lumière',
'حلق ذهبي - Gemstone Aura Dangles':'Gold-tone earrings - Gemstone Aura Dangles',
'حلق ذهبي - Gemstone Spectrum':'Gold-tone earrings - Gemstone Spectrum',
'طقم (سلسال - حلق - سوار) فضي - Aurora Prism':'Silver-tone set (necklace, earrings, bracelet) - Aurora Prism',
'سوار فضي - Aurora':'Silver-tone bracelet - Aurora',
'طقم (سلسال - حلق - سوار)ذهبي - Aurora Prism':'Gold-tone set (necklace, earrings, bracelet) - Aurora Prism',
'سوار (مطلي ذهب) - Ruby Blush':'Bracelet (gold-plated) - Ruby Blush',
'سوار الكف (فضه) - Blue Eye':'Hand bracelet (silver) - Blue Eye',
'سوار الكف - Golden Grace':'Hand bracelet - Golden Grace',
'سوار (مقاوم لصداء) ذهبي - Aurora':'Gold-tone bracelet (rust-resistant) - Aurora',
'ساعه (مقاوم لصداء) - Aurora Prism':'Watch (rust-resistant) - Aurora Prism',
'خاتم (مطلي ذهب) - Emerald Drop':'Ring (gold-plated) - Emerald Drop',
'سوار الكف - Golden Pearl':'Hand bracelet - Golden Pearl',
'خاتم (مطلي ذهب) - Color Gemstone':'Ring (gold-plated) - Color Gemstone',
'سوار التنس - Ocean Glow':'Tennis bracelet - Ocean Glow',
'خاتم - Rainbow Crystal':'Ring - Rainbow Crystal',
'سوار ستان':'Satin bracelet',
'خلخال أو سوار خرز – Azura Anklet':'Beaded anklet or bracelet – Azura Anklet',
'سوار ستانلس ستيل - OceanEye':'Stainless steel bracelet - OceanEye',
'سوار خرز Sea Glow':'Beaded bracelet - Sea Glow',
'سوار خرز - كرز':'Beaded bracelet - Cherry',
'سوار احرف (عربي ، وإنجليزي)':'Letter bracelet (Arabic or English)',
'سوار ستان – Butterfly Charm':'Satin bracelet – Butterfly Charm',
'سوار ستان - Sun Charm':'Satin bracelet - Sun Charm',
'سوار ستان - Minimal Pearl':'Satin bracelet - Minimal Pearl',
'سوار لؤلؤ وأحجار كريمه و صدف ابيض':'Pearl, gemstone & white shell bracelet',
'اساور ستان بتشارم مختلف':'Satin bracelets with assorted charms',
'سوار ستان مع تشارم نجم ذهبي':'Satin bracelet with gold star charm',
'سوار ستان تشارم سلحفاء بالاضافة الى لؤلؤ':'Satin bracelet with turtle charm & pearls',
'سوار ستان بشتارم نجم البحر الذهبي بالاضافة الى لؤلؤ':'Satin bracelet with gold starfish charm & pearls',
'سوار ستان تشارم فيل':'Satin bracelet with elephant charm',
'سوار ستان بتشارم نجم البحر مع اضافة لؤلؤ':'Satin bracelet with starfish charm & pearls',
'سوار ستان بشتارم (كرز)':'Satin bracelet with cherry charm',
'سوار ستان بتشارم (تايقر)':'Satin bracelet with tiger charm',
'سوار ستان تشارمز ذهبي':'Satin bracelet with gold charms',
'سوار ستان مع تشارم كرستال دائري ملون':'Satin bracelet with round colored crystal charm',
'سوار ستان (لا لنهاية)':'Satin bracelet (Infinity)',
'سوار ستان (زهرة الكرستال)':'Satin bracelet (Crystal Flower)',
'سوار ستان مجموعه (صديقات)':'Satin bracelet set (Friends)',
'سوار ستان حلقه':'Satin bracelet with ring',
'سوار او سلسال او خلخال لؤلؤ':'Pearl bracelet, necklace or anklet',
'سلسال خرز بنك وتشارمز بحري':'Pink beaded necklace with sea charms',
'خلخال حجر باللو الاخضر':'Green stone anklet',
'خلخال حجر باللون البنفسجي':'Purple stone anklet',
'خلخال لؤلؤ وحجر وصدف':'Pearl, stone & shell anklet',
'سلسلة حامل بطاقات بالون الوردي':'Card holder chain in pink',
'سلسلة نظاره بتدرجات البيج و الذهبي':'Glasses chain in beige & gold tones',
'سلسلة نظارة (عائشة)':'Glasses chain (Aisha)',
'سلسلة حامل بطاقات':'Card holder chain',
'سلسلة نظارة (فتيات القوة)':'Glasses chain (Powerpuff Girls)',
'سلسلة نظارة (تركواز)':'Glasses chain (Turquoise)',
'سلسلة نظارة (شطرنج)':'Glasses chain (Chess)',
'سلسلة نظاره (موج)':'Glasses chain (Wave)',
'سلسة نظارة (موج)':'Glasses chain (Wave)',
'سلسلة نظارة (عشبه)':'Glasses chain (Herb)',
'سلسلة نظارة بنفسجي واخضر':'Glasses chain in purple & green',
'سلسلة نظارة (باربي)':'Glasses chain (Barbie)',
'سلسلة نظارة (خريف)':'Glasses chain (Autumn)',
'سلسلة نظاره (صيفيه)':'Glasses chain (Summer)',
'ميدالية شنط - Pink Lollipop':'Bag charm - Pink Lollipop',
'ميدالية شنط - Cherry Crystal':'Bag charm - Cherry Crystal',
'تعليقة شنط - Evil Eye Heart':'Bag charm - Evil Eye Heart',
'ميدالية شنط ومفاتيح - Colorful Lobster':'Bag & key charm - Colorful Lobster',
'ميدالية شنط و مفتاح - Beaded Lobster':'Bag & key charm - Beaded Lobster',
'ميدالية شنط - Pink Seashell':'Bag charm - Pink Seashell',
'ميدالية شنطة - Pink Horse':'Bag charm - Pink Horse',
'تعليقة مخصصة – Cherry Charm':'Custom charm – Cherry Charm',
'تعليقة مخصصة – Ocean Charm':'Custom charm – Ocean Charm',
'تعليقة جوال قصيره خرز باللون الزهري وذهبي':'Short beaded phone charm in pink & gold',
'تعليقة جوال KSA':'KSA phone charm',
'تعليقة جوال خرز باللون الزهري':'Beaded phone charm in pink',
'تعليقة جوال خرز بتدرجات البيج و الذهبي':'Beaded phone charm in beige & gold tones',
'تعليقة جوال قصيره خرز مزيج بين لونين البنفسجي و الذهبي':'Short beaded phone charm in purple & gold',
'ميدالية الكرز بالخرز':'Beaded cherry charm',
'تعليقة جوال لون ازرق':'Phone charm in blue',
'تعليقة جوال طويلة خرز باللون البنك':'Long beaded phone charm in pink',
'تعليقة جوال باللوان البحر':'Phone charm in sea colors',
'تعليقة جوال باللون الوردي':'Phone charm in pink',
'تعليقة جوال بنفسجي':'Phone charm in purple',
'تعلقية جوال (عائشة)':'Phone charm (Aisha)',
'اكسسوار شعر باللون الازرق بالاضافة الى تشارم اصداف':'Hair accessory in blue with shell charm',
'اكسسوار شعر باللون الاصفر و الاخضر وتشارمز و اصداف':'Hair accessory in yellow & green with charms & shells',
'اكسسوار شعر احمر اورنج بنك':'Hair accessory in red, orange & pink',
'اكسسوار شعر ذهبي و بيج':'Hair accessory in gold & beige',
'اكسسوار شعر بدرجات اللون البنفسجي و التشارمز':'Hair accessory in purple tones with charms',
'اكسسوار شعر (فتيات القوة)':'Hair accessory (Powerpuff Girls)',
'اكسسوار شعر (موج)':'Hair accessory (Wave)',
'اكسسوار شعر (عشبة)':'Hair accessory (Herb)',
'اكسسوار شعر بنفسجي واخضر':'Hair accessory in purple & green',
'اكسسوار شعر (باربي)':'Hair accessory (Barbie)',
'اكسسوار شعر (خريف)':'Hair accessory (Autumn)',
'اكسسوار شعر(صيفي)':'Hair accessory (Summer)',
'مجموعة (عائشة)':'Set (Aisha)',
'مجموعة (فتيات القوة)':'Set (Powerpuff Girls)',
'مجموعة (تركواز)':'Set (Turquoise)',
'مجموعة (شطرنج)':'Set (Chess)',
'مجموعة (موج)':'Set (Wave)',
'مجموعة (عشبه)':'Set (Herb)',
'مجموعة بنفسجي واخضر':'Set in purple & green',
'مجموعة (باربي)':'Set (Barbie)',
'مجموعة(الخريف)':'Set (Autumn)',
'المجموعة (الصيفية)':'Set (Summer)',
'صمم تعلقة مفاتيح حسب ذوقك':'Design a keychain your way',
'سوار الاطفال بالاحرف':'Kids letter bracelet',
'توزيعات - أساور ستان':'Giveaways - satin bracelets',
'توزيعات - أساور ستان (حسب الطلب)':'Giveaways - satin bracelets (made to order)',
'سوار تحديد جنس الجنين':'Gender reveal bracelet',
};
const TEXT = {
// الصفحات غير الموجودة والصيانة
'هالخرزة ضاعت مني':'I lost this bead','يمكن خلصت أو تغيّر رابطها. سلتك ومفضلتك محفوظة.':'It may be gone or its link changed. Your cart and favorites are safe.','الرابط اللي فتحتيه غير صحيح أو تغيّر. سلتك ومفضلتك محفوظة.':'This link is wrong or has changed. Your cart and favorites are safe.','أرتّب الخرز وأرجع لكم قريب':'Sorting my beads, back soon','المتجر مقفل مؤقتًا. سلتك ومفضلتك محفوظة على جهازك.':'The shop is closed for now. Your cart and favorites are saved on your device.',
// السلة وإتمام الطلب
'ابحثي عن قطعة أو لون':'Search for a piece or color','أضيفي قطعة تعجبك، وتبقى محفوظة هنا حتى تكمّلين الطلب.':'Add a piece you like and it stays saved here until you order.','تصفّحي القطع':'Browse the pieces','بعض القطع يتحدد سعرها حسب الخيار، وأأكّده معك.':'Some prices depend on the option, and I’ll confirm them with you.','أضيفي قطعة أولًا، وبعدها تكمّلين طلبك من هنا.':'Add a piece first, then complete your order here.','عبّي بياناتك، ثم أرسلي الطلب من واتساب. ما فيه دفع في الموقع.':'Fill in your details, then send the order on WhatsApp. You don’t pay on this site.','مجاني فوق # ر.س. للطلبات الأقل أأكّد معك الرسوم قبل الدفع.':'Free over # SAR. For smaller orders I’ll confirm the fee with you before you pay.','العنوان':'Address','الحي والشارع ورقم المبنى، أو العنوان الوطني.':'District, street and building number, or your National Address.','أرسلي الطلب على واتساب':'Send the order on WhatsApp','يفتح واتساب ورسالة طلبك جاهزة، اضغطي إرسال فقط.':'WhatsApp opens with your order ready. Just press send.','كمّلي البيانات المطلوبة':'Please complete the required details','ما فيه طلب حالي':'No current order','بعد ما ترسلين طلبك، تلقين رقمه وخطواته هنا.':'After you send an order, its number and next steps appear here.','باقي إرسال الطلب':'One step left: send your order','يوصلني الطلب بعد ما تضغطين «إرسال» في واتساب.':'I receive the order once you press “Send” in WhatsApp.','. يوصلني الطلب بعد ما تضغطين «إرسال» في واتساب.':'. I receive the order once you press “Send” in WhatsApp.','افتحي واتساب':'Open WhatsApp','ما فتح معك؟ انسخي الطلب وأرسليه على الرقم':'Didn’t open? Copy the order and send it to','أرسلي رسالة الطلب على واتساب.':'Send the order message on WhatsApp.','حوّلي المبلغ على الحساب البنكي.':'Transfer the amount to the bank account.','أرسل لك بيانات الحساب البنكي بعد تأكيد الطلب، وتحوّلين المبلغ.':'I send you the bank details once the order is confirmed, and you transfer the amount.','أرسلي صورة الإيصال، وأبدأ أجهّز طلبك.':'Send a photo of the receipt, and I start preparing your order.','بعد تأكيد الطلب تظهر لك بيانات الحساب، وترسلين لي إيصال التحويل على واتساب.':'After you confirm, the bank details appear, and you send me the receipt on WhatsApp.','بعد تأكيد الطلب أرسل لك بيانات الحساب على واتساب، وترسلين لي إيصال التحويل.':'After you confirm, I send you the bank details on WhatsApp, and you send me the receipt.','الدفع بتحويل بنكي. بعد تأكيد الطلب أرسل لك بيانات الحساب على واتساب، وترسلين لي إيصال التحويل.':'Payment is by bank transfer. After you confirm, I send you the bank details on WhatsApp, and you send me the receipt.','الدفع بتحويل بنكي. بعد تأكيد الطلب تظهر لك بيانات الحساب، وترسلين لي إيصال التحويل على واتساب.':'Payment is by bank transfer. After you confirm, the bank details appear, and you send me the receipt on WhatsApp.','ما فيه قطعة بهذا الاسم. جرّبي كلمة أقصر، أو اسم لون.':'No piece by that name. Try a shorter word or a color.',
// صمّمي تعليقتك
'اختاري الألوان والحروف، وأخرزها لك بنفس الترتيب.':'Choose the colors and letters, and I’ll bead it for you in the same order.','اضغطي على لون لإضافة خرزة':'Tap a color to add a bead','اضغطي على خرزة في التعليقة لحذفها':'Tap a bead on the keychain to remove it','اكتبي اسمك وأضيفي تشارمز':'Write your name and add charms','عربي أو إنجليزي، حتى # حروف.':'Arabic or English, up to # letters.','# من #':'# of #','# ر.س للواحد':'# SAR each','اقترحي لي ألوانًا':'Suggest colors','سعر التعليقة':'Keychain price','منها # ر.س للتشارمز':'Includes # SAR for charms','التعليقة تكفي # خرزة. احذفي خرزة لتضيفي غيرها':'The keychain fits # beads. Remove one to add another','أقصى عدد # تشارمز. احذفي واحدًا لتضيفي غيره':'You can add up to # charms. Remove one to add another','نجمة':'Star','كرز':'Cherry','صدفة':'Shell','فراشة':'Butterfly','زهرة':'Flower','قلب':'Heart','هلال':'Crescent','سمكة':'Fish',
// صفحة القطعة
'خرز مشغول باليد، لذلك تختلف كل قطعة قليلًا عن الثانية.':'Beaded by hand, so each piece differs slightly from the next.','خيوط مجدولة وملفوفة باليد ومزيّنة بتشارمز.':'Cord braided and wrapped by hand, finished with charms.','من خيط الستان، أجهّزه لك بنفسي.':'Made of satin cord, and I prepare it for you myself.','وش اللون أو المقاس اللي تبينه؟':'Which color or size would you like?','لهذي القطعة أكثر من خيار، وقد يختلف السعر. أأكّده معك على واتساب قبل الدفع.':'This piece comes in more than one option, and the price may differ. I’ll confirm it with you on WhatsApp before you pay.','لهذي القطعة أكثر من خيار. أأكّده معك على واتساب قبل الدفع.':'This piece comes in more than one option. I’ll confirm it with you on WhatsApp before you pay.','اكتبي اللون أو المقاس أول، مثل: ذهبي':'Enter a color or size first, for example: gold','من نفس القسم':'More from this category',
// المتجر
'سلاسل نظارات وتعليقات وأساور وإكسسوارات شعر. اختاري القسم أو تصفّحيها كلها.':'Glasses chains, charms, bracelets and hair accessories. Pick a category or browse them all.','سلاسل خرز للنظارات، ومنها حاملات لبطاقة العمل أو الجامعة.':'Beaded chains for glasses, plus holders for a work or university card.','تعليقات خرز قصيرة وطويلة، من الألوان الهادية إلى ألوان البحر.':'Short and long beaded charms, from soft tones to sea colors.','للشنطة أو المفاتيح: كرز وصدف ولوبستر وخيل.':'For your bag or keys: cherries, seashells, lobsters and horses.','ستان وخرز ولؤلؤ، وسوار بحروف عربية أو إنجليزية.':'Satin, beads and pearls, and a bracelet with Arabic or English letters.','خرز ملوّن للشعر، وبعضه مع أصداف وتشارمز.':'Colorful beads for your hair, some with shells and charms.','سلاسل وحلق، وأطقم فيها سلسال وحلق وسوار.':'Necklaces and earrings, and sets with a necklace, earrings and bracelet.','خواتم وخلاخيل وساعة، ومنها خلاخيل حجر ولؤلؤ.':'Rings, anklets and a watch, including stone and pearl anklets.','نخلة وسيفين وألوان الوطن، لليوم الوطني ولكل يوم.':'The palm, the two swords and Saudi colors, for National Day and every day.','قطع بنفس الألوان، بسعر أقل من شرائها منفردة.':'Pieces in the same colors, for less than buying them separately.','ما لقيتي اللي ببالك؟':'Didn’t find what you had in mind?','صمّمي تعليقة مفاتيح بالألوان والحروف اللي تبينها، أو راسليني على واتساب واوصفي لي القطعة.':'Design a keychain with the colors and letters you want, or message me on WhatsApp and describe the piece.','راسليني على واتساب':'Message me on WhatsApp','ما فيه قطع في هذا القسم الآن':'No pieces in this category right now','اختاري قسمًا ثانيًا من الشريط فوق، أو شوفي كل القطع.':'Pick another category from the bar above, or browse all pieces.',
// التصميم الجديد: الرئيسية وأعلى الموقع وأسفله
'الشحن مجاني فوق # ر.س، والتوصيل مجاني لطالبات جامعة الأمير مقرن':'Free shipping over # SAR, and free delivery for Prince Mugrin University students','قطع خرز أصمّمها وأخرزها بنفسي في السعودية. الطلب من الموقع، والتأكيد على واتساب.':'Beaded pieces I design and make myself in Saudi Arabia. Order here, confirm on WhatsApp.','تواصلي معي':'Get in touch','الدفع':'Payment','واتساب':'WhatsApp','خرز مشغول باليد،':'Beaded by hand,','قطعة قطعة':'one by one','أخرزها بنفسي في السعودية: سلاسل نظارات، تعليقات جوال وشنط، وأساور.':'I make them myself in Saudi Arabia: glasses chains, phone and bag charms, and bracelets.','تصفّحي # قطعة':'Browse # pieces','أو صمّمي تعليقتك':'or design your own','وش تدوّرين عليه؟':'What are you looking for?','مختارات من المتجر':'Picked from the shop','أساور ستان بألوان مختلفة قدام بكرات الخيط':'Satin bracelets in many colors in front of spools of cord','قطع الخرز أشتغلها بنفسي':'I bead the pieces myself','أنا صاحبة خرزة وخِيط. أختار الألوان وأخرز القطعة بيدي، لذلك ما فيه قطعتين متطابقتين تمامًا.':'I’m the owner of this shop. I choose the colors and bead each piece by hand, so no two are exactly alike.','تبين لونًا أو اسمًا معيّنًا؟ اكتبيه مع طلبك ونتفق عليه في واتساب.':'Want a certain color or name? Write it with your order and we’ll agree on it over WhatsApp.','مجاني لكل مناطق المملكة فوق # ر.س':'Free anywhere in Saudi Arabia over # SAR','طالبات جامعة الأمير مقرن':'Prince Mugrin University students','توصيل مجاني داخل الجامعة':'Free delivery on campus','تحويل بنكي بعد تأكيد الطلب':'Bank transfer after the order is confirmed','مجموعات متناسقة':'Matching sets','قطع بنفس الألوان، بسعر أقل من شرائها منفردة':'Pieces in the same colors, for less than buying them separately','اسمك أو حروفك على تعليقة مفاتيح':'Your name or initials on a keychain','اختاري ألوان الخرز والحروف وشوفي الشكل قدامك. التعليقة # ر.س، وكل تشارم # ر.س.':'Choose the beads and letters and see it take shape. A keychain is # SAR, and each charm is # SAR.','القطع الجديدة أنشرها أولًا في حساباتي':'I post new pieces on my accounts first','ما قدرنا نحمّل القطع':'We couldn’t load the pieces','تأكدي من اتصال الإنترنت ثم جرّبي مرة ثانية. سلتك محفوظة.':'Check your connection and try again. Your cart is safe.','جرّبي مرة ثانية':'Try again',
// الأقسام والقوائم
'سلاسل نظارات وبطاقات':'Glasses & card chains','تعليقات جوال':'Phone charms','ميداليات وتعليقات شنط':'Bag charms & keychains','أساور':'Bracelets','إكسسوارات شعر':'Hair accessories','سلاسل وأطقم':'Necklaces & sets','خواتم وخلاخيل':'Rings & anklets','منتجات KSA':'KSA','المجموعات':'Sets',
'الرئيسية':'Home','كل المنتجات':'Shop all','سلاسل نظارات':'Glasses chains','ميداليات':'Bag charms','صمّمي تعليقتك':'Design your own','المفضلة':'Favorites','المفضلة':'Favorites','السلة':'Cart','السلة':'Cart','‹':'›',
'القائمة':'Menu','الأقسام':'Sections','بحث':'Search','إغلاق':'Close','شعار خرزة وخيط':'Shop logo','الوضع الليلي':'Dark mode','الوضع الفاتح':'Light mode',
'تسوّقي':'Shop','جميع المنتجات':'All products','دليل المنتجات':'Product guide (Arabic)','طلبك':'Your order','أسئلة شائعة':'FAQ','تواصلي معنا على واتساب':'Contact us on WhatsApp','بلّغي عن مشكلة':'Report a problem','تابعينا':'Follow us','انستقرام':'Instagram','تيك توك':'TikTok','الدفع: تحويل بنكي':'Payment: bank transfer',
'إكسسوارات خرز ملوّنة مصنوعة باليد في السعودية. اطلبي من هنا، ونأكد طلبك معك على واتساب.':'Colorful beaded accessories, handmade in Saudi Arabia. Order here and we confirm with you on WhatsApp.',
'مصنوعة يدويًا في السعودية':'Handmade in Saudi Arabia','شحن مجاني فوق # ر.س':'Free shipping over # SAR','توصيل مجاني لطالبات جامعة الأمير مقرن':'Free delivery for Prince Mugrin University students','تأكيد الطلب على واتساب':'Order confirmation on WhatsApp','صمّمي تعليقتك بنفسك':'Design your own keychain',
'نسخة تجريبية: الطلبات هنا للتجربة فقط':'Test copy: orders here are for testing only',
// البحث
'ابحثي عن قطعة، لون، أو مجموعة':'Search for a piece, color or set','الأكثر طلبًا':'Most requested','ما لقينا نتائج':'No results found',
// الرئيسية
'مصنوعة باليد في السعودية':'Handmade in Saudi Arabia','إكسسوارات':'Colorful','ملوّنة':'beadwork','تشبهك':'that feels','وتفرّحك':'like you',
'سلاسل نظارات، تعليقات جوال وشنط، أساور وإكسسوارات شعر. أضيفي قطعك للسلة واطلبي مباشرة من هنا.':'Glasses chains, phone and bag charms, bracelets and hair accessories. Add your pieces to the cart and order right here.',
'تسوّقي # قطعة':'Shop # pieces','شحن مجاني':'Free shipping','ر.س':'SAR','وش تدوّرين':'What are you','عليه؟':'looking for?','اختاري القسم وشوفي كل القطع':'Pick a category to see every piece','# قطعة':'# pieces',
'الأكثر':'Most','طلبًا':'requested','القطع اللي الكل يسأل عنها':'The pieces everyone asks about','السابق':'Previous','التالي':'Next',
'يدوية 100٪':'100% handmade','كل قطعة تُخرز باليد، وما فيه قطعتين متطابقتين تمامًا':'Every piece is beaded by hand, so no two are exactly alike','لكل مناطق المملكة للطلبات فوق # ر.س':'Anywhere in Saudi Arabia on orders over # SAR','للطالبات':'For students','توصيل مجاني داخل جامعة الأمير مقرن':'Free delivery inside Prince Mugrin University','طلب سهل':'Easy ordering','أضيفي للسلة، أكدي طلبك، وادفعي بتحويل بنكي':'Add to cart, confirm your order and pay by bank transfer',
'مجموعات توفّر عليك':'Sets that save you more','قطع متناسقة بلون واحد، بسعر أقل من شرائها منفردة':'Matching pieces for less than buying them separately','كل المجموعات':'All sets',
'تصميم خاص فيك':'Made just for you','صمّمي تعليقة مفاتيحك بنفسك':'Design your own keychain','اختاري ألوان الخرز والحروف والتشارمز، شوفي التصميم قدامك، أضيفيه للسلة ونخرزه لك باليد.':'Choose bead colors, letters and charms, see it take shape, add it to your cart and we bead it by hand.','التعليقة # ر.س':'Keychain # SAR','التشارم +# ر.س':'Charm +# SAR','ابدئي التصميم':'Start designing',
'تابعينا على':'Follow us','أحدث القطع، الكواليس، والعروض أول بأول.':'New pieces, behind the scenes and offers first.',
// القوائم والبطاقات
'الكل':'All','# قطعة · أضيفي للسلة واطلبي من هنا':'# pieces · add to cart and order here','الترتيب':'Sort','الترتيب المقترح':'Suggested order','السعر: الأقل أولًا':'Price: low to high','السعر: الأعلى أولًا':'Price: high to low','العروض أولًا':'Offers first','ما فيه منتجات هنا':'No products here',
'يبدأ من':'From','السعر':'Price','حسب الخيار':'Depends on option','# ر.س':'# SAR','-#٪':'-#%','اختاري':'Choose','أضيفي':'Add','أضيفي للمفضلة':'Add to favorites',
// صفحة المنتج
'تكبير الصورة':'Zoom image','· منتجات KSA':'· KSA','مصنوعة يدويًا بالخرز، وكل قطعة تختلف قليلًا عن غيرها. تجهيز الطلب وشحنه من السعودية.':'Handmade with beads, so each piece is slightly different. Prepared and shipped from Saudi Arabia.',
'الخيار المطلوب (اللون، المقاس، أو النوع)':'Your option (color, size or type)','مثال: ذهبي، مقاس صغير':'Example: gold, small size','هذي القطعة متوفرة بعدة خيارات وقد يختلف سعرها حسب الخيار. اكتبي اللي تبينه، ونأكده معك على واتساب.':'This piece comes in several options and the price may vary. Write what you want and we confirm it with you on WhatsApp.','هذي القطعة متوفرة بعدة خيارات. اكتبي اللي تبينه، ونأكده معك على واتساب.':'This piece comes in several options. Write what you want and we confirm it with you on WhatsApp.',
'أضيفي تشارم للقطعة':'Add a charm','(+# ر.س)':'(+# SAR)','زيادة':'Increase','إنقاص':'Decrease','أضيفي للسلة':'Add to cart','مشاركة':'Share','نسخ الرابط':'Copy link','صناعة يدوية':'Handmade','شحن مجاني فوق # ر.س':'Free shipping over # SAR','تأكيد الطلب على واتساب':'Order confirmed on WhatsApp','قد يعجبك':'You may','أيضًا':'also like',
// غير موجود + الصيانة
'هالقطعة غير موجودة':'We can’t find this piece','العودة للرئيسية':'Back to home',
'تعذّر تحميل المنتجات. حدّثي الصفحة.':'Products couldn’t load. Please refresh the page.','جاري التحميل…':'Loading…',
// المفضلة
'/ المفضلة':'/ Favorites','مفضلتي':'My favorites','القطع اللي حفظتيها على هذا الجهاز.':'The pieces you saved on this device.','اضغطي القلب على أي قطعة تعجبك، وتلقينها هنا متى ما رجعتِ من نفس الجهاز.':'Tap the heart on any piece you like, and you’ll find it here whenever you come back on this device.','تصفحي المنتجات':'Browse products',
// التصميم
'/ صمّمي تعليقتك':'/ Design your own','صمّمي تعليقة مفاتيحك':'Design your keychain','صمّمي تعليقة مفاتيحك':'Design your keychain','اضغطي على الألوان لإضافة خرز، واضغطي على أي خرزة لحذفها':'Tap a color to add a bead, and tap any bead to remove it',
'أول مرة تصممين؟':'First time designing?','اضغطي على الألوان لإضافة الخرز':'Tap the colors to add beads','اكتبي حرفًا أو اسمًا، وأضيفي تشارمز إذا حبيتِ':'Type a letter or name, and add charms if you like','أضيفي التصميم للسلة، ونخرزه لك باليد':'Add your design to the cart and we bead it by hand','فهمت':'Got it',
'ألوان الخرز':'Bead colors','اسم أو حروف':'Name or letters','مثل: نورة أو N':'Example: Noura or N','الحروف':'Letters','تشارمز':'Charms','(# ر.س للواحد، حد أقصى #)':'(# SAR each, up to #)','تشارم':'Charm','تراجع':'Undo','تصميم عشوائي':'Surprise me','مسح الكل':'Clear all','احذفي الخرزة':'Remove bead','احذفي التشارم':'Remove charm','ابدئي بإضافة خرز من الألوان':'Start by adding beads from the colors','التعليقة':'Keychain','# × # ر.س':'# × # SAR','المجموع':'Total','أضيفي التصميم للسلة':'Add design to cart','تعليقة مفاتيح بتصميمك':'Your custom keychain',
'أخضر':'Green','وردي':'Pink','مرجاني':'Coral','كريمي':'Cream','أصفر':'Yellow','سماوي':'Sky blue','أزرق':'Blue','بنفسجي':'Purple','أسود':'Black','أبيض لؤلؤي':'Pearl white','ذهبي':'Gold','بدون خرز':'no beads',
// السلة
'سلتك':'Your cart','سلتك فاضية':'Your cart is empty','سلتك فاضية.':'Your cart is empty.','ابدئي التسوق':'Start shopping','حذف':'Remove','باقي':'Only','وتحصلين على شحن مجاني':'to go for free shipping','طلبك مؤهل للشحن المجاني':'Your order ships free','بعض القطع يتحدد سعرها حسب الخيار، ونأكده معك.':'Some prices depend on the option, and we confirm them with you.','مع تشارم':'with a charm',
// الرسائل
'نُسخ':'Copied','نُسخ رابط القطعة':'Link copied','نُسخ الطلب، الصقيه في واتساب':'Order copied, paste it in WhatsApp','أُضيفت للمفضلة':'Added to favorites','أُزيلت من المفضلة':'Removed from favorites','مُسح التصميم':'Design cleared','تم التراجع':'Undone','تراجع':'Undo','اكتبي الخيار المطلوب أول':'Write the option you want first','وصلتِ للحد الأقصى من الخرز':'You’ve reached the bead limit','الحد الأقصى # تشارمز':'Up to # charms','فيه بيانات ناقصة':'Some details are missing','انسخي:':'Copy:','انسخي الطلب:':'Copy the order:',
// إتمام الطلب
'إتمام الطلب':'Checkout','/ إتمام الطلب':'/ Checkout','إتمام الطلب':'Checkout','عبّي بياناتك، وبعد التأكيد يوصلنا طلبك على واتساب':'Fill in your details, then send us your order on WhatsApp','بياناتك':'Your details','الاسم':'Name','رقم الجوال':'Mobile number','طريقة الاستلام':'Delivery','شحن لعنوانك':'Ship to your address','شحن مجاني للطلبات فوق # ر.س، وأقل من كذا نأكد معك رسوم الشحن.':'Free over # SAR. Below that, we confirm the shipping fee with you.','استلام داخل جامعة الأمير مقرن':'Pick up inside Prince Mugrin University','توصيل مجاني للطالبات داخل الجامعة.':'Free delivery for students on campus.',
'المدينة':'City','اختاري المدينة':'Choose a city','العنوان (الحي، الشارع، رقم المبنى أو العنوان الوطني)':'Address (district, street, building number or National Address)','ملاحظات (اختياري)':'Notes (optional)','مثال: هدية، أو تفاصيل إضافية للتصميم':'Example: it’s a gift, or extra design details','طريقة الدفع':'Payment','تحويل بنكي':'Bank transfer',
'بعد تأكيد الطلب تظهر لك بيانات الحساب، وترسلين لنا إيصال التحويل على واتساب.':'After you confirm, the account details appear here, and you send us the transfer receipt on WhatsApp.','بعد تأكيد الطلب نرسل لك بيانات الحساب على واتساب، وترسلين لنا إيصال التحويل.':'After you confirm, we send you the account details on WhatsApp, and you send us the transfer receipt.',
'ملخص الطلب':'Order summary','المنتجات':'Items','الشحن':'Shipping','مجاني (داخل الجامعة)':'Free (on campus)','مجاني':'Free','يُحدد عند التأكيد':'Confirmed with you','# ر.س +':'# SAR +','+ قطع يتحدد سعرها حسب الخيار':'+ pieces priced by option','تأكيد الطلب عبر واتساب':'Confirm order on WhatsApp','بيفتح واتساب ورسالة طلبك جاهزة، اضغطي إرسال فقط.':'WhatsApp opens with your order ready, written in Arabic for the shop. Just press send.',
'اكتبي اسمك':'Enter your name','اكتبي رقم جوال سعودي صحيح يبدأ بـ #':'Enter a valid Saudi mobile number starting with #','اكتبي العنوان':'Enter your address',
'الرياض':'Riyadh','جدة':'Jeddah','مكة المكرمة':'Makkah','المدينة المنورة':'Madinah','الدمام':'Dammam','الخبر':'Khobar','الظهران':'Dhahran','الأحساء':'Al Ahsa','القصيم':'Qassim','أبها':'Abha','خميس مشيط':'Khamis Mushait','تبوك':'Tabuk','حائل':'Hail','الطائف':'Taif','جازان':'Jazan','نجران':'Najran','الباحة':'Al Baha','الجوف':'Al Jouf','ينبع':'Yanbu','أخرى':'Other',
// بعد الطلب
'ما فيه طلب حالي.':'No current order.','شكرًا لك!':'Thank you!','رقم طلبك':'Your order number is','. تأكدي إنك ضغطتي «إرسال» في واتساب حتى يوصلنا الطلب.':'. Make sure you pressed send in WhatsApp so the order reaches us.','ما انفتح واتساب؟ جربي وحدة من هذي:':'WhatsApp didn’t open? Try one of these:','فتح واتساب':'Open WhatsApp','واتساب ويب':'WhatsApp Web','انسخي الطلب':'Copy order','أو انسخي الطلب وأرسليه بنفسك على واتساب للرقم':'Or copy the order and send it yourself on WhatsApp to','أرسلي رسالة الطلب على واتساب':'Send the order message on WhatsApp','حوّلي المبلغ على الحساب البنكي':'Transfer the amount to the bank account','أرسلي لنا صورة الإيصال ونبدأ نجهز طلبك':'Send us the receipt and we start preparing your order','بنرسل لك بيانات الحساب البنكي على واتساب بعد تأكيد الطلب.':'We’ll send you the bank account details on WhatsApp after confirming your order.','كمّلي التسوق':'Keep shopping','بيانات التحويل':'Transfer details','البنك':'Bank','اسم صاحب الحساب':'Account holder','رقم الآيبان':'IBAN','نسخ':'Copy','المبلغ':'Amount','# ر.س + قطع حسب الخيار':'# SAR + pieces priced by option',
// الأسئلة الشائعة
'مفضلتك فاضية':'No favorites yet','باقي ما قررتِ؟':'Still deciding?','شوفي بقية القطع، أو راسليني على واتساب وأساعدك تختارين.':'See the other pieces, or message me on WhatsApp and I’ll help you choose.','الطلب':'Ordering','الدفع والشحن':'Payment and shipping','القطع':'The pieces','اكتبي لي سؤالك على واتساب وأرد عليك بنفسي.':'Send me your question on WhatsApp and I’ll answer you myself.',
'/ أسئلة شائعة':'/ FAQ','أسئلة شائعة':'FAQ','عن الطلب والدفع والشحن والقطع.':'About ordering, payment, shipping and the pieces.',
'كيف أطلب؟':'How do I order?','أضيفي القطع للسلة، اضغطي «إتمام الطلب»، وعبّي بياناتك. بعدها يفتح واتساب ورسالة طلبك جاهزة. ما يوصلني الطلب إلا إذا ضغطتِ «إرسال» في واتساب.':'Add pieces to your cart, press “Checkout” and fill in your details. WhatsApp then opens with your order ready. I only receive it once you press send in WhatsApp.',
'كيف أدفع؟':'How do I pay?','الدفع بتحويل بنكي. بعد تأكيد الطلب تظهر لك بيانات الحساب، وترسلين لنا إيصال التحويل على واتساب.':'By bank transfer. After you confirm, the account details appear here, and you send us the transfer receipt on WhatsApp.','الدفع بتحويل بنكي. بعد تأكيد الطلب نرسل لك بيانات الحساب على واتساب، وترسلين لنا إيصال التحويل.':'By bank transfer. After you confirm, we send you the account details on WhatsApp, and you send us the transfer receipt.',
'كم رسوم الشحن؟':'How much is shipping?','الشحن مجاني لكل مناطق المملكة للطلبات فوق # ر.س. للطلبات الأقل أأكّد معك الرسوم على واتساب قبل الدفع.':'Shipping is free anywhere in Saudi Arabia on orders over # SAR. For smaller orders, I confirm the fee with you on WhatsApp before you pay.',
'هل فيه توصيل داخل الجامعة؟':'Do you deliver on campus?','نعم، التوصيل مجاني للطالبات داخل جامعة الأمير مقرن. اختاري «استلام داخل جامعة الأمير مقرن» عند إتمام الطلب.':'Yes, delivery is free for students inside Prince Mugrin University. Choose “Pick up inside Prince Mugrin University” at checkout.',
'وش يعني «يبدأ من» أو «حسب الخيار»؟':'What do “From” and “Depends on option” mean?','هذي القطع لها أكثر من لون أو مقاس أو نوع، وقد يختلف سعرها. اكتبي اللي تبينه في صفحة القطعة، وأأكّد لك السعر على واتساب.':'These pieces come in more than one color, size or type, and the price may vary. Write what you want on the product page and I confirm the price on WhatsApp.',
'أقدر أصمم قطعة بنفسي؟':'Can I design my own piece?','نعم، من صفحة «صمّمي تعليقتك» تختارين ألوان الخرز والحروف والتشارمز. التعليقة بـ # ر.س، وكل تشارم # ر.س.':'Yes. On the “Design your own” page you choose the bead colors, letters and charms. A keychain is # SAR, and each charm is # SAR.',
'هل القطعة نفس الصورة بالضبط؟':'Will my piece look exactly like the photo?','القطع المخروزة أشتغلها باليد وحدة وحدة، فممكن تختلف قليلًا عن الصورة.':'I bead each piece by hand, one at a time, so beaded pieces may differ slightly from the photo.',
'ما فتح واتساب، وش أسوي؟':'WhatsApp didn’t open. What do I do?','في الصفحة اللي تظهر لك بعد الطلب زر يفتح واتساب، ورابط لواتساب ويب، ورابط ينسخ الطلب عشان ترسلينه بنفسك.':'The page you see after ordering has a button that opens WhatsApp, a link to WhatsApp Web, and a link that copies the order so you can send it yourself.',
'أبي أعدل طلبي أو ألغيه':'I want to change or cancel my order','راسليني على واتساب واكتبي رقم الطلب، مثل KH-261228-1234.':'Message me on WhatsApp with your order number, such as KH-261228-1234.',
'وين تنحفظ سلتي وبياناتي؟':'Where are my cart and details saved?','في متصفحك على جهازك فقط، حتى ما تكتبينها كل مرة. تقدرين تحذفينها بمسح بيانات الموقع من إعدادات المتصفح.':'Only in the browser on your device, so you don’t have to retype them. You can remove them by clearing this site’s data in your browser settings.',
'ما لقيتِ إجابتك؟':'Didn’t find your answer?','اسأليني على واتساب':'Ask me on WhatsApp',
};
const PATTERNS = [ // جمل فيها اسم قطعة أو نص تكتبه العميلة
[/^أُضيفت «(.+)» للسلة$/, a => `Added “${tr(a)}” to your cart`],
[/^حُذفت «(.+)» من السلة$/, a => `Removed “${tr(a)}” from your cart`],
[/^احذفي خرزة (.+)$/, a => `Remove ${tr(a).toLowerCase()} bead`],
[/^احذفي تشارم (.+)$/, a => `Remove ${tr(a).toLowerCase()} charm`],
[/^الخيار: (.+)$/, a => `Option: ${a}`],
[/^الكمية: (\d+)$/, a => `Quantity: ${a}`],
[/^خرز: (.+)$/, a => `Beads: ${a.split('، ').map(tr).join(', ')}`],
[/^الحروف: (.+)$/, a => `Letters: ${a}`],
[/^تشارمز: (.+)$/, a => `Charms: ${a}`],
[/^\/ (.+)$/, a => `/ ${tr(a)}`],
];

const AR = /[\u0600-\u06FF]/, DICT = {...NAMES, ...TEXT};
function tr(s) {
  if (!s || !(AR.test(s) || s.trim() === '‹')) return s;
  const [, pre, core, post] = s.match(/^(\s*)([\s\S]*?)(\s*)$/), k = core.replace(/\s+/g, ' ');
  if (DICT[k]) return pre + DICT[k] + post;
  const nums = [], h = k.replace(/\d[\d,.]*\d|\d/g, n => (nums.push(n), '#'));
  if (nums.length && DICT[h]) { let i = 0; return pre + DICT[h].replace(/#/g, () => nums[i++]) + post; }
  for (const [re, f] of PATTERNS) { const m = k.match(re); if (m && !/ [·|] /.test(m[1])) return pre + f(m[1]) + post; }
  for (const sep of [' ·', ' |', ' / ']) if (k.includes(sep)) return pre + k.split(sep).map(tr).join(sep) + post;
  for (const [re, f] of PATTERNS) { const m = k.match(re); if (m) return pre + f(m[1]) + post; }
  return s;
}
window.EN_TR = tr;

const ATTRS = ['aria-label', 'title', 'placeholder', 'alt'];
function walk(n) {
  if (n.nodeType === 3) { const v = tr(n.data); if (v !== n.data) n.data = v; return; }
  if (n.nodeType !== 1 || /^(SCRIPT|STYLE)$/.test(n.tagName)) return;
  for (const a of ATTRS) { const o = n.getAttribute(a); if (o) { const v = tr(o); if (v !== o) n.setAttribute(a, v); } }
  n.childNodes.forEach(walk);
}
walk(document.body);
new MutationObserver(list => list.forEach(m => m.type === 'childList' ? m.addedNodes.forEach(walk) : walk(m.target)))
  .observe(document.body, {childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS});
})();
