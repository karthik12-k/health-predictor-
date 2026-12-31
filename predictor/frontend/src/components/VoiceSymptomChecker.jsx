import React, { useState, useEffect, useRef } from 'react'
import { API_BASE_URL } from '../config'

const SYMPTOM_DB = {
    fever: {
        id: 'D01',
        name: 'Viral Fever / High Temperature',
        triage: 'Moderate',
        precautions: ['Take full bed rest', 'Drink plenty of fluids / ORS', 'Monitor temperature every 4-6 hours'],
        medicines: [
            { name: 'Paracetamol 650mg', brand: 'Dolo 650 / Crocin', dose: '1 tablet', frequency: 'Every 6-8 hours', duration: '3-5 days', warning: 'Do not exceed 4 tablets/day' },
            { name: 'ORS Sachet', brand: 'Electral / WHO ORS', dose: '1 sachet in water', frequency: 'Every 4 hours', duration: 'Until recovery', warning: 'Prevents dehydration' }
        ],
        remedies: [
            { emoji: '🌿', name: 'Tulsi & Ginger Tea', how: 'Boil 5-6 tulsi leaves and 1 inch crushed ginger in water for 10 min. Drink warm twice daily.' },
            { emoji: '🍋', name: 'Lemon Honey Water', how: 'Mix juice of 1 lemon + 1 tsp honey in warm water. Sip every 4-6 hours.' },
            { emoji: '🧊', name: 'Cool Compress', how: 'Place a cool, damp cloth on the forehead for 10 minutes to bring fever down.' }
        ]
    },
    cold: {
        id: 'D02',
        name: 'Common Cold / Flu',
        triage: 'Low',
        precautions: ['Drink warm fluids', 'Rest well', 'Avoid cold drinks and dust'],
        medicines: [
            { name: 'Paracetamol 500mg', brand: 'Crocin / Dolo 500', dose: '1 tablet', frequency: 'Every 6-8 hours', duration: '3-5 days', warning: 'Take after food' },
            { name: 'Cetirizine 10mg', brand: 'Alerid / Zyrtec', dose: '1 tablet', frequency: 'Once daily (night)', duration: '5 days', warning: 'May cause drowsiness' }
        ],
        remedies: [
            { emoji: '♨️', name: 'Steam Inhalation', how: 'Inhale warm steam from boiled water (optionally with eucalyptus oil) for 10 minutes.' },
            { emoji: '🌿', name: 'Tulsi Kadha', how: 'Boil tulsi, ginger, black pepper, and cinnamon in water. Strain, add honey, drink warm twice daily.' },
            { emoji: '🍯', name: 'Honey + Black Pepper', how: 'Mix 1 tsp honey with a pinch of black pepper and take slowly to relieve congestion.' }
        ]
    },
    cough: {
        id: 'D03',
        name: 'Cough / Upper Respiratory Infection',
        triage: 'Moderate',
        precautions: ['Keep drinking warm water', 'Avoid smoking or dust', 'Use steam inhalation'],
        medicines: [
            { name: 'Dextromethorphan 15mg', brand: 'Benadryl / Honitus', dose: '10 ml syrup', frequency: 'Every 6-8 hours', duration: '5 days', warning: 'Best for dry cough' },
            { name: 'Ambroxol 30mg', brand: 'Ambrodil / Mucosolvan', dose: '1 tablet', frequency: 'Three times daily', duration: '5 days', warning: 'Drink plenty of water' }
        ],
        remedies: [
            { emoji: '🍯', name: 'Honey + Ginger Juice', how: 'Mix 1 tsp ginger juice with 1 tsp honey. Take 2-3 times daily to soothe the throat.' },
            { emoji: '🥛', name: 'Turmeric Milk (Haldi Doodh)', how: 'Add 1/2 tsp turmeric to 1 cup warm milk and drink at bedtime.' },
            { emoji: '🧂', name: 'Warm Salt Water Gargle', how: 'Gargle with 1/2 tsp salt in warm water for 30 seconds, 3-4 times daily.' }
        ]
    },
    skin: {
        id: 'D04',
        name: 'Skin Infection / Allergy / Rash',
        triage: 'Low',
        precautions: ['Keep skin clean and dry', 'Avoid scratching', 'Wear loose cotton clothes'],
        medicines: [
            { name: 'Clotrimazole Cream 1%', brand: 'Candid / Cloderm', dose: 'Thin layer', frequency: 'Twice daily', duration: '2-4 weeks', warning: 'For fungal rashes; keep dry' },
            { name: 'Cetirizine 10mg', brand: 'Alerid / Zyrtec', dose: '1 tablet', frequency: 'Once daily (night)', duration: '5-7 days', warning: 'May cause drowsiness' }
        ],
        remedies: [
            { emoji: '🌿', name: 'Neem Leaves Paste', how: 'Grind fresh neem leaves with water into a paste, apply for 20-30 min, then rinse.' },
            { emoji: '🥥', name: 'Virgin Coconut Oil', how: 'Apply clean coconut oil gently to affected dry or itchy skin 2-3 times daily.' },
            { emoji: '🌵', name: 'Aloe Vera Gel', how: 'Apply pure aloe vera gel to soothe redness, itching, and irritation.' }
        ]
    },
    stomach: {
        id: 'D05',
        name: 'Diarrhea / Stomach Pain / Gastroenteritis',
        triage: 'Moderate',
        precautions: ['Prevent dehydration with ORS', 'Eat light bland foods', 'Wash hands before eating'],
        medicines: [
            { name: 'ORS Sachet', brand: 'Electral / WHO ORS', dose: '1 sachet in 200ml water', frequency: 'After every loose stool', duration: 'Until recovery', warning: 'Most important step' },
            { name: 'Pantoprazole 40mg', brand: 'Pan 40 / Pantocid', dose: '1 tablet', frequency: 'Once daily (empty stomach)', duration: '3-5 days', warning: 'Take 30 min before breakfast' }
        ],
        remedies: [
            { emoji: '🍌', name: 'Banana & Curd (BRAT Diet)', how: 'Eat mashed ripe banana, soft rice, or curd to soothe the stomach and restore gut balance.' },
            { emoji: '🌾', name: 'Homemade ORS', how: 'Mix 1 tsp sugar + 1/4 tsp salt in 1 litre boiled cooled water. Sip frequently.' },
            { emoji: '☕', name: 'Ginger Tea', how: 'Boil crushed ginger in water and drink warm 2-3 times daily for cramps.' }
        ]
    },
    acidity: {
        id: 'D06',
        name: 'Acidity / Gas / Indigestion',
        triage: 'Low',
        precautions: ['Eat smaller meals on time', 'Avoid spicy and oily food', 'Do not lie down right after eating'],
        medicines: [
            { name: 'Pantoprazole 40mg', brand: 'Pan 40 / Pantocid', dose: '1 tablet', frequency: 'Once daily (empty stomach)', duration: '1-2 weeks', warning: 'Take 30 min before breakfast' },
            { name: 'Antacid Suspension', brand: 'Gelusil / Digene', dose: '2 tsp', frequency: 'After meals & bedtime', duration: 'As needed', warning: 'Space 2 hrs from other tablets' }
        ],
        remedies: [
            { emoji: '🥛', name: 'Cold Milk', how: 'Drink 1 glass plain cold milk to help neutralize stomach acid quickly.' },
            { emoji: '🌼', name: 'Fennel Seeds (Saunf)', how: 'Chew 1 tsp fennel seeds after meals to reduce gas and bloating.' },
            { emoji: '🥥', name: 'Coconut Water', how: 'Drink fresh coconut water to cool and balance stomach acidity.' }
        ]
    },
    breathing: {
        id: 'D07',
        name: 'Asthma / Breathing Difficulty',
        triage: 'High',
        precautions: ['Sit upright immediately', 'Seek urgent medical help if severe', 'Avoid smoke and dust'],
        medicines: [
            { name: 'Salbutamol Inhaler', brand: 'Asthalin / Ventolin', dose: '2 puffs', frequency: 'SOS (rescue)', duration: 'As needed', warning: 'Go to ER / call 108 if no relief' },
            { name: 'Montelukast 10mg', brand: 'Montair / Singulair', dose: '1 tablet', frequency: 'Once daily (night)', duration: 'As prescribed', warning: 'Consult doctor for ongoing care' }
        ],
        remedies: [
            { emoji: '🥛', name: 'Warm Turmeric Milk', how: 'Mix 1/2 tsp turmeric in warm milk at bedtime to help calm mild airway inflammation.' },
            { emoji: '🌿', name: 'Ginger & Fenugreek Kadha', how: 'Boil ginger + methi seeds in water, strain, add honey, and drink warm.' },
            { emoji: '♨️', name: 'Warm Steam', how: 'Take gentle steam breaths to help loosen mucus (only for mild discomfort).' }
        ]
    },
    headache: {
        id: 'D08',
        name: 'Headache / Migraine',
        triage: 'Low',
        precautions: ['Rest in a quiet dark room', 'Drink water immediately', 'Limit bright screen time'],
        medicines: [
            { name: 'Paracetamol 500mg', brand: 'Dolo 500 / Crocin', dose: '1-2 tablets', frequency: 'Every 6 hours (if needed)', duration: 'Max 3 days', warning: 'Do not exceed 8 tablets/day' },
            { name: 'Ibuprofen 400mg', brand: 'Brufen 400', dose: '1 tablet', frequency: 'Every 8 hours (after food)', duration: 'Max 3 days', warning: 'Avoid on empty stomach' }
        ],
        remedies: [
            { emoji: '💧', name: 'Immediate Hydration', how: 'Drink 2 glasses of water right away — dehydration is a very common trigger.' },
            { emoji: '🧊', name: 'Cold or Warm Compress', how: 'Apply a cool cloth to your forehead or a warm pack to the back of your neck for 15 min.' },
            { emoji: '🌿', name: 'Peppermint / Sesame Oil', how: 'Gently massage diluted peppermint oil or warm sesame oil on your temples.' }
        ]
    },
    joint: {
        id: 'D09',
        name: 'Joint Pain / Body Ache',
        triage: 'Low',
        precautions: ['Rest the painful joint', 'Avoid heavy lifting', 'Gentle stretching after pain eases'],
        medicines: [
            { name: 'Paracetamol 500mg', brand: 'Crocin / Dolo 500', dose: '1 tablet', frequency: 'Every 8 hours', duration: '3-5 days', warning: 'Take after meals' },
            { name: 'Diclofenac 50mg', brand: 'Voveran 50', dose: '1 tablet', frequency: 'Twice daily (after food)', duration: '3-5 days', warning: 'Avoid in kidney/heart disease' }
        ],
        remedies: [
            { emoji: '☕', name: 'Turmeric & Ginger Tea', how: 'Boil 1 tsp turmeric + 1 inch ginger in water and drink daily for inflammation.' },
            { emoji: '🧴', name: 'Warm Mustard Oil Massage', how: 'Warm mustard oil with 2-3 garlic cloves and massage the sore joint gently.' },
            { emoji: '♨️', name: 'Warm Salt Compress', how: 'Apply a warm cloth or Epsom salt soak for 15-20 minutes to ease stiffness.' }
        ]
    },
    diabetes: {
        id: 'D10',
        name: 'Diabetes / High Blood Sugar',
        triage: 'Moderate',
        precautions: ['Check blood glucose regularly', 'Reduce refined sugar', 'Walk 30 min daily'],
        medicines: [
            { name: 'Metformin 500mg', brand: 'Glycomet 500', dose: '1 tablet', frequency: 'Twice daily (with meals)', duration: 'As prescribed', warning: 'Do not start without doctor advice' },
            { name: 'Vitamin B12 500mcg', brand: 'Neurobion / Rejunuron', dose: '1 tablet', frequency: 'Once daily', duration: '3 months', warning: 'Supports nerves alongside Metformin' }
        ],
        remedies: [
            { emoji: '🌿', name: 'Bitter Gourd Juice (Karela)', how: 'Drink 30 ml fresh karela juice in the morning on an empty stomach.' },
            { emoji: '🌾', name: 'Soaked Fenugreek (Methi)', how: 'Soak 1 tsp methi seeds overnight; eat seeds and drink the water each morning.' },
            { emoji: '☕', name: 'Cinnamon Water', how: 'Add 1/2 tsp cinnamon powder to warm water once daily.' }
        ]
    },
    hypertension: {
        id: 'D11',
        name: 'High Blood Pressure (Hypertension)',
        triage: 'High',
        precautions: ['Reduce salt intake', 'Rest calmly and monitor BP', 'Visit doctor promptly if very high'],
        medicines: [
            { name: 'Amlodipine 5mg', brand: 'Amlokind-5 / Norvasc', dose: '1 tablet', frequency: 'Once daily (morning)', duration: 'As prescribed', warning: 'Never stop BP medicine abruptly' },
            { name: 'Losartan 50mg', brand: 'Losar 50 / Cozaar', dose: '1 tablet', frequency: 'Once daily', duration: 'As prescribed', warning: 'Only under doctor supervision' }
        ],
        remedies: [
            { emoji: '🧄', name: 'Raw Garlic', how: 'Eat 1-2 crushed garlic cloves daily with water to support healthy blood pressure.' },
            { emoji: '🍌', name: 'Banana (Potassium)', how: 'Include 1-2 bananas daily to help balance sodium levels.' },
            { emoji: '🌺', name: 'Hibiscus Tea', how: 'Steep dried hibiscus petals in warm water and drink once daily.' }
        ]
    },
    nausea: {
        id: 'D12',
        name: 'Nausea / Vomiting',
        triage: 'Moderate',
        precautions: ['Sip fluids slowly', 'Avoid oily or strong-smelling foods', 'Seek care if unable to keep liquids down'],
        medicines: [
            { name: 'ORS Sachet', brand: 'Electral / WHO ORS', dose: 'Small sips', frequency: 'Every 10-15 min', duration: 'Until recovery', warning: 'Prevents dehydration' },
            { name: 'Vitamin B6 (Pyridoxine)', brand: 'Pyridoxine 25mg', dose: '1 tablet', frequency: 'As prescribed', duration: 'Short-term', warning: 'Consult doctor before anti-nausea tablets' }
        ],
        remedies: [
            { emoji: '🫚', name: 'Fresh Ginger', how: 'Chew a tiny slice of fresh ginger or sip warm ginger tea slowly.' },
            { emoji: '🍋', name: 'Lemon Water', how: 'Sniff fresh lemon peel or sip lightly salted lemon water.' },
            { emoji: '🍪', name: 'Dry Crackers / Toast', how: 'Eat 2-3 plain dry biscuits slowly to settle the stomach.' }
        ]
    },
    uti: {
        id: 'D13',
        name: 'Urinary Tract Infection (UTI)',
        triage: 'Moderate',
        precautions: ['Drink 8-10 glasses of water daily', 'Do not hold urine', 'Consult doctor for antibiotics'],
        medicines: [
            { name: 'Nitrofurantoin 100mg', brand: 'Macrobid / Nitrofur', dose: '1 tablet', frequency: 'Twice daily (with food)', duration: '5-7 days', warning: 'Prescription required' },
            { name: 'ORS / Hydration', brand: 'Electral', dose: 'Plenty of fluids', frequency: 'Throughout the day', duration: 'Until recovery', warning: 'Helps flush urinary tract' }
        ],
        remedies: [
            { emoji: '💧', name: 'Increased Water Intake', how: 'Drink at least 8-10 glasses of clean water daily to flush bacteria out.' },
            { emoji: '🌿', name: 'Coriander Seed Water', how: 'Soak 1 tsp coriander seeds overnight and drink the strained water in the morning.' },
            { emoji: '🍒', name: 'Unsweetened Cranberry Juice', how: 'Drink 1 glass daily to help soothe urinary discomfort.' }
        ]
    },
    constipation: {
        id: 'D14',
        name: 'Constipation',
        triage: 'Low',
        precautions: ['Increase fiber and water', 'Walk daily', 'Do not strain'],
        medicines: [
            { name: 'Isabgol (Psyllium Husk)', brand: 'Sat-Isabgol / Fybogel', dose: '2 tsp in warm water', frequency: 'Once daily (night)', duration: 'As needed', warning: 'Drink an extra glass of water after' },
            { name: 'Bisacodyl 5mg', brand: 'Dulcolax', dose: '1 tablet', frequency: 'Once at bedtime', duration: 'Occasional use', warning: 'Do not use daily long-term' }
        ],
        remedies: [
            { emoji: '💧', name: 'Warm Morning Water', how: 'Drink 1-2 glasses of warm water on an empty stomach after waking up.' },
            { emoji: '🥣', name: 'Papaya & High-Fiber Foods', how: 'Eat ripe papaya, oats, ragi, and leafy greens daily.' },
            { emoji: '🥛', name: 'Triphala Churna', how: 'Mix 1 tsp Triphala powder in warm water before bedtime.' }
        ]
    },
    anemia: {
        id: 'D15',
        name: 'Anemia / Low Hemoglobin / Weakness',
        triage: 'Moderate',
        precautions: ['Eat iron-rich foods daily', 'Get a hemoglobin blood test', 'Consult ASHA/doctor if dizzy'],
        medicines: [
            { name: 'Ferrous Sulphate 200mg', brand: 'Dexorange / Orofer S', dose: '1 tablet', frequency: 'Twice daily', duration: '3-6 months', warning: 'Take with Vitamin C for absorption' },
            { name: 'Folic Acid 5mg', brand: 'Folvite 5mg', dose: '1 tablet', frequency: 'Once daily', duration: '3 months', warning: 'Supports RBC production' }
        ],
        remedies: [
            { emoji: '🌿', name: 'Spinach + Lemon Juice', how: 'Eat cooked spinach (palak) with fresh lemon juice squeezed on top.' },
            { emoji: '🟫', name: 'Jaggery & Sesame Seeds', how: 'Eat 1 tsp sesame seeds with a small piece of jaggery (gur) daily.' },
            { emoji: '🍎', name: 'Pomegranate & Amla', how: 'Drink fresh pomegranate juice or eat 1 amla daily to raise iron absorption.' }
        ]
    },
    general: {
        id: 'D00',
        name: 'General Symptom Support',
        triage: 'Low',
        precautions: ['Get adequate rest and sleep', 'Drink clean warm water / ORS', 'Consult a doctor if symptoms last over 2 days or worsen'],
        medicines: [
            { name: 'ORS Sachet', brand: 'Electral / WHO ORS', dose: '1 sachet in water', frequency: 'Twice daily (if weak)', duration: 'As needed', warning: 'Safe hydration support' },
            { name: 'Paracetamol 500mg', brand: 'Crocin / Dolo 500', dose: '1 tablet', frequency: 'Only if mild fever/pain', duration: 'Max 2-3 days', warning: 'Consult doctor before taking other medicines' }
        ],
        remedies: [
            { emoji: '🌿', name: 'Tulsi & Ginger Warm Tea', how: 'Boil tulsi leaves with a small piece of ginger in water and sip warm.' },
            { emoji: '🥛', name: 'Turmeric Warm Milk', how: 'Add 1/2 tsp turmeric to warm milk before sleep for general recovery.' },
            { emoji: '💧', name: 'Hydration & Light Meals', how: 'Drink plenty of clean water, coconut water, or soft rice kanji while resting.' }
        ]
    }
}

// Comprehensive multilingual keyword matcher covering English + Hindi, Telugu, Marathi, Bengali, Tamil, Kannada, Odia, Gujarati, Punjabi, Malayalam + Romanized words
const MULTILINGUAL_RULES = [
    { key: 'fever', pattern: /(fever|temperature|viral|jwaram|jvaram|jwara|bukhar|bukhari|taap|taav|kaichal|garm|pani|बुखार|ज्वर|ताप|तापा|জ্বর|காய்ச்சல்|சுரம்|ಜ್ವರ|ಜ್ವರಂ|ଜ୍ୱର|ଜର|તાવ|ਬੁਖਾਰ|ਬੁਖ਼ਾਰ|ਤਾਪ|പനി)/i },
    { key: 'cold', pattern: /(cold|flu|runn?ing nose|runny nose|sneez|sore throat|jukam|zukam|sardi|jalubu|thanda|shardi|negadi|sali|सर्दी|जुकाम|जुखाम|ज़ुकाम|छींक|పడ్సె|पडसे|జలుబు|తుమ్ములు|সর্দি|ঠান্ডা|হাঁচি|சளி|தும்மல்|ಶೀತ|ನೆಗಡಿ|ଥଣ୍ଡା|ସର୍ଦ୍ଦି|ଛିଙ୍କ|શરદી|છીંક|ਜ਼ੁਕਾਮ|ਜੁਕਾਮ|ਸਰਦੀ|ਛਿੱਕ|ജലദോഷം)/i },
    { key: 'cough', pattern: /(cough|phlegm|throat|khansi|khasi|daggu|dagg|khokla|kashi|irumal|kemmu|udharas|khang|खांसी|खाँसी|ख़ांसी|कफ|बलगम|खोकला|దగ్గు|కఫం|గొంతు|কাশি|কফ|இருமல்|தொண்டை|ಕೆಮ್ಮು|ಗಂಟಲು|କାଶ|କଫ|ଗଳା|ખાંસી|ઉધરસ|ਖੰਘ|ਬਲਗਮ|ചുമ)/i },
    { key: 'headache', pattern: /(headache|head pain|head ache|migraine|sir dard|sirdard|tala noppi|talanoppi|dokedukhi|matha byatha|thalaivali|talenovu|mundabindha|mathano|सिरदर्द|सिर दर्द|सर दर्द|सरदर्द|माइग्रेन|डोकं|डोकेदुखी|తలనొప్పి|తల నొప్పి|తల|মাথাব্যথা|মাথা ব্যথা|মাথা|தலைவலி|தலை வலி|தலை|ತಲೆನೋವು|ತಲೆ ನೋವು|ತಲೆ|ମୁଣ୍ଡବିନ୍ଧା|ମୁଣ୍ଡ ବିନ୍ଧା|ମୁଣ୍ଡ|માથાનો દુખાવો|માથું|ਸਿਰ ਦਰਦ|ਸਿਰਦਰਦ|ਸਿਰ|തലവേദന|തല)/i },
    { key: 'stomach', pattern: /(stomach|diarrhea|diarrhoea|loose motion|loose stool|belly|cramp|dast|pet dard|kadupu|virechanalu|julab|pot dukhi|bhedi|jhada|zada|पेट दर्द|पेट|दस्त|पेचिश|लूज मोशन|पोटदुखी|पोट दुखणे|पोट|जुलाब|కడుపు నొప్పి|కడుపు|విరేచనాలు|পেটব্যথা|পেট ব্যথা|পেট|ডায়রিয়া|পায়খানা|வயிற்று வலி|வயிறு வலி|வயிறு|வயிற்றுப்போக்கு|ಹೊಟ್ಟೆ ನೋವು|ಹೊಟ್ಟೆನೋವು|ಹೊಟ್ಟೆ|ಭೇದಿ|ପେଟ ବ୍ୟଥା|ପେଟବିନ୍ଧା|ପେଟ|ଝାଡ଼ା|પેટમાં દુખાવો|પેટ|ઝાડા|ਪੇਟ ਦਰਦ|ਪੇਟ|ਦਸਤ|വയറുവേദന|വയറ്|വയറിളക്കം)/i },
    { key: 'acidity', pattern: /(acid|acidity|gas|gastric|heartburn|gerd|indigestion|गैस|एसिडिटी|अम्लता|खट्टी डकार|गॅस|ऍसिडिटी|जळजळ|గ్యాస్|ఎసిడిటీ|కడుపు మంట|গ্যাস|অ্যাসিডিটি|অম্বল|வாயு|அமிலத்தன்மை|நெஞ்செரிச்சல்|ಗ್ಯಾಸ್|ಅಸಿಡಿಟಿ|ಎದೆಯುರಿ|ଗ୍ୟାସ୍|ଅମ୍ଳ|ଏସିଡିଟି|ગેસ|એસિડિટી|બળતરા|ਗੈਸ|ਐਸਿਡਿਟੀ)/i },
    { key: 'nausea', pattern: /(nausea|vomit|vomiting|morning sick|ulti|उल्टी|मतली|जी मिचलाना|उलटी|मळमळ|వాంతి|వాంతులు|వికారం|বমি|வாந்தி|குமட்டல்|ವಾಂತಿ|ವಾಕರಿಕೆ|ବାନ୍ତି|ઉલટી|ઉબકા|ਉਲਟੀ|ਜੀ ਕੱਚਾ)/i },
    { key: 'breathing', pattern: /(breath|asthma|wheez|pant|gasp|urpasa|saans|swas|shwas|dama|aayasam|ubbasam|dhap|moochu|saah|सांस|साँस|श्वास|दम|दमा|धाप|अस्थमा|శ్వాస|ఆయాసం|ఉబ్బసం|ఊపిరి|শ্বাস|শ্বাসকষ্ট|হাঁপানি|மூச்சு|மூச்சுத்திணறல்|ஆஸ்துமா|ಉಸಿರಾಟ|ಅಸ್ತಮಾ|ಉಬ್ಬಸ|ଶ୍ୱାସ|ଶ୍ୱାସକଷ୍ଟ|ଆଜମା|શ્વાસ|દમ|અસ્થમા|ਸਾਹ|ਦਮਾ|ശ്വാസം|ആസ്ത്മ)/i },
    { key: 'skin', pattern: /(skin|rash|itch|allergy|allergic|fungal|ringworm|eczema|khujli|khaj|daag|chalu|durada|chulkani|arippu|turike|kundia|khanjval|kharish|त्वचा|खाज|खुजली|एलर्जी|दाने|दाद|पुरळ|ऍलर्जी|చర్మం|దురద|దద్దుర్లు|అలర్జీ|ఎలర్జీ|ত্বক|চুলকানি|অ্যালার্জি|দাদ|தோல்|அரிப்பு|ஒவ்வாமை|ಚರ್ಮ|ತುರಿಕೆ|ಅಲರ್ಜಿ|ଚର୍ମ|କୁଣ୍ଡିଆ|ଆଲର୍ଜି|ચામડી|ખંજવાળ|એલર્જી|ਚਮੜੀ|ਖਾਰਸ਼|ਐਲਰਜੀ|ത്വക്ക്|ചൊറിച്ചിൽ)/i },
    { key: 'joint', pattern: /(joint|knee|arthritis|body pain|body ache|back pain|leg pain|muscle pain|jodon|keella|జోడు|जोड़ों|घुटने|कमर दर्द|बदन दर्द|शरीर दर्द|सांधेदुखी|गुडघेदुखी|अंगदुखी|కీళ్ల నొప్పి|మోకాలి నొప్పి|ఒళ్ళు నొప్పులు|నడుము నొప్పి|গাঁটে ব্যথা|হাঁটু ব্যথা|কোমর ব্যথা|শরীর ব্যথা|மூட்டு வலி|முழங்கால் வலி|உடல் வலி|ಕೀಲು ನೋವು|ಮಂಡಿ ನೋವು|ಮೈ ಕೈ ನೋವು|ଗଣ୍ଠି ବ୍ୟଥା|ଅଣ୍ଟା ବ୍ୟଥା|ଦେହ ବ୍ୟଥା|સાંધાનો દુખાવો|ઘૂંટણનો દુખાવો|કમરનો દુખાવો|ਜੋੜਾਂ ਦਾ ਦਰਦ|ਗੋਡੇ ਦਾ ਦਰਦ|ਸਰੀਰ ਦਰਦ)/i },
    { key: 'diabetes', pattern: /(diabetes|diabetic|blood sugar|sugar|madhumeh|शुगर|मधुमेह|डायबिटीज|साखर|షుగర్|మధుమేహం|చక్కెర|সুগার|ডায়াবেটিস|মধুমেহ|சர்க்கரை|நீரிழிவு|ಶುಗರ್|ಮಧುಮೇಹ|ಸಕ್ಕರೆ|ସୁଗାର|ମଧୁମେହ|ଡାଇବେଟିସ୍|શુગર|ડાયાબિટીસ|મધુપ્રમેહ|ਸ਼ੂਗਰ|ਮਧੂਮੇਹ|ਡਾਇਬਟੀਜ਼)/i },
    { key: 'hypertension', pattern: /(hypertension|high bp|blood pressure|\bbp\b|raktachap|raktadab|ब्लड प्रेशर|बीपी|रक्तचाप|रक्तदाब|బీపీ|బిపి|రక్తపోటు|রক্তচাপ|বিপি|இரத்த அழுத்தம்|பிபி|ರಕ್ತದೊತ್ತಡ|ಬಿಪಿ|ରକ୍ତଚାପ|ବିପି|બ્લડ પ્રેશર|બીપી|બਲੱਡ|ਬਲੱਡ ਪ੍ਰੈਸ਼ਰ|ਬੀਪੀ)/i },
    { key: 'uti', pattern: /(uti|urine|urinary|burning urine|पेशाब|मूत्र|लघवी|మూత్రం|మూత్రంలో మంట|প্রস্রাব|சிறுநீர்|ಮೂತ್ರ|ପରିସ୍ରା|પેશાબ|ਪਿਸ਼ਾਬ)/i },
    { key: 'constipation', pattern: /(constipat|hard stool|bloat|kabz|कब्ज|कब्ज़|बद्धकोष्ठता|మలబద్ధకం|কোষ্ঠকাঠিন্য|மலச்சிக்கல்|ಮಲಬದ್ಧತೆ|କୋଷ୍ଠକାଠିନ୍ୟ|કબજિયાત|ਕਬਜ਼)/i },
    { key: 'anemia', pattern: /(anemia|anaemia|hemoglobin|haemoglobin|iron|weakness|fatigue|low blood|खून की कमी|एनीमिया|कमजोरी|हीमोग्लोबिन|रक्तक्षय|अशक्तपणा|రక్తహీనత|నీరసం|బలహీనత|রক্তশূন্যতা|রক্তাল্পতা|দুর্বলতা|இரத்த சோகை|சோர்வு|ರಕ್ತಹೀನತೆ|ನಿಶ್ಯಕ್ತಿ|ରକ୍ତହୀନତା|ଦୁର୍ବଳତା|એનિમિયા|લોહીની ઉણપ|નબળાઈ|ਖੂਨ ਦੀ ਕਮੀ|ਕਮਜ਼ੋਰੀ|ਅਨੀਮੀਆ)/i }
]

const offlineDiagnose = (text) => {
    const t = (text || '').toLowerCase()
    const matches = []
    for (const rule of MULTILINGUAL_RULES) {
        if (rule.pattern.test(t)) {
            matches.push(SYMPTOM_DB[rule.key])
        }
    }
    return matches.length > 0 ? matches : [SYMPTOM_DB.general]
}

const normalizeBackendResult = (item, idx) => ({
    id: `API-${idx + 1}`,
    name: item.display || 'Health Condition',
    triage: /asthma|heart|dengue|malaria|typhoid|tuberculosis|hypertension/i.test(item.display || '') ? 'High' : 'Moderate',
    precautions: ['Follow prescribed dosage carefully', 'Stay well hydrated and rest', 'Consult a qualified doctor if symptoms worsen'],
    medicines: (item.medicines || []).map(m => ({
        name: m.name,
        brand: m.brand || '-',
        dose: m.dose,
        frequency: m.frequency || m.freq || '-',
        duration: m.duration || '',
        warning: m.warning || ''
    })),
    remedies: item.remedies || []
})

function VoiceSymptomChecker() {
    const [isRecording, setIsRecording] = useState(false)
    const [transcript, setTranscript] = useState('')
    const [lang, setLang] = useState('hi-IN')
    const [isOffline, setIsOffline] = useState(false)
    const [analyzing, setAnalyzing] = useState(false)
    const [diagnosis, setDiagnosis] = useState(null)
    const [sourceMode, setSourceMode] = useState('')
    const [speakingIdx, setSpeakingIdx] = useState(null)
    const recognitionRef = useRef(null)

    useEffect(() => () => {
        if (window.speechSynthesis) window.speechSynthesis.cancel()
    }, [])

    const speakDiagnosisCard = (d, idx) => {
        if (!window.speechSynthesis) {
            alert('Voice read-aloud is not supported in this browser.')
            return
        }
        if (speakingIdx === idx) {
            window.speechSynthesis.cancel()
            setSpeakingIdx(null)
            return
        }
        window.speechSynthesis.cancel()
        const medText = (d.medicines || []).map(m => `${m.name}, brand ${m.brand || ''}, dose ${m.dose}, ${m.frequency || m.freq || ''}`).join('. ')
        const remText = (d.remedies || []).map(r => `${r.name}: ${r.how}`).join('. ')
        const full = `${d.name}. Risk level ${d.triage}. ${medText ? `Medicines: ${medText}.` : ''} ${remText ? `Home remedies: ${remText}.` : ''} Always consult a doctor.`
        const utt = new SpeechSynthesisUtterance(full)
        utt.lang = lang
        utt.onend = () => setSpeakingIdx(null)
        utt.onerror = () => setSpeakingIdx(null)
        setSpeakingIdx(idx)
        window.speechSynthesis.speak(utt)
    }

    useEffect(() => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
        if (SpeechRecognition) {
            const recognition = new SpeechRecognition()
            recognition.continuous = true
            recognition.interimResults = true

            recognition.onresult = (event) => {
                let fullText = ''
                for (let i = 0; i < event.results.length; i++) {
                    fullText += event.results[i][0].transcript + ' '
                }
                setTranscript(fullText.trim())
            }

            recognition.onerror = () => {
                setIsRecording(false)
            }

            recognition.onend = () => {
                setIsRecording(false)
            }

            recognitionRef.current = recognition
        }
    }, [])

    const toggleRecording = () => {
        if (isRecording) {
            recognitionRef.current?.stop()
            setIsRecording(false)
        } else {
            setTranscript('')
            setDiagnosis(null)
            setSourceMode('')
            if (recognitionRef.current) {
                recognitionRef.current.lang = lang
                try {
                    recognitionRef.current.start()
                    setIsRecording(true)
                } catch {
                    setIsRecording(false)
                }
            } else {
                alert('Speech recognition is not supported in this browser. You can type your symptoms in any language below!')
            }
        }
    }

    const saveRecord = (results, modeLabel) => {
        const record = {
            date: new Date().toLocaleString(),
            symptoms: transcript,
            diagnosis: results,
            mode: modeLabel
        }
        const existing = JSON.parse(localStorage.getItem('health_predictor_records') || '[]')
        existing.unshift(record)
        localStorage.setItem('health_predictor_records', JSON.stringify(existing))
    }

    const runAI = async () => {
        const query = transcript.trim()
        if (!query) return
        setAnalyzing(true)
        setDiagnosis(null)

        let results = null
        let modeLabel = 'Offline AI'

        if (!isOffline) {
            try {
                const res = await fetch(`${API_BASE_URL}/api/disease-lookup`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ disease: query })
                })
                if (res.ok) {
                    const data = await res.json()
                    if (data.found && Array.isArray(data.results) && data.results.length > 0) {
                        results = data.results.map(normalizeBackendResult)
                        modeLabel = 'Cloud AI'
                    }
                }
            } catch {
                // Fall back seamlessly to local multilingual DB
            }
        }

        if (!results) {
            results = offlineDiagnose(query)
            modeLabel = 'Offline Multilingual AI'
        }

        setDiagnosis(results)
        setSourceMode(modeLabel)
        setAnalyzing(false)
        saveRecord(results, modeLabel)
    }

    return (
        <div className="glass-card" style={{ maxWidth: '820px', margin: '0 auto', textAlign: 'center' }}>
            <h2>🎙️ AI Voice &amp; Multilingual Symptom Checker</h2>
            <p style={{ opacity: 0.85, marginBottom: '1.6rem' }}>
                Speak or type symptoms in <strong>any language</strong> to get medical prescriptions &amp; home remedies (online or offline).
            </p>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '1.8rem', flexWrap: 'wrap' }}>
                <select
                    value={lang}
                    onChange={(e) => {
                        setLang(e.target.value)
                        if (recognitionRef.current) recognitionRef.current.lang = e.target.value
                    }}
                    style={{ padding: '0.6rem 0.9rem', borderRadius: '10px', maxWidth: '280px', border: '1.5px solid #40916c', fontWeight: 'bold' }}
                    disabled={isRecording}
                >
                    <option value="hi-IN">हिन्दी (Hindi)</option>
                    <option value="te-IN">తెలుగు (Telugu)</option>
                    <option value="mr-IN">मराठी (Marathi)</option>
                    <option value="bn-IN">বাংলা (Bengali)</option>
                    <option value="ta-IN">தமிழ் (Tamil)</option>
                    <option value="kn-IN">ಕನ್ನಡ (Kannada)</option>
                    <option value="or-IN">ଓଡ଼ିଆ (Odia)</option>
                    <option value="gu-IN">ગુજરાતી (Gujarati)</option>
                    <option value="pa-IN">ਪੰਜਾਬੀ (Punjabi)</option>
                    <option value="en-IN">English (India)</option>
                </select>

                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#f0fdf4', padding: '0.5rem 1rem', borderRadius: '50px', border: '1px solid #a7f3d0', cursor: 'pointer' }}>
                    <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: isOffline ? '#40916c' : '#10b981' }}></div>
                    <span style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>{isOffline ? 'Offline Mode' : 'Cloud + Offline Fallback'}</span>
                    <input type="checkbox" checked={isOffline} onChange={() => setIsOffline(!isOffline)} style={{ marginLeft: '6px' }} title="Toggle offline-only mode" />
                </label>
            </div>

            <button
                type="button"
                onClick={toggleRecording}
                className={`mic-btn ${isRecording ? 'recording' : ''}`}
                style={{
                    width: '104px',
                    height: '104px',
                    borderRadius: '50%',
                    border: 'none',
                    background: isRecording ? 'linear-gradient(135deg, #dc2626, #ef4444)' : 'linear-gradient(135deg, #2d6a4f, #40916c)',
                    color: 'white',
                    fontSize: '2.5rem',
                    cursor: 'pointer',
                    boxShadow: isRecording ? '0 0 0 10px rgba(230, 57, 70, 0.25)' : '0 10px 24px rgba(45, 106, 79, 0.35)',
                    marginBottom: '1rem'
                }}
            >
                {isRecording ? '⏹' : '🎤'}
            </button>

            <p style={{ color: isRecording ? '#dc2626' : '#4b6b5c', fontWeight: 'bold', marginBottom: '1.2rem' }}>
                {isRecording ? 'Listening to patient symptoms… Tap stop when done' : 'Tap the mic to speak or type symptoms below'}
            </p>

            {/* Editable symptom input so ANY language works smoothly */}
            <div style={{ padding: '1.1rem', background: 'rgba(255,255,255,0.8)', borderRadius: '14px', border: '1.5px solid #a7f3d0', textAlign: 'left' }}>
                <label style={{ display: 'block', fontWeight: 700, color: '#1b4332', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                    📝 Captured / Typed Symptoms (any language):
                </label>
                <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                    <input
                        type="text"
                        value={transcript}
                        onChange={(e) => setTranscript(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && runAI()}
                        placeholder="e.g. fever, बुखार खांसी, జ్వరం దగ్గు, জ্বর কাশি, காய்ச்சல், ಜ್ವರ..."
                        style={{ flex: 1, minWidth: '220px' }}
                    />
                    <button
                        type="button"
                        onClick={runAI}
                        disabled={analyzing || !transcript.trim()}
                        className="btn"
                    >
                        {analyzing ? '⏳ Analyzing…' : '🤖 Get Prescription & Remedies'}
                    </button>
                </div>
            </div>

            {analyzing && (
                <div style={{ marginTop: '1.8rem' }}>
                    <p style={{ fontWeight: 'bold', color: '#2d6a4f' }}>Analyzing symptoms &amp; finding medicines + home remedies…</p>
                    <div style={{ height: '6px', width: '100%', background: '#d8f3dc', borderRadius: '3px', overflow: 'hidden', marginTop: '10px' }}>
                        <div style={{ height: '100%', width: '50%', background: '#40916c', animation: 'slideBar 1.2s ease infinite alternate' }} />
                    </div>
                </div>
            )}

            {diagnosis && (
                <div style={{ marginTop: '2rem', textAlign: 'left' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #a7f3d0', paddingBottom: '0.5rem', marginBottom: '1.2rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                        <h3 style={{ margin: 0 }}>📋 Medical Prescription &amp; Home Remedies</h3>
                        {sourceMode && (
                            <span style={{ fontSize: '0.75rem', fontWeight: 700, background: 'rgba(45,106,79,0.12)', color: '#1b4332', padding: '4px 10px', borderRadius: '999px' }}>
                                ✅ {sourceMode}
                            </span>
                        )}
                    </div>

                    {diagnosis.map((d, i) => (
                        <div key={i} style={{ background: d.triage === 'High' ? '#fff5f5' : '#f4fdf8', border: `1.5px solid ${d.triage === 'High' ? '#fecaca' : '#a7f3d0'}`, borderRadius: '16px', padding: '1.3rem', marginBottom: '1.2rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.9rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                                <h4 style={{ margin: 0, fontSize: '1.18rem', color: d.triage === 'High' ? '#b91c1c' : '#1b4332' }}>
                                    🏥 {d.name}
                                </h4>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <button
                                        type="button"
                                        className="chip-btn"
                                        onClick={() => speakDiagnosisCard(d, i)}
                                        style={{
                                            background: speakingIdx === i ? '#dc2626' : '#2563eb',
                                            color: '#fff',
                                            border: 'none',
                                            borderRadius: '999px',
                                            padding: '5px 12px',
                                            fontSize: '0.78rem',
                                            fontWeight: 700,
                                            cursor: 'pointer'
                                        }}
                                    >
                                        {speakingIdx === i ? '⏹ Stop' : '🔊 Listen'}
                                    </button>
                                    <span className={`badge ${d.triage === 'High' ? 'badge-high' : d.triage === 'Moderate' ? 'badge-moderate' : 'badge-low'}`}>
                                        {d.triage} Risk
                                    </span>
                                </div>
                            </div>

                            {/* Medical Prescription */}
                            {d.medicines && d.medicines.length > 0 && (
                                <div style={{ marginBottom: '1rem' }}>
                                    <strong style={{ fontSize: '0.92rem', color: '#1b4332', display: 'block', marginBottom: '0.5rem' }}>
                                        💊 Medical Prescription:
                                    </strong>
                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '0.6rem' }}>
                                        {d.medicines.map((m, idx) => (
                                            <div key={idx} style={{ background: '#ffffff', padding: '0.7rem 0.85rem', borderRadius: '10px', border: '1px solid #d1fae5', fontSize: '0.82rem' }}>
                                                <div style={{ fontWeight: 700, color: '#1b4332' }}>{m.name}</div>
                                                {m.brand && m.brand !== '-' && (
                                                    <div style={{ color: '#b45309', fontSize: '0.76rem', fontWeight: 600 }}>Brand: {m.brand}</div>
                                                )}
                                                <div style={{ color: '#374151', marginTop: '3px' }}>
                                                    {m.dose} • {m.frequency || m.freq}{m.duration ? ` • ${m.duration}` : ''}
                                                </div>
                                                {m.warning && (
                                                    <div style={{ color: '#92400e', fontSize: '0.73rem', marginTop: '3px' }}>⚠️ {m.warning}</div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Home Remedies */}
                            {d.remedies && d.remedies.length > 0 && (
                                <div style={{ marginBottom: '0.9rem' }}>
                                    <strong style={{ fontSize: '0.92rem', color: '#065f46', display: 'block', marginBottom: '0.5rem' }}>
                                        🌿 Home Remedies:
                                    </strong>
                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(210px, 1fr))', gap: '0.6rem' }}>
                                        {d.remedies.map((rem, idx) => (
                                            <div key={idx} style={{ background: 'linear-gradient(135deg, #ecfdf5, #d1fae5)', padding: '0.75rem 0.85rem', borderRadius: '10px', border: '1px solid #a7f3d0', fontSize: '0.8rem' }}>
                                                <div style={{ fontWeight: 700, color: '#065f46', marginBottom: '0.25rem' }}>
                                                    {rem.emoji} {rem.name}
                                                </div>
                                                <div style={{ color: '#374151', lineHeight: 1.45 }}>{rem.how}</div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Precautions */}
                            {d.precautions && d.precautions.length > 0 && (
                                <div>
                                    <strong style={{ fontSize: '0.85rem', color: '#374151' }}>🛡️ Precautions:</strong>
                                    <ul style={{ margin: '0.3rem 0 0 1.2rem', fontSize: '0.83rem', color: '#4b5563' }}>
                                        {d.precautions.map((p, idx) => <li key={idx}>{p}</li>)}
                                    </ul>
                                </div>
                            )}
                        </div>
                    ))}

                    <div style={{ background: 'rgba(255,193,7,0.12)', border: '1px solid #ffc107', borderRadius: '10px', padding: '0.65rem 0.9rem', fontSize: '0.78rem', color: '#856404', marginBottom: '0.8rem' }}>
                        ⚠️ <strong>Disclaimer:</strong> Always consult a registered doctor before taking prescription medicines. Call <strong>108</strong> in emergencies.
                    </div>

                    <p style={{ fontSize: '0.8rem', color: '#4b6b5c', textAlign: 'center', margin: 0 }}>
                        ✅ Saved securely to Local Health Records.
                    </p>
                </div>
            )}

            <style>{`
                @keyframes slideBar {
                    0% { transform: translateX(-100%); width: 50%; }
                    100% { transform: translateX(200%); width: 50%; }
                }
            `}</style>
        </div>
    )
}

export default VoiceSymptomChecker
