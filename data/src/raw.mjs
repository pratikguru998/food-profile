// Raw ingredients — values per 100 g edible portion.
// Sources: IFCT 2017 (NIN, Hyderabad) where available, USDA FoodData Central for gaps.
// These are approximate reference values for comparison, not lab measurements.
//
// Column order of `n` (22 numbers):
//  kcal, protein g, carbs g, fat g, fibre g, sugar g,
//  calcium mg, iron mg, magnesium mg, potassium mg, zinc mg, sodium mg, phosphorus mg,
//  vitA µg RAE, vitC mg, B1 mg, B2 mg, B3 mg, B6 mg, folate µg, vitE mg, vitK µg
//
// Row: [id, English name, Marathi name, subcategory, serving label, serving g, flags, n, GI|null, Commons search]
// flags: u = upvas/fasting-friendly, r = root/bulb (not Jain), d = dairy, n = non-vegetarian

export const COLUMNS = ['kcal','protein','carbs','fat','fibre','sugar','calcium','iron','magnesium','potassium','zinc','sodium','phosphorus','vitA','vitC','b1','b2','b3','b6','folate','vitE','vitK'];

export const vegetables = [
  // Leafy greens
  ['palak','Spinach','पालक','Leafy greens','1 vati cooked (100 g)',100,'',[23,2.9,3.6,0.4,2.2,0.4,99,2.7,79,558,0.5,79,49,469,28,0.08,0.19,0.7,0.2,194,2.0,483],15,'Spinacia oleracea leaves'],
  ['methi','Fenugreek leaves','मेथी','Leafy greens','1 vati cooked (100 g)',100,'',[49,4.4,6.0,0.9,4.9,0.4,274,4.4,67,450,0.6,76,51,395,52,0.04,0.31,0.8,0.1,57,1.0,250],15,'fenugreek leaves'],
  ['ambadi','Gongura (Roselle leaves)','अंबाडी','Leafy greens','1 vati cooked (100 g)',100,'',[56,1.7,9.9,1.1,4.1,0.5,172,2.3,51,300,0.4,8,40,250,20,0.07,0.39,1.1,0.1,30,0.6,150],null,'Hibiscus sabdariffa leaves'],
  ['shepu','Dill leaves','शेपू','Leafy greens','1 vati cooked (100 g)',100,'',[43,3.5,7.0,1.1,2.1,0.5,208,6.6,55,738,0.9,61,66,386,85,0.06,0.30,1.6,0.2,150,1.0,100],null,'dill Anethum graveolens'],
  ['chakvat','Bathua (Chenopodium)','चाकवत','Leafy greens','1 vati cooked (100 g)',100,'',[43,4.2,7.3,0.8,2.1,0.4,309,1.2,34,452,0.4,43,72,580,80,0.16,0.44,1.2,0.3,30,2.0,300],null,'Chenopodium album leaves'],
  ['chawli-leaves','Amaranth leaves (red)','लाल माठ','Leafy greens','1 vati cooked (100 g)',100,'',[23,2.5,4.0,0.3,2.2,0.4,215,2.3,55,611,0.9,20,50,146,43,0.03,0.16,0.7,0.2,85,1.0,1140],15,'Amaranthus tricolor leaves'],
  ['kothimbir','Coriander leaves','कोथिंबीर','Leafy greens','2 tbsp garnish (10 g)',10,'',[23,2.1,3.7,0.5,2.8,0.9,67,1.8,26,521,0.5,46,48,337,27,0.07,0.16,1.1,0.1,62,2.5,310],null,'Coriandrum sativum leaves'],
  ['pudina','Mint leaves','पुदिना','Leafy greens','2 tbsp (10 g)',10,'',[44,3.3,8.4,0.7,6.8,0.5,200,5.1,63,458,1.1,30,62,212,31,0.08,0.27,1.0,0.1,105,0.5,100],null,'Mentha spicata leaves'],
  ['ghol','Purslane','घोळ','Leafy greens','1 vati cooked (100 g)',100,'',[20,2.0,3.4,0.4,1.0,0.3,65,2.0,68,494,0.2,45,44,66,21,0.05,0.11,0.5,0.1,12,1.0,380],null,'Portulaca oleracea'],
  ['kadhipatta','Curry leaves','कढीपत्ता','Leafy greens','1 sprig (2 g)',2,'',[108,6.1,18.7,1.0,6.4,0.5,830,0.9,44,260,0.2,5,57,630,4,0.08,0.21,2.3,0.1,93,2.0,0],null,'Murraya koenigii leaves'],
  // Gourds
  ['dudhi','Bottle gourd','दुधी भोपळा','Gourds','1 vati cooked (150 g)',150,'u',[14,0.6,3.4,0.0,0.5,1.5,26,0.2,11,150,0.7,2,13,1,10,0.03,0.02,0.3,0.0,6,0.1,0.5],15,'Lagenaria siceraria fruit'],
  ['karela','Bitter gourd','कारले','Gourds','1 vati cooked (100 g)',100,'',[17,1.0,3.7,0.2,2.8,0.4,19,0.4,17,296,0.8,5,31,24,84,0.04,0.04,0.4,0.0,72,0.1,4.8],18,'Momordica charantia'],
  ['dodka','Ridge gourd','दोडका','Gourds','1 vati cooked (150 g)',150,'',[20,1.2,4.4,0.2,1.1,2.0,20,0.4,14,139,0.1,3,32,25,12,0.05,0.06,0.4,0.1,7,0.1,1],null,'Luffa acutangula'],
  ['padwal','Snake gourd','पडवळ','Gourds','1 vati cooked (150 g)',150,'',[18,0.5,3.3,0.3,0.6,1.5,26,0.3,13,359,0.2,33,20,9,18,0.04,0.06,0.3,0.0,10,0.1,1],null,'Trichosanthes cucumerina'],
  ['tondli','Ivy gourd','तोंडली','Gourds','1 vati cooked (100 g)',100,'',[18,1.2,3.1,0.1,1.6,1.0,40,0.9,15,150,0.2,3,30,15,1.4,0.07,0.08,0.7,0.1,20,0.1,1],null,'Coccinia grandis fruit'],
  ['lal-bhopla','Pumpkin (red)','लाल भोपळा','Gourds','1 vati cooked (150 g)',150,'u',[26,1.0,6.5,0.1,0.5,2.8,21,0.8,12,340,0.3,1,44,426,9,0.05,0.11,0.6,0.1,16,1.1,1.1],65,'pumpkin Cucurbita maxima cut'],
  ['kakdi','Cucumber','काकडी','Gourds','1 medium (100 g)',100,'u',[15,0.7,3.6,0.1,0.5,1.7,16,0.3,13,147,0.2,2,24,5,2.8,0.03,0.03,0.1,0.0,7,0.0,16],15,'cucumber sliced'],
  // Fruit vegetables
  ['vangi','Brinjal','वांगे','Fruit vegetables','1 vati cooked (150 g)',150,'',[25,1.0,5.9,0.2,3.0,3.5,9,0.2,14,229,0.2,2,24,1,2.2,0.04,0.04,0.6,0.1,22,0.3,3.5],15,'Solanum melongena small brinjal'],
  ['bhendi','Okra (Lady finger)','भेंडी','Fruit vegetables','1 vati cooked (100 g)',100,'',[33,1.9,7.5,0.2,3.2,1.5,82,0.6,57,299,0.6,7,61,36,23,0.2,0.06,1.0,0.2,60,0.3,31],20,'okra Abelmoschus esculentus'],
  ['tomato','Tomato','टोमॅटो','Fruit vegetables','1 medium (100 g)',100,'',[18,0.9,3.9,0.2,1.2,2.6,10,0.3,11,237,0.2,5,24,42,14,0.04,0.02,0.6,0.1,15,0.5,7.9],15,'tomatoes Solanum lycopersicum'],
  ['simla-mirchi','Capsicum (green)','ढोबळी मिरची','Fruit vegetables','1 medium (120 g)',120,'',[20,0.9,4.6,0.2,1.7,2.4,10,0.3,10,175,0.1,3,20,18,80,0.06,0.03,0.5,0.2,10,0.4,7.4],15,'green bell pepper'],
  ['hirvi-mirchi','Green chilli','हिरवी मिरची','Fruit vegetables','2 chillies (10 g)',10,'u',[40,2.0,9.5,0.2,1.5,5.1,18,1.2,25,340,0.3,7,46,59,240,0.09,0.09,1.2,0.3,23,0.7,14],null,'green chili peppers India'],
  ['shevga','Drumstick (Moringa pods)','शेवग्याच्या शेंगा','Fruit vegetables','1 vati (100 g)',100,'',[37,2.1,8.5,0.2,3.2,0.5,30,0.4,45,461,0.5,42,50,4,141,0.05,0.07,0.6,0.1,44,0.5,0],null,'Moringa oleifera pods drumstick'],
  ['moringa-leaves','Moringa leaves','शेवग्याची पाने','Leafy greens','1 vati cooked (50 g)',50,'',[64,9.4,8.3,1.4,2.0,0.5,185,4.0,147,337,0.6,9,112,378,52,0.26,0.66,2.2,1.2,40,8.0,108],null,'Moringa oleifera leaves'],
  // Beans & pods
  ['gavar','Cluster beans','गवार','Beans & pods','1 vati cooked (100 g)',100,'',[40,3.2,6.5,0.4,3.2,0.5,57,1.1,47,235,0.3,10,41,30,49,0.09,0.03,0.6,0.1,120,0.3,0],null,'Cyamopsis tetragonoloba cluster bean'],
  ['farasbi','French beans','फरसबी','Beans & pods','1 vati cooked (100 g)',100,'',[31,1.8,7.0,0.2,2.7,3.3,37,1.0,25,211,0.2,6,38,35,12,0.08,0.10,0.7,0.1,33,0.4,14],15,'green beans Phaseolus vulgaris'],
  ['ghevda','Flat beans (Valor)','घेवडा','Beans & pods','1 vati cooked (100 g)',100,'',[48,3.8,6.7,0.7,2.0,1.0,210,1.7,34,74,0.4,55,68,56,9,0.10,0.06,0.7,0.1,40,0.2,10],null,'Lablab purpureus pods'],
  ['matar','Green peas','मटार','Beans & pods','1/2 vati (75 g)',75,'',[81,5.4,14.5,0.4,5.1,5.7,25,1.5,33,244,1.2,5,108,38,40,0.27,0.13,2.1,0.2,65,0.1,25],48,'green peas Pisum sativum'],
  ['shengdane-ole','Raw groundnut (green)','ओल्या शेंगा','Beans & pods','1 vati (50 g)',50,'u',[349,15.9,10.2,26.1,5.0,3.0,40,1.0,100,450,2.0,5,200,0,1,0.3,0.06,8.0,0.2,100,4.0,0],null,'boiled peanuts in shell'],
  // Roots, tubers & bulbs
  ['kanda','Onion','कांदा','Roots & tubers','1 medium (100 g)',100,'r',[40,1.1,9.3,0.1,1.7,4.2,23,0.2,10,146,0.2,4,29,0,7.4,0.05,0.03,0.1,0.1,19,0.0,0.4],10,'red onions India'],
  ['lasun','Garlic','लसूण','Roots & tubers','4 cloves (12 g)',12,'r',[149,6.4,33.1,0.5,2.1,1.0,181,1.7,25,401,1.2,17,153,0,31,0.2,0.11,0.7,1.2,3,0.1,1.7],null,'garlic bulbs cloves'],
  ['ale','Ginger','आले','Roots & tubers','1 inch (5 g)',5,'ru',[80,1.8,17.8,0.8,2.0,1.7,16,0.6,43,415,0.3,13,34,0,5,0.03,0.03,0.8,0.2,11,0.3,0.1],null,'ginger rhizome Zingiber officinale'],
  ['batata','Potato','बटाटा','Roots & tubers','1 medium (150 g)',150,'ru',[77,2.0,17.5,0.1,2.2,0.8,12,0.8,23,425,0.3,6,57,0,19,0.08,0.03,1.1,0.3,15,0.0,2],78,'potatoes Solanum tuberosum'],
  ['ratala','Sweet potato','रताळे','Roots & tubers','1 medium (130 g)',130,'ru',[86,1.6,20.1,0.1,3.0,4.2,30,0.6,25,337,0.3,55,47,709,2.4,0.08,0.06,0.6,0.2,11,0.3,1.8],63,'sweet potato Ipomoea batatas'],
  ['suran','Elephant foot yam','सुरण','Roots & tubers','1 vati cooked (100 g)',100,'ru',[79,1.2,18.4,0.1,1.8,0.5,50,0.6,20,330,0.2,10,34,22,8,0.06,0.07,0.7,0.2,20,0.4,2],51,'Amorphophallus paeoniifolius tuber'],
  ['gajar','Carrot','गाजर','Roots & tubers','1 medium (80 g)',80,'r',[41,0.9,9.6,0.2,2.8,4.7,33,0.3,12,320,0.2,69,35,835,5.9,0.07,0.06,1.0,0.1,19,0.7,13],39,'carrots Daucus carota'],
  ['mula','Radish','मुळा','Roots & tubers','1/2 vati (80 g)',80,'r',[16,0.7,3.4,0.1,1.6,1.9,25,0.3,10,233,0.3,39,20,0,15,0.01,0.04,0.3,0.1,25,0.0,1.3],15,'white radish daikon'],
  ['beet','Beetroot','बीट','Roots & tubers','1/2 vati (80 g)',80,'r',[43,1.6,9.6,0.2,2.8,6.8,16,0.8,23,325,0.4,78,40,2,4.9,0.03,0.04,0.3,0.1,109,0.0,0.2],61,'beetroot Beta vulgaris root'],
  ['arbi','Colocasia root','अळकुडी','Roots & tubers','1 vati cooked (100 g)',100,'ru',[112,1.5,26.5,0.2,4.1,0.4,43,0.6,33,591,0.2,11,84,4,4.5,0.1,0.03,0.6,0.3,22,2.4,1],55,'taro root Colocasia esculenta corm'],
  ['alu-pane','Colocasia leaves','अळूची पाने','Leafy greens','1 vati cooked (100 g)',100,'',[42,5.0,6.7,0.7,3.7,3.0,107,2.3,45,648,0.4,3,60,241,52,0.21,0.46,1.5,0.1,126,2.0,108],null,'Colocasia esculenta leaves'],
  // Others
  ['phulkobi','Cauliflower','फुलकोबी','Other vegetables','1 vati cooked (100 g)',100,'',[25,1.9,5.0,0.3,2.0,1.9,22,0.4,15,299,0.3,30,44,0,48,0.05,0.06,0.5,0.2,57,0.1,15.5],15,'cauliflower Brassica oleracea'],
  ['kobi','Cabbage','कोबी','Other vegetables','1 vati cooked (100 g)',100,'',[25,1.3,5.8,0.1,2.5,3.2,40,0.5,12,170,0.2,18,26,5,37,0.06,0.04,0.2,0.1,43,0.2,76],10,'green cabbage Brassica oleracea capitata'],
  ['makka-kanis','Sweet corn','मक्याचे कणीस','Other vegetables','1 cob kernels (100 g)',100,'',[86,3.3,18.7,1.4,2.0,6.3,2,0.5,37,270,0.5,15,89,9,6.8,0.16,0.06,1.8,0.1,42,0.1,0.3],52,'sweet corn cob kernels'],
  ['kairi','Raw mango','कैरी','Other vegetables','1/4 mango (50 g)',50,'u',[44,0.7,10.1,0.1,1.2,6.0,14,0.3,9,83,0.1,43,19,50,36,0.04,0.03,0.6,0.1,30,0.9,4],null,'unripe green mango'],
  ['kele-kacche','Raw banana','कच्ची केळी','Other vegetables','1 medium (100 g)',100,'u',[89,1.4,21.0,0.3,5.7,2.0,10,0.6,37,358,0.1,1,30,3,8,0.05,0.07,0.7,0.4,22,0.1,0.5],42,'green plantain raw banana'],
];

export const fruits = [
  ['hapus','Alphonso mango','हापूस आंबा','Tropical','1 medium (150 g pulp)',150,'u',[74,0.8,17.0,0.4,1.6,14.8,11,0.2,10,168,0.1,1,14,54,36,0.03,0.04,0.7,0.1,43,0.9,4.2],51,'Alphonso mango'],
  ['keli','Banana (Velchi/Basrai)','केळे','Tropical','1 medium (100 g)',100,'u',[89,1.1,22.8,0.3,2.6,12.2,5,0.3,27,358,0.2,1,22,3,8.7,0.03,0.07,0.7,0.4,20,0.1,0.5],51,'banana fruit Musa'],
  ['chikoo','Sapota (Chikoo)','चिकू','Tropical','1 medium (100 g)',100,'u',[83,0.4,20.0,1.1,5.3,14.7,21,0.8,12,193,0.1,12,12,3,14.7,0.0,0.02,0.2,0.0,14,0.0,0],55,'sapodilla Manilkara zapota fruit'],
  ['peru','Guava','पेरू','Tropical','1 medium (100 g)',100,'u',[68,2.6,14.3,1.0,5.4,8.9,18,0.3,22,417,0.2,2,40,31,228,0.07,0.04,1.1,0.1,49,0.7,2.6],24,'guava Psidium guajava fruit'],
  ['sitaphal','Custard apple','सीताफळ','Tropical','1 medium (100 g pulp)',100,'u',[94,2.1,23.6,0.3,4.4,15.0,30,0.6,21,382,0.2,9,21,1,36,0.11,0.11,0.9,0.2,14,0.2,0],54,'sugar apple Annona squamosa'],
  ['papaya','Papaya','पपई','Tropical','1 cup (150 g)',150,'u',[43,0.5,10.8,0.3,1.7,7.8,20,0.3,21,182,0.1,8,10,47,61,0.02,0.03,0.4,0.0,37,0.3,2.6],60,'papaya fruit cut'],
  ['phanas','Jackfruit','फणस','Tropical','10 bulbs (100 g)',100,'u',[95,1.7,23.3,0.6,1.5,19.1,24,0.2,29,448,0.1,2,21,5,13.7,0.1,0.06,0.9,0.3,24,0.3,0],50,'jackfruit bulbs'],
  ['ananas','Pineapple','अननस','Tropical','1 cup (150 g)',150,'u',[50,0.5,13.1,0.1,1.4,9.9,13,0.3,12,109,0.1,1,8,3,47.8,0.08,0.03,0.5,0.1,18,0.0,0.7],59,'pineapple slices'],
  ['naral-pani','Tender coconut water','शहाळे पाणी','Tropical','1 shahale (250 g)',250,'u',[19,0.7,3.7,0.2,1.1,2.6,24,0.3,25,250,0.1,105,20,0,2.4,0.03,0.06,0.1,0.0,3,0.0,0],54,'tender coconut water drink'],
  ['jambhul','Java plum (Jamun)','जांभूळ','Seasonal & wild','15 fruits (100 g)',100,'u',[60,0.7,15.6,0.2,0.6,14.0,19,0.2,15,79,0.1,14,17,3,14.3,0.01,0.01,0.3,0.0,4,0.0,0],25,'Syzygium cumini fruits jamun'],
  ['karvanda','Karonda','करवंद','Seasonal & wild','1 handful (50 g)',50,'u',[42,1.1,2.9,2.9,1.5,2.0,21,1.0,20,260,0.2,5,28,1,9,0.0,0.1,0.2,0.0,10,0.5,0],null,'Carissa carandas fruits'],
  ['kokum','Kokum (fresh)','कोकम','Seasonal & wild','2 fruits (40 g)',40,'u',[60,0.5,14.3,0.1,1.9,10.0,21,0.5,14,260,0.1,3,13,10,14,0.02,0.03,0.4,0.0,8,0.1,0],null,'Garcinia indica fruit kokum'],
  ['bor','Indian jujube (Bor)','बोर','Seasonal & wild','10 fruits (100 g)',100,'u',[79,0.8,20.2,0.2,0.6,17.0,29,0.5,10,250,0.1,3,23,4,69,0.02,0.04,0.9,0.1,24,0.0,0],null,'Ziziphus mauritiana fruits ber'],
  ['avla','Indian gooseberry (Amla)','आवळा','Seasonal & wild','2 fruits (50 g)',50,'u',[44,0.9,10.2,0.6,4.3,4.0,25,0.3,10,198,0.1,1,27,15,445,0.04,0.03,0.3,0.1,6,0.4,0],null,'amla Phyllanthus emblica fruits'],
  ['chinch','Tamarind (pulp)','चिंच','Seasonal & wild','1 tbsp pulp (15 g)',15,'u',[239,2.8,62.5,0.6,5.1,57.4,74,2.8,92,628,0.1,28,113,2,3.5,0.43,0.15,1.9,0.1,14,0.1,2.8],23,'tamarind pods pulp'],
  ['santra','Orange (Nagpur)','संत्री','Citrus','1 medium (130 g)',130,'u',[47,0.9,11.8,0.1,2.4,9.4,40,0.1,10,181,0.1,0,14,11,53.2,0.09,0.04,0.3,0.1,30,0.2,0],43,'Nagpur orange fruit'],
  ['mosambi','Sweet lime','मोसंबी','Citrus','1 medium (150 g)',150,'u',[43,0.8,9.3,0.3,1.7,7.0,40,0.7,10,490,0.1,2,30,2,50,0.02,0.03,0.2,0.0,17,0.2,0],40,'sweet lime mosambi Citrus limetta'],
  ['limbu','Lemon','लिंबू','Citrus','juice of 1/2 lemon (15 g)',15,'u',[29,1.1,9.3,0.3,2.8,2.5,26,0.6,8,138,0.1,2,16,1,53,0.04,0.02,0.1,0.1,11,0.2,0],20,'lemons Citrus limon'],
  ['dalimb','Pomegranate','डाळिंब','Orchard','1/2 cup arils (90 g)',90,'u',[83,1.7,18.7,1.2,4.0,13.7,10,0.3,12,236,0.4,3,36,0,10.2,0.07,0.05,0.3,0.1,38,0.6,16.4],35,'pomegranate arils Punica granatum'],
  ['draksh','Grapes (Nashik)','द्राक्षे','Orchard','1 cup (150 g)',150,'u',[69,0.7,18.1,0.2,0.9,15.5,10,0.4,7,191,0.1,2,20,3,3.2,0.07,0.07,0.2,0.1,2,0.2,14.6],53,'green Thompson seedless grapes'],
  ['anjeer','Fig (fresh)','अंजीर','Orchard','2 figs (100 g)',100,'u',[74,0.8,19.2,0.3,2.9,16.3,35,0.4,17,232,0.2,1,14,7,2,0.06,0.05,0.4,0.1,6,0.1,4.7],61,'fresh figs Ficus carica cut'],
  ['strawberry','Strawberry (Mahabaleshwar)','स्ट्रॉबेरी','Orchard','1 cup (150 g)',150,'u',[32,0.7,7.7,0.3,2.0,4.9,16,0.4,13,153,0.1,1,24,1,58.8,0.02,0.02,0.4,0.0,24,0.3,2.2],40,'strawberries fruit'],
  ['safarchand','Apple','सफरचंद','Orchard','1 medium (180 g)',180,'u',[52,0.3,13.8,0.2,2.4,10.4,6,0.1,5,107,0.0,1,11,3,4.6,0.02,0.03,0.1,0.0,3,0.2,2.2],36,'red apple fruit'],
  ['tarbuj','Watermelon','टरबूज','Melons','1 cup (150 g)',150,'u',[30,0.6,7.6,0.2,0.4,6.2,7,0.2,10,112,0.1,1,11,28,8.1,0.03,0.02,0.2,0.0,3,0.1,0.1],72,'watermelon slices'],
  ['kharbuj','Muskmelon','खरबूज','Melons','1 cup (150 g)',150,'u',[34,0.8,8.2,0.2,0.9,7.9,9,0.2,12,267,0.2,16,15,169,36.7,0.04,0.02,0.7,0.1,21,0.1,2.5],65,'cantaloupe muskmelon cut'],
  ['kharik','Dry dates (Kharik)','खारीक','Dried fruits','2 pieces (20 g)',20,'u',[317,2.5,75.0,0.4,8.0,63.0,64,1.0,54,656,0.3,2,62,0,0,0.05,0.07,1.3,0.2,19,0.1,2.7],55,'dried dates chuhara'],
  ['khajur','Dates (soft)','खजूर','Dried fruits','3 dates (25 g)',25,'u',[282,2.5,75.0,0.4,8.0,63.4,39,1.0,43,656,0.3,2,62,0,0.4,0.05,0.07,1.3,0.2,19,0.1,2.7],42,'Medjool dates fruit'],
  ['manuka','Raisins (Nashik)','मनुका','Dried fruits','1 tbsp (15 g)',15,'u',[299,3.1,79.2,0.5,3.7,59.2,50,1.9,32,749,0.2,11,101,0,2.3,0.11,0.13,0.8,0.2,5,0.1,3.5],64,'raisins dried grapes'],
  ['anjeer-sukha','Dried fig','सुके अंजीर','Dried fruits','2 figs (40 g)',40,'u',[249,3.3,63.9,0.9,9.8,47.9,162,2.0,68,680,0.6,10,67,0,1.2,0.09,0.08,0.6,0.1,9,0.4,15.6],61,'dried figs'],
];

export const seedsNuts = [
  ['shengdane','Peanuts (Groundnut)','शेंगदाणे','Nuts','1 handful (30 g)',30,'u',[567,25.8,16.1,49.2,8.5,4.7,92,4.6,168,705,3.3,18,376,0,0,0.64,0.14,12.1,0.3,240,8.3,0],14,'raw peanuts Arachis hypogaea kernels'],
  ['badam','Almonds','बदाम','Nuts','10 almonds (12 g)',12,'u',[579,21.2,21.6,49.9,12.5,4.4,269,3.7,270,733,3.1,1,481,0,0,0.21,1.14,3.6,0.1,44,25.6,0],15,'almonds nuts'],
  ['kaju','Cashew nuts','काजू','Nuts','10 cashews (15 g)',15,'u',[553,18.2,30.2,43.9,3.3,5.9,37,6.7,292,660,5.8,12,593,0,0.5,0.42,0.06,1.1,0.4,25,0.9,34.1],22,'cashew nuts kernels'],
  ['akrod','Walnuts','अक्रोड','Nuts','4 halves (15 g)',15,'u',[654,15.2,13.7,65.2,6.7,2.6,98,2.9,158,441,3.1,2,346,1,1.3,0.34,0.15,1.1,0.5,98,0.7,2.7],15,'walnut kernels'],
  ['pista','Pistachios','पिस्ता','Nuts','20 kernels (15 g)',15,'u',[560,20.2,27.2,45.3,10.6,7.7,105,3.9,121,1025,2.2,1,490,26,5.6,0.87,0.16,1.3,1.7,51,2.9,0],15,'pistachio nuts'],
  ['khobra','Dry coconut (Copra)','सुके खोबरे','Nuts','2 tbsp grated (15 g)',15,'u',[660,6.9,23.7,64.5,16.3,7.4,26,3.3,90,543,2.0,37,206,0,1.5,0.06,0.10,0.6,0.3,9,0.4,0.3],null,'dried coconut copra'],
  ['naral-ole','Fresh coconut','ओले खोबरे','Nuts','2 tbsp grated (20 g)',20,'u',[354,3.3,15.2,33.5,9.0,6.2,14,2.4,32,356,1.1,20,113,0,3.3,0.07,0.02,0.5,0.1,26,0.2,0.2],45,'grated fresh coconut'],
  ['til','Sesame seeds','तीळ','Seeds','1 tbsp (9 g)',9,'u',[573,17.7,23.5,49.7,11.8,0.3,975,14.6,351,468,7.8,11,629,0,0,0.79,0.25,4.5,0.8,97,0.3,0],35,'white sesame seeds'],
  ['javas','Flaxseeds','जवस','Seeds','1 tbsp (10 g)',10,'',[534,18.3,28.9,42.2,27.3,1.6,255,5.7,392,813,4.3,30,642,0,0.6,1.64,0.16,3.1,0.5,87,0.3,4.3],35,'flax seeds linseed'],
  ['kardai','Safflower seeds','करडई','Seeds','1 tbsp (10 g)',10,'',[517,16.2,34.3,38.5,10.9,0.5,78,4.9,353,687,5.1,3,644,3,0,1.16,0.42,2.3,1.2,160,3.4,0],null,'safflower seeds Carthamus tinctorius'],
  ['karale','Niger seeds','कारळे','Seeds','1 tbsp (10 g)',10,'',[515,23.9,17.0,39.0,10.9,0.5,300,17.0,320,600,4.0,15,224,0,0,0.6,0.2,8.0,0.5,50,2.0,0],null,'Guizotia abyssinica niger seeds'],
  ['sunflower','Sunflower seeds','सूर्यफूल बिया','Seeds','1 tbsp (10 g)',10,'',[584,20.8,20.0,51.5,8.6,2.6,78,5.3,325,645,5.0,9,660,3,1.4,1.48,0.36,8.3,1.3,227,35.2,0],35,'sunflower seeds kernels'],
  ['bhopla-bi','Pumpkin seeds','भोपळ्याच्या बिया','Seeds','1 tbsp (10 g)',10,'',[559,30.2,10.7,49.1,6.0,1.4,46,8.8,592,809,7.8,7,1233,1,1.9,0.27,0.15,5.0,0.1,58,2.2,7.3],25,'pumpkin seeds pepitas'],
  ['halim','Garden cress seeds','हळीव','Seeds','1 tsp (5 g)',5,'',[454,25.3,33.0,24.5,7.6,0.5,377,100,430,1236,5.6,19,723,0,0,0.59,0.61,14.3,0.5,50,1.0,0],null,'Lepidium sativum seeds garden cress'],
  ['chia','Chia seeds','चिया','Seeds','1 tbsp (10 g)',10,'',[486,16.5,42.1,30.7,34.4,0,631,7.7,335,407,4.6,16,860,3,1.6,0.62,0.17,8.8,0.0,49,0.5,0],1,'chia seeds Salvia hispanica'],
];

export const grains = [
  // Cereals & millets
  ['jowar','Sorghum (Jowar)','ज्वारी','Cereals & millets','1 bhakri flour (50 g)',50,'',[349,10.4,72.6,1.9,9.7,1.2,25,3.9,133,363,1.9,7,222,0,0,0.37,0.13,3.7,0.3,20,0.5,0],62,'sorghum grains jowar'],
  ['bajra','Pearl millet (Bajri)','बाजरी','Cereals & millets','1 bhakri flour (50 g)',50,'',[361,11.6,67.5,5.0,11.5,1.5,42,8.0,137,307,3.1,10,296,13,0,0.33,0.25,2.3,0.4,45,0.2,0],60,'pearl millet grains bajra'],
  ['nachni','Finger millet (Ragi/Nachni)','नाचणी','Cereals & millets','1 bhakri flour (50 g)',50,'',[328,7.3,72.0,1.3,11.2,0.6,344,3.9,137,408,2.3,11,283,1,0,0.42,0.19,1.1,0.1,18,0.2,0],65,'finger millet ragi grains'],
  ['gahu','Whole wheat flour (Atta)','गव्हाचे पीठ','Cereals & millets','2 poli flour (60 g)',60,'',[340,12.1,71.2,1.7,11.2,0.4,30,4.0,120,363,2.6,2,346,0,0,0.42,0.16,5.0,0.4,38,0.7,1.9],62,'whole wheat flour atta'],
  ['maida','Refined flour (Maida)','मैदा','Cereals & millets','1/2 cup (60 g)',60,'',[364,10.3,76.3,1.0,2.7,0.3,15,1.2,22,107,0.7,2,108,0,0,0.12,0.04,1.3,0.0,26,0.1,0.3],71,'all purpose flour white'],
  ['tandul','Rice (Indrayani/Ambemohar, raw)','तांदूळ','Cereals & millets','1 cup raw (75 g)',75,'',[356,6.8,78.2,0.5,1.0,0.1,10,0.7,25,115,1.1,5,115,0,0,0.07,0.05,1.6,0.2,8,0.1,0],73,'Indian white rice grains'],
  ['pohe','Flattened rice (Pohe)','पोहे','Cereals & millets','1 plate raw (50 g)',50,'',[346,6.6,77.3,1.2,2.0,0.1,20,4.5,30,150,1.0,5,238,0,0,0.21,0.05,4.0,0.1,10,0.1,0],70,'poha flattened rice'],
  ['rava','Semolina (Rava/Sooji)','रवा','Cereals & millets','1/2 cup (50 g)',50,'',[360,12.7,72.8,1.1,3.9,0,17,1.2,47,186,1.1,1,136,0,0,0.28,0.08,3.3,0.1,72,0.3,0],66,'semolina sooji'],
  ['sabudana','Sago pearls','साबुदाणा','Cereals & millets','1 cup soaked raw (70 g)',70,'u',[351,0.2,87.1,0.2,0.9,0,10,1.3,1,11,0.1,1,7,0,0,0.0,0.0,0.0,0.0,0,0.0,0],67,'sago pearls tapioca sabudana'],
  ['varai','Barnyard millet (Bhagar)','वरई','Cereals & millets','1 cup raw (60 g)',60,'u',[307,6.2,65.5,2.2,10.0,0.5,20,5.0,82,300,3.0,5,280,0,0,0.33,0.10,4.2,0.1,20,0.3,0],42,'barnyard millet grains Echinochloa'],
  ['rajgira','Amaranth seeds (Rajgira)','राजगिरा','Cereals & millets','2 tbsp (30 g)',30,'u',[371,13.6,65.3,7.0,6.7,1.7,159,7.6,248,508,2.9,4,557,0,4.2,0.12,0.2,0.9,0.6,82,1.2,0],97,'amaranth grain seeds rajgira'],
  // Pulses
  ['tur-dal','Pigeon pea (Tur dal)','तूर डाळ','Pulses','1 vati cooked dal (30 g raw)',30,'',[343,21.7,62.8,1.5,15.0,2.9,130,5.2,183,1392,2.8,17,367,1,0,0.64,0.19,2.9,0.3,456,0.4,0],29,'toor dal split pigeon peas'],
  ['moong-dal','Green gram (Moong)','मूग','Pulses','1 vati cooked (30 g raw)',30,'',[347,23.9,62.6,1.2,16.3,6.6,132,6.7,189,1246,2.7,15,367,6,4.8,0.62,0.23,2.3,0.4,625,0.5,9],31,'mung beans green gram'],
  ['matki','Moth beans (Matki)','मटकी','Pulses','1 vati usal (40 g raw)',40,'',[343,22.9,61.5,1.6,10.8,2.0,150,10.9,381,1191,1.9,30,489,2,4,0.56,0.09,2.8,0.4,649,0.3,0],null,'moth beans Vigna aconitifolia'],
  ['chana-dal','Bengal gram (Chana dal)','हरभरा डाळ','Pulses','1 vati (30 g raw)',30,'',[364,20.5,60.7,6.0,17.4,10.7,105,6.2,115,875,3.4,24,366,3,4,0.48,0.21,1.5,0.5,557,0.8,9],11,'chana dal split chickpea'],
  ['besan','Gram flour (Besan)','बेसन','Pulses','1/4 cup (30 g)',30,'',[387,22.4,57.8,6.7,10.8,10.9,45,4.9,166,846,2.8,64,318,2,0,0.49,0.11,1.8,0.5,437,0.8,9],35,'besan gram flour'],
  ['kabuli-chana','Chickpeas (Kabuli)','काबुली चणे','Pulses','1 vati (40 g raw)',40,'',[364,19.3,60.7,6.0,17.4,10.7,105,6.2,115,875,3.4,24,366,3,4,0.48,0.21,1.5,0.5,557,0.8,9],28,'chickpeas garbanzo beans dry'],
  ['kulith','Horse gram (Kulith)','कुळीथ','Pulses','1 vati (30 g raw)',30,'',[321,22.0,57.2,0.5,7.9,1.0,287,6.8,140,762,2.8,12,311,7,1,0.42,0.2,1.5,0.4,180,0.4,0],null,'horse gram Macrotyloma uniflorum seeds'],
  ['chawli','Cowpea (Chawli)','चवळी','Pulses','1 vati usal (40 g raw)',40,'',[336,23.5,60.0,1.3,10.6,6.9,110,8.3,184,1112,3.4,16,424,2,1.5,0.85,0.23,2.1,0.4,633,0.4,5],42,'black eyed peas cowpea'],
  ['masoor','Red lentil (Masoor)','मसूर','Pulses','1 vati (30 g raw)',30,'',[352,24.6,63.4,1.1,10.7,2.0,35,6.5,47,677,3.3,6,281,2,4.5,0.87,0.21,2.6,0.5,479,0.5,5],26,'masoor red lentils'],
  ['udid-dal','Black gram (Udid dal)','उडीद डाळ','Pulses','1/4 cup (30 g)',30,'',[341,25.2,59.0,1.6,18.3,0,138,7.6,267,983,3.4,38,379,2,0,0.27,0.25,1.4,0.3,216,0.2,0],43,'urad dal black gram split'],
  ['vatana','Dried white peas (Vatana)','वाटाणा','Pulses','1 vati ragda (40 g raw)',40,'',[341,24.6,60.4,1.2,25.5,8.0,55,4.4,115,981,3.0,15,366,7,1.8,0.73,0.22,2.9,0.2,274,0.1,15],32,'dried white peas'],
  ['rajma','Kidney beans (Rajma)','राजमा','Pulses','1 vati (40 g raw)',40,'',[333,23.6,60.0,0.8,24.9,2.2,143,8.2,140,1406,2.8,24,407,0,4.5,0.53,0.22,2.1,0.4,394,0.2,19],29,'red kidney beans rajma'],
  ['soybean','Soybean','सोयाबीन','Pulses','1/4 cup (40 g)',40,'',[446,36.5,30.2,19.9,9.3,7.3,277,15.7,280,1797,4.9,2,704,1,6,0.87,0.87,1.6,0.4,375,0.9,47],16,'soybeans dry seeds'],
];

export const dairyStaples = [
  ['dudh','Milk (cow, full fat)','गाईचे दूध','Dairy','1 glass (200 ml)',206,'ud',[61,3.2,4.8,3.3,0,5.1,113,0.0,10,132,0.4,43,84,46,0,0.04,0.17,0.1,0.0,5,0.1,0.3],31,'glass of milk'],
  ['mhashiche-dudh','Milk (buffalo)','म्हशीचे दूध','Dairy','1 glass (200 ml)',206,'ud',[97,3.8,5.2,6.9,0,5.2,169,0.1,31,178,0.2,52,117,53,2.3,0.05,0.14,0.1,0.0,6,0.2,0.3],31,'buffalo milk'],
  ['dahi','Curd (Dahi)','दही','Dairy','1 vati (100 g)',100,'ud',[61,3.5,4.7,3.3,0,4.7,121,0.1,12,155,0.6,46,95,27,0.5,0.03,0.14,0.1,0.0,7,0.1,0.2],36,'Indian curd dahi bowl'],
  ['taak','Buttermilk (Taak)','ताक','Dairy','1 glass (200 ml)',200,'ud',[19,1.2,2.0,0.6,0,2.0,60,0.1,6,80,0.2,120,45,5,0.5,0.02,0.07,0.0,0.0,3,0.0,0],null,'chaas buttermilk glass'],
  ['paneer','Paneer','पनीर','Dairy','1/2 cup cubes (50 g)',50,'ud',[265,18.3,3.6,20.8,0,2.6,208,0.2,21,138,2.6,22,138,150,0,0.03,0.17,0.1,0.1,11,0.5,1],27,'paneer cubes'],
  ['chakka','Hung curd (Chakka)','चक्का','Dairy','2 tbsp (30 g)',30,'ud',[97,9.0,4.0,5.0,0,4.0,110,0.1,11,141,0.5,36,135,30,0,0.02,0.23,0.2,0.1,7,0.1,0],null,'hung curd strained yogurt'],
  ['loni','Butter (white, Loni)','लोणी','Fats & oils','1 tsp (5 g)',5,'ud',[717,0.9,0.1,81.1,0,0.1,24,0.0,2,24,0.1,11,24,684,0,0.01,0.03,0.0,0.0,3,2.3,7],null,'white butter makhan'],
  ['tup','Ghee (Tup)','तूप','Fats & oils','1 tsp (5 g)',5,'ud',[900,0,0,99.5,0,0,4,0.0,0,5,0.0,2,3,840,0,0,0.01,0.0,0.0,0,2.8,8.6],null,'ghee clarified butter jar'],
  ['shengdana-tel','Groundnut oil','शेंगदाणा तेल','Fats & oils','1 tbsp (14 g)',14,'u',[884,0,0,100,0,0,0,0.0,0,0,0.0,0,0,0,0,0,0,0,0,0,15.7,0.7],null,'peanut oil bottle'],
  ['gul','Jaggery (Gul)','गूळ','Sweeteners','1 piece (15 g)',15,'u',[383,0.4,95.0,0.1,0,85.0,80,2.6,70,1050,0.2,30,40,0,0,0.02,0.06,0.5,0.0,1,0.0,0],84,'jaggery gur blocks'],
  ['sakhar','Sugar','साखर','Sweeteners','1 tsp (5 g)',5,'u',[387,0,100,0,0,99.8,1,0.0,0,2,0.0,1,0,0,0,0,0.02,0,0,0,0,0],65,'white sugar crystals'],
  ['madh','Honey','मध','Sweeteners','1 tsp (7 g)',7,'u',[304,0.3,82.4,0,0.2,82.1,6,0.4,2,52,0.2,4,4,0,0.5,0,0.04,0.1,0.0,2,0,0],58,'honey jar'],
  ['halad','Turmeric powder','हळद','Spices & masalas','1/2 tsp (1.5 g)',1.5,'u',[312,9.7,67.1,3.3,22.7,3.2,168,55.0,208,2080,4.5,27,299,0,0.7,0.06,0.15,1.4,0.1,20,4.4,13.4],null,'turmeric powder'],
  ['lal-tikhat','Red chilli powder','लाल तिखट','Spices & masalas','1 tsp (3 g)',3,'u',[282,13.5,49.7,14.3,34.8,7.2,330,17.3,149,1950,2.5,1640,300,1483,0.7,0.25,0.94,11.6,2.1,28,38.1,105.7],null,'red chili powder'],
  ['goda-masala','Goda masala','गोडा मसाला','Spices & masalas','1 tsp (3 g)',3,'',[420,12.0,48.0,22.0,25.0,2.0,600,20.0,300,1400,3.5,50,350,30,2,0.3,0.3,3.0,0.4,30,3.0,40],null,'goda masala Maharashtrian spice'],
  ['jire','Cumin seeds','जिरे','Spices & masalas','1 tsp (2 g)',2,'u',[375,17.8,44.2,22.3,10.5,2.3,931,66.4,366,1788,4.8,168,499,64,7.7,0.63,0.33,4.6,0.4,10,3.3,5.4],null,'cumin seeds Cuminum cyminum'],
  ['mohari','Mustard seeds','मोहरी','Spices & masalas','1 tsp (3 g)',3,'',[508,26.1,28.1,36.2,12.2,6.8,266,9.2,370,738,6.1,13,828,3,7.1,0.81,0.26,4.7,0.4,162,5.1,5.4],null,'black mustard seeds'],
  ['hing','Asafoetida','हिंग','Spices & masalas','1 pinch (0.5 g)',0.5,'',[297,4.0,68.0,1.1,4.1,0,690,39.4,0,0,0,0,50,0,0,0.58,0.04,0.3,0,0,0,0],null,'asafoetida hing powder'],
  ['kala-masala','Kala masala','काळा मसाला','Spices & masalas','1 tsp (3 g)',3,'',[430,12.0,45.0,24.0,24.0,2.0,550,18.0,280,1300,3.5,40,330,25,2,0.3,0.3,3.0,0.4,30,3.0,35],null,'kala masala spice blend'],
  ['meeth','Salt','मीठ','Spices & masalas','1/2 tsp (3 g)',3,'u',[0,0,0,0,0,0,24,0.3,1,8,0.1,38758,0,0,0,0,0,0,0,0,0,0],null,'salt crystals'],
];

// Meat, fish & eggs — per 100 g raw edible portion (USDA FDC / IFCT 2017, approx.).
// flag n = non-vegetarian (never tagged vegetarian, vegan, Jain or upvas).
export const nonVeg = [
  ['chicken-breast','Chicken breast (skinless)','चिकन ब्रेस्ट','Chicken & mutton','100 g raw',100,'n',[120,22.5,0,2.6,0,0,5,0.4,28,334,0.7,45,213,9,0,0.09,0.09,10.4,0.81,4,0.2,0],null,'raw chicken breast fillet'],
  ['chicken-curry-cut','Chicken curry cut (with skin)','चिकन (करी कट)','Chicken & mutton','100 g raw',100,'n',[184,18.2,0,12.1,0,0,11,0.9,20,214,1.7,84,159,25,0,0.07,0.17,5.4,0.3,7,0.3,2],null,'raw chicken pieces curry cut'],
  ['mutton','Mutton (goat meat)','मटण','Chicken & mutton','100 g raw',100,'n',[118,20.6,0,3.9,0,0,13,2.8,23,385,4.0,82,180,0,0,0.11,0.49,3.8,0.4,5,0.2,0],null,'raw goat meat mutton'],
  ['bangda','Indian mackerel (Bangda)','बांगडा','Fish & seafood','1 medium fish, edible (100 g)',100,'n',[121,19.0,0,5.0,0,0,56,1.2,40,360,0.7,90,250,20,0,0.1,0.3,6.5,0.4,5,1.0,0],null,'Rastrelliger kanagurta fish'],
  ['paplet','Pomfret (Paplet)','पापलेट','Fish & seafood','1 medium fish, edible (120 g)',120,'n',[98,19.0,0,2.5,0,0,30,0.6,30,300,0.5,80,220,30,0,0.1,0.1,4.0,0.3,5,0.7,0],null,'silver pomfret fish'],
  ['surmai','Kingfish (Surmai)','सुरमई','Fish & seafood','1 slice (100 g)',100,'n',[105,20.3,0,2.0,0,0,32,1.8,32,435,0.5,158,248,218,1.6,0.1,0.48,8.4,0.44,9,1.0,0],null,'king mackerel fish steaks'],
  ['kolambi','Prawns (Kolambi)','कोळंबी','Fish & seafood','100 g raw, peeled',100,'n',[85,20.1,0,0.5,0,0,64,0.2,22,113,1.1,148,214,0,0,0.02,0.02,2.7,0.16,19,1.3,0],null,'raw prawns peeled'],
  ['whole-egg','Whole egg','अंडे','Eggs','1 egg (50 g)',50,'n',[143,12.6,0.7,9.5,0,0.4,56,1.8,12,138,1.3,142,198,160,0,0.04,0.46,0.1,0.17,47,1.1,0.3],null,'chicken eggs'],
  ['egg-white','Egg white','अंड्याचा पांढरा भाग','Eggs','2 egg whites (66 g)',66,'n',[52,10.9,0.7,0.2,0,0.7,7,0.1,11,163,0.0,166,15,0,0,0.0,0.44,0.1,0.0,4,0,0],null,'egg white albumen'],
];
