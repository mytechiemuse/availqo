'use strict';
/* ================= AvailQo app ================= */
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const enc=encodeURIComponent;

/* ================= i18n ================= */
const I18N={
en:{
menu_home:'Home',menu_how:'How the checks work',menu_faq:'FAQ',menu_privacy:'Privacy Policy',menu_techqo:'Create a website — WebTechQo',menu_more:'More free sites',
hero_a:'Is your name',hero_b:'free?',hero_sub:'One check for a business name, a movie title or a baby name — domains, social handles, existing companies and official trademark searches.',
tab_business:'Brand name',tab_movie:'Movie Title',tab_baby:'Baby Name',
ph_business:'Type a brand or company name',btn_check_name:'Check name',hint_business:'Checks domains live across 15 extensions — .com, .net, .in, .co.in, .co, .app, .dev, .page, .store, .online, .site, .tech, .xyz, .biz and .blog — plus social handles, companies already using the name, and official trademark databases.',
ph_movie:'Type a movie title',btn_check_title:'Check title',hint_movie:'Searches IMDb, Wikipedia, YouTube and Google to see whether a film with this — or a very similar — title already exists.',
ph_baby:'Type a baby name',btn_check_baby:'Check name',hint_baby:"Look up the name's meaning and origin, and see whether it is rare or common — from established name sources, never invented.",
ideas_h:'Need a fresh title?',ideas_sub:'Short, evocative title ideas — Tamil and English flavours. Tap any idea to check it.',
how_h:'How the checks work',faq_h:'Frequently asked questions',footer_desc:'free name availability checker for brands, movie titles and baby names.',
pwa_t:'Get the AvailQo app — completely free, no Play Store needed.',pwa_note:'100% free. It only adds this website as an app on your phone — nothing else will be installed. No sign-up, remove anytime.',
install:'Install',notnow:'Not now',share:'Share',install_app:'Install app',
honest_strong:'Honest note:',honest:'AvailQo is a fast first check — not a legal clearance. For a final trademark opinion, consult a trademark attorney or CA.',
err_short_biz:'Please type a name with at least 2 letters or numbers — any name you have in mind, exactly as you would write it.',err_short_movie:'Please type a movie title with at least 2 characters.',err_short_baby:'Please type a name with at least 2 letters.',
checking_name:'Checking {name} — the fastest answers appear first…',checking_btn:'Checking…',
sec_domains:'Domains — is the website address free?',sec_domains_sub:'Asked live from the official registry for each extension — the same record a shop would see when you buy the name.',
chip_available:'Available',chip_taken:'Taken',chip_unknown:"Couldn't verify",chip_checking:'Checking…',
v_good:'✅ Good news — {dom} is available. {free} of the {total} extensions we checked are free too. Before you fall in love with the name, quickly run the social, company and trademark checks below.',
v_bad:'❌ {dom} is already taken by someone else. {free} other extension(s) are still free. We are checking close variations of your name below — and the trademark check matters even more now.',
v_meh:"⚠️ We couldn't verify {dom} just now — the registry didn't answer. {free} other extension(s) are confirmed free. Wait a moment and press “Check name” again.",
unknown_note:'Some registries did not answer this time. Nothing here is guessed — press “Check name” again to retry the missing ones.',
var_h:'Close variations — checked live',var_sub:'Same idea, slightly different name. Tap a green one to check it fully.',var_checking:'checking…',var_available:'Available',var_taken:'Taken',var_unknown:"Couldn't verify",var_none:'None of these variations are free either — try a different word, a different spelling, or a two-word name.',
sec_social:'Social media names',sec_social_sub:"No website can check these for you automatically, so tap each one: if a profile opens, the name @{handle} is taken there; if it says “not found”, it is likely free.",
sec_company:'Is a company already using this name?',sec_company_sub:'See who is already trading, posting or registered under this exact name.',
co_google:'Google — exact name search',co_google_d:'Web results for the exact name “{name}”',co_mca:'MCA — Check Company / LLP Name',co_mca_d:'India — the official company register name check (free, no login)',
btn_check:'Check',btn_search:'Search',btn_open:'Open',
tm_h:'Trademark — check your country',tm_sub:'A registered trademark can block a name even when the website address is free. Start with the worldwide search, then check your own country. Search the exact name, and check the class that matches your business.',
tm_wipo:'WIPO Global Brand Database',tm_wipo_d:'Worldwide — one search across many countries at once',tm_us:'United States — USPTO',tm_us_d:'Official US federal trademark search',tm_eu:'European Union — EUIPO',tm_eu_d:'Official EU trademark search (eSearch)',tm_uk:'United Kingdom — IPO',tm_uk_d:'Official UK trademark search',tm_in:'India — IP India',tm_in_d:'Official Indian trademark register search',tm_ae:'UAE — Ministry of Economy & Tourism',tm_ae_d:'Official UAE Trademark Inquiry service',tm_ca:'Canada — CIPO',tm_ca_d:'Official Canadian trademark search',tm_au:'Australia — IP Australia',tm_au_d:'Official Australian trademark search',tm_dir:'Any other country — WIPO directory',tm_dir_d:'Find the official trademark office of your country',
cta_h:'Name looks free?',cta_p:'A free name can be taken by anyone at any time — move fast. Register the domain, then put your brand online.',cta_btn:'Create your website free on WebTechQo →',
share_h:'Found this useful?',share_p:'Pass AvailQo on to a friend who is starting something.',share_btn:'↗ Share AvailQo',
share_title:'AvailQo — Is your name free?',share_text:'Check if a brand name, movie title or baby name is free — domains, social handles and trademark searches in one free check.',toast_copied:'Link copied — share it anywhere.',toast_copy_link:'Copy this link: ',install_help:'To install: open your browser menu and tap “Add to Home screen”. 100% free. It only adds this website as an app on your phone — nothing else will be installed. No sign-up, remove anytime.',
m_verdict:'Checking {name} — open each result below. If a released or announced film already carries this title (or a very close one), it will show up there.',m_sec_h:'Has this film title been used?',m_sec_sub:'Film databases and video platforms — the fastest way to spot an existing film with the same or a similar title.',m_imdb_d:"The world's largest film database",m_wiki_d:'Films and film articles with this title',m_yt_d:'Trailers, teasers and full films with this title',m_google_d:'Exact-phrase web search for this title as a film',m_note:"in India, film titles are also registered with the film producers' councils and chambers (for example the South Indian Film Chamber and the Tamil Film Producers Council) before a film is announced. This is a first check only — confirm with your producers' council, and run the trademark searches above too.",
b_verdict:'Looking up {name} — use the trusted sources below for its meaning, origin and popularity. We never invent meanings.',b_sec1_h:'Meaning & origin',b_sec1_sub:'Established name references — what the name means, where it comes from, and names like it.',b_btn_lookup:'Look up',b_google_d:'“{name}” name meaning and origin, across sources',b_sec2_h:'Rare or common?',b_sec2_sub:'Popularity changes by country and year. These show how widely the name is used, so you can judge whether it feels rare or familiar.',b_btn_charts:'View charts',b_common_d:'Current usage, famous namesakes and trends for {name}',b_note:'name meanings differ between languages and traditions, and sources sometimes disagree. Check more than one source, and weigh the meaning in your own language and culture before you decide.'
},
hi:{
menu_home:'होम',menu_how:'जाँच कैसे काम करती है',menu_faq:'आम सवाल',menu_privacy:'गोपनीयता नीति',menu_techqo:'वेबसाइट बनाएँ — WebTechQo',menu_more:'और मुफ़्त साइटें',
hero_a:'क्या आपका नाम',hero_b:'मुफ़्त है?',hero_sub:'व्यापार का नाम, फ़िल्म का शीर्षक या बच्चे का नाम — एक ही जाँच में डोमेन, सोशल हैंडल, मौजूदा कंपनियाँ और आधिकारिक ट्रेडमार्क खोज।',
tab_business:'ब्रांड नाम',tab_movie:'फ़िल्म शीर्षक',tab_baby:'बच्चे का नाम',
ph_business:'ब्रांड या कंपनी का नाम लिखें',btn_check_name:'नाम जाँचें',hint_business:'15 एक्सटेंशन में डोमेन लाइव जाँचता है — .com, .net, .in, .co.in, .co, .app, .dev, .page, .store, .online, .site, .tech, .xyz, .biz और .blog — साथ में सोशल हैंडल, नाम पहले से इस्तेमाल कर रही कंपनियाँ और आधिकारिक ट्रेडमार्क डेटाबेस।',
ph_movie:'फ़िल्म का शीर्षक लिखें',btn_check_title:'शीर्षक जाँचें',hint_movie:'IMDb, Wikipedia, YouTube और Google पर खोजता है कि इस — या इससे बहुत मिलते-जुलते — शीर्षक की फ़िल्म पहले से है या नहीं।',
ph_baby:'बच्चे का नाम लिखें',btn_check_baby:'नाम जाँचें',hint_baby:'नाम का अर्थ और मूल देखें, और जानें कि यह दुर्लभ है या आम — स्थापित नाम स्रोतों से, कभी मनगढ़ंत नहीं।',
ideas_h:'नया शीर्षक चाहिए?',ideas_sub:'छोटे, भावपूर्ण शीर्षक विचार — तमिल और अंग्रेज़ी अंदाज़। जाँचने के लिए किसी पर भी टैप करें।',
how_h:'जाँच कैसे काम करती है',faq_h:'अक्सर पूछे जाने वाले सवाल',footer_desc:'ब्रांड, फ़िल्म शीर्षकों और बच्चों के नामों के लिए मुफ़्त नाम-उपलब्धता जाँच।',
pwa_t:'AvailQo ऐप पाएँ — बिल्कुल मुफ़्त, Play Store की ज़रूरत नहीं।',pwa_note:'100% मुफ़्त। यह केवल इस वेबसाइट को आपके फ़ोन पर ऐप की तरह जोड़ता है — और कुछ भी इंस्टॉल नहीं होगा। कोई साइन-अप नहीं, कभी भी हटाएँ।',
install:'इंस्टॉल करें',notnow:'अभी नहीं',share:'शेयर करें',install_app:'ऐप इंस्टॉल करें',
honest_strong:'ईमानदार नोट:',honest:'AvailQo एक तेज़ पहली जाँच है — कानूनी मंज़ूरी नहीं। अंतिम ट्रेडमार्क राय के लिए किसी ट्रेडमार्क वकील या CA से सलाह लें।',
err_short_biz:'कृपया कम से कम 2 अक्षरों या अंकों वाला नाम लिखें — जो भी नाम मन में है, ठीक वैसे ही लिखें।',err_short_movie:'कृपया कम से कम 2 अक्षरों वाला फ़िल्म शीर्षक लिखें।',err_short_baby:'कृपया कम से कम 2 अक्षरों वाला नाम लिखें।',
checking_name:'{name} की जाँच हो रही है — सबसे तेज़ जवाब पहले आते हैं…',checking_btn:'जाँच हो रही है…',
sec_domains:'डोमेन — क्या वेबसाइट का पता मुफ़्त है?',sec_domains_sub:'हर एक्सटेंशन की आधिकारिक रजिस्ट्री से लाइव पूछा गया — वही रिकॉर्ड जो नाम खरीदते समय दुकान देखती है।',
chip_available:'उपलब्ध है',chip_taken:'लिया जा चुका है',chip_unknown:'जाँच नहीं हुई',chip_checking:'जाँच हो रही है…',
v_good:'✅ अच्छी खबर — {dom} उपलब्ध है। हमने जितने {total} एक्सटेंशन जाँचे, उनमें से {free} भी मुफ़्त हैं। नाम पसंद करने से पहले नीचे सोशल, कंपनी और ट्रेडमार्क जाँच भी कर लें।',
v_bad:'❌ {dom} पहले से किसी और के पास है। {free} अन्य एक्सटेंशन अभी भी मुफ़्त हैं। नीचे हम आपके नाम के नज़दीकी रूप जाँच रहे हैं — और अब ट्रेडमार्क जाँच और भी ज़रूरी है।',
v_meh:'⚠️ {dom} की जाँच अभी नहीं हो सकी — रजिस्ट्री ने जवाब नहीं दिया। {free} अन्य एक्सटेंशन मुफ़्त होने की पुष्टि हुई है। थोड़ी देर रुककर फिर “नाम जाँचें” दबाएँ।',
unknown_note:'कुछ रजिस्ट्रियों ने इस बार जवाब नहीं दिया। यहाँ कुछ भी अनुमान से नहीं लिखा गया — छूटे हुए की फिर जाँच के लिए “नाम जाँचें” दबाएँ।',
var_h:'नज़दीकी रूप — लाइव जाँचे गए',var_sub:'वही विचार, थोड़ा अलग नाम। पूरी जाँच के लिए हरे वाले पर टैप करें।',var_checking:'जाँच हो रही है…',var_available:'उपलब्ध है',var_taken:'लिया जा चुका है',var_unknown:'जाँच नहीं हुई',var_none:'इनमें से कोई रूप भी मुफ़्त नहीं है — कोई दूसरा शब्द, अलग वर्तनी या दो शब्दों वाला नाम आज़माएँ।',
sec_social:'सोशल मीडिया नाम',sec_social_sub:'इन्हें कोई वेबसाइट अपने आप नहीं जाँच सकती, इसलिए हर एक पर टैप करें: अगर प्रोफ़ाइल खुले तो वहाँ @{handle} नाम लिया जा चुका है; अगर “not found” आए तो संभवतः मुफ़्त है।',
sec_company:'क्या कोई कंपनी पहले से यह नाम इस्तेमाल कर रही है?',sec_company_sub:'देखें कि इस ठीक नाम से कौन पहले से व्यापार, पोस्ट या पंजीकरण कर रहा है।',
co_google:'Google — ठीक नाम की खोज',co_google_d:'ठीक नाम “{name}” के वेब परिणाम',co_mca:'MCA — कंपनी / LLP नाम जाँच',co_mca_d:'भारत — आधिकारिक कंपनी रजिस्टर नाम जाँच (मुफ़्त, लॉगिन नहीं)',
btn_check:'जाँचें',btn_search:'खोजें',btn_open:'खोलें',
tm_h:'ट्रेडमार्क — अपना देश जाँचें',tm_sub:'पंजीकृत ट्रेडमार्क नाम रोक सकता है, भले ही वेबसाइट का पता मुफ़्त हो। पहले विश्वव्यापी खोज से शुरू करें, फिर अपना देश जाँचें। ठीक नाम खोजें, और अपने व्यापार से मेल खाने वाला वर्ग (class) जाँचें।',
tm_wipo:'WIPO ग्लोबल ब्रांड डेटाबेस',tm_wipo_d:'विश्वव्यापी — एक खोज में कई देश एक साथ',tm_us:'अमेरिका — USPTO',tm_us_d:'आधिकारिक अमेरिकी संघीय ट्रेडमार्क खोज',tm_eu:'यूरोपीय संघ — EUIPO',tm_eu_d:'आधिकारिक EU ट्रेडमार्क खोज (eSearch)',tm_uk:'यूनाइटेड किंगडम — IPO',tm_uk_d:'आधिकारिक UK ट्रेडमार्क खोज',tm_in:'भारत — IP India',tm_in_d:'आधिकारिक भारतीय ट्रेडमार्क रजिस्टर खोज',tm_ae:'UAE — अर्थव्यवस्था मंत्रालय',tm_ae_d:'आधिकारिक UAE ट्रेडमार्क जाँच सेवा',tm_ca:'कनाडा — CIPO',tm_ca_d:'आधिकारिक कनाडाई ट्रेडमार्क खोज',tm_au:'ऑस्ट्रेलिया — IP Australia',tm_au_d:'आधिकारिक ऑस्ट्रेलियाई ट्रेडमार्क खोज',tm_dir:'कोई अन्य देश — WIPO निर्देशिका',tm_dir_d:'अपने देश का आधिकारिक ट्रेडमार्क कार्यालय खोजें',
cta_h:'नाम मुफ़्त लग रहा है?',cta_p:'मुफ़्त नाम कोई भी, कभी भी ले सकता है — जल्दी करें। डोमेन पंजीकृत करें, फिर अपना ब्रांड ऑनलाइन लाएँ।',cta_btn:'WebTechQo पर मुफ़्त वेबसाइट बनाएँ →',
share_h:'यह उपयोगी लगा?',share_p:'AvailQo किसी ऐसे दोस्त को भेजें जो कुछ नया शुरू कर रहा है।',share_btn:'↗ AvailQo शेयर करें',
share_title:'AvailQo — क्या आपका नाम मुफ़्त है?',share_text:'जाँचें कि ब्रांड नाम, फ़िल्म शीर्षक या बच्चे का नाम मुफ़्त है या नहीं — डोमेन, सोशल हैंडल और ट्रेडमार्क खोज एक ही मुफ़्त जाँच में।',toast_copied:'लिंक कॉपी हो गया — कहीं भी शेयर करें।',toast_copy_link:'यह लिंक कॉपी करें: ',install_help:'इंस्टॉल करने के लिए: ब्राउज़र मेनू खोलकर “Add to Home screen” दबाएँ। 100% मुफ़्त। यह केवल इस वेबसाइट को आपके फ़ोन पर ऐप की तरह जोड़ता है — और कुछ भी इंस्टॉल नहीं होगा। कोई साइन-अप नहीं, कभी भी हटाएँ।',
m_verdict:'{name} की जाँच — नीचे हर परिणाम खोलें। अगर इस शीर्षक (या इससे बहुत मिलते-जुलते) की फ़िल्म पहले से रिलीज़ या घोषित हो चुकी है, तो वह वहाँ दिखेगी।',m_sec_h:'क्या यह फ़िल्म शीर्षक पहले इस्तेमाल हुआ है?',m_sec_sub:'फ़िल्म डेटाबेस और वीडियो प्लेटफ़ॉर्म — एक ही या मिलते-जुलते शीर्षक वाली मौजूदा फ़िल्म खोजने का सबसे तेज़ तरीका।',m_imdb_d:'दुनिया का सबसे बड़ा फ़िल्म डेटाबेस',m_wiki_d:'इस शीर्षक वाली फ़िल्में और फ़िल्म लेख',m_yt_d:'इस शीर्षक के ट्रेलर, टीज़र और पूरी फ़िल्में',m_google_d:'इस शीर्षक को फ़िल्म के रूप में ठीक-वाक्यांश वेब खोज',m_note:'भारत में फ़िल्म शीर्षक घोषणा से पहले फ़िल्म निर्माता परिषदों और चैंबर्स में भी पंजीकृत होते हैं (जैसे South Indian Film Chamber और Tamil Film Producers Council)। यह केवल पहली जाँच है — अपनी निर्माता परिषद से पुष्टि करें, और ऊपर की ट्रेडमार्क खोजें भी करें।',
b_verdict:'{name} की जानकारी — अर्थ, मूल और लोकप्रियता के लिए नीचे के भरोसेमंद स्रोत देखें। हम अर्थ कभी नहीं गढ़ते।',b_sec1_h:'अर्थ और मूल',b_sec1_sub:'स्थापित नाम संदर्भ — नाम का अर्थ, यह कहाँ से आया, और इससे मिलते-जुलते नाम।',b_btn_lookup:'देखें',b_google_d:'“{name}” नाम का अर्थ और मूल, कई स्रोतों में',b_sec2_h:'दुर्लभ या आम?',b_sec2_sub:'लोकप्रियता देश और वर्ष के हिसाब से बदलती है। ये दिखाते हैं कि नाम कितना प्रचलित है, ताकि आप तय कर सकें कि यह दुर्लभ लगता है या जाना-पहचाना।',b_btn_charts:'चार्ट देखें',b_common_d:'{name} का वर्तमान उपयोग, प्रसिद्ध हमनाम और चलन',b_note:'नामों के अर्थ भाषाओं और परंपराओं में अलग होते हैं, और स्रोत कभी-कभी असहमत होते हैं। एक से अधिक स्रोत जाँचें, और निर्णय से पहले अपनी भाषा और संस्कृति में अर्थ को तौलें।'
}
};
I18N.ta={
menu_home:'முகப்பு',menu_how:'சோதனைகள் எப்படி வேலை செய்கின்றன',menu_faq:'கேள்விகள்',menu_privacy:'தனியுரிமைக் கொள்கை',menu_techqo:'இணையதளம் உருவாக்கு — WebTechQo',menu_more:'மேலும் இலவச தளங்கள்',
hero_a:'உங்கள் பெயர்',hero_b:'காலியாக உள்ளதா?',hero_sub:'வணிகப் பெயர், திரைப்படத் தலைப்பு அல்லது குழந்தைப் பெயர் — டொமைன்கள், சமூகக் கைப்பிடிகள், ஏற்கனவே உள்ள நிறுவனங்கள் மற்றும் அதிகாரப்பூர்வ வர்த்தக முத்திரை தேடல்கள், ஒரே சோதனையில்.',
tab_business:'பிராண்ட் பெயர்',tab_movie:'திரைப்படத் தலைப்பு',tab_baby:'குழந்தைப் பெயர்',tab_username:'பயனர் பெயர்',tab_app:'செயலி பெயர்',tab_book:'நூல் தலைப்பு',tab_band:'இசைக்குழு / கலைஞர்',tab_pet:'செல்லப்பிராணி & கேமிங்',
ph_business:'பிராண்ட் அல்லது நிறுவனப் பெயரை எழுதுங்கள்',btn_check_name:'பெயரைச் சரிபார்',hint_business:'15 நீட்டிப்புகளில் டொமைன்களை நேரடியாகச் சரிபார்க்கிறது — .com, .net, .in, .co.in, .co, .app, .dev, .page, .store, .online, .site, .tech, .xyz, .biz மற்றும் .blog; மேலும் சமூகக் கைப்பிடிகள், பெயரை ஏற்கனவே பயன்படுத்தும் நிறுவனங்கள், அதிகாரப்பூர்வ வர்த்தக முத்திரை தரவுத்தளங்கள்.',
ph_movie:'திரைப்படத் தலைப்பை எழுதுங்கள்',btn_check_title:'தலைப்பைச் சரிபார்',hint_movie:'இந்த — அல்லது மிகவும் ஒத்த — தலைப்பில் ஏற்கனவே ஒரு திரைப்படம் உள்ளதா என IMDb, Wikipedia, YouTube மற்றும் Google இல் தேடுகிறது.',
ph_baby:'குழந்தைப் பெயரை எழுதுங்கள்',btn_check_baby:'பெயரைச் சரிபார்',hint_baby:'பெயரின் பொருளையும் தோற்றத்தையும் பாருங்கள், அது அரிதானதா பொதுவானதா என்றும் தெரிந்து கொள்ளுங்கள் — நம்பகமான பெயர் ஆதாரங்களிலிருந்து, ஒருபோதும் கற்பனையாக அல்ல.',
ph_username:'பயனர் பெயரை எழுதுங்கள்',btn_check_user:'பயனர் பெயரைச் சரிபார்',hint_username:'ஒரே பயனர் பெயர் — Instagram, TikTok, YouTube, X, Twitch மற்றும் Reddit இல் சரிபார்க்கலாம்; உறுதிப்படுத்த ஒவ்வொரு சுயவிவரத்தையும் தட்டுங்கள்.',
ph_app:'செயலியின் பெயரை எழுதுங்கள்',btn_check_app:'செயலி பெயரைச் சரிபார்',hint_app:'இந்த சரியான பெயரில் ஏற்கனவே உள்ள செயலிகளை Google Play Store மற்றும் Apple App Store இல் தேடுகிறது.',
ph_book:'நூல் தலைப்பை எழுதுங்கள்',btn_check_book:'தலைப்பைச் சரிபார்',hint_book:'இந்தத் தலைப்பில் ஏற்கனவே உள்ள நூல்களை Amazon Books, Google Books மற்றும் ISBN தரவுத்தளத்தில் தேடுகிறது.',
ph_band:'இசைக்குழு அல்லது கலைஞர் பெயரை எழுதுங்கள்',btn_check_band:'பெயரைச் சரிபார்',hint_band:'இந்த சரியான பெயரில் ஏற்கனவே நிகழ்த்தும் கலைஞர்களை Spotify, YouTube, Apple Music மற்றும் Google இல் தேடுகிறது.',
ph_pet:'செல்லப்பிராணி பெயர் அல்லது கேமர்டேக்கை எழுதுங்கள்',btn_check_pet:'கேமர்டேக்கைச் சரிபார்',hint_pet:'கேமர்டேக்குகளுக்கு: Steam, Xbox மற்றும் PlayStation இல் அந்த டேக் ஏற்கனவே பயன்பாட்டில் உள்ளதா என்பதைப் பார்க்க விரைவு இணைப்புகள். செல்லப்பிராணிகளுக்கு: கீழே உங்களுக்குப் பிடித்த பெயரைத் தேர்ந்தெடுங்கள்.',
ideas_h:'புதிய தலைப்பு வேண்டுமா?',ideas_sub:'குறுகிய, உணர்வூட்டும் தலைப்பு யோசனைகள் — தமிழ் மற்றும் ஆங்கில சுவைகள். சரிபார்க்க எதையும் தட்டுங்கள்.',
how_h:'சோதனைகள் எப்படி வேலை செய்கின்றன',faq_h:'அடிக்கடி கேட்கப்படும் கேள்விகள்',footer_desc:'பிராண்டுகள், திரைப்படத் தலைப்புகள் மற்றும் குழந்தைப் பெயர்களுக்கான இலவச பெயர் கிடைப்பு சோதனை.',
pwa_t:'AvailQo செயலியைப் பெறுங்கள் — முற்றிலும் இலவசம், Play Store தேவையில்லை.',pwa_note:'100% இலவசம். இது இந்த இணையதளத்தை மட்டும் உங்கள் தொலைபேசியில் ஒரு செயலியாகச் சேர்க்கும் — வேறு எதுவும் நிறுவப்படாது. பதிவு இல்லை, எப்போது வேண்டுமானாலும் நீக்கலாம்.',
install:'நிறுவு',notnow:'இப்போது வேண்டாம்',share:'பகிர்',install_app:'செயலியை நிறுவு',
honest_strong:'நேர்மையான குறிப்பு:',honest:'AvailQo ஒரு விரைவான முதல் சோதனை மட்டுமே — சட்ட அனுமதி அல்ல. இறுதி வர்த்தக முத்திரை கருத்துக்கு, வர்த்தக முத்திரை வழக்கறிஞர் அல்லது CA ஐ அணுகவும்.',
err_short_biz:'குறைந்தது 2 எழுத்துகள் அல்லது எண்கள் கொண்ட பெயரை எழுதுங்கள் — மனதில் உள்ள எந்தப் பெயரையும், நீங்கள் எழுதுவது போலவே.',err_short_movie:'குறைந்தது 2 எழுத்துகள் கொண்ட திரைப்படத் தலைப்பை எழுதுங்கள்.',err_short_baby:'குறைந்தது 2 எழுத்துகள் கொண்ட பெயரை எழுதுங்கள்.',err_short_user:'குறைந்தது 2 எழுத்துகள் கொண்ட பயனர் பெயரை எழுதுங்கள்.',err_short_app:'குறைந்தது 2 எழுத்துகள் கொண்ட செயலி பெயரை எழுதுங்கள்.',err_short_book:'குறைந்தது 2 எழுத்துகள் கொண்ட நூல் தலைப்பை எழுதுங்கள்.',err_short_band:'குறைந்தது 2 எழுத்துகள் கொண்ட பெயரை எழுதுங்கள்.',err_short_pet:'குறைந்தது 2 எழுத்துகள் கொண்ட பெயர் அல்லது டேக்கை எழுதுங்கள்.',
checking_name:'{name} ஐச் சரிபார்க்கிறது — வேகமான பதில்கள் முதலில் வரும்…',checking_btn:'சரிபார்க்கிறது…',
sec_domains:'டொமைன்கள் — இணையதள முகவரி காலியாக உள்ளதா?',sec_domains_sub:'ஒவ்வொரு நீட்டிப்புக்கும் அதிகாரப்பூர்வ பதிவகத்திடம் நேரடியாகக் கேட்கப்பட்டது — பெயரை வாங்கும் போது ஒரு கடை பார்க்கும் அதே பதிவு.',
chip_available:'கிடைக்கிறது',chip_taken:'எடுக்கப்பட்டது',chip_unknown:'சரிபார்க்க முடியவில்லை',chip_checking:'சரிபார்க்கிறது…',
v_good:'✅ நல்ல செய்தி — {dom} கிடைக்கிறது. நாங்கள் சரிபார்த்த {total} நீட்டிப்புகளில் {free} இலவசம். பெயரை விரும்புவதற்கு முன், கீழே உள்ள சமூக, நிறுவன மற்றும் வர்த்தக முத்திரை சோதனைகளை விரைவாகச் செய்யுங்கள்.',
v_bad:'❌ {dom} ஏற்கனவே வேறு ஒருவரிடம் உள்ளது. {free} மற்ற நீட்டிப்புகள் இன்னும் இலவசம். கீழே உங்கள் பெயரின் நெருங்கிய மாறுபாடுகளைச் சரிபார்க்கிறோம் — இப்போது வர்த்தக முத்திரை சோதனை இன்னும் முக்கியம்.',
v_meh:'⚠️ {dom} ஐ இப்போது சரிபார்க்க முடியவில்லை — பதிவகம் பதிலளிக்கவில்லை. {free} மற்ற நீட்டிப்புகள் இலவசம் என உறுதியாகியுள்ளது. சிறிது நேரம் காத்திருந்து மீண்டும் “பெயரைச் சரிபார்” அழுத்தவும்.',
unknown_note:'சில பதிவகங்கள் இந்த முறை பதிலளிக்கவில்லை. இங்கே எதுவும் ஊகிக்கப்படவில்லை — விடுபட்டவற்றை மீண்டும் முயற்சிக்க “பெயரைச் சரிபார்” அழுத்தவும்.',
var_h:'நெருங்கிய மாறுபாடுகள் — நேரடியாகச் சரிபார்க்கப்பட்டது',var_sub:'அதே யோசனை, சற்று வேறு பெயர். முழுமையாகச் சரிபார்க்க பச்சை நிறத்தைத் தட்டுங்கள்.',var_checking:'சரிபார்க்கிறது…',var_available:'கிடைக்கிறது',var_taken:'எடுக்கப்பட்டது',var_unknown:'சரிபார்க்க முடியவில்லை',var_none:'இந்த மாறுபாடுகள் எதுவும் இலவசம் இல்லை — வேறு சொல், வேறு எழுத்து அல்லது இரண்டு சொல் பெயரை முயற்சிக்கவும்.',
sec_social:'சமூக ஊடகப் பெயர்கள்',sec_social_sub:'இவற்றை எந்த இணையதளமும் தானாகச் சரிபார்க்க முடியாது, எனவே ஒவ்வொன்றையும் தட்டுங்கள்: சுயவிவரம் திறந்தால், @{handle} அங்கே எடுக்கப்பட்டது; “கிடைக்கவில்லை” என்றால், பெரும்பாலும் இலவசம்.',
sec_company:'ஒரு நிறுவனம் ஏற்கனவே இந்தப் பெயரைப் பயன்படுத்துகிறதா?',sec_company_sub:'இந்த சரியான பெயரில் ஏற்கனவே யார் வர்த்தகம் செய்கிறார்கள், பதிவிடுகிறார்கள் அல்லது பதிவு செய்துள்ளார்கள் என்பதைப் பாருங்கள்.',
co_google:'Google — சரியான பெயர் தேடல்',co_google_d:'சரியான பெயர் “{name}” க்கான வலை முடிவுகள்',co_mca:'MCA — நிறுவன / LLP பெயர் சரிபார்ப்பு',co_mca_d:'இந்தியா — அதிகாரப்பூர்வ நிறுவனப் பதிவு பெயர் சரிபார்ப்பு (இலவசம், உள்நுழைவு இல்லை)',
btn_check:'சரிபார்',btn_search:'தேடு',btn_open:'திற',
tm_h:'வர்த்தக முத்திரை — உங்கள் நாட்டைச் சரிபாருங்கள்',tm_sub:'இணையதள முகவரி இலவசமாக இருந்தாலும், பதிவு செய்யப்பட்ட வர்த்தக முத்திரை ஒரு பெயரைத் தடுக்கலாம். உலகளாவிய தேடலில் தொடங்கி, பின் உங்கள் நாட்டைச் சரிபாருங்கள். சரியான பெயரைத் தேடி, உங்கள் வணிகத்திற்குப் பொருந்தும் வகுப்பைச் சரிபாருங்கள்.',
tm_wipo:'WIPO உலகளாவிய பிராண்ட் தரவுத்தளம்',tm_wipo_d:'உலகளாவிய — பல நாடுகளில் ஒரே தேடல்',tm_us:'அமெரிக்கா — USPTO',tm_us_d:'அதிகாரப்பூர்வ அமெரிக்க கூட்டாட்சி வர்த்தக முத்திரை தேடல்',tm_eu:'ஐரோப்பிய ஒன்றியம் — EUIPO',tm_eu_d:'அதிகாரப்பூர்வ EU வர்த்தக முத்திரை தேடல் (eSearch)',tm_uk:'ஐக்கிய இராச்சியம் — IPO',tm_uk_d:'அதிகாரப்பூர்வ UK வர்தக முத்திரை தேடல்',tm_in:'இந்தியா — IP India',tm_in_d:'அதிகாரப்பூர்வ இந்திய வர்த்தக முத்திரை பதிவு தேடல்',tm_ae:'UAE — பொருளாதார அமைச்சகம்',tm_ae_d:'அதிகாரப்பூர்வ UAE வர்த்தக முத்திரை விசாரணை சேவை',tm_ca:'கனடா — CIPO',tm_ca_d:'அதிகாரப்பூர்வ கனடிய வர்த்தக முத்திரை தேடல்',tm_au:'ஆஸ்திரேலியா — IP Australia',tm_au_d:'அதிகாரப்பூர்வ ஆஸ்திரேலிய வர்த்தக முத்திரை தேடல்',tm_dir:'வேறு எந்த நாடும் — WIPO கோப்பகம்',tm_dir_d:'உங்கள் நாட்டின் அதிகாரப்பூர்வ வர்த்தக முத்திரை அலுவலகத்தைக் கண்டறியுங்கள்',
cta_h:'பெயர் இலவசமாகத் தெரிகிறதா?',cta_p:'இலவசப் பெயரை யாரும் எந்த நேரத்திலும் எடுக்கலாம் — வேகமாகச் செயல்படுங்கள். டொமைனைப் பதிவு செய்து, பின் உங்கள் பிராண்டை ஆன்லைனில் கொண்டு வாருங்கள்.',cta_btn:'WebTechQo இல் இலவசமாக இணையதளம் உருவாக்குங்கள் →',
share_h:'இது பயனுள்ளதாக இருந்ததா?',share_p:'புதிதாக எதையாவது தொடங்கும் நண்பருக்கு AvailQo ஐ அனுப்புங்கள்.',share_btn:'↗ AvailQo ஐப் பகிருங்கள்',
share_title:'AvailQo — உங்கள் பெயர் காலியாக உள்ளதா?',share_text:'ஒரு பிராண்ட் பெயர், திரைப்படத் தலைப்பு அல்லது குழந்தைப் பெயர் காலியாக உள்ளதா எனச் சரிபாருங்கள் — டொமைன்கள், சமூகக் கைப்பிடிகள் மற்றும் வர்த்தக முத்திரை தேடல்கள் ஒரே இலவச சோதனையில்.',toast_copied:'இணைப்பு நகலெடுக்கப்பட்டது — எங்கும் பகிருங்கள்.',toast_copy_link:'இந்த இணைப்பை நகலெடுங்கள்: ',install_help:'நிறுவ: உலாவி மெனுவைத் திறந்து “Add to Home screen” என்பதைத் தட்டுங்கள். 100% இலவசம். இது இந்த இணையதளத்தை மட்டும் உங்கள் தொலைபேசியில் ஒரு செயலியாகச் சேர்க்கும் — வேறு எதுவும் நிறுவப்படாது. பதிவு இல்லை, எப்போது வேண்டுமானாலும் நீக்கலாம்.',
m_verdict:'{name} ஐச் சரிபார்க்கிறது — கீழே உள்ள ஒவ்வொரு முடிவையும் திறங்கள். இந்தத் தலைப்பில் (அல்லது மிக நெருக்கமான ஒன்றில்) ஏற்கனவே வெளியான அல்லது அறிவிக்கப்பட்ட திரைப்படம் இருந்தால், அது அங்கே தெரியும்.',m_sec_h:'இந்தத் திரைப்படத் தலைப்பு ஏற்கனவே பயன்படுத்தப்பட்டதா?',m_sec_sub:'திரைப்படத் தரவுத்தளங்கள் மற்றும் வீடியோ தளங்கள் — அதே அல்லது ஒத்த தலைப்பில் உள்ள திரைப்படத்தைக் கண்டறிய வேகமான வழி.',m_imdb_d:'உலகின் மிகப்பெரிய திரைப்படத் தரவுத்தளம்',m_wiki_d:'இந்தத் தலைப்பில் உள்ள திரைப்படங்கள் மற்றும் கட்டுரைகள்',m_yt_d:'இந்தத் தலைப்பில் உள்ள டிரெய்லர்கள், டீசர்கள் மற்றும் முழுத் திரைப்படங்கள்',m_google_d:'இந்தத் தலைப்பை ஒரு திரைப்படமாக சரியான சொற்றொடர் வலைத் தேடல்',m_note:'இந்தியாவில், திரைப்படத் தலைப்புகள் அறிவிப்புக்கு முன் திரைப்படத் தயாரிப்பாளர் குழுக்கள் மற்றும் சேம்பர்களிலும் பதிவு செய்யப்படுகின்றன (எடுத்துக்காட்டாக South Indian Film Chamber மற்றும் Tamil Film Producers Council). இது முதல் சோதனை மட்டுமே — உங்கள் தயாரிப்பாளர் குழுவிடம் உறுதிப்படுத்துங்கள், மேலே உள்ள வர்த்தக முத்திரை தேடல்களையும் செய்யுங்கள்.',
b_verdict:'{name} ஐத் தேடுகிறது — அதன் பொருள், தோற்றம் மற்றும் புகழுக்கு கீழே உள்ள நம்பகமான ஆதாரங்களைப் பயன்படுத்துங்கள். நாங்கள் ஒருபோதும் பொருள்களைக் கற்பனை செய்வதில்லை.',b_sec1_h:'பொருள் & தோற்றம்',b_sec1_sub:'நிறுவப்பட்ட பெயர் குறிப்புகள் — பெயரின் பொருள், அது எங்கிருந்து வந்தது, அது போன்ற பெயர்கள்.',b_btn_lookup:'பார்',b_google_d:'“{name}” பெயரின் பொருள் மற்றும் தோற்றம், பல ஆதாரங்களில்',b_sec2_h:'அரிதானதா பொதுவானதா?',b_sec2_sub:'புகழ் நாடு மற்றும் ஆண்டுக்கு ஏற்ப மாறும். பெயர் எவ்வளவு பரவலாகப் பயன்படுத்தப்படுகிறது என்பதை இவை காட்டுகின்றன.',b_btn_charts:'விளக்கப்படங்கள்',b_common_d:'{name} இன் தற்போதைய பயன்பாடு, புகழ்பெற்ற ஒரே பெயரினர் மற்றும் போக்குகள்',b_note:'பெயர்களின் பொருள்கள் மொழிகள் மற்றும் மரபுகளுக்கு இடையே வேறுபடும், ஆதாரங்கள் சில நேரங்களில் உடன்படாது. ஒன்றுக்கு மேற்பட்ட ஆதாரங்களைச் சரிபார்த்து, முடிவெடுப்பதற்கு முன் உங்கள் சொந்த மொழி மற்றும் கலாச்சாரத்தில் பொருளை எடைபோடுங்கள்.',
u_sec_h:'ஒவ்வொரு தளத்திலும் இந்தப் பயனர் பெயர்',u_sec_sub:'ஒவ்வொன்றையும் தட்டுங்கள்: சுயவிவரம் திறந்தால், @{handle} அங்கே எடுக்கப்பட்டது; “கிடைக்கவில்லை” என்றால், பெரும்பாலும் இலவசம்.',u_note:'Discord பெயர்களை பொது இணைப்பால் சரிபார்க்க முடியாது — செயலிக்குள் பெயரைச் சேர்த்து முயற்சிக்கவும்.',varu_h:'அது எடுக்கப்பட்டிருந்தால், இவற்றை முயற்சிக்கவும்',varu_sub:'நெருங்கிய மாறுபாடுகள் — எதையும் தட்டி அந்தப் பெயரைச் சரிபாருங்கள்.',
a_sec_h:'இந்தப் பெயரில் ஏற்கனவே உள்ள செயலிகள்',a_sec_sub:'இரண்டு பெரிய செயலி கடைகளிலும் இந்த சரியான பெயரைத் தேடுங்கள்.',a_play_d:'Google Play Store இல் இந்தப் பெயரில் உள்ள செயலிகள்',a_ios_d:'Apple App Store இல் இந்தப் பெயரில் உள்ள செயலிகள்',a_google_d:'“{name}” செயலிக்கான சரியான பெயர் வலைத் தேடல்',a_note:'கடைகளில் ஒரே பெயரில் பல செயலிகள் இருக்கலாம், ஆனால் ஒரு வர்த்தக முத்திரை உங்களைத் தடுக்கலாம் — மேலே உள்ள வர்த்தக முத்திரை சோதனை இங்கும் பொருந்தும்.',
bk_sec_h:'இந்தத் தலைப்பில் ஏற்கனவே உள்ள நூல்கள்',bk_sec_sub:'வெளியிடப்பட்ட நூல்களின் மிகப்பெரிய பட்டியல்களில் இந்த சரியான தலைப்பைத் தேடுங்கள்.',bk_amazon_d:'Amazon Books இல் இந்தத் தலைப்பில் உள்ள நூல்கள்',bk_gbooks_d:'Google Books இல் இந்தத் தலைப்பில் உள்ள நூல்கள்',bk_isbn_d:'ISBN தரவுத்தளத்தில் தலைப்பைத் தேடுங்கள்',bk_note:'நூல் தலைப்புகள் பொதுவாகப் பதிப்புரிமையால் பாதுகாக்கப்படுவதில்லை, ஆனால் ஒரு புகழ்பெற்ற தொடர் அல்லது வர்த்தக முத்திரை பெற்ற தலைப்பு இன்னும் சிக்கலை ஏற்படுத்தலாம்.',
bd_sec_h:'இந்தப் பெயரில் ஏற்கனவே நிகழ்த்தும் கலைஞர்கள்',bd_sec_sub:'இசை தளங்களில் இந்த சரியான பெயரைத் தேடுங்கள்.',bd_spotify_d:'Spotify இல் இந்தப் பெயரில் உள்ள கலைஞர்கள்',bd_yt_d:'YouTube இல் இந்தப் பெயரில் உள்ள கலைஞர்கள் மற்றும் சேனல்கள்',bd_apple_d:'Apple Music இல் இந்தப் பெயரில் உள்ள கலைஞர்கள்',bd_google_d:'“{name}” இசைக்குழு அல்லது கலைஞருக்கான சரியான பெயர் வலைத் தேடல்',bd_note:'இரண்டு கலைஞர்கள் ஒரே பெயரைப் பகிர்ந்தால் ரசிகர்கள் குழம்புவார்கள், தளங்கள் உங்களை இணைத்துவிடலாம் — தனித்துவமான பெயர் பாதுகாப்பானது.',
p_sec_h:'இந்த கேமர்டேக் ஏற்கனவே பயன்பாட்டில் உள்ளதா?',p_sec_sub:'ஒவ்வொன்றையும் தட்டுங்கள்: ஒரு சுயவிவரம் அல்லது வீரர் தோன்றினால், டேக் எடுக்கப்பட்டிருக்கலாம்.',p_steam_d:'இந்தப் பெயரில் உள்ள Steam சமூக சுயவிவரம்',p_steamsearch_d:'இந்தப் பெயருக்கான Steam பயனர் தேடல்',p_xbox_d:'Xbox தளத்தில் இந்தப் பெயரைத் தேடுங்கள்',p_ps_d:'PlayStation தளத்தில் இந்தப் பெயரைத் தேடுங்கள்',
pet_ideas_h:'அழகான செல்லப்பிராணி பெயர் யோசனைகள்',pet_ideas_sub:'மேலே பயன்படுத்த எந்தப் பெயரையும் தட்டுங்கள்.',game_ideas_h:'ஸ்டைலான கேமர்டேக் யோசனைகள்',game_ideas_sub:'அது ஏற்கனவே பயன்பாட்டில் உள்ளதா எனச் சரிபார்க்க எந்த டேக்கையும் தட்டுங்கள்.'
};
I18N.ar={
menu_home:'الرئيسية',menu_how:'كيف تعمل الفحوصات',menu_faq:'الأسئلة الشائعة',menu_privacy:'سياسة الخصوصية',menu_techqo:'أنشئ موقعًا — WebTechQo',menu_more:'مواقع مجانية أخرى',
hero_a:'هل اسمك',hero_b:'متاح؟',hero_sub:'فحص واحد لاسم تجاري أو عنوان فيلم أو اسم طفل — النطاقات وأسماء التواصل الاجتماعي والشركات الموجودة وعمليات البحث الرسمية في العلامات التجارية.',
tab_business:'اسم العلامة',tab_movie:'عنوان فيلم',tab_baby:'اسم طفل',tab_username:'اسم مستخدم',tab_app:'اسم تطبيق',tab_book:'عنوان كتاب',tab_band:'فرقة / فنان',tab_pet:'حيوانات وألعاب',
ph_business:'اكتب اسم علامة أو شركة',btn_check_name:'افحص الاسم',hint_business:'يفحص النطاقات مباشرة عبر 15 امتدادًا — .com و.net و.in و.co.in و.co و.app و.dev و.page و.store و.online و.site و.tech و.xyz و.biz و.blog — إضافة إلى أسماء التواصل الاجتماعي والشركات التي تستخدم الاسم وقواعد بيانات العلامات التجارية الرسمية.',
ph_movie:'اكتب عنوان فيلم',btn_check_title:'افحص العنوان',hint_movie:'يبحث في IMDb وWikipedia وYouTube وGoogle ليرى إن كان فيلم بهذا العنوان — أو عنوان مشابه جدًا — موجودًا بالفعل.',
ph_baby:'اكتب اسم طفل',btn_check_baby:'افحص الاسم',hint_baby:'ابحث عن معنى الاسم وأصله، واعرف إن كان نادرًا أم شائعًا — من مصادر أسماء موثوقة، وليس مخترعًا أبدًا.',
ph_username:'اكتب اسم مستخدم',btn_check_user:'افحص اسم المستخدم',hint_username:'اسم مستخدم واحد عبر Instagram وTikTok وYouTube وX وTwitch وReddit — اضغط كل ملف للتحقق.',
ph_app:'اكتب اسم تطبيق',btn_check_app:'افحص اسم التطبيق',hint_app:'يبحث في متجر Google Play ومتجر Apple App Store عن تطبيقات تحمل هذا الاسم بالضبط.',
ph_book:'اكتب عنوان كتاب',btn_check_book:'افحص العنوان',hint_book:'يبحث في Amazon Books وGoogle Books وقاعدة بيانات ISBN عن كتب تحمل هذا العنوان بالفعل.',
ph_band:'اكتب اسم فرقة أو فنان',btn_check_band:'افحص الاسم',hint_band:'يبحث في Spotify وYouTube وApple Music وGoogle عن فنانين يؤدون بهذا الاسم بالضبط.',
ph_pet:'اكتب اسم حيوان أو اسم لاعب',btn_check_pet:'افحص اسم اللاعب',hint_pet:'لأسماء اللاعبين: روابط سريعة لمعرفة إن كان الاسم مستخدمًا في Steam وXbox وPlayStation. للحيوانات: اختر اسمًا تحبه بالأسفل.',
ideas_h:'تحتاج عنوانًا جديدًا؟',ideas_sub:'أفكار عناوين قصيرة ومعبرة — بنكهات تاميلية وإنجليزية. اضغط أي فكرة لفحصها.',
how_h:'كيف تعمل الفحوصات',faq_h:'الأسئلة الشائعة',footer_desc:'فاحص مجاني لتوفر الأسماء للعلامات التجارية وعناوين الأفلام وأسماء الأطفال.',
pwa_t:'احصل على تطبيق AvailQo — مجاني تمامًا، دون الحاجة إلى Play Store.',pwa_note:'مجاني 100%. يضيف هذا الموقع فقط كتطبيق على هاتفك — ولن يتم تثبيت أي شيء آخر. لا تسجيل، ويمكن إزالته في أي وقت.',
install:'تثبيت',notnow:'ليس الآن',share:'مشاركة',install_app:'تثبيت التطبيق',
honest_strong:'ملاحظة صادقة:',honest:'AvailQo فحص أول سريع — وليس تصريحًا قانونيًا. للحصول على رأي نهائي بشأن العلامات التجارية، استشر محامي علامات تجارية أو محاسبًا قانونيًا.',
err_short_biz:'يرجى كتابة اسم من حرفين أو رقمين على الأقل — أي اسم يخطر ببالك، كما تكتبه تمامًا.',err_short_movie:'يرجى كتابة عنوان فيلم من حرفين على الأقل.',err_short_baby:'يرجى كتابة اسم من حرفين على الأقل.',err_short_user:'يرجى كتابة اسم مستخدم من حرفين على الأقل.',err_short_app:'يرجى كتابة اسم تطبيق من حرفين على الأقل.',err_short_book:'يرجى كتابة عنوان كتاب من حرفين على الأقل.',err_short_band:'يرجى كتابة اسم من حرفين على الأقل.',err_short_pet:'يرجى كتابة اسم أو اسم لاعب من حرفين على الأقل.',
checking_name:'جارٍ فحص {name} — تظهر الإجابات الأسرع أولًا…',checking_btn:'جارٍ الفحص…',
sec_domains:'النطاقات — هل عنوان الموقع متاح؟',sec_domains_sub:'يُسأل السجل الرسمي لكل امتداد مباشرة — وهو السجل نفسه الذي يراه المتجر عند شراء الاسم.',
chip_available:'متاح',chip_taken:'محجوز',chip_unknown:'تعذر التحقق',chip_checking:'جارٍ الفحص…',
v_good:'✅ خبر سار — {dom} متاح. ومن الامتدادات الـ{total} التي فحصناها، {free} مجانية أيضًا. قبل أن يعجبك الاسم، أجرِ بسرعة فحوصات التواصل الاجتماعي والشركات والعلامات التجارية بالأسفل.',
v_bad:'❌ {dom} محجوز بالفعل من شخص آخر. وما زالت {free} امتدادات أخرى مجانية. نفحص بالأسفل صيغًا قريبة من اسمك — وفحص العلامة التجارية الآن أهم.',
v_meh:'⚠️ تعذر التحقق من {dom} الآن — لم يرد السجل. وتأكد أن {free} امتدادات أخرى مجانية. انتظر قليلًا واضغط “افحص الاسم” مجددًا.',
unknown_note:'لم ترد بعض السجلات هذه المرة. لا شيء هنا مُخمن — اضغط “افحص الاسم” مجددًا لإعادة محاولة الناقص.',
var_h:'صيغ قريبة — تم فحصها مباشرة',var_sub:'الفكرة نفسها باسم مختلف قليلًا. اضغط الأخضر لفحصه بالكامل.',var_checking:'جارٍ الفحص…',var_available:'متاح',var_taken:'محجوز',var_unknown:'تعذر التحقق',var_none:'لا توجد أي من هذه الصيغ مجانية أيضًا — جرّب كلمة مختلفة أو إملاءً مختلفًا أو اسمًا من كلمتين.',
sec_social:'أسماء التواصل الاجتماعي',sec_social_sub:'لا يمكن لأي موقع فحصها تلقائيًا، لذا اضغط كل واحد: إن فُتح ملف، فالاسم @{handle} محجوز هناك؛ وإن ظهر “غير موجود”، فهو على الأرجح مجاني.',
sec_company:'هل تستخدم شركة هذا الاسم بالفعل؟',sec_company_sub:'شاهد من يتاجر أو ينشر أو مسجل بالفعل بهذا الاسم بالضبط.',
co_google:'Google — بحث بالاسم الدقيق',co_google_d:'نتائج الويب للاسم الدقيق “{name}”',co_mca:'MCA — فحص اسم شركة / LLP',co_mca_d:'الهند — فحص الاسم في سجل الشركات الرسمي (مجاني، دون تسجيل دخول)',
btn_check:'افحص',btn_search:'ابحث',btn_open:'افتح',
tm_h:'العلامة التجارية — افحص بلدك',tm_sub:'يمكن لعلامة تجارية مسجلة أن تحظر اسمًا حتى لو كان عنوان الموقع مجانيًا. ابدأ بالبحث العالمي، ثم افحص بلدك. ابحث بالاسم الدقيق، وافحص الفئة التي تناسب عملك.',
tm_wipo:'قاعدة بيانات WIPO العالمية للعلامات',tm_wipo_d:'عالمي — بحث واحد عبر بلدان كثيرة في آن واحد',tm_us:'الولايات المتحدة — USPTO',tm_us_d:'البحث الرسمي الفيدرالي الأمريكي في العلامات التجارية',tm_eu:'الاتحاد الأوروبي — EUIPO',tm_eu_d:'البحث الرسمي في علامات الاتحاد الأوروبي (eSearch)',tm_uk:'المملكة المتحدة — IPO',tm_uk_d:'البحث الرسمي في علامات المملكة المتحدة',tm_in:'الهند — IP India',tm_in_d:'البحث الرسمي في سجل العلامات التجارية الهندي',tm_ae:'الإمارات — وزارة الاقتصاد',tm_ae_d:'خدمة الاستعلام الرسمية عن العلامات التجارية في الإمارات',tm_ca:'كندا — CIPO',tm_ca_d:'البحث الرسمي الكندي في العلامات التجارية',tm_au:'أستراليا — IP Australia',tm_au_d:'البحث الرسمي الأسترالي في العلامات التجارية',tm_dir:'أي بلد آخر — دليل WIPO',tm_dir_d:'ابحث عن مكتب العلامات التجارية الرسمي في بلدك',
cta_h:'يبدو الاسم متاحًا؟',cta_p:'يمكن لأي شخص أخذ اسم مجاني في أي وقت — تحرك بسرعة. سجّل النطاق، ثم ضع علامتك على الإنترنت.',cta_btn:'أنشئ موقعك مجانًا على WebTechQo ←',
share_h:'وجدت هذا مفيدًا؟',share_p:'مرّر AvailQo إلى صديق يبدأ شيئًا جديدًا.',share_btn:'↗ شارك AvailQo',
share_title:'AvailQo — هل اسمك متاح؟',share_text:'افحص إن كان اسم علامة أو عنوان فيلم أو اسم طفل متاحًا — النطاقات وأسماء التواصل والعلامات التجارية في فحص مجاني واحد.',toast_copied:'تم نسخ الرابط — شاركه في أي مكان.',toast_copy_link:'انسخ هذا الرابط: ',install_help:'للتثبيت: افتح قائمة المتصفح واضغط “Add to Home screen”. مجاني 100%. يضيف هذا الموقع فقط كتطبيق على هاتفك — ولن يتم تثبيت أي شيء آخر. لا تسجيل، ويمكن إزالته في أي وقت.',
m_verdict:'جارٍ فحص {name} — افتح كل نتيجة بالأسفل. إن كان فيلم صدر أو أُعلن بهذا العنوان (أو قريب جدًا منه) موجودًا، فسيظهر هناك.',m_sec_h:'هل استُخدم عنوان هذا الفيلم؟',m_sec_sub:'قواعد بيانات الأفلام ومنصات الفيديو — أسرع طريقة لرصد فيلم موجود بالعنوان نفسه أو مشابه.',m_imdb_d:'أكبر قاعدة بيانات أفلام في العالم',m_wiki_d:'أفلام ومقالات أفلام بهذا العنوان',m_yt_d:'مقاطع دعائية وتشويقية وأفلام كاملة بهذا العنوان',m_google_d:'بحث ويب بالعبارة الدقيقة لهذا العنوان كفيلم',m_note:'في الهند، تُسجل عناوين الأفلام أيضًا لدى مجالس وغرف منتجي الأفلام (مثل South Indian Film Chamber وTamil Film Producers Council) قبل الإعلان عن الفيلم. هذا فحص أول فقط — أكّد مع مجلس المنتجين لديك، وأجرِ أيضًا عمليات بحث العلامات التجارية أعلاه.',
b_verdict:'جارٍ البحث عن {name} — استخدم المصادر الموثوقة بالأسفل لمعناه وأصله وشعبيته. لا نخترع المعاني أبدًا.',b_sec1_h:'المعنى والأصل',b_sec1_sub:'مراجع أسماء راسخة — ما يعنيه الاسم ومن أين جاء وأسماء مشابهة له.',b_btn_lookup:'ابحث',b_google_d:'معنى اسم “{name}” وأصله عبر المصادر',b_sec2_h:'نادر أم شائع؟',b_sec2_sub:'تتغير الشعبية حسب البلد والسنة. تُظهر هذه مدى انتشار الاسم لتقرر إن كان يبدو نادرًا أم مألوفًا.',b_btn_charts:'عرض الرسوم',b_common_d:'الاستخدام الحالي للاسم {name} والمشاهير الذين يحملونه والاتجاهات',b_note:'تختلف معاني الأسماء بين اللغات والتقاليد، وتختلف المصادر أحيانًا. افحص أكثر من مصدر، ووازن المعنى في لغتك وثقافتك قبل أن تقرر.',
u_sec_h:'اسم المستخدم هذا على كل منصة',u_sec_sub:'اضغط كل واحد: إن فُتح ملف، فالاسم @{handle} محجوز هناك؛ وإن ظهر “غير موجود”، فهو على الأرجح مجاني.',u_note:'لا يمكن فحص أسماء Discord عبر رابط عام — جرّب إضافة الاسم داخل التطبيق.',varu_h:'إن كان محجوزًا، جرّب هذه',varu_sub:'صيغ قريبة — اضغط أي واحدة لفحص ذلك الاسم.',
a_sec_h:'تطبيقات موجودة بهذا الاسم',a_sec_sub:'ابحث عن هذا الاسم بالضبط في كلا متجري التطبيقات الكبيرين.',a_play_d:'تطبيقات بهذا الاسم في Google Play Store',a_ios_d:'تطبيقات بهذا الاسم في Apple App Store',a_google_d:'بحث ويب بالاسم الدقيق عن تطبيق “{name}”',a_note:'يمكن أن تتشارك تطبيقات كثيرة الاسم نفسه في المتاجر، لكن علامة تجارية قد تحظرك — ينطبق فحص العلامة التجارية أعلاه هنا أيضًا.',
bk_sec_h:'كتب موجودة بهذا العنوان',bk_sec_sub:'ابحث عن هذا العنوان بالضبط في أكبر فهارس الكتب المنشورة.',bk_amazon_d:'كتب بهذا العنوان في Amazon Books',bk_gbooks_d:'كتب بهذا العنوان في Google Books',bk_isbn_d:'ابحث عن العنوان في قاعدة بيانات ISBN',bk_note:'عناوين الكتب عادة غير محمية بحقوق النشر، لكن سلسلة مشهورة أو عنوانًا مسجلًا كعلامة تجارية قد يسبب مشكلة.',
bd_sec_h:'فنانون يؤدون بهذا الاسم',bd_sec_sub:'ابحث عن هذا الاسم بالضبط عبر منصات الموسيقى.',bd_spotify_d:'فنانون بهذا الاسم في Spotify',bd_yt_d:'فنانون وقنوات بهذا الاسم في YouTube',bd_apple_d:'فنانون بهذا الاسم في Apple Music',bd_google_d:'بحث ويب بالاسم الدقيق عن فرقة أو فنان “{name}”',bd_note:'إن شارك فنانان الاسم نفسه يرتبك المعجبون وقد تدمجكما المنصات — الاسم الفريد أكثر أمانًا.',
p_sec_h:'هل اسم اللاعب هذا مستخدم؟',p_sec_sub:'اضغط كل واحد: إن ظهر ملف أو لاعب، فالاسم على الأرجح محجوز.',p_steam_d:'ملف مجتمع Steam بهذا الاسم',p_steamsearch_d:'بحث مستخدمي Steam عن هذا الاسم',p_xbox_d:'ابحث عن هذا الاسم في موقع Xbox',p_ps_d:'ابحث عن هذا الاسم في موقع PlayStation',
pet_ideas_h:'أفكار أسماء حيوانات لطيفة',pet_ideas_sub:'اضغط أي اسم لاستخدامه أعلاه.',game_ideas_h:'أفكار أسماء لاعبين أنيقة',game_ideas_sub:'اضغط أي اسم لفحص ما إن كان مستخدمًا.'
};
I18N.es={
menu_home:'Inicio',menu_how:'Cómo funcionan las comprobaciones',menu_faq:'Preguntas frecuentes',menu_privacy:'Política de privacidad',menu_techqo:'Crea un sitio web — WebTechQo',menu_more:'Más sitios gratuitos',
hero_a:'¿Tu nombre está',hero_b:'libre?',hero_sub:'Una sola comprobación para un nombre comercial, un título de película o un nombre de bebé: dominios, usuarios en redes sociales, empresas existentes y búsquedas oficiales de marcas.',
tab_business:'Nombre de marca',tab_movie:'Título de película',tab_baby:'Nombre de bebé',tab_username:'Usuario',tab_app:'Nombre de app',tab_book:'Título de libro',tab_band:'Banda / Artista',tab_pet:'Mascotas y Gaming',
ph_business:'Escribe un nombre de marca o empresa',btn_check_name:'Comprobar nombre',hint_business:'Comprueba dominios en vivo en 15 extensiones — .com, .net, .in, .co.in, .co, .app, .dev, .page, .store, .online, .site, .tech, .xyz, .biz y .blog — además de usuarios en redes sociales, empresas que ya usan el nombre y bases de datos oficiales de marcas.',
ph_movie:'Escribe un título de película',btn_check_title:'Comprobar título',hint_movie:'Busca en IMDb, Wikipedia, YouTube y Google si ya existe una película con este título, o uno muy parecido.',
ph_baby:'Escribe un nombre de bebé',btn_check_baby:'Comprobar nombre',hint_baby:'Consulta el significado y el origen del nombre, y si es raro o común, desde fuentes de nombres establecidas, nunca inventado.',
ph_username:'Escribe un nombre de usuario',btn_check_user:'Comprobar usuario',hint_username:'Un mismo usuario en Instagram, TikTok, YouTube, X, Twitch y Reddit: toca cada perfil para confirmarlo.',
ph_app:'Escribe un nombre de app',btn_check_app:'Comprobar nombre',hint_app:'Busca en Google Play Store y Apple App Store apps que ya usen este nombre exacto.',
ph_book:'Escribe un título de libro',btn_check_book:'Comprobar título',hint_book:'Busca en Amazon Books, Google Books y la base de datos ISBN libros que ya lleven este título.',
ph_band:'Escribe un nombre de banda o artista',btn_check_band:'Comprobar nombre',hint_band:'Busca en Spotify, YouTube, Apple Music y Google artistas que ya actúen con este nombre exacto.',
ph_pet:'Escribe un nombre de mascota o gamertag',btn_check_pet:'Comprobar gamertag',hint_pet:'Para gamertags: enlaces rápidos para ver si la etiqueta ya se usa en Steam, Xbox y PlayStation. Para mascotas: elige abajo un nombre que te encante.',
ideas_h:'¿Necesitas un título nuevo?',ideas_sub:'Ideas de títulos cortos y evocadores, con sabores tamil e inglés. Toca cualquiera para comprobarlo.',
how_h:'Cómo funcionan las comprobaciones',faq_h:'Preguntas frecuentes',footer_desc:'comprobador gratuito de disponibilidad de nombres para marcas, títulos de películas y nombres de bebé.',
pwa_t:'Obtén la app de AvailQo: totalmente gratis, sin Play Store.',pwa_note:'100% gratis. Solo añade este sitio web como una app en tu teléfono; no se instalará nada más. Sin registro, elimínala cuando quieras.',
install:'Instalar',notnow:'Ahora no',share:'Compartir',install_app:'Instalar app',
honest_strong:'Nota honesta:',honest:'AvailQo es una primera comprobación rápida, no una autorización legal. Para una opinión final sobre marcas, consulta a un abogado de marcas o a un asesor.',
err_short_biz:'Escribe un nombre de al menos 2 letras o números: cualquier nombre que tengas en mente, tal como lo escribirías.',err_short_movie:'Escribe un título de película de al menos 2 caracteres.',err_short_baby:'Escribe un nombre de al menos 2 letras.',err_short_user:'Escribe un usuario de al menos 2 caracteres.',err_short_app:'Escribe un nombre de app de al menos 2 caracteres.',err_short_book:'Escribe un título de libro de al menos 2 caracteres.',err_short_band:'Escribe un nombre de al menos 2 caracteres.',err_short_pet:'Escribe un nombre o etiqueta de al menos 2 caracteres.',
checking_name:'Comprobando {name}: las respuestas más rápidas aparecen primero…',checking_btn:'Comprobando…',
sec_domains:'Dominios: ¿está libre la dirección web?',sec_domains_sub:'Preguntado en vivo al registro oficial de cada extensión: el mismo registro que vería una tienda al comprar el nombre.',
chip_available:'Disponible',chip_taken:'Ocupado',chip_unknown:'No se pudo verificar',chip_checking:'Comprobando…',
v_good:'✅ Buenas noticias: {dom} está disponible. De las {total} extensiones que comprobamos, {free} también están libres. Antes de enamorarte del nombre, haz rápidamente las comprobaciones de redes sociales, empresas y marcas de abajo.',
v_bad:'❌ {dom} ya lo tiene otra persona. Otras {free} extensiones siguen libres. Abajo comprobamos variaciones cercanas de tu nombre, y la comprobación de marca importa aún más ahora.',
v_meh:'⚠️ No pudimos verificar {dom} ahora mismo: el registro no respondió. Otras {free} extensiones están confirmadas como libres. Espera un momento y pulsa de nuevo «Comprobar nombre».',
unknown_note:'Algunos registros no respondieron esta vez. Nada aquí es una suposición: pulsa «Comprobar nombre» de nuevo para reintentar los que faltan.',
var_h:'Variaciones cercanas, comprobadas en vivo',var_sub:'La misma idea, un nombre ligeramente distinto. Toca una verde para comprobarla por completo.',var_checking:'comprobando…',var_available:'Disponible',var_taken:'Ocupado',var_unknown:'No se pudo verificar',var_none:'Ninguna de estas variaciones está libre tampoco: prueba otra palabra, otra ortografía o un nombre de dos palabras.',
sec_social:'Nombres en redes sociales',sec_social_sub:'Ningún sitio puede comprobarlos automáticamente, así que toca cada uno: si se abre un perfil, el nombre @{handle} está ocupado allí; si dice «no encontrado», probablemente esté libre.',
sec_company:'¿Ya usa una empresa este nombre?',sec_company_sub:'Mira quién ya comercia, publica o está registrado con este nombre exacto.',
co_google:'Google: búsqueda del nombre exacto',co_google_d:'Resultados web del nombre exacto «{name}»',co_mca:'MCA: comprobación de nombre de empresa / LLP',co_mca_d:'India: comprobación oficial de nombres en el registro de empresas (gratis, sin iniciar sesión)',
btn_check:'Comprobar',btn_search:'Buscar',btn_open:'Abrir',
tm_h:'Marca registrada: comprueba tu país',tm_sub:'Una marca registrada puede bloquear un nombre aunque la dirección web esté libre. Empieza con la búsqueda mundial y luego comprueba tu país. Busca el nombre exacto y comprueba la clase que corresponde a tu negocio.',
tm_wipo:'Base de datos mundial de marcas de la OMPI',tm_wipo_d:'Mundial: una búsqueda en muchos países a la vez',tm_us:'Estados Unidos — USPTO',tm_us_d:'Búsqueda oficial federal de marcas de EE. UU.',tm_eu:'Unión Europea — EUIPO',tm_eu_d:'Búsqueda oficial de marcas de la UE (eSearch)',tm_uk:'Reino Unido — IPO',tm_uk_d:'Búsqueda oficial de marcas del Reino Unido',tm_in:'India — IP India',tm_in_d:'Búsqueda oficial en el registro de marcas de la India',tm_ae:'EAU — Ministerio de Economía',tm_ae_d:'Servicio oficial de consulta de marcas de los EAU',tm_ca:'Canadá — CIPO',tm_ca_d:'Búsqueda oficial canadiense de marcas',tm_au:'Australia — IP Australia',tm_au_d:'Búsqueda oficial australiana de marcas',tm_dir:'Cualquier otro país: directorio de la OMPI',tm_dir_d:'Encuentra la oficina oficial de marcas de tu país',
cta_h:'¿El nombre parece libre?',cta_p:'Cualquiera puede tomar un nombre libre en cualquier momento: actúa rápido. Registra el dominio y luego pon tu marca en línea.',cta_btn:'Crea tu sitio web gratis en WebTechQo →',
share_h:'¿Te resultó útil?',share_p:'Pasa AvailQo a un amigo que esté empezando algo.',share_btn:'↗ Compartir AvailQo',
share_title:'AvailQo: ¿tu nombre está libre?',share_text:'Comprueba si un nombre de marca, un título de película o un nombre de bebé está libre: dominios, usuarios en redes y marcas en una sola comprobación gratuita.',toast_copied:'Enlace copiado: compártelo donde quieras.',toast_copy_link:'Copia este enlace: ',install_help:'Para instalar: abre el menú de tu navegador y toca «Añadir a pantalla de inicio». 100% gratis. Solo añade este sitio web como una app en tu teléfono; no se instalará nada más. Sin registro, elimínala cuando quieras.',
m_verdict:'Comprobando {name}: abre cada resultado de abajo. Si ya existe una película estrenada o anunciada con este título (o uno muy parecido), aparecerá allí.',m_sec_h:'¿Ya se usó este título de película?',m_sec_sub:'Bases de datos de cine y plataformas de video: la forma más rápida de detectar una película existente con el mismo título o uno parecido.',m_imdb_d:'La base de datos de cine más grande del mundo',m_wiki_d:'Películas y artículos de cine con este título',m_yt_d:'Tráileres, avances y películas completas con este título',m_google_d:'Búsqueda web de frase exacta de este título como película',m_note:'En la India, los títulos de películas también se registran en los consejos y cámaras de productores (por ejemplo, la South Indian Film Chamber y el Tamil Film Producers Council) antes de anunciar una película. Esto es solo una primera comprobación: confírmalo con tu consejo de productores y haz también las búsquedas de marcas de arriba.',
b_verdict:'Buscando {name}: usa las fuentes fiables de abajo para su significado, origen y popularidad. Nunca inventamos significados.',b_sec1_h:'Significado y origen',b_sec1_sub:'Referencias de nombres establecidas: qué significa el nombre, de dónde viene y nombres parecidos.',b_btn_lookup:'Consultar',b_google_d:'Significado y origen del nombre «{name}», en varias fuentes',b_sec2_h:'¿Raro o común?',b_sec2_sub:'La popularidad cambia según el país y el año. Esto muestra qué tan usado es el nombre, para que juzgues si suena raro o familiar.',b_btn_charts:'Ver gráficos',b_common_d:'Uso actual, famosos con el mismo nombre y tendencias de {name}',b_note:'los significados de los nombres difieren entre idiomas y tradiciones, y las fuentes a veces no coinciden. Comprueba más de una fuente y valora el significado en tu propio idioma y cultura antes de decidir.',
u_sec_h:'Este usuario en cada plataforma',u_sec_sub:'Toca cada uno: si se abre un perfil, el nombre @{handle} está ocupado allí; si dice «no encontrado», probablemente esté libre.',u_note:'Los nombres de Discord no se pueden comprobar con un enlace público: prueba a añadir el nombre dentro de la app.',varu_h:'Si está ocupado, prueba estos',varu_sub:'Variaciones cercanas: toca cualquiera para comprobar ese nombre.',
a_sec_h:'Apps existentes con este nombre',a_sec_sub:'Busca este nombre exacto en las dos grandes tiendas de apps.',a_play_d:'Apps con este nombre en Google Play Store',a_ios_d:'Apps con este nombre en Apple App Store',a_google_d:'Búsqueda web del nombre exacto de la app «{name}»',a_note:'muchas apps pueden compartir un nombre en las tiendas, pero una marca registrada aún puede bloquearte: la comprobación de marcas de arriba también aplica aquí.',
bk_sec_h:'Libros existentes con este título',bk_sec_sub:'Busca este título exacto en los mayores catálogos de libros publicados.',bk_amazon_d:'Libros con este título en Amazon Books',bk_gbooks_d:'Libros con este título en Google Books',bk_isbn_d:'Busca el título en la base de datos ISBN',bk_note:'los títulos de libros no suelen estar protegidos por derechos de autor, pero una serie famosa o un título registrado como marca aún pueden causar problemas.',
bd_sec_h:'Artistas que ya actúan con este nombre',bd_sec_sub:'Busca este nombre exacto en las plataformas de música.',bd_spotify_d:'Artistas con este nombre en Spotify',bd_yt_d:'Artistas y canales con este nombre en YouTube',bd_apple_d:'Artistas con este nombre en Apple Music',bd_google_d:'Búsqueda web del nombre exacto de la banda o artista «{name}»',bd_note:'si dos artistas comparten el mismo nombre, los fans se confunden y las plataformas pueden fusionarlos: un nombre único es más seguro.',
p_sec_h:'¿Ya se usa este gamertag?',p_sec_sub:'Toca cada uno: si aparece un perfil o jugador, la etiqueta probablemente esté ocupada.',p_steam_d:'Perfil de la comunidad de Steam con este nombre',p_steamsearch_d:'Búsqueda de usuarios de Steam para este nombre',p_xbox_d:'Busca este nombre en el sitio de Xbox',p_ps_d:'Busca este nombre en el sitio de PlayStation',
pet_ideas_h:'Ideas de nombres lindos para mascotas',pet_ideas_sub:'Toca cualquier nombre para usarlo arriba.',game_ideas_h:'Ideas de gamertags con estilo',game_ideas_sub:'Toca cualquier etiqueta para comprobar si ya se usa.'
};
I18N.ur={
menu_home:'ہوم',menu_how:'چیک کیسے کام کرتے ہیں',menu_faq:'عام سوالات',menu_privacy:'رازداری کی پالیسی',menu_techqo:'ویب سائٹ بنائیں — WebTechQo',menu_more:'مزید مفت سائٹس',
hero_a:'کیا آپ کا نام',hero_b:'خالی ہے؟',hero_sub:'کاروباری نام، فلم کے عنوان یا بچے کے نام کے لیے ایک ہی چیک — ڈومینز، سوشل ہینڈلز، موجودہ کمپنیاں اور سرکاری ٹریڈ مارک تلاش۔',
tab_business:'برانڈ نام',tab_movie:'فلم کا عنوان',tab_baby:'بچے کا نام',tab_username:'صارف نام',tab_app:'ایپ کا نام',tab_book:'کتاب کا عنوان',tab_band:'بینڈ / فنکار',tab_pet:'پالتو اور گیمنگ',
ph_business:'برانڈ یا کمپنی کا نام لکھیں',btn_check_name:'نام چیک کریں',hint_business:'15 ایکسٹینشنز میں ڈومینز لائیو چیک کرتا ہے — .com، .net، .in، .co.in، .co، .app، .dev، .page، .store، .online، .site، .tech، .xyz، .biz اور .blog — ساتھ سوشل ہینڈلز، نام پہلے سے استعمال کرنے والی کمپنیاں اور سرکاری ٹریڈ مارک ڈیٹا بیس۔',
ph_movie:'فلم کا عنوان لکھیں',btn_check_title:'عنوان چیک کریں',hint_movie:'IMDb، Wikipedia، YouTube اور Google پر تلاش کرتا ہے کہ اس — یا اس سے بہت ملتے جلتے — عنوان کی فلم پہلے سے موجود ہے یا نہیں۔',
ph_baby:'بچے کا نام لکھیں',btn_check_baby:'نام چیک کریں',hint_baby:'نام کے معنی اور اصل دیکھیں، اور جانیں کہ یہ نایاب ہے یا عام — مستند نام ذرائع سے، کبھی من گھڑت نہیں۔',
ph_username:'صارف نام لکھیں',btn_check_user:'صارف نام چیک کریں',hint_username:'ایک ہی صارف نام Instagram، TikTok، YouTube، X، Twitch اور Reddit پر — تصدیق کے لیے ہر پروفائل پر ٹیپ کریں۔',
ph_app:'ایپ کا نام لکھیں',btn_check_app:'ایپ کا نام چیک کریں',hint_app:'Google Play Store اور Apple App Store میں اسی نام کی موجودہ ایپس تلاش کرتا ہے۔',
ph_book:'کتاب کا عنوان لکھیں',btn_check_book:'عنوان چیک کریں',hint_book:'Amazon Books، Google Books اور ISBN ڈیٹا بیس میں اس عنوان کی موجودہ کتابیں تلاش کرتا ہے۔',
ph_band:'بینڈ یا فنکار کا نام لکھیں',btn_check_band:'نام چیک کریں',hint_band:'Spotify، YouTube، Apple Music اور Google میں اسی نام سے پرفارم کرنے والے فنکار تلاش کرتا ہے۔',
ph_pet:'پالتو کا نام یا گیمر ٹیگ لکھیں',btn_check_pet:'گیمر ٹیگ چیک کریں',hint_pet:'گیمر ٹیگز کے لیے: Steam، Xbox اور PlayStation پر ٹیگ پہلے سے استعمال میں ہے یا نہیں دیکھنے کے تیز روابط۔ پالتو جانوروں کے لیے: نیچے سے پسندیدہ نام چنیں۔',
ideas_h:'نیا عنوان چاہیے؟',ideas_sub:'مختصر، پُراثر عنوان کے خیالات — تامل اور انگریزی انداز۔ چیک کرنے کے لیے کسی پر بھی ٹیپ کریں۔',
how_h:'چیک کیسے کام کرتے ہیں',faq_h:'اکثر پوچھے جانے والے سوالات',footer_desc:'برانڈز، فلم کے عنوانات اور بچوں کے ناموں کے لیے مفت نام دستیابی چیکر۔',
pwa_t:'AvailQo ایپ حاصل کریں — بالکل مفت، Play Store کی ضرورت نہیں۔',pwa_note:'100% مفت۔ یہ صرف اس ویب سائٹ کو آپ کے فون پر ایپ کے طور پر شامل کرتا ہے — اور کچھ بھی انسٹال نہیں ہوگا۔ کوئی سائن اپ نہیں، کسی بھی وقت ہٹائیں۔',
install:'انسٹال کریں',notnow:'ابھی نہیں',share:'شیئر کریں',install_app:'ایپ انسٹال کریں',
honest_strong:'ایماندارانہ نوٹ:',honest:'AvailQo ایک تیز پہلا چیک ہے — قانونی منظوری نہیں۔ حتمی ٹریڈ مارک رائے کے لیے ٹریڈ مارک وکیل یا CA سے مشورہ کریں۔',
err_short_biz:'براہ کرم کم از کم 2 حروف یا اعداد والا نام لکھیں — جو بھی نام ذہن میں ہے، بالکل ویسا ہی لکھیں۔',err_short_movie:'براہ کرم کم از کم 2 حروف والا فلم کا عنوان لکھیں۔',err_short_baby:'براہ کرم کم از کم 2 حروف والا نام لکھیں۔',err_short_user:'براہ کرم کم از کم 2 حروف والا صارف نام لکھیں۔',err_short_app:'براہ کرم کم از کم 2 حروف والا ایپ کا نام لکھیں۔',err_short_book:'براہ کرم کم از کم 2 حروف والا کتاب کا عنوان لکھیں۔',err_short_band:'براہ کرم کم از کم 2 حروف والا نام لکھیں۔',err_short_pet:'براہ کرم کم از کم 2 حروف والا نام یا ٹیگ لکھیں۔',
checking_name:'{name} چیک ہو رہا ہے — تیز ترین جوابات پہلے آتے ہیں…',checking_btn:'چیک ہو رہا ہے…',
sec_domains:'ڈومینز — کیا ویب سائٹ کا پتہ خالی ہے؟',sec_domains_sub:'ہر ایکسٹینشن کی سرکاری رجسٹری سے لائیو پوچھا گیا — وہی ریکارڈ جو نام خریدتے وقت دکان دیکھتی ہے۔',
chip_available:'دستیاب ہے',chip_taken:'لیا جا چکا ہے',chip_unknown:'تصدیق نہیں ہو سکی',chip_checking:'چیک ہو رہا ہے…',
v_good:'✅ خوشخبری — {dom} دستیاب ہے۔ ہم نے جن {total} ایکسٹینشنز کو چیک کیا ان میں سے {free} بھی مفت ہیں۔ نام پسند کرنے سے پہلے نیچے سوشل، کمپنی اور ٹریڈ مارک چیک بھی جلدی کر لیں۔',
v_bad:'❌ {dom} پہلے سے کسی اور کے پاس ہے۔ {free} دیگر ایکسٹینشنز اب بھی مفت ہیں۔ نیچے ہم آپ کے نام کی قریبی صورتیں چیک کر رہے ہیں — اور اب ٹریڈ مارک چیک اور بھی اہم ہے۔',
v_meh:'⚠️ {dom} کی ابھی تصدیق نہیں ہو سکی — رجسٹری نے جواب نہیں دیا۔ {free} دیگر ایکسٹینشنز کے مفت ہونے کی تصدیق ہو گئی ہے۔ تھوڑا انتظار کر کے دوبارہ “نام چیک کریں” دبائیں۔',
unknown_note:'کچھ رجسٹریوں نے اس بار جواب نہیں دیا۔ یہاں کچھ بھی اندازے سے نہیں لکھا گیا — چھوٹے ہوئے دوبارہ آزمانے کے لیے “نام چیک کریں” دبائیں۔',
var_h:'قریبی صورتیں — لائیو چیک شدہ',var_sub:'وہی خیال، تھوڑا مختلف نام۔ مکمل چیک کے لیے سبز والے پر ٹیپ کریں۔',var_checking:'چیک ہو رہا ہے…',var_available:'دستیاب ہے',var_taken:'لیا جا چکا ہے',var_unknown:'تصدیق نہیں ہو سکی',var_none:'ان صورتوں میں سے کوئی بھی مفت نہیں — کوئی دوسرا لفظ، مختلف ہجے یا دو لفظوں والا نام آزمائیں۔',
sec_social:'سوشل میڈیا نام',sec_social_sub:'انہیں کوئی ویب سائٹ خودکار طور پر چیک نہیں کر سکتی، اس لیے ہر ایک پر ٹیپ کریں: اگر پروفائل کھلے تو وہاں @{handle} نام لیا جا چکا ہے؛ اگر “not found” آئے تو غالباً مفت ہے۔',
sec_company:'کیا کوئی کمپنی پہلے سے یہ نام استعمال کر رہی ہے؟',sec_company_sub:'دیکھیں کہ اسی نام سے کون پہلے سے تجارت، اشاعت یا رجسٹریشن کر رہا ہے۔',
co_google:'Google — عین نام کی تلاش',co_google_d:'عین نام “{name}” کے ویب نتائج',co_mca:'MCA — کمپنی / LLP نام چیک',co_mca_d:'بھارت — سرکاری کمپنی رجسٹر نام چیک (مفت، لاگ ان نہیں)',
btn_check:'چیک کریں',btn_search:'تلاش کریں',btn_open:'کھولیں',
tm_h:'ٹریڈ مارک — اپنا ملک چیک کریں',tm_sub:'رجسٹرڈ ٹریڈ مارک نام روک سکتا ہے چاہے ویب سائٹ کا پتہ مفت ہو۔ عالمی تلاش سے شروع کریں، پھر اپنا ملک چیک کریں۔ عین نام تلاش کریں، اور اپنے کاروبار سے میل کھانے والا درجہ (class) چیک کریں۔',
tm_wipo:'WIPO عالمی برانڈ ڈیٹا بیس',tm_wipo_d:'عالمی — ایک تلاش میں کئی ممالک ایک ساتھ',tm_us:'امریکہ — USPTO',tm_us_d:'سرکاری امریکی وفاقی ٹریڈ مارک تلاش',tm_eu:'یورپی یونین — EUIPO',tm_eu_d:'سرکاری EU ٹریڈ مارک تلاش (eSearch)',tm_uk:'برطانیہ — IPO',tm_uk_d:'سرکاری برطانوی ٹریڈ مارک تلاش',tm_in:'بھارت — IP India',tm_in_d:'سرکاری بھارتی ٹریڈ مارک رجسٹر تلاش',tm_ae:'متحدہ عرب امارات — وزارت معیشت',tm_ae_d:'سرکاری UAE ٹریڈ مارک انکوائری سروس',tm_ca:'کینیڈا — CIPO',tm_ca_d:'سرکاری کینیڈین ٹریڈ مارک تلاش',tm_au:'آسٹریلیا — IP Australia',tm_au_d:'سرکاری آسٹریلوی ٹریڈ مارک تلاش',tm_dir:'کوئی اور ملک — WIPO ڈائریکٹری',tm_dir_d:'اپنے ملک کا سرکاری ٹریڈ مارک دفتر تلاش کریں',
cta_h:'نام مفت لگ رہا ہے؟',cta_p:'مفت نام کوئی بھی کسی بھی وقت لے سکتا ہے — تیزی سے قدم اٹھائیں۔ ڈومین رجسٹر کریں، پھر اپنا برانڈ آن لائن لائیں۔',cta_btn:'WebTechQo پر مفت ویب سائٹ بنائیں ←',
share_h:'یہ مفید لگا؟',share_p:'AvailQo کسی ایسے دوست کو بھیجیں جو کچھ نیا شروع کر رہا ہے۔',share_btn:'↗ AvailQo شیئر کریں',
share_title:'AvailQo — کیا آپ کا نام خالی ہے؟',share_text:'چیک کریں کہ برانڈ نام، فلم کا عنوان یا بچے کا نام خالی ہے یا نہیں — ڈومینز، سوشل ہینڈلز اور ٹریڈ مارک تلاش ایک ہی مفت چیک میں۔',toast_copied:'لنک کاپی ہو گیا — کہیں بھی شیئر کریں۔',toast_copy_link:'یہ لنک کاپی کریں: ',install_help:'انسٹال کرنے کے لیے: براؤزر مینو کھول کر “Add to Home screen” پر ٹیپ کریں۔ 100% مفت۔ یہ صرف اس ویب سائٹ کو آپ کے فون پر ایپ کے طور پر شامل کرتا ہے — اور کچھ بھی انسٹال نہیں ہوگا۔ کوئی سائن اپ نہیں، کسی بھی وقت ہٹائیں۔',
m_verdict:'{name} چیک ہو رہا ہے — نیچے ہر نتیجہ کھولیں۔ اگر اس عنوان (یا اس سے بہت قریب) کی فلم پہلے سے ریلیز یا اعلان شدہ موجود ہے تو وہ وہاں نظر آئے گی۔',m_sec_h:'کیا یہ فلم کا عنوان پہلے استعمال ہو چکا ہے؟',m_sec_sub:'فلم ڈیٹا بیس اور ویڈیو پلیٹ فارم — اسی یا ملتے جلتے عنوان کی موجودہ فلم تلاش کرنے کا تیز ترین طریقہ۔',m_imdb_d:'دنیا کا سب سے بڑا فلم ڈیٹا بیس',m_wiki_d:'اس عنوان کی فلمیں اور فلم مضامین',m_yt_d:'اس عنوان کے ٹریلرز، ٹیزرز اور مکمل فلمیں',m_google_d:'اس عنوان کی فلم کے طور پر عین فقرے کی ویب تلاش',m_note:'بھارت میں فلم کے عنوانات اعلان سے پہلے فلم پروڈیوسرز کونسلز اور چیمبرز میں بھی رجسٹر ہوتے ہیں (مثلاً South Indian Film Chamber اور Tamil Film Producers Council)۔ یہ صرف پہلا چیک ہے — اپنی پروڈیوسرز کونسل سے تصدیق کریں، اور اوپر والی ٹریڈ مارک تلاشیں بھی کریں۔',
b_verdict:'{name} تلاش ہو رہا ہے — اس کے معنی، اصل اور مقبولیت کے لیے نیچے بھروسے مند ذرائع استعمال کریں۔ ہم معنی کبھی نہیں گھڑتے۔',b_sec1_h:'معنی اور اصل',b_sec1_sub:'مستند نام حوالہ جات — نام کا مطلب، یہ کہاں سے آیا، اور اس جیسے نام۔',b_btn_lookup:'دیکھیں',b_google_d:'“{name}” نام کے معنی اور اصل، متعدد ذرائع میں',b_sec2_h:'نایاب یا عام؟',b_sec2_sub:'مقبولیت ملک اور سال کے لحاظ سے بدلتی ہے۔ یہ دکھاتے ہیں کہ نام کتنا عام استعمال ہوتا ہے تاکہ آپ فیصلہ کر سکیں کہ یہ نایاب لگتا ہے یا مانوس۔',b_btn_charts:'چارٹ دیکھیں',b_common_d:'{name} کا موجودہ استعمال، مشہور ہم نام اور رجحانات',b_note:'ناموں کے معنی زبانوں اور روایات میں مختلف ہوتے ہیں، اور ذرائع کبھی کبھی متفق نہیں ہوتے۔ ایک سے زیادہ ذرائع چیک کریں، اور فیصلے سے پہلے اپنی زبان اور ثقافت میں معنی تولیں۔',
u_sec_h:'ہر پلیٹ فارم پر یہ صارف نام',u_sec_sub:'ہر ایک پر ٹیپ کریں: اگر پروفائل کھلے تو وہاں @{handle} لیا جا چکا ہے؛ اگر “not found” آئے تو غالباً مفت ہے۔',u_note:'Discord نام عوامی لنک سے چیک نہیں ہو سکتے — ایپ کے اندر نام شامل کر کے آزمائیں۔',varu_h:'اگر لیا جا چکا ہو تو یہ آزمائیں',varu_sub:'قریبی صورتیں — اس نام کو چیک کرنے کے لیے کسی پر بھی ٹیپ کریں۔',
a_sec_h:'اس نام کی موجودہ ایپس',a_sec_sub:'دونوں بڑے ایپ اسٹورز میں یہی نام تلاش کریں۔',a_play_d:'Google Play Store میں اس نام کی ایپس',a_ios_d:'Apple App Store میں اس نام کی ایپس',a_google_d:'ایپ “{name}” کے عین نام کی ویب تلاش',a_note:'اسٹورز میں کئی ایپس ایک ہی نام رکھ سکتی ہیں، لیکن ٹریڈ مارک پھر بھی آپ کو روک سکتا ہے — اوپر والا ٹریڈ مارک چیک یہاں بھی لاگو ہوتا ہے۔',
bk_sec_h:'اس عنوان کی موجودہ کتابیں',bk_sec_sub:'شائع شدہ کتابوں کے سب سے بڑے کیٹلاگ میں یہی عنوان تلاش کریں۔',bk_amazon_d:'Amazon Books میں اس عنوان کی کتابیں',bk_gbooks_d:'Google Books میں اس عنوان کی کتابیں',bk_isbn_d:'ISBN ڈیٹا بیس میں عنوان تلاش کریں',bk_note:'کتاب کے عنوانات عموماً کاپی رائٹ سے محفوظ نہیں ہوتے، لیکن مشہور سلسلہ یا ٹریڈ مارک شدہ عنوان پھر بھی مسئلہ بن سکتا ہے۔',
bd_sec_h:'اس نام سے پرفارم کرنے والے فنکار',bd_sec_sub:'موسیقی پلیٹ فارمز پر یہی نام تلاش کریں۔',bd_spotify_d:'Spotify میں اس نام کے فنکار',bd_yt_d:'YouTube میں اس نام کے فنکار اور چینلز',bd_apple_d:'Apple Music میں اس نام کے فنکار',bd_google_d:'بینڈ یا فنکار “{name}” کے عین نام کی ویب تلاش',bd_note:'اگر دو فنکار ایک ہی نام رکھیں تو مداح الجھتے ہیں اور پلیٹ فارم آپ کو ملا سکتے ہیں — منفرد نام زیادہ محفوظ ہے۔',
p_sec_h:'کیا یہ گیمر ٹیگ پہلے سے استعمال میں ہے؟',p_sec_sub:'ہر ایک پر ٹیپ کریں: اگر پروفائل یا کھلاڑی نظر آئے تو ٹیگ غالباً لیا جا چکا ہے۔',p_steam_d:'اس نام کا Steam کمیونٹی پروفائل',p_steamsearch_d:'اس نام کے لیے Steam صارف تلاش',p_xbox_d:'Xbox سائٹ پر یہ نام تلاش کریں',p_ps_d:'PlayStation سائٹ پر یہ نام تلاش کریں',
pet_ideas_h:'پیارے پالتو ناموں کے خیالات',pet_ideas_sub:'اوپر استعمال کرنے کے لیے کسی نام پر ٹیپ کریں۔',game_ideas_h:'اسٹائلش گیمر ٹیگ خیالات',game_ideas_sub:'یہ پہلے سے استعمال میں ہے یا نہیں چیک کرنے کے لیے کسی ٹیگ پر ٹیپ کریں۔'
};
Object.assign(I18N.en,{tab_username:'Username',tab_app:'App Name',tab_book:'Book Title',tab_band:'Band / Artist',tab_pet:'Pet & Gaming',
ph_username:'Type a username',btn_check_user:'Check username',hint_username:'One username, checked across Instagram, TikTok, YouTube, X, Twitch and Reddit — tap each profile to confirm.',err_short_user:'Please type a username with at least 2 characters.',
u_sec_h:'This username on every platform',u_sec_sub:"Tap each one: if a profile opens, @{handle} is taken there; if it says “not found”, it is likely free.",u_note:"Discord names can't be checked by a public link — try adding the name inside the app.",varu_h:'Taken? Try these instead',varu_sub:'Close variations — tap any one to check that name.',
ph_app:'Type an app name',btn_check_app:'Check app name',hint_app:'Searches the Google Play Store and Apple App Store for apps already using this exact name.',err_short_app:'Please type an app name with at least 2 characters.',
a_sec_h:'Existing apps with this name',a_sec_sub:'Search both big app stores for this exact name.',a_play_d:'Apps with this name on the Google Play Store',a_ios_d:'Apps with this name on the Apple App Store',a_google_d:'Exact-name web search for the app “{name}”',a_note:'many apps can share one name in the stores, but a trademark can still block you — the trademark check above applies here too.',
ph_book:'Type a book title',btn_check_book:'Check title',hint_book:'Searches Amazon Books, Google Books and the ISBN database for books already carrying this title.',err_short_book:'Please type a book title with at least 2 characters.',
bk_sec_h:'Existing books with this title',bk_sec_sub:'Search the biggest catalogues of published books for this exact title.',bk_amazon_d:'Books with this title on Amazon Books',bk_gbooks_d:'Books with this title on Google Books',bk_isbn_d:'Search the title in the ISBN database',bk_note:"book titles usually aren't protected by copyright, but a famous series or a trademarked title can still cause trouble.",
ph_band:'Type a band or artist name',btn_check_band:'Check name',hint_band:'Searches Spotify, YouTube, Apple Music and Google for artists already performing under this exact name.',err_short_band:'Please type a name with at least 2 characters.',
bd_sec_h:'Artists already performing with this name',bd_sec_sub:'Search the music platforms for this exact name.',bd_spotify_d:'Artists with this name on Spotify',bd_yt_d:'Artists and channels with this name on YouTube',bd_apple_d:'Artists with this name on Apple Music',bd_google_d:'Exact-name web search for the band or artist “{name}”',bd_note:'if two artists share one name, fans get confused and platforms may merge you — a unique name is safer.',
ph_pet:'Type a pet name or gamertag',btn_check_pet:'Check gamertag',hint_pet:'For gamertags: quick links to see whether the tag is already used on Steam, Xbox and PlayStation. For pets: just pick a name you love below.',err_short_pet:'Please type a name or tag with at least 2 characters.',
p_sec_h:'Is this gamertag already used?',p_sec_sub:'Tap each one: if a profile or player shows up, the tag is probably taken.',p_steam_d:'Steam community profile with this name',p_steamsearch_d:'Steam user search for this name',p_xbox_d:'Search this name on the Xbox site',p_ps_d:'Search this name on the PlayStation site',
pet_ideas_h:'Cute pet name ideas',pet_ideas_sub:'Tap any name to use it above.',game_ideas_h:'Stylish gamertag ideas',game_ideas_sub:'Tap any tag to check whether it is already used.'});
Object.assign(I18N.hi,{tab_username:'उपयोगकर्ता नाम',tab_app:'ऐप का नाम',tab_book:'किताब का शीर्षक',tab_band:'बैंड / कलाकार',tab_pet:'पालतू और गेमिंग',
ph_username:'उपयोगकर्ता नाम लिखें',btn_check_user:'उपयोगकर्ता नाम जाँचें',hint_username:'एक ही उपयोगकर्ता नाम Instagram, TikTok, YouTube, X, Twitch और Reddit पर — पुष्टि के लिए हर प्रोफ़ाइल पर टैप करें।',err_short_user:'कृपया कम से कम 2 अक्षरों वाला उपयोगकर्ता नाम लिखें।',
u_sec_h:'हर प्लेटफ़ॉर्म पर यह उपयोगकर्ता नाम',u_sec_sub:'हर एक पर टैप करें: अगर प्रोफ़ाइल खुले तो वहाँ @{handle} लिया जा चुका है; अगर “not found” आए तो संभवतः मुफ़्त है।',u_note:'Discord नाम सार्वजनिक लिंक से नहीं जाँचे जा सकते — ऐप के अंदर नाम जोड़कर आज़माएँ।',varu_h:'लिया जा चुका है? ये आज़माएँ',varu_sub:'नज़दीकी रूप — उस नाम को जाँचने के लिए किसी पर भी टैप करें।',
ph_app:'ऐप का नाम लिखें',btn_check_app:'ऐप का नाम जाँचें',hint_app:'Google Play Store और Apple App Store में इसी नाम की मौजूदा ऐप्स खोजता है।',err_short_app:'कृपया कम से कम 2 अक्षरों वाला ऐप नाम लिखें।',
a_sec_h:'इस नाम की मौजूदा ऐप्स',a_sec_sub:'दोनों बड़े ऐप स्टोर में यही नाम खोजें।',a_play_d:'Google Play Store में इस नाम की ऐप्स',a_ios_d:'Apple App Store में इस नाम की ऐप्स',a_google_d:'ऐप “{name}” की ठीक-नाम वेब खोज',a_note:'स्टोर में कई ऐप्स एक ही नाम रख सकती हैं, लेकिन ट्रेडमार्क फिर भी आपको रोक सकता है — ऊपर की ट्रेडमार्क जाँच यहाँ भी लागू होती है।',
ph_book:'किताब का शीर्षक लिखें',btn_check_book:'शीर्षक जाँचें',hint_book:'Amazon Books, Google Books और ISBN डेटाबेस में इस शीर्षक की मौजूदा किताबें खोजता है।',err_short_book:'कृपया कम से कम 2 अक्षरों वाला किताब शीर्षक लिखें।',
bk_sec_h:'इस शीर्षक की मौजूदा किताबें',bk_sec_sub:'प्रकाशित किताबों के सबसे बड़े कैटलॉग में यही शीर्षक खोजें।',bk_amazon_d:'Amazon Books में इस शीर्षक की किताबें',bk_gbooks_d:'Google Books में इस शीर्षक की किताबें',bk_isbn_d:'ISBN डेटाबेस में शीर्षक खोजें',bk_note:'किताब के शीर्षक आमतौर पर कॉपीराइट से सुरक्षित नहीं होते, लेकिन कोई प्रसिद्ध श्रृंखला या ट्रेडमार्क वाला शीर्षक फिर भी समस्या बन सकता है।',
ph_band:'बैंड या कलाकार का नाम लिखें',btn_check_band:'नाम जाँचें',hint_band:'Spotify, YouTube, Apple Music और Google में इसी नाम से प्रदर्शन करने वाले कलाकार खोजता है।',err_short_band:'कृपया कम से कम 2 अक्षरों वाला नाम लिखें।',
bd_sec_h:'इस नाम से पहले से प्रदर्शन करने वाले कलाकार',bd_sec_sub:'संगीत प्लेटफ़ॉर्म पर यही नाम खोजें।',bd_spotify_d:'Spotify पर इस नाम के कलाकार',bd_yt_d:'YouTube पर इस नाम के कलाकार और चैनल',bd_apple_d:'Apple Music पर इस नाम के कलाकार',bd_google_d:'बैंड या कलाकार “{name}” की ठीक-नाम वेब खोज',bd_note:'अगर दो कलाकार एक ही नाम रखते हैं तो प्रशंसक भ्रमित होते हैं और प्लेटफ़ॉर्म आपको मिला सकते हैं — अनूठा नाम ज़्यादा सुरक्षित है।',
ph_pet:'पालतू का नाम या गेमरटैग लिखें',btn_check_pet:'गेमरटैग जाँचें',hint_pet:'गेमरटैग के लिए: Steam, Xbox और PlayStation पर टैग पहले से इस्तेमाल में है या नहीं, देखने के तेज़ लिंक। पालतू के लिए: नीचे से पसंदीदा नाम चुनें।',err_short_pet:'कृपया कम से कम 2 अक्षरों वाला नाम या टैग लिखें।',
p_sec_h:'क्या यह गेमरटैग पहले से इस्तेमाल में है?',p_sec_sub:'हर एक पर टैप करें: अगर प्रोफ़ाइल या खिलाड़ी दिखे तो टैग संभवतः लिया जा चुका है।',p_steam_d:'इस नाम का Steam समुदाय प्रोफ़ाइल',p_steamsearch_d:'इस नाम की Steam उपयोगकर्ता खोज',p_xbox_d:'Xbox साइट पर यह नाम खोजें',p_ps_d:'PlayStation साइट पर यह नाम खोजें',
pet_ideas_h:'प्यारे पालतू नाम विचार',pet_ideas_sub:'ऊपर इस्तेमाल करने के लिए किसी नाम पर टैप करें।',game_ideas_h:'स्टाइलिश गेमरटैग विचार',game_ideas_sub:'यह पहले से इस्तेमाल में है या नहीं जाँचने के लिए किसी टैग पर टैप करें।'});

/* ---- v4 keys: result groups, summaries, .ae check-yourself ---- */
Object.assign(I18N.en,{grp_live:'Checked live',grp_live_sub:'Checked just now by AvailQo from official sources — these are real results.',grp_self:'Check yourself',grp_self_sub:'No tool can verify these automatically. Tap each link and look for yourself — a link is not a result.',sum_next_biz:'Next steps: tap the social and company links below to check them yourself, then run the official trademark search for your country.',sum_tm_note:'Remember: a free domain is NOT trademark clearance — a registered trademark can still block this name.',btn_check_on:'Check on {name}',btn_lookup_on:'Look up on {name}',ae_h:'.ae — the UAE domain',ae_sub:'The .ae registry (aeDA, part of TDRA) has no public live check, so AvailQo cannot verify .ae names. Use the official aeDA Whois Check — it answers “Available” or “Not available”.',ae_name:'.ae — aeDA Whois Check',ae_d:'Official .ae registry check for {name}',u_sum:'Tap each profile below: if it opens, @{handle} is taken there; if it says “not found”, the name is likely free.',a_sum:'Search both app stores below for apps already using “{name}” — if one exists, it will show up there.',bk_sum:'Search the book catalogues below for books already carrying the title “{name}”.',bd_sum:'Search the music platforms below for artists already performing as “{name}”.',p_sum:'Tap each platform below: if a profile or player with the tag “{name}” shows up, it is probably taken.'});
Object.assign(I18N.hi,{grp_live:'लाइव जाँचा गया',grp_live_sub:'AvailQo ने इन्हें अभी-अभी आधिकारिक स्रोतों से जाँचा है — ये असली परिणाम हैं।',grp_self:'खुद जाँचें',grp_self_sub:'इन्हें कोई टूल अपने आप सत्यापित नहीं कर सकता। हर लिंक पर टैप करके खुद देखें — लिंक अपने आप में परिणाम नहीं है।',sum_next_biz:'अगले कदम: नीचे सोशल और कंपनी लिंक पर टैप करके खुद जाँचें, फिर अपने देश की आधिकारिक ट्रेडमार्क खोज चलाएँ।',sum_tm_note:'याद रखें: मुफ़्त डोमेन ट्रेडमार्क मंज़ूरी नहीं है — पंजीकृत ट्रेडमार्क फिर भी इस नाम को रोक सकता है।',btn_check_on:'{name} पर जाँचें',btn_lookup_on:'{name} पर देखें',ae_h:'.ae — UAE डोमेन',ae_sub:'.ae रजिस्ट्री (aeDA, TDRA का हिस्सा) कोई सार्वजनिक लाइव जाँच नहीं देती, इसलिए AvailQo .ae नाम सत्यापित नहीं कर सकता। आधिकारिक aeDA Whois Check का उपयोग करें — यह “Available” या “Not available” जवाब देता है।',ae_name:'.ae — aeDA Whois Check',ae_d:'{name} के लिए आधिकारिक .ae रजिस्ट्री जाँच',u_sum:'नीचे हर प्रोफ़ाइल पर टैप करें: अगर खुले तो वहाँ @{handle} लिया जा चुका है; अगर “not found” आए तो नाम संभवतः मुफ़्त है।',a_sum:'नीचे दोनों ऐप स्टोर में “{name}” नाम की मौजूदा ऐप्स खोजें — अगर कोई होगी, तो वहाँ दिखेगी।',bk_sum:'नीचे किताब कैटलॉग में “{name}” शीर्षक की मौजूदा किताबें खोजें।',bd_sum:'नीचे संगीत प्लेटफ़ॉर्म पर “{name}” नाम से प्रदर्शन करने वाले कलाकार खोजें।',p_sum:'नीचे हर प्लेटफ़ॉर्म पर टैप करें: अगर “{name}” टैग वाला प्रोफ़ाइल या खिलाड़ी दिखे, तो वह संभवतः लिया जा चुका है।'});
Object.assign(I18N.ta,{grp_live:'நேரடியாகச் சரிபார்க்கப்பட்டது',grp_live_sub:'AvailQo இவற்றை இப்போதே அதிகாரப்பூர்வ ஆதாரங்களிலிருந்து சரிபார்த்தது — இவை உண்மையான முடிவுகள்.',grp_self:'நீங்களே சரிபாருங்கள்',grp_self_sub:'இவற்றை எந்தக் கருவியும் தானாகச் சரிபார்க்க முடியாது. ஒவ்வொரு இணைப்பையும் தட்டி நீங்களே பாருங்கள் — இணைப்பு என்பது முடிவு அல்ல.',sum_next_biz:'அடுத்த படிகள்: கீழே உள்ள சமூக மற்றும் நிறுவன இணைப்புகளைத் தட்டி நீங்களே சரிபாருங்கள், பின் உங்கள் நாட்டின் அதிகாரப்பூர்வ வர்த்தக முத்திரை தேடலைச் செய்யுங்கள்.',sum_tm_note:'நினைவில் கொள்ளுங்கள்: இலவச டொமைன் என்பது வர்த்தக முத்திரை அனுமதி அல்ல — பதிவு செய்யப்பட்ட வர்த்தக முத்திரை இந்தப் பெயரை இன்னும் தடுக்கலாம்.',btn_check_on:'{name} இல் சரிபார்',btn_lookup_on:'{name} இல் பார்',ae_h:'.ae — UAE டொமைன்',ae_sub:'.ae பதிவகம் (aeDA, TDRA இன் பகுதி) பொது நேரடி சோதனையை வழங்காது, எனவே AvailQo .ae பெயர்களைச் சரிபார்க்க முடியாது. அதிகாரப்பூர்வ aeDA Whois Check ஐப் பயன்படுத்துங்கள் — அது “Available” அல்லது “Not available” என்று பதிலளிக்கும்.',ae_name:'.ae — aeDA Whois Check',ae_d:'{name} க்கான அதிகாரப்பூர்வ .ae பதிவக சோதனை',u_sum:'கீழே உள்ள ஒவ்வொரு சுயவிவரத்தையும் தட்டுங்கள்: திறந்தால், @{handle} அங்கே எடுக்கப்பட்டது; “கிடைக்கவில்லை” என்றால், பெயர் பெரும்பாலும் இலவசம்.',a_sum:'“{name}” என்ற பெயரில் ஏற்கனவே உள்ள செயலிகளைக் கீழே உள்ள இரண்டு செயலி கடைகளிலும் தேடுங்கள் — இருந்தால் அங்கே தெரியும்.',bk_sum:'“{name}” என்ற தலைப்பில் ஏற்கனவே உள்ள நூல்களைக் கீழே உள்ள நூல் பட்டியல்களில் தேடுங்கள்.',bd_sum:'“{name}” என்ற பெயரில் ஏற்கனவே நிகழ்த்தும் கலைஞர்களைக் கீழே உள்ள இசை தளங்களில் தேடுங்கள்.',p_sum:'கீழே உள்ள ஒவ்வொரு தளத்தையும் தட்டுங்கள்: “{name}” டேக்குடன் சுயவிவரம் அல்லது வீரர் தெரிந்தால், அது பெரும்பாலும் எடுக்கப்பட்டது.'});
Object.assign(I18N.ar,{grp_live:'تم التحقق مباشرة',grp_live_sub:'تحقق AvailQo من هذه العناصر الآن من مصادر رسمية — هذه نتائج حقيقية.',grp_self:'تحقق بنفسك',grp_self_sub:'لا تستطيع أي أداة التحقق من هذه العناصر تلقائيًا. اضغط كل رابط وانظر بنفسك — الرابط نفسه ليس نتيجة.',sum_next_biz:'الخطوات التالية: اضغط روابط التواصل الاجتماعي والشركات أدناه للتحقق بنفسك، ثم أجرِ بحث العلامات التجارية الرسمي في بلدك.',sum_tm_note:'تذكّر: النطاق المجاني ليس تصريحًا لعلامة تجارية — قد تمنع علامة تجارية مسجلة هذا الاسم رغم ذلك.',btn_check_on:'تحقق على {name}',btn_lookup_on:'ابحث على {name}',ae_h:'.ae — نطاق الإمارات',ae_sub:'لا يوفر سجل .ae ‏(aeDA، جزء من TDRA) فحصًا مباشرًا عامًا، لذا لا يستطيع AvailQo التحقق من أسماء .ae. استخدم فحص Whois الرسمي من aeDA — يجيب بـ«Available» أو «Not available».',ae_name:'.ae — فحص Whois من aeDA',ae_d:'الفحص الرسمي لسجل .ae عن {name}',u_sum:'اضغط كل ملف أدناه: إذا فُتح، فإن @{handle} محجوز هناك؛ وإذا ظهر «غير موجود»، فالاسم غالبًا متاح.',a_sum:'ابحث في متجري التطبيقات أدناه عن تطبيقات تستخدم «{name}» — إن وجدت ستظهر هناك.',bk_sum:'ابحث في فهارس الكتب أدناه عن كتب تحمل العنوان «{name}».',bd_sum:'ابحث في منصات الموسيقى أدناه عن فنانين يؤدون باسم «{name}».',p_sum:'اضغط كل منصة أدناه: إذا ظهر ملف أو لاعب بالوسم «{name}»، فهو غالبًا محجوز.'});
Object.assign(I18N.es,{grp_live:'Comprobado en vivo',grp_live_sub:'AvailQo acaba de comprobar esto desde fuentes oficiales: son resultados reales.',grp_self:'Compruébalo tú mismo',grp_self_sub:'Ninguna herramienta puede verificar esto automáticamente. Toca cada enlace y míralo tú mismo: un enlace no es un resultado.',sum_next_biz:'Siguientes pasos: toca los enlaces de redes sociales y empresas de abajo para comprobarlos tú mismo, y luego haz la búsqueda oficial de marcas en tu país.',sum_tm_note:'Recuerda: un dominio libre NO es una autorización de marca — una marca registrada aún puede bloquear este nombre.',btn_check_on:'Comprobar en {name}',btn_lookup_on:'Buscar en {name}',ae_h:'.ae — el dominio de EAU',ae_sub:'El registro .ae (aeDA, parte de TDRA) no ofrece una comprobación pública en vivo, así que AvailQo no puede verificar nombres .ae. Usa el Whois Check oficial de aeDA: responde «Available» o «Not available».',ae_name:'.ae — Whois Check de aeDA',ae_d:'Comprobación oficial del registro .ae para {name}',u_sum:'Toca cada perfil de abajo: si se abre, @{handle} está ocupado allí; si dice «no encontrado», el nombre probablemente esté libre.',a_sum:'Busca en ambas tiendas de aplicaciones las apps que ya usan «{name}»: si existe alguna, aparecerá allí.',bk_sum:'Busca en los catálogos de libros de abajo los libros que ya llevan el título «{name}».',bd_sum:'Busca en las plataformas de música de abajo los artistas que ya actúan como «{name}».',p_sum:'Toca cada plataforma de abajo: si aparece un perfil o jugador con la etiqueta «{name}», probablemente esté ocupada.'});
Object.assign(I18N.ur,{grp_live:'براہِ راست جانچا گیا',grp_live_sub:'AvailQo نے یہ ابھی سرکاری ذرائع سے جانچا ہے — یہ اصل نتائج ہیں۔',grp_self:'خود جانچیں',grp_self_sub:'کوئی ٹول ان کی خودکار تصدیق نہیں کر سکتا۔ ہر لنک پر ٹیپ کر کے خود دیکھیں — لنک بذاتِ خود نتیجہ نہیں ہے۔',sum_next_biz:'اگلے اقدامات: نیچے سوشل اور کمپنی لنکس پر ٹیپ کر کے خود جانچیں، پھر اپنے ملک کی سرکاری ٹریڈ مارک تلاش کریں۔',sum_tm_note:'یاد رکھیں: مفت ڈومین ٹریڈ مارک کی منظوری نہیں ہے — رجسٹرڈ ٹریڈ مارک پھر بھی اس نام کو روک سکتا ہے۔',btn_check_on:'{name} پر جانچیں',btn_lookup_on:'{name} پر دیکھیں',ae_h:'.ae — متحدہ عرب امارات کا ڈومین',ae_sub:'.ae رجسٹری (aeDA، TDRA کا حصہ) عوامی براہِ راست جانچ فراہم نہیں کرتی، اس لیے AvailQo .ae ناموں کی تصدیق نہیں کر سکتا۔ سرکاری aeDA Whois Check استعمال کریں — یہ “Available” یا “Not available” جواب دیتا ہے۔',ae_name:'.ae — aeDA Whois Check',ae_d:'{name} کے لیے سرکاری .ae رجسٹری جانچ',u_sum:'نیچے ہر پروفائل پر ٹیپ کریں: اگر کھل جائے تو وہاں @{handle} لیا جا چکا ہے؛ اگر «نہیں ملا» آئے تو نام غالباً مفت ہے۔',a_sum:'نیچے دونوں ایپ اسٹورز میں «{name}» نام کی موجودہ ایپس تلاش کریں — اگر کوئی ہوگی تو وہاں نظر آئے گی۔',bk_sum:'نیچے کتابی فہرستوں میں «{name}» عنوان کی موجودہ کتابیں تلاش کریں۔',bd_sum:'نیچے موسیقی پلیٹ فارمز پر «{name}» نام سے پرفارم کرنے والے فنکار تلاش کریں۔',p_sum:'نیچے ہر پلیٹ فارم پر ٹیپ کریں: اگر «{name}» ٹیگ والا پروفائل یا کھلاڑی نظر آئے تو وہ غالباً لیا جا چکا ہے۔'});

/* ---- v6 keys: big green/red verdict headline + summary actions ---- */
Object.assign(I18N.en,{sum_h_avail:'{dom} is AVAILABLE',sum_h_taken:'{dom} is TAKEN',sum_h_unknown:"{dom} couldn't be verified",sum_checking_more:'Checking the other extensions…',sum_try_var:'Try a variation ↓'});
Object.assign(I18N.hi,{sum_h_avail:'{dom} उपलब्ध है',sum_h_taken:'{dom} लिया जा चुका है',sum_h_unknown:'{dom} की जाँच नहीं हो सकी',sum_checking_more:'अन्य एक्सटेंशन जाँचे जा रहे हैं…',sum_try_var:'कोई रूप आज़माएँ ↓'});
Object.assign(I18N.ta,{sum_h_avail:'{dom} கிடைக்கிறது',sum_h_taken:'{dom} ஏற்கனவே எடுக்கப்பட்டுவிட்டது',sum_h_unknown:'{dom} ஐச் சரிபார்க்க முடியவில்லை',sum_checking_more:'மற்ற நீட்டிப்புகள் சரிபார்க்கப்படுகின்றன…',sum_try_var:'மாற்றுப் பெயரை முயலுங்கள் ↓'});
Object.assign(I18N.ar,{sum_h_avail:'{dom} متاح',sum_h_taken:'{dom} محجوز',sum_h_unknown:'تعذّر التحقق من {dom}',sum_checking_more:'جارٍ التحقق من الامتدادات الأخرى…',sum_try_var:'جرّب اسمًا بديلًا ↓'});
Object.assign(I18N.es,{sum_h_avail:'{dom} está DISPONIBLE',sum_h_taken:'{dom} está OCUPADO',sum_h_unknown:'{dom} no pudo verificarse',sum_checking_more:'Comprobando las demás extensiones…',sum_try_var:'Prueba una variación ↓'});
Object.assign(I18N.ur,{sum_h_avail:'{dom} دستیاب ہے',sum_h_taken:'{dom} لیا جا چکا ہے',sum_h_unknown:'{dom} کی تصدیق نہیں ہو سکی',sum_checking_more:'دیگر ایکسٹینشنز جانچی جا رہی ہیں…',sum_try_var:'کوئی متبادل نام آزمائیں ↓'});
Object.assign(I18N.en,{grp_extra:'Extra official checks',grp_extra_sub:'Optional, deeper checks on official websites. AvailQo cannot verify these automatically — tap and look for yourself. A link is not a result.',sum_checked_live:'Checked live: {n} extensions',sum_checked_for:'Checked for: {industry}',sum_tm_class:'Trademark Class {classes}',ind_label:'Your industry — for the trademark check',ind_any:'Any industry / not sure',ind_clothing:'Clothing & Fashion',ind_food:'Food & Spices',ind_cosmetics:'Cosmetics & Beauty',ind_software:'Software & Apps',ind_restaurant:'Restaurants & Cafés',ind_jewellery:'Jewellery',ind_electronics:'Electronics',ind_furniture:'Furniture & Home',ind_education:'Education & Training',ind_medical:'Medical & Pharma',ind_other:'Other',tm_similar:'Important: trademark examiners can refuse a name if a similar-sounding name is already registered in the same class. Check similar names too — not only the exact name.',tm_yourclass:'Your industry: {industry} — Trademark Class {classes}. Search this class in the official offices below.',var_h:'Similar names you could use',var_sub_a:'Domain status checked live by AvailQo. A free domain is not a trademark clearance —',var_sub_link:'run the trademark check',var_sub_b:'before you commit to a name. Tap a name to check it fully.',baby_browse_h:'Browse baby names by letter',baby_browse_sub:'Tap a letter, then tap any name to look it up above. Meanings are the commonly listed ones for each name.',baby_growing:'Our name collection is still growing — more names are added over time.'});
Object.assign(I18N.hi,{grp_extra:'अतिरिक्त आधिकारिक जाँचें',grp_extra_sub:'वैकल्पिक, गहरी जाँचें आधिकारिक वेबसाइटों पर। AvailQo इन्हें अपने आप सत्यापित नहीं कर सकता — टैप करके खुद देखें। लिंक अपने आप में परिणाम नहीं है।',sum_checked_live:'लाइव जाँचा गया: {n} एक्सटेंशन',sum_checked_for:'इसके लिए जाँचा गया: {industry}',sum_tm_class:'ट्रेडमार्क वर्ग {classes}',ind_label:'आपका उद्योग — ट्रेडमार्क जाँच के लिए',ind_any:'कोई भी उद्योग / निश्चित नहीं',ind_clothing:'कपड़े और फ़ैशन',ind_food:'खाना और मसाले',ind_cosmetics:'कॉस्मेटिक्स और सौंदर्य',ind_software:'सॉफ़्टवेयर और ऐप्स',ind_restaurant:'रेस्तरां और कैफ़े',ind_jewellery:'आभूषण',ind_electronics:'इलेक्ट्रॉनिक्स',ind_furniture:'फ़र्नीचर और घर',ind_education:'शिक्षा और प्रशिक्षण',ind_medical:'चिकित्सा और फ़ार्मा',ind_other:'अन्य',tm_similar:'महत्वपूर्ण: अगर उसी वर्ग में मिलता-जुलता नाम पहले से पंजीकृत है, तो ट्रेडमार्क परीक्षक नाम अस्वीकार कर सकते हैं। सिर्फ़ सटीक नाम नहीं — मिलते-जुलते नाम भी जाँचें।',tm_yourclass:'आपका उद्योग: {industry} — ट्रेडमार्क वर्ग {classes}। नीचे दिए आधिकारिक कार्यालयों में यही वर्ग खोजें।',var_h:'मिलते-जुलते नाम जो आप उपयोग कर सकते हैं',var_sub_a:'डोमेन स्थिति AvailQo ने लाइव जाँची है। मुफ़्त डोमेन ट्रेडमार्क मंज़ूरी नहीं है —',var_sub_link:'ट्रेडमार्क जाँच करें',var_sub_b:'किसी नाम पर प्रतिबद्ध होने से पहले। नाम को पूरी तरह जाँचने के लिए उस पर टैप करें।',baby_browse_h:'अक्षर के अनुसार बच्चे के नाम देखें',baby_browse_sub:'एक अक्षर चुनें, फिर किसी नाम पर टैप करके उसे ऊपर देखें। अर्थ हर नाम के सामान्यतः बताए जाने वाले अर्थ हैं।',baby_growing:'हमारा नाम संग्रह अभी बढ़ रहा है — समय के साथ और नाम जोड़े जाएँगे।'});
Object.assign(I18N.ta,{grp_extra:'கூடுதல் அதிகாரப்பூர்வ சோதனைகள்',grp_extra_sub:'விருப்பமான, ஆழமான சோதனைகள் அதிகாரப்பூர்வ இணையதளங்களில். AvailQo இவற்றைத் தானாகச் சரிபார்க்க முடியாது — தட்டி நீங்களே பாருங்கள். இணைப்பு என்பது முடிவு அல்ல.',sum_checked_live:'நேரடியாகச் சரிபார்க்கப்பட்டது: {n} நீட்டிப்புகள்',sum_checked_for:'சரிபார்க்கப்பட்டது: {industry}',sum_tm_class:'வர்த்தக முத்திரை வகுப்பு {classes}',ind_label:'உங்கள் துறை — வர்த்தக முத்திரை சோதனைக்காக',ind_any:'எந்தத் துறையும் / உறுதியாகத் தெரியவில்லை',ind_clothing:'ஆடை & ஃபேஷன்',ind_food:'உணவு & மசாலாக்கள்',ind_cosmetics:'அழகுசாதனங்கள் & அழகு',ind_software:'மென்பொருள் & செயலிகள்',ind_restaurant:'உணவகங்கள் & கஃபேக்கள்',ind_jewellery:'நகைகள்',ind_electronics:'மின்னணுவியல்',ind_furniture:'மரச்சாமான்கள் & வீடு',ind_education:'கல்வி & பயிற்சி',ind_medical:'மருத்துவம் & மருந்துகள்',ind_other:'மற்றவை',tm_similar:'முக்கியம்: அதே வகுப்பில் ஒத்த ஒலிக்கும் பெயர் ஏற்கனவே பதிவு செய்யப்பட்டிருந்தால், வர்த்தக முத்திரை பரிசோதகர்கள் ஒரு பெயரை நிராகரிக்கலாம். சரியான பெயரை மட்டுமல்ல — ஒத்த பெயர்களையும் சரிபாருங்கள்.',tm_yourclass:'உங்கள் துறை: {industry} — வர்த்தக முத்திரை வகுப்பு {classes}. கீழே உள்ள அதிகாரப்பூர்வ அலுவலகங்களில் இந்த வகுப்பைத் தேடுங்கள்.',var_h:'நீங்கள் பயன்படுத்தக்கூடிய ஒத்த பெயர்கள்',var_sub_a:'டொமைன் நிலையை AvailQo நேரடியாகச் சரிபார்த்தது. இலவச டொமைன் என்பது வர்த்தக முத்திரை அனுமதி அல்ல —',var_sub_link:'வர்த்தக முத்திரை சோதனையைச் செய்யுங்கள்',var_sub_b:'ஒரு பெயரை உறுதி செய்வதற்கு முன். முழுமையாகச் சரிபார்க்க பெயரைத் தட்டுங்கள்.',baby_browse_h:'எழுத்து வாரியாக குழந்தைப் பெயர்களைப் பாருங்கள்',baby_browse_sub:'ஒரு எழுத்தைத் தட்டி, பின் எந்தப் பெயரையும் தட்டி மேலே பாருங்கள். அர்த்தங்கள் ஒவ்வொரு பெயருக்கும் பொதுவாகக் குறிப்பிடப்படும் அர்த்தங்கள்.',baby_growing:'எங்கள் பெயர்த் தொகுப்பு இன்னும் வளர்ந்து வருகிறது — காலப்போக்கில் மேலும் பெயர்கள் சேர்க்கப்படும்.'});
Object.assign(I18N.ar,{grp_extra:'فحوص رسمية إضافية',grp_extra_sub:'فحوص اختيارية أعمق على المواقع الرسمية. لا يستطيع AvailQo التحقق منها تلقائيًا — اضغط وانظر بنفسك. الرابط نفسه ليس نتيجة.',sum_checked_live:'تم التحقق مباشرة: {n} امتدادًا',sum_checked_for:'تم الفحص لـ: {industry}',sum_tm_class:'فئة العلامة التجارية {classes}',ind_label:'مجال عملك — لفحص العلامة التجارية',ind_any:'أي مجال / لست متأكدًا',ind_clothing:'الملابس والموضة',ind_food:'الأغذية والتوابل',ind_cosmetics:'مستحضرات التجميل والجمال',ind_software:'البرمجيات والتطبيقات',ind_restaurant:'المطاعم والمقاهي',ind_jewellery:'المجوهرات',ind_electronics:'الإلكترونيات',ind_furniture:'الأثاث والمنزل',ind_education:'التعليم والتدريب',ind_medical:'الطب والأدوية',ind_other:'أخرى',tm_similar:'مهم: قد يرفض فاحصو العلامات التجارية اسمًا إذا كان اسم مشابه في الصوت مسجلًا بالفعل في الفئة نفسها. تحقق من الأسماء المشابهة أيضًا — وليس الاسم المطابق فقط.',tm_yourclass:'مجال عملك: {industry} — فئة العلامة التجارية {classes}. ابحث في هذه الفئة في المكاتب الرسمية أدناه.',var_h:'أسماء مشابهة يمكنك استخدامها',var_sub_a:'حالة النطاق تحقق منها AvailQo مباشرة. النطاق المجاني ليس تصريحًا لعلامة تجارية —',var_sub_link:'أجرِ فحص العلامة التجارية',var_sub_b:'قبل أن تلتزم باسم. اضغط على اسم لفحصه بالكامل.',baby_browse_h:'تصفح أسماء الأطفال حسب الحرف',baby_browse_sub:'اضغط حرفًا، ثم اضغط أي اسم للبحث عنه أعلاه. المعاني هي الشائعة لكل اسم.',baby_growing:'مجموعة الأسماء لدينا ما زالت تنمو — ستُضاف أسماء أكثر مع الوقت.'});
Object.assign(I18N.es,{grp_extra:'Comprobaciones oficiales extra',grp_extra_sub:'Comprobaciones opcionales y más profundas en sitios web oficiales. AvailQo no puede verificarlas automáticamente: toca y míralo tú mismo. Un enlace no es un resultado.',sum_checked_live:'Comprobado en vivo: {n} extensiones',sum_checked_for:'Comprobado para: {industry}',sum_tm_class:'Clase de marca {classes}',ind_label:'Tu sector — para la comprobación de marca',ind_any:'Cualquier sector / no estoy seguro',ind_clothing:'Ropa y moda',ind_food:'Alimentación y especias',ind_cosmetics:'Cosmética y belleza',ind_software:'Software y aplicaciones',ind_restaurant:'Restaurantes y cafeterías',ind_jewellery:'Joyería',ind_electronics:'Electrónica',ind_furniture:'Muebles y hogar',ind_education:'Educación y formación',ind_medical:'Medicina y farmacia',ind_other:'Otro',tm_similar:'Importante: los examinadores de marcas pueden rechazar un nombre si ya existe un nombre de sonido similar registrado en la misma clase. Comprueba también los nombres similares, no solo el nombre exacto.',tm_yourclass:'Tu sector: {industry} — Clase de marca {classes}. Busca esta clase en las oficinas oficiales de abajo.',var_h:'Nombres similares que podrías usar',var_sub_a:'AvailQo comprobó el estado del dominio en vivo. Un dominio libre no es una autorización de marca:',var_sub_link:'haz la comprobación de marca',var_sub_b:'antes de comprometerte con un nombre. Toca un nombre para comprobarlo por completo.',baby_browse_h:'Nombres de bebé por letra',baby_browse_sub:'Toca una letra y luego un nombre para buscarlo arriba. Los significados son los habituales de cada nombre.',baby_growing:'Nuestra colección de nombres sigue creciendo: con el tiempo se añadirán más nombres.'});
Object.assign(I18N.ur,{grp_extra:'اضافی سرکاری جانچیں',grp_extra_sub:'اختیاری، گہری جانچیں سرکاری ویب سائٹس پر۔ AvailQo ان کی خودکار تصدیق نہیں کر سکتا — ٹیپ کر کے خود دیکھیں۔ لنک بذاتِ خود نتیجہ نہیں ہے۔',sum_checked_live:'براہِ راست جانچا گیا: {n} ایکسٹینشنز',sum_checked_for:'اس کے لیے جانچا گیا: {industry}',sum_tm_class:'ٹریڈ مارک کلاس {classes}',ind_label:'آپ کی صنعت — ٹریڈ مارک جانچ کے لیے',ind_any:'کوئی بھی صنعت / یقین نہیں',ind_clothing:'کپڑے اور فیشن',ind_food:'کھانا اور مصالحے',ind_cosmetics:'کاسمیٹکس اور خوبصورتی',ind_software:'سافٹ ویئر اور ایپس',ind_restaurant:'ریستوراں اور کیفے',ind_jewellery:'زیورات',ind_electronics:'الیکٹرانکس',ind_furniture:'فرنیچر اور گھر',ind_education:'تعلیم اور تربیت',ind_medical:'طبی اور دوا سازی',ind_other:'دیگر',tm_similar:'اہم: اگر اسی کلاس میں ملتی جلتی آواز والا نام پہلے سے رجسٹرڈ ہو تو ٹریڈ مارک جانچنے والے نام مسترد کر سکتے ہیں۔ صرف اصل نام نہیں — ملتے جلتے نام بھی جانچیں۔',tm_yourclass:'آپ کی صنعت: {industry} — ٹریڈ مارک کلاس {classes}۔ نیچے دیے گئے سرکاری دفاتر میں یہی کلاس تلاش کریں۔',var_h:'ملتے جلتے نام جو آپ استعمال کر سکتے ہیں',var_sub_a:'ڈومین کی حالت AvailQo نے براہِ راست جانچی ہے۔ مفت ڈومین ٹریڈ مارک کی منظوری نہیں ہے —',var_sub_link:'ٹریڈ مارک جانچ کریں',var_sub_b:'کسی نام پر پابند ہونے سے پہلے۔ مکمل جانچ کے لیے نام پر ٹیپ کریں۔',baby_browse_h:'حرف کے مطابق بچوں کے نام دیکھیں',baby_browse_sub:'ایک حرف پر ٹیپ کریں، پھر کسی نام پر ٹیپ کر کے اسے اوپر دیکھیں۔ معانی ہر نام کے عام طور پر بیان کیے جانے والے ہیں۔',baby_growing:'ہمارا ناموں کا مجموعہ ابھی بڑھ رہا ہے — وقت کے ساتھ مزید نام شامل ہوں گے۔'});

/* ---- v9 keys: category-first journeys, famous-brands watchlist line, verified suggestions, next-steps guide ---- */
Object.assign(I18N.en,{tab_website:'Website',ph_website:'Type a name for your website',hint_website:'Checks website addresses live across 15 extensions — .com, .net, .in, .co.in, .co, .app, .dev, .page, .store, .online, .site, .tech, .xyz, .biz and .blog — straight from the official registries.',web_fast:'A free name can be taken by anyone at any time — register it soon.',sum_as_brand:'Check this as a brand name →',tm_watch_h:'Trademark — famous-brands watchlist',tm_watch_hit:'This matches a well-known registered brand — treat this name as TAKEN for {industry}.',tm_watch_hit_any:'This matches a well-known registered brand — treat this name as TAKEN.',tm_watch_brand:'Matched brand: {brand}',tm_watch_clear:'Not in our famous-brands watchlist — this is NOT a trademark clearance.',var_h:'Names that passed our checks',var_checked:'Checked by us: .com/.in free · not a well-known registered brand in our watchlist',var_notchecked:"Not checked: your country's full official register — a similar-sounding registered name can still block you.",ns_h:'Your next steps',ns_sub:'Whether the name looks free or was taken, this is the full path from a checked name to a protected brand.',ns_country:'Your country',ns_c_in:'India',ns_c_ae:'UAE',ns_c_us:'USA',ns_c_uk:'UK',ns_c_eu:'European Union',ns_c_other:'Another country',ns_s1_t:'Final official trademark search',ns_s2_t:'File the trademark application',ns_s3_t:'Register the company name',ns_s4_t:'Buy the domain',ns_s5_t:'Claim the social handles',ns_open:'Open ↗',ns_guide:'General guidance only — not legal advice. Rules, fees and timelines differ by country.',ns_from_var:'See your next steps ↓',ns_tobrand:'For the full brand picture — trademark watchlist, companies and suggestions — run the same name on the Brand name tab.'});
Object.assign(I18N.hi,{tab_website:'वेबसाइट',ph_website:'अपनी वेबसाइट के लिए नाम लिखें',hint_website:'15 एक्सटेंशन में वेबसाइट पते लाइव जाँचता है — .com, .net, .in, .co.in, .co, .app, .dev, .page, .store, .online, .site, .tech, .xyz, .biz और .blog — सीधे आधिकारिक रजिस्ट्रियों से।',web_fast:'मुफ़्त नाम कोई भी कभी भी ले सकता है — इसे जल्द पंजीकृत करें।',sum_as_brand:'इसे ब्रांड नाम के रूप में जाँचें →',tm_watch_h:'ट्रेडमार्क — प्रसिद्ध ब्रांडों की वॉचलिस्ट',tm_watch_hit:'यह एक प्रसिद्ध पंजीकृत ब्रांड से मेल खाता है — इस नाम को {industry} के लिए लिया जा चुका मानें।',tm_watch_hit_any:'यह एक प्रसिद्ध पंजीकृत ब्रांड से मेल खाता है — इस नाम को लिया जा चुका मानें।',tm_watch_brand:'मेल खाता ब्रांड: {brand}',tm_watch_clear:'हमारी प्रसिद्ध-ब्रांड वॉचलिस्ट में नहीं है — यह ट्रेडमार्क मंज़ूरी नहीं है।',var_h:'वे नाम जो हमारी जाँच में पास हुए',var_checked:'हमने जाँचा: .com/.in मुफ़्त · हमारी वॉचलिस्ट में कोई प्रसिद्ध पंजीकृत ब्रांड नहीं',var_notchecked:'नहीं जाँचा गया: आपके देश का पूरा आधिकारिक रजिस्टर — मिलती-जुलती आवाज़ वाला पंजीकृत नाम फिर भी आपको रोक सकता है।',ns_h:'आपके अगले कदम',ns_sub:'नाम मुफ़्त लगे या लिया जा चुका हो, जाँचे गए नाम से सुरक्षित ब्रांड तक का पूरा रास्ता यही है।',ns_country:'आपका देश',ns_c_in:'भारत',ns_c_ae:'UAE',ns_c_us:'USA',ns_c_uk:'UK',ns_c_eu:'यूरोपीय संघ',ns_c_other:'कोई अन्य देश',ns_s1_t:'अंतिम आधिकारिक ट्रेडमार्क खोज',ns_s2_t:'ट्रेडमार्क आवेदन दाखिल करें',ns_s3_t:'कंपनी का नाम पंजीकृत करें',ns_s4_t:'डोमेन खरीदें',ns_s5_t:'सोशल हैंडल अपनाएँ',ns_open:'खोलें ↗',ns_guide:'केवल सामान्य मार्गदर्शन — कानूनी सलाह नहीं। नियम, शुल्क और समय-सीमा देश के हिसाब से अलग होते हैं।',ns_from_var:'अपने अगले कदम देखें ↓',ns_tobrand:'पूरी ब्रांड तस्वीर के लिए — ट्रेडमार्क वॉचलिस्ट, कंपनियाँ और सुझाव — यही नाम ब्रांड नाम टैब पर चलाएँ।'});
Object.assign(I18N.ta,{tab_website:'இணையதளம்',ph_website:'உங்கள் இணையதளத்திற்கான பெயரை எழுதுங்கள்',hint_website:'15 நீட்டிப்புகளில் இணையதள முகவரிகளை நேரடியாகச் சரிபார்க்கிறது — .com, .net, .in, .co.in, .co, .app, .dev, .page, .store, .online, .site, .tech, .xyz, .biz மற்றும் .blog — அதிகாரப்பூர்வ பதிவகங்களிலிருந்து நேரடியாக.',web_fast:'இலவசப் பெயரை யாரும் எந்த நேரத்திலும் எடுக்கலாம் — விரைவில் பதிவு செய்யுங்கள்.',sum_as_brand:'இதை பிராண்ட் பெயராகச் சரிபாருங்கள் →',tm_watch_h:'வர்த்தக முத்திரை — புகழ்பெற்ற பிராண்டுகள் கண்காணிப்புப் பட்டியல்',tm_watch_hit:'இது நன்கு அறியப்பட்ட பதிவு செய்யப்பட்ட பிராண்டுடன் பொருந்துகிறது — {industry} க்கு இந்தப் பெயர் எடுக்கப்பட்டதாகக் கருதுங்கள்.',tm_watch_hit_any:'இது நன்கு அறியப்பட்ட பதிவு செய்யப்பட்ட பிராண்டுடன் பொருந்துகிறது — இந்தப் பெயர் எடுக்கப்பட்டதாகக் கருதுங்கள்.',tm_watch_brand:'பொருந்திய பிராண்ட்: {brand}',tm_watch_clear:'எங்கள் புகழ்பெற்ற பிராண்டுகள் கண்காணிப்புப் பட்டியலில் இல்லை — இது வர்த்தக முத்திரை அனுமதி அல்ல.',var_h:'எங்கள் சோதனைகளில் தேறிய பெயர்கள்',var_checked:'நாங்கள் சரிபார்த்தவை: .com/.in இலவசம் · எங்கள் கண்காணிப்புப் பட்டியலில் உள்ள புகழ்பெற்ற பதிவு பிராண்ட் அல்ல',var_notchecked:'சரிபார்க்கப்படவில்லை: உங்கள் நாட்டின் முழு அதிகாரப்பூர்வ பதிவகம் — ஒத்த ஒலிக்கும் பதிவு செய்யப்பட்ட பெயர் இன்னும் உங்களைத் தடுக்கலாம்.',ns_h:'உங்கள் அடுத்த படிகள்',ns_sub:'பெயர் இலவசமாகத் தெரிந்தாலும் எடுக்கப்பட்டிருந்தாலும், சரிபார்க்கப்பட்ட பெயரிலிருந்து பாதுகாக்கப்பட்ட பிராண்ட் வரையிலான முழுப் பாதை இதுதான்.',ns_country:'உங்கள் நாடு',ns_c_in:'இந்தியா',ns_c_ae:'UAE',ns_c_us:'USA',ns_c_uk:'UK',ns_c_eu:'ஐரோப்பிய ஒன்றியம்',ns_c_other:'வேறு நாடு',ns_s1_t:'இறுதி அதிகாரப்பூர்வ வர்த்தக முத்திரை தேடல்',ns_s2_t:'வர்த்தக முத்திரை விண்ணப்பத்தைத் தாக்கல் செய்யுங்கள்',ns_s3_t:'நிறுவனப் பெயரைப் பதிவு செய்யுங்கள்',ns_s4_t:'டொமைனை வாங்குங்கள்',ns_s5_t:'சமூகக் கைப்பிடிகளை உரிமை கொள்ளுங்கள்',ns_open:'திற ↗',ns_guide:'பொதுவான வழிகாட்டுதல் மட்டுமே — சட்ட ஆலோசனை அல்ல. விதிகள், கட்டணங்கள் மற்றும் காலக்கெடுக்கள் நாட்டுக்கு நாடு மாறும்.',ns_from_var:'உங்கள் அடுத்த படிகளைப் பாருங்கள் ↓',ns_tobrand:'முழு பிராண்ட் படத்திற்கு — வர்த்தக முத்திரை கண்காணிப்புப் பட்டியல், நிறுவனங்கள் மற்றும் பரிந்துரைகள் — அதே பெயரை பிராண்ட் பெயர் தாவலில் இயக்குங்கள்.'});
Object.assign(I18N.ar,{tab_website:'موقع إلكتروني',ph_website:'اكتب اسمًا لموقعك الإلكتروني',hint_website:'يتحقق من عناوين المواقع مباشرة عبر 15 امتدادًا — .com و.net و.in و.co.in و.co و.app و.dev و.page و.store و.online و.site و.tech و.xyz و.biz و.blog — مباشرة من السجلات الرسمية.',web_fast:'الاسم المتاح قد يأخذه أي شخص في أي وقت — سجّله قريبًا.',sum_as_brand:'تحقق منه كاسم علامة تجارية',tm_watch_h:'العلامة التجارية — قائمة مراقبة العلامات الشهيرة',tm_watch_hit:'هذا يطابق علامة تجارية مسجلة معروفة — اعتبر هذا الاسم محجوزًا في مجال {industry}.',tm_watch_hit_any:'هذا يطابق علامة تجارية مسجلة معروفة — اعتبر هذا الاسم محجوزًا.',tm_watch_brand:'العلامة المطابقة: {brand}',tm_watch_clear:'ليس في قائمة مراقبة العلامات الشهيرة لدينا — وهذا ليس تصريحًا لعلامة تجارية.',var_h:'أسماء اجتازت فحوصنا',var_checked:'تحققنا منه: .com/.in متاح · ليس علامة مسجلة شهيرة في قائمة مراقبتنا',var_notchecked:'لم يتم التحقق منه: السجل الرسمي الكامل لبلدك — قد يمنعك اسم مسجل مشابه في الصوت رغم ذلك.',ns_h:'خطواتك التالية',ns_sub:'سواء بدا الاسم متاحًا أو محجوزًا، هذا هو الطريق الكامل من اسم تم فحصه إلى علامة محمية.',ns_country:'بلدك',ns_c_in:'الهند',ns_c_ae:'الإمارات',ns_c_us:'الولايات المتحدة',ns_c_uk:'المملكة المتحدة',ns_c_eu:'الاتحاد الأوروبي',ns_c_other:'بلد آخر',ns_s1_t:'البحث الرسمي النهائي عن العلامة',ns_s2_t:'قدّم طلب العلامة التجارية',ns_s3_t:'سجّل اسم الشركة',ns_s4_t:'اشترِ النطاق',ns_s5_t:'احجز أسماء التواصل الاجتماعي',ns_open:'افتح ↗',ns_guide:'إرشادات عامة فقط — ليست مشورة قانونية. تختلف القواعد والرسوم والمدد من بلد لآخر.',ns_from_var:'شاهد خطواتك التالية ↓',ns_tobrand:'للصورة الكاملة للعلامة — قائمة المراقبة والشركات والاقتراحات — شغّل الاسم نفسه في تبويب اسم العلامة.'});
Object.assign(I18N.es,{tab_website:'Sitio web',ph_website:'Escribe un nombre para tu sitio web',hint_website:'Comprueba direcciones web en vivo en 15 extensiones — .com, .net, .in, .co.in, .co, .app, .dev, .page, .store, .online, .site, .tech, .xyz, .biz y .blog — directamente desde los registros oficiales.',web_fast:'Un nombre libre puede tomarlo cualquiera en cualquier momento: regístralo pronto.',sum_as_brand:'Compruébalo como nombre de marca →',tm_watch_h:'Marca — lista de marcas famosas vigiladas',tm_watch_hit:'Esto coincide con una marca registrada muy conocida: considera este nombre OCUPADO para {industry}.',tm_watch_hit_any:'Esto coincide con una marca registrada muy conocida: considera este nombre OCUPADO.',tm_watch_brand:'Marca coincidente: {brand}',tm_watch_clear:'No está en nuestra lista de marcas famosas vigiladas: esto NO es una autorización de marca.',var_h:'Nombres que pasaron nuestras comprobaciones',var_checked:'Comprobado por nosotros: .com/.in libre · no es una marca registrada famosa de nuestra lista',var_notchecked:'No comprobado: el registro oficial completo de tu país — un nombre registrado de sonido similar aún puede bloquearte.',ns_h:'Tus próximos pasos',ns_sub:'Tanto si el nombre parece libre como si está ocupado, este es el camino completo de un nombre comprobado a una marca protegida.',ns_country:'Tu país',ns_c_in:'India',ns_c_ae:'EAU',ns_c_us:'EE. UU.',ns_c_uk:'Reino Unido',ns_c_eu:'Unión Europea',ns_c_other:'Otro país',ns_s1_t:'Búsqueda oficial final de marca',ns_s2_t:'Presenta la solicitud de marca',ns_s3_t:'Registra el nombre de la empresa',ns_s4_t:'Compra el dominio',ns_s5_t:'Reserva los nombres en redes sociales',ns_open:'Abrir ↗',ns_guide:'Solo orientación general, no asesoramiento legal. Las normas, tasas y plazos difieren según el país.',ns_from_var:'Mira tus próximos pasos ↓',ns_tobrand:'Para la imagen completa de la marca — lista de vigilancia, empresas y sugerencias — ejecuta el mismo nombre en la pestaña Nombre de marca.'});
Object.assign(I18N.ur,{tab_website:'ویب سائٹ',ph_website:'اپنی ویب سائٹ کے لیے نام لکھیں',hint_website:'15 ایکسٹینشنز میں ویب سائٹ پتے براہِ راست جانچتا ہے — .com، .net، .in، .co.in، .co، .app، .dev، .page، .store، .online، .site، .tech، .xyz، .biz اور .blog — براہِ راست سرکاری رجسٹریوں سے۔',web_fast:'مفت نام کوئی بھی کسی بھی وقت لے سکتا ہے — اسے جلد رجسٹر کریں۔',sum_as_brand:'اسے برانڈ نام کے طور پر جانچیں',tm_watch_h:'ٹریڈ مارک — مشہور برانڈز کی واچ لسٹ',tm_watch_hit:'یہ ایک معروف رجسٹرڈ برانڈ سے میل کھاتا ہے — اس نام کو {industry} کے لیے لیا جا چکا سمجھیں۔',tm_watch_hit_any:'یہ ایک معروف رجسٹرڈ برانڈ سے میل کھاتا ہے — اس نام کو لیا جا چکا سمجھیں۔',tm_watch_brand:'مماثل برانڈ: {brand}',tm_watch_clear:'ہماری مشہور برانڈز واچ لسٹ میں نہیں ہے — یہ ٹریڈ مارک کی منظوری نہیں ہے۔',var_h:'وہ نام جو ہماری جانچ میں کامیاب ہوئے',var_checked:'ہم نے جانچا: .com/.in مفت · ہماری واچ لسٹ میں کوئی معروف رجسٹرڈ برانڈ نہیں',var_notchecked:'جانچ نہیں ہوئی: آپ کے ملک کا مکمل سرکاری رجسٹر — ملتی جلتی آواز والا رجسٹرڈ نام پھر بھی آپ کو روک سکتا ہے۔',ns_h:'آپ کے اگلے اقدامات',ns_sub:'نام مفت لگے یا لیا جا چکا ہو، جانچے گئے نام سے محفوظ برانڈ تک کا مکمل راستہ یہی ہے۔',ns_country:'آپ کا ملک',ns_c_in:'بھارت',ns_c_ae:'متحدہ عرب امارات',ns_c_us:'امریکہ',ns_c_uk:'برطانیہ',ns_c_eu:'یورپی یونین',ns_c_other:'کوئی اور ملک',ns_s1_t:'حتمی سرکاری ٹریڈ مارک تلاش',ns_s2_t:'ٹریڈ مارک کی درخواست دائر کریں',ns_s3_t:'کمپنی کا نام رجسٹر کریں',ns_s4_t:'ڈومین خریدیں',ns_s5_t:'سوشل ہینڈلز حاصل کریں',ns_open:'کھولیں ↗',ns_guide:'صرف عمومی رہنمائی — قانونی مشورہ نہیں۔ قواعد، فیسیں اور مدت ہر ملک میں مختلف ہوتی ہیں۔',ns_from_var:'اپنے اگلے اقدامات دیکھیں ↓',ns_tobrand:'مکمل برانڈ تصویر کے لیے — ٹریڈ مارک واچ لسٹ، کمپنیاں اور تجاویز — یہی نام برانڈ نام ٹیب پر چلائیں۔'});

/* ---- v9b keys: next-steps body lines (plain, simple words), link labels, voice buttons — fully translated ---- */
Object.assign(I18N.en,{ns_s1_line:'Search for your exact name. Also search for names that sound almost the same{cls}. If you find an older name like yours, choose a different name.',ns_s2_line:'Send your application in the class that fits your work. You must pay a fee, and the office takes time to check. Many people take help from a trademark lawyer or a CA for this step.',ns_s3_in:'First save your company name on the MCA website. Then register your company or LLP.',ns_s3_ae:'Get your business name approved, and take the trade licence from the Economic Department of your emirate.',ns_s3_us:'Register your business with your state. Most people do this at the Secretary of State office.',ns_s3_uk:'Register with Companies House. Your name must not be the same as another company, and must not be too close to one.',ns_s3_eu:'Register your business in your own country in Europe. Every country has its own company list.',ns_s3_other:'Register your business in the official company list of your country.',ns_s4_free:'Your website name (.com) is free. Buy it now, before someone else takes it. You can buy it from any shop you trust.',ns_s4_pick:'Choose a name above that has a free .com, and buy it now. A free name can be taken by anyone, at any time.',ns_s5_line:'Open each page below. If the page opens, that name is already taken there. If it says "not found", take that name for yourself quickly.',ns_l_search:'Official trademark search',ns_l_file:'Apply for the trademark',ns_l_company:'Register your company',ns_l_results:'Go back to your domain results',ns_l_social:'Open the social name checks',voice_listen:'Listen',voice_steps:'Listen to the steps',voice_stop:'Stop'});
Object.assign(I18N.hi,{ns_s1_line:'अपना ठीक नाम खोजें। ऐसे नाम भी खोजें जिनकी आवाज़ लगभग वैसी ही हो{cls}। अगर आपके जैसा कोई पुराना नाम मिले, तो कोई दूसरा नाम चुनें।',ns_s2_line:'अपने काम से मेल खाने वाले वर्ग में आवेदन भेजें। शुल्क देना होगा, और कार्यालय जाँच में समय लेता है। कई लोग इस कदम के लिए ट्रेडमार्क वकील या CA की मदद लेते हैं।',ns_s3_in:'पहले MCA वेबसाइट पर अपनी कंपनी का नाम सुरक्षित करें। फिर अपनी कंपनी या LLP पंजीकृत करें।',ns_s3_ae:'अपने व्यापार का नाम मंज़ूर कराएँ, और अपने अमीरात के आर्थिक विभाग से व्यापार लाइसेंस लें।',ns_s3_us:'अपना व्यापार अपने राज्य में पंजीकृत करें। ज़्यादातर लोग यह Secretary of State कार्यालय में करते हैं।',ns_s3_uk:'Companies House में पंजीकृत करें। आपका नाम किसी दूसरी कंपनी जैसा ही न हो, और उससे बहुत मिलता-जुलता भी न हो।',ns_s3_eu:'यूरोप में अपने देश में अपना व्यापार पंजीकृत करें। हर देश की अपनी कंपनी सूची होती है।',ns_s3_other:'अपने देश की आधिकारिक कंपनी सूची में अपना व्यापार पंजीकृत करें।',ns_s4_free:'आपकी वेबसाइट का नाम (.com) मुफ़्त है। कोई और लेने से पहले इसे अभी खरीदें। आप इसे किसी भी भरोसेमंद दुकान से खरीद सकते हैं।',ns_s4_pick:'ऊपर से ऐसा नाम चुनें जिसका .com मुफ़्त हो, और उसे अभी खरीदें। मुफ़्त नाम कोई भी, कभी भी ले सकता है।',ns_s5_line:'नीचे हर पेज खोलें। अगर पेज खुले, तो वह नाम वहाँ पहले से लिया जा चुका है। अगर "not found" आए, तो वह नाम जल्दी से अपने लिए ले लें।',ns_l_search:'आधिकारिक ट्रेडमार्क खोज',ns_l_file:'ट्रेडमार्क के लिए आवेदन करें',ns_l_company:'अपनी कंपनी पंजीकृत करें',ns_l_results:'अपने डोमेन परिणामों पर वापस जाएँ',ns_l_social:'सोशल नाम जाँचें खोलें',voice_listen:'सुनें',voice_steps:'कदम सुनें',voice_stop:'रोकें'});
Object.assign(I18N.ta,{ns_s1_line:'உங்கள் சரியான பெயரைத் தேடுங்கள். கிட்டத்தட்ட அதே போல ஒலிக்கும் பெயர்களையும் தேடுங்கள்{cls}. உங்களுடையது போன்ற பழைய பெயர் கிடைத்தால், வேறு பெயரைத் தேர்ந்தெடுங்கள்.',ns_s2_line:'உங்கள் வேலைக்குப் பொருந்தும் வகுப்பில் விண்ணப்பத்தை அனுப்புங்கள். கட்டணம் செலுத்த வேண்டும், அலுவலகம் சரிபார்க்க நேரம் எடுக்கும். பலர் இந்த படிக்கு வர்த்தக முத்திரை வழக்கறிஞர் அல்லது CA இன் உதவியை எடுப்பார்கள்.',ns_s3_in:'முதலில் MCA இணையதளத்தில் உங்கள் நிறுவனப் பெயரைச் சேமியுங்கள். பின் உங்கள் நிறுவனம் அல்லது LLP ஐப் பதிவு செய்யுங்கள்.',ns_s3_ae:'உங்கள் வணிகப் பெயருக்கு ஒப்புதல் பெற்று, உங்கள் எமிரேட்டின் பொருளாதாரத் துறையிடமிருந்து வர்த்தக உரிமம் எடுங்கள்.',ns_s3_us:'உங்கள் வணிகத்தை உங்கள் மாநிலத்தில் பதிவு செய்யுங்கள். பெரும்பாலானவர்கள் இதை Secretary of State அலுவலகத்தில் செய்வார்கள்.',ns_s3_uk:'Companies House இல் பதிவு செய்யுங்கள். உங்கள் பெயர் வேறு நிறுவனத்தின் பெயராகவோ, அதற்கு மிகவும் நெருக்கமாகவோ இருக்கக் கூடாது.',ns_s3_eu:'ஐரோப்பாவில் உங்கள் சொந்த நாட்டில் உங்கள் வணிகத்தைப் பதிவு செய்யுங்கள். ஒவ்வொரு நாட்டுக்கும் தனி நிறுவனப் பட்டியல் உண்டு.',ns_s3_other:'உங்கள் நாட்டின் அதிகாரப்பூர்வ நிறுவனப் பட்டியலில் உங்கள் வணிகத்தைப் பதிவு செய்யுங்கள்.',ns_s4_free:'உங்கள் இணையதளப் பெயர் (.com) இலவசம். வேறு யாரும் எடுப்பதற்கு முன் இப்போதே வாங்குங்கள். நீங்கள் நம்பும் எந்தக் கடையிலிருந்தும் வாங்கலாம்.',ns_s4_pick:'மேலே .com இலவசமாக உள்ள பெயரைத் தேர்ந்தெடுத்து, இப்போதே வாங்குங்கள். இலவசப் பெயரை யாரும் எந்த நேரத்திலும் எடுக்கலாம்.',ns_s5_line:'கீழே உள்ள ஒவ்வொரு பக்கத்தையும் திறங்கள். பக்கம் திறந்தால், அந்தப் பெயர் அங்கே ஏற்கனவே எடுக்கப்பட்டது. "not found" என்றால், அந்தப் பெயரை விரைவாக உங்களுக்காக எடுங்கள்.',ns_l_search:'அதிகாரப்பூர்வ வர்த்தக முத்திரை தேடல்',ns_l_file:'வர்த்தக முத்திரைக்கு விண்ணப்பியுங்கள்',ns_l_company:'உங்கள் நிறுவனத்தைப் பதிவு செய்யுங்கள்',ns_l_results:'உங்கள் டொமைன் முடிவுகளுக்குத் திரும்புங்கள்',ns_l_social:'சமூகப் பெயர் சோதனைகளைத் திறங்கள்',voice_listen:'கேளுங்கள்',voice_steps:'படிகளைக் கேளுங்கள்',voice_stop:'நிறுத்து'});
Object.assign(I18N.ar,{ns_s1_line:'ابحث عن اسمك بالضبط. وابحث أيضًا عن أسماء صوتها قريب جدًا{cls}. إذا وجدت اسمًا قديمًا يشبه اسمك، اختر اسمًا آخر.',ns_s2_line:'أرسل طلبك في الفئة التي تناسب عملك. يجب دفع رسوم، والمكتب يحتاج وقتًا للفحص. كثير من الناس يأخذون مساعدة محامي علامات تجارية أو محاسب قانوني في هذه الخطوة.',ns_s3_in:'أولًا احفظ اسم شركتك على موقع MCA. ثم سجّل شركتك أو LLP.',ns_s3_ae:'احصل على الموافقة على اسم عملك، وخذ الرخصة التجارية من دائرة التنمية الاقتصادية في إمارتك.',ns_s3_us:'سجّل عملك في ولايتك. أغلب الناس يفعلون هذا في مكتب Secretary of State.',ns_s3_uk:'سجّل في Companies House. يجب ألا يكون اسمك مثل اسم شركة أخرى، وألا يكون قريبًا جدًا منه.',ns_s3_eu:'سجّل عملك في بلدك داخل أوروبا. كل بلد له قائمة شركات خاصة به.',ns_s3_other:'سجّل عملك في قائمة الشركات الرسمية في بلدك.',ns_s4_free:'اسم موقعك (.com) متاح. اشترِه الآن قبل أن يأخذه شخص آخر. يمكنك شراؤه من أي متجر تثق به.',ns_s4_pick:'اختر اسمًا من الأعلى يكون .com الخاص به متاحًا، واشترِه الآن. الاسم المتاح قد يأخذه أي شخص في أي وقت.',ns_s5_line:'افتح كل صفحة أدناه. إذا فتحت الصفحة، فذلك الاسم مأخوذ هناك من قبل. وإذا ظهر "not found"، خذ ذلك الاسم لنفسك بسرعة.',ns_l_search:'البحث الرسمي عن العلامة التجارية',ns_l_file:'قدّم طلب العلامة التجارية',ns_l_company:'سجّل شركتك',ns_l_results:'ارجع إلى نتائج النطاقات',ns_l_social:'افتح فحوص أسماء التواصل الاجتماعي',voice_listen:'استمع',voice_steps:'استمع إلى الخطوات',voice_stop:'إيقاف'});
Object.assign(I18N.es,{ns_s1_line:'Busca tu nombre exacto. Busca también nombres que suenen casi igual{cls}. Si encuentras un nombre antiguo parecido al tuyo, elige otro nombre.',ns_s2_line:'Envía tu solicitud en la clase que va con tu trabajo. Hay que pagar una tasa, y la oficina tarda tiempo en revisar. Muchas personas piden ayuda a un abogado de marcas o a un contador en este paso.',ns_s3_in:'Primero guarda el nombre de tu empresa en el sitio web de MCA. Luego registra tu empresa o LLP.',ns_s3_ae:'Consigue la aprobación del nombre de tu negocio y la licencia comercial del Departamento Económico de tu emirato.',ns_s3_us:'Registra tu negocio en tu estado. La mayoría lo hace en la oficina del Secretary of State.',ns_s3_uk:'Regístrate en Companies House. Tu nombre no debe ser igual al de otra empresa, ni demasiado parecido.',ns_s3_eu:'Registra tu negocio en tu propio país de Europa. Cada país tiene su propia lista de empresas.',ns_s3_other:'Registra tu negocio en la lista oficial de empresas de tu país.',ns_s4_free:'El nombre de tu sitio web (.com) está libre. Cómpralo ahora, antes de que otra persona lo tome. Puedes comprarlo en cualquier tienda de confianza.',ns_s4_pick:'Elige arriba un nombre con el .com libre y cómpralo ahora. Un nombre libre puede tomarlo cualquiera, en cualquier momento.',ns_s5_line:'Abre cada página de abajo. Si la página se abre, ese nombre ya está tomado allí. Si dice "not found", toma ese nombre para ti rápidamente.',ns_l_search:'Búsqueda oficial de marcas',ns_l_file:'Solicita la marca',ns_l_company:'Registra tu empresa',ns_l_results:'Volver a tus resultados de dominios',ns_l_social:'Abrir las comprobaciones de redes sociales',voice_listen:'Escuchar',voice_steps:'Escuchar los pasos',voice_stop:'Detener'});
Object.assign(I18N.ur,{ns_s1_line:'اپنا اصل نام تلاش کریں۔ ایسے نام بھی تلاش کریں جن کی آواز تقریباً ویسی ہی ہو{cls}۔ اگر آپ کو اپنے جیسا کوئی پرانا نام ملے تو کوئی دوسرا نام چنیں۔',ns_s2_line:'اپنے کام سے ملنے والی کلاس میں درخواست بھیجیں۔ فیس دینی ہوگی، اور دفتر جانچ میں وقت لیتا ہے۔ بہت سے لوگ اس قدم کے لیے ٹریڈ مارک وکیل یا CA کی مدد لیتے ہیں۔',ns_s3_in:'پہلے MCA ویب سائٹ پر اپنی کمپنی کا نام محفوظ کریں۔ پھر اپنی کمپنی یا LLP رجسٹر کریں۔',ns_s3_ae:'اپنے کاروبار کے نام کی منظوری لیں، اور اپنی امارت کے محکمہ اقتصادیات سے تجارتی لائسنس لیں۔',ns_s3_us:'اپنا کاروبار اپنی ریاست میں رجسٹر کریں۔ زیادہ تر لوگ یہ Secretary of State کے دفتر میں کرتے ہیں۔',ns_s3_uk:'Companies House میں رجسٹر کریں۔ آپ کا نام کسی دوسری کمپنی جیسا نہ ہو، اور اس سے بہت قریب بھی نہ ہو۔',ns_s3_eu:'یورپ میں اپنے ملک میں اپنا کاروبار رجسٹر کریں۔ ہر ملک کی اپنی کمپنی فہرست ہوتی ہے۔',ns_s3_other:'اپنے ملک کی سرکاری کمپنی فہرست میں اپنا کاروبار رجسٹر کریں۔',ns_s4_free:'آپ کی ویب سائٹ کا نام (.com) مفت ہے۔ کوئی اور لینے سے پہلے اسے ابھی خریدیں۔ آپ اسے کسی بھی قابلِ اعتماد دکان سے خرید سکتے ہیں۔',ns_s4_pick:'اوپر سے ایسا نام چنیں جس کا .com مفت ہو، اور اسے ابھی خریدیں۔ مفت نام کوئی بھی، کسی بھی وقت لے سکتا ہے۔',ns_s5_line:'نیچے ہر صفحہ کھولیں۔ اگر صفحہ کھل جائے تو وہ نام وہاں پہلے سے لیا جا چکا ہے۔ اگر "not found" آئے تو وہ نام جلدی سے اپنے لیے لے لیں۔',ns_l_search:'سرکاری ٹریڈ مارک تلاش',ns_l_file:'ٹریڈ مارک کے لیے درخواست دیں',ns_l_company:'اپنی کمپنی رجسٹر کریں',ns_l_results:'اپنے ڈومین نتائج پر واپس جائیں',ns_l_social:'سوشل نام جانچیں کھولیں',voice_listen:'سنیں',voice_steps:'اقدامات سنیں',voice_stop:'روکیں'});

/* ================= i18n engine ================= */
let LANG='en';
const RTL_LANGS=['ar','ur'];
function t(k,v){let s=(I18N[LANG]&&I18N[LANG][k])||I18N.en[k]||k;if(v)for(const x in v)s=s.split('{'+x+'}').join(v[x]);return s;}
function applyI18n(){
  document.documentElement.lang=LANG;
  document.documentElement.dir=RTL_LANGS.includes(LANG)?'rtl':'ltr';
  document.querySelectorAll('[data-i18n]').forEach(el=>{el.textContent=t(el.dataset.i18n);});
  document.querySelectorAll('[data-i18n-ph]').forEach(el=>{el.placeholder=t(el.dataset.i18nPh);});
  const sel=$('#langSel'); if(sel)sel.value=LANG;
}
const langSel=$('#langSel');
try{const savedLang=localStorage.getItem('availqo-lang'); if(savedLang&&I18N[savedLang])LANG=savedLang;}catch(e){}
langSel.addEventListener('change',()=>{
  stopVoice();
  LANG=langSel.value; try{localStorage.setItem('availqo-lang',LANG);}catch(e){}
  applyI18n();
  renderBabyLetter(babyLetter);
  if(lastBiz)runBusiness(false);
  if(lastWeb)runWebsite(false);
  if(lastMovie)runMovie(false);
  if(lastBaby)runBaby(false);
  if(lastUser)runUsername(false);
  if(lastApp)runApp(false);
  if(lastBook)runBook(false);
  if(lastBand)runBand(false);
  if(lastPet)runPet(false);
});

/* ---------- header kit: clock, refresh, theme, menu ---------- */
function tickClock(){
  const n=new Date();
  const tt=n.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});
  const dd=n.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short',year:'numeric'});
  const ct=$('#clockTime'),cd=$('#clockDate'); if(ct)ct.textContent=tt; if(cd)cd.textContent=dd;
}
tickClock(); setInterval(tickClock,1000);
$('#refreshBtn').addEventListener('click',()=>location.reload());
const themeBtn=$('#themeBtn');
function paintThemeBtn(){themeBtn.textContent=document.documentElement.getAttribute('data-theme')==='light'?'☀':'☾';}
try{const savedTheme=localStorage.getItem('availqo-theme'); if(savedTheme)document.documentElement.setAttribute('data-theme',savedTheme);}catch(e){}
paintThemeBtn();
themeBtn.addEventListener('click',()=>{
  const next=document.documentElement.getAttribute('data-theme')==='light'?'dark':'light';
  document.documentElement.setAttribute('data-theme',next);
  try{localStorage.setItem('availqo-theme',next);}catch(e){}
  paintThemeBtn();
});
const menu=$('#menu'),menuBtn=$('#menuBtn');
menuBtn.addEventListener('click',e=>{e.stopPropagation();const open=menu.classList.toggle('open');menuBtn.setAttribute('aria-expanded',open);});
document.addEventListener('click',e=>{if(!menu.contains(e.target)){menu.classList.remove('open');menuBtn.setAttribute('aria-expanded','false');}});
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>menu.classList.remove('open')));

/* ---------- tabs ---------- */
const tabBtns=[...document.querySelectorAll('.tab')];
function selectTab(name,focus){
  stopVoice();
  tabBtns.forEach(b=>{
    const on=b.dataset.tab===name;
    b.setAttribute('aria-selected',on); b.tabIndex=on?0:-1;
    document.getElementById('panel-'+b.dataset.tab).hidden=!on;
    if(on&&focus)b.focus();
  });
}
tabBtns.forEach((b,i)=>{
  b.addEventListener('click',()=>selectTab(b.dataset.tab,false));
  b.addEventListener('keydown',e=>{
    let j=null;
    if(e.key==='ArrowRight')j=(i+1)%tabBtns.length;
    if(e.key==='ArrowLeft')j=(i-1+tabBtns.length)%tabBtns.length;
    if(j!==null){e.preventDefault();selectTab(tabBtns[j].dataset.tab,true);}
  });
});

/* ---------- toast / share / install / SW ---------- */
let toastTimer=null;
function toast(msg){const el=$('#toast');el.textContent=msg;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2600);}
async function shareSite(){
  const data={title:t('share_title'),text:t('share_text'),url:'https://availqo.com/'};
  if(navigator.share){try{await navigator.share(data);}catch(e){}}
  else{try{await navigator.clipboard.writeText(data.url);toast(t('toast_copied'));}catch(e){toast(t('toast_copy_link')+data.url);}}
}
$('#shareBtn').addEventListener('click',shareSite);
let deferredPrompt=null,checkDone=false;
function pwaDismissed(){try{return !!sessionStorage.getItem('availqo-pwa-dismissed');}catch(e){return false;}}
function markCheckDone(){if(checkDone)return;checkDone=true;const ib=$('#installBtn');if(ib)ib.hidden=false;if(deferredPrompt&&!pwaDismissed())$('#pwaBar').classList.add('show');}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e;if(checkDone&&!pwaDismissed())$('#pwaBar').classList.add('show');});
async function doInstall(){
  if(deferredPrompt){deferredPrompt.prompt();try{await deferredPrompt.userChoice;}catch(e){}deferredPrompt=null;$('#pwaBar').classList.remove('show');}
  else toast(t('install_help'));
}
$('#installBtn').addEventListener('click',doInstall);
$('#pwaGo').addEventListener('click',doInstall);
$('#pwaX').addEventListener('click',()=>{$('#pwaBar').classList.remove('show');try{sessionStorage.setItem('availqo-pwa-dismissed','1');}catch(e){}});
if('serviceWorker' in navigator){window.addEventListener('load',()=>{navigator.serviceWorker.register('sw.js').catch(()=>{});});}

/* ---------- shared helpers ---------- */
function showErr(id,msg){const e=$(id);e.textContent=msg;e.classList.add('show');}
function hideErr(id){$(id).classList.remove('show');}
/* Names may be typed in any script. latinize() folds accented Latin letters
   (via Unicode decomposition) and transliterates Arabic/Urdu, Devanagari,
   Cyrillic and Greek letters to Latin, so the domain check and suggestions
   can work from a Latin form. Anything still non-Latin after that is handled
   by idnLabel() below through standard IDN/punycode — input never crashes
   the check. */
const TRANSLIT=Object.assign(
{'ا':'a','ب':'b','ت':'t','ث':'th','ج':'j','ح':'h','خ':'kh','د':'d','ذ':'dh','ر':'r','ز':'z','س':'s','ش':'sh','ص':'s','ض':'d','ط':'t','ظ':'z','ع':'a','غ':'gh','ف':'f','ق':'q','ك':'k','ل':'l','م':'m','ن':'n','ه':'h','و':'w','ي':'y','ة':'a','ى':'a','ؤ':'w','ئ':'y','ء':'','أ':'a','إ':'i','آ':'a','پ':'p','چ':'ch','گ':'g','ڑ':'r','ے':'e','ھ':'h','ٹ':'t','ڈ':'d','ـ':'','ً':'','ٌ':'','ٍ':'','َ':'','ُ':'','ِ':'','ّ':'','ْ':'','ٰ':''},
{'अ':'a','आ':'aa','इ':'i','ई':'i','उ':'u','ऊ':'u','ऋ':'ri','ए':'e','ऐ':'ai','ओ':'o','औ':'au','क':'k','ख':'kh','ग':'g','घ':'gh','ङ':'ng','च':'ch','छ':'chh','ज':'j','झ':'jh','ञ':'n','ट':'t','ठ':'th','ड':'d','ढ':'dh','ण':'n','त':'t','थ':'th','द':'d','ध':'dh','न':'n','प':'p','फ':'ph','ब':'b','भ':'bh','म':'m','य':'y','र':'r','ल':'l','व':'v','श':'sh','ष':'sh','स':'s','ह':'h','ा':'a','ि':'i','ी':'i','ु':'u','ू':'u','ृ':'ri','े':'e','ै':'ai','ो':'o','ौ':'au','ं':'n','ः':'h','्':''},
{'а':'a','б':'b','в':'v','г':'g','д':'d','е':'e','ё':'e','ж':'zh','з':'z','и':'i','й':'y','к':'k','л':'l','м':'m','н':'n','о':'o','п':'p','р':'r','с':'s','т':'t','у':'u','ф':'f','х':'kh','ц':'ts','ч':'ch','ш':'sh','щ':'shch','ъ':'','ы':'y','ь':'','э':'e','ю':'yu','я':'ya'},
{'α':'a','β':'v','γ':'g','δ':'d','ε':'e','ζ':'z','η':'i','θ':'th','ι':'i','κ':'k','λ':'l','μ':'m','ν':'n','ξ':'x','ο':'o','π':'p','ρ':'r','σ':'s','ς':'s','τ':'t','υ':'y','φ':'f','χ':'ch','ψ':'ps','ω':'o','ά':'a','έ':'e','ή':'i','ί':'i','ό':'o','ύ':'y','ώ':'o'});
function latinize(s){let x=String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');return x.replace(/[^\x00-\x7F]/g,ch=>TRANSLIT[ch]||'');}
function slugify(raw){return latinize(raw).replace(/&/g,' and ').replace(/[^a-z0-9]+/g,'');}
function handleify(raw){return latinize(raw).replace(/\s+/g,'').replace(/[^a-z0-9._]/g,'').replace(/^\.+|\.+$/g,'');}
/* The label actually sent to the registries: the Latin form when we have
   one, otherwise the official punycode (xn--…) form of the typed name —
   exactly how such a domain would really be registered. */
function idnLabel(raw){
  const s=slugify(raw);
  if(s.length>=2)return s;
  try{
    const cleaned=String(raw).trim().toLowerCase().replace(/\s+/g,'');
    if(cleaned.length>=2){
      const host=new URL('http://'+cleaned+'.com').hostname;
      const pc=host.slice(0,host.length-4);
      if(pc&&pc.indexOf('xn--')===0)return pc;
    }
  }catch(e){}
  return s;
}
function linkRow(name,desc,href,btn){
  return `<div class="row"><div class="what"><div class="nm">${esc(name)}</div><div class="ds">${esc(desc)}</div></div><a class="checklink" href="${href}" target="_blank" rel="noopener">${esc(btn||t('btn_check'))} ↗</a></div>`;
}
function honestBox(text){return `<div class="honest"><strong>${esc(t('honest_strong'))}</strong> ${esc(text)}</div>`;}
function grpLive(){return `<div class="grp"><div class="gt"><span class="dot live"></span>${esc(t('grp_live'))}</div><p class="gs">${esc(t('grp_live_sub'))}</p></div>`;}
function grpSelf(){return `<div class="grp"><div class="gt"><span class="dot self"></span>${esc(t('grp_self'))}</div><p class="gs">${esc(t('grp_self_sub'))}</p></div>`;}
function grpExtra(){return `<div class="grp"><div class="gt"><span class="dot extra"></span>${esc(t('grp_extra'))}</div><p class="gs">${esc(t('grp_extra_sub'))}</p></div>`;}
function shareCard(){
  return `<div class="sharecard"><h2>${esc(t('share_h'))}</h2><p>${esc(t('share_p'))}</p><button type="button" class="share-results-btn">${esc(t('share_btn'))}</button></div>`;
}
function bindShareCards(scope){scope.querySelectorAll('.share-results-btn').forEach(b=>b.addEventListener('click',shareSite));}
const TM_OFFICES=[
  ['tm_wipo','tm_wipo_d','https://branddb.wipo.int/','WIPO'],
  ['tm_us','tm_us_d','https://tmsearch.uspto.gov/','USPTO'],
  ['tm_eu','tm_eu_d','https://euipo.europa.eu/eSearch/','EUIPO'],
  ['tm_uk','tm_uk_d','https://trademarks.ipo.gov.uk/ipo-tmcase','UK IPO'],
  ['tm_in','tm_in_d','https://tmrsearch.ipindia.gov.in/tmrpublicsearch/','IP India'],
  ['tm_ae','tm_ae_d','https://www.moet.gov.ae/en/w/trademark-inquiry','UAE MoET'],
  ['tm_ca','tm_ca_d','https://ised-isde.canada.ca/cipo/trademark-search/srch','CIPO'],
  ['tm_au','tm_au_d','https://search.ipaustralia.gov.au/trademarks/search/quick','IP Australia'],
  ['tm_dir','tm_dir_d','https://www.wipo.int/members/en/','WIPO']
];
function tmCard(ctx,cls){
  ctx=ctx||{};
  /* WIPO Global Brand DB accepts the brand name as a URL parameter
     (quicksearch?by=brandName&v=<name>) — prefill it when we have the name.
     The other offices take the search through their own forms, so their
     links stay plain; the chosen class is shown in the line above instead. */
  const wipoHref=ctx.raw?('https://branddb.wipo.int/en/quicksearch?by=brandName&v='+enc(ctx.raw)+'&rows=30&sort=score%20desc&start=0'):TM_OFFICES[0][2];
  const indLine=(ctx.ind&&ctx.ind[2])?`<p class="tmclass">${esc(t('tm_yourclass',{industry:t(ctx.ind[1]),classes:ctx.ind[2]}))}</p>`:'';
  const rows=TM_OFFICES.map((o,i)=>linkRow(t(o[0]),t(o[1]),i===0?wipoHref:o[2],t('btn_check_on',{name:o[3]}))).join('');
  return `<div class="rcard${cls?' '+cls:''}"${ctx.id?` id="${ctx.id}"`:''}><h2>${esc(t('tm_h'))}</h2><p class="rsub">${esc(t('tm_sub'))}</p>${indLine}${rows}<p class="tmsim">${esc(t('tm_similar'))}</p></div>`;
}

/* ---------- Business / Brand: RDAP domain checks ---------- */
/* Every endpoint below was verified live during the v8 build: an existing
   domain returns HTTP 200 with RDAP JSON, a non-existing domain returns
   HTTP 404, and both responses carry Access-Control-Allow-Origin: * so the
   browser check works. TLDs whose registry RDAP could not be verified this
   way (.org, .io, .ai, .me, .info, .shop) are deliberately NOT listed. */
const TLDS=['com','net','in','co.in','co','app','dev','page','store','online','site','tech','xyz','biz','blog'];
const RDAP_BASE={
  com:'https://rdap.verisign.com/com/v1/domain/',
  net:'https://rdap.verisign.com/net/v1/domain/',
  in:'https://rdap.nixiregistry.in/rdap/domain/',
  'co.in':'https://rdap.nixiregistry.in/rdap/domain/',
  co:'https://rdap.registry.co/co/domain/',
  app:'https://pubapi.registry.google/rdap/domain/',
  dev:'https://pubapi.registry.google/rdap/domain/',
  page:'https://pubapi.registry.google/rdap/domain/',
  store:'https://rdap.radix.host/rdap/domain/',
  online:'https://rdap.radix.host/rdap/domain/',
  site:'https://rdap.radix.host/rdap/domain/',
  tech:'https://rdap.radix.host/rdap/domain/',
  xyz:'https://rdap.centralnic.com/xyz/domain/',
  biz:'https://rdap.nic.biz/domain/',
  blog:'https://rdap.blog.fury.ca/rdap/domain/'
};
const CHIP=()=>({
  available:`<span class="chip free">${esc(t('chip_available'))}</span>`,
  taken:`<span class="chip taken">${esc(t('chip_taken'))}</span>`,
  unknown:`<span class="chip unknown">${esc(t('chip_unknown'))}</span>`,
  checking:`<span class="chip checking">${esc(t('chip_checking'))}</span>`
});
async function rdapStatus(url,timeoutMs){
  const ctl=new AbortController();const timer=setTimeout(()=>ctl.abort(),timeoutMs);
  try{
    const r=await fetch(url,{signal:ctl.signal,headers:{Accept:'application/rdap+json, application/json'}});
    clearTimeout(timer);
    if(r.status===200)return 'taken';
    if(r.status===404)return 'available';
    return 'unknown';
  }catch(e){clearTimeout(timer);return 'unknown';}
}
async function checkDomain(label,tld){
  const dom=label+'.'+tld;
  let st=await rdapStatus(RDAP_BASE[tld]+encodeURIComponent(dom),12000);
  if(st==='unknown')st=await rdapStatus('https://rdap.org/domain/'+encodeURIComponent(dom),12000);
  return st;
}
function stateDot(st){
  return `<span class="vdot ${st==='available'?'free':st}"></span>`;
}
function domainRow(label,tld,st){
  return `<div class="row st-${st}${tld==='com'?' comrow':''}">${stateDot(st)}<div class="what"><div class="nm mono">${esc(label+'.'+tld)}</div></div>${CHIP()[st]}</div>`;
}
let lastBiz=null,lastMovie=null,lastBaby=null,lastUser=null,lastApp=null,lastBook=null,lastBand=null,lastPet=null,lastWeb=null;
let bizRun=0;
/* Industries for the Business tab: [select value, i18n key, Nice trademark
   class(es), suggestion blend word]. The class is guidance for the official
   trademark check — never a verdict by itself. */
const INDUSTRIES=[
  ['any','ind_any','',''],
  ['clothing','ind_clothing','25','style'],
  ['food','ind_food','30','foods'],
  ['cosmetics','ind_cosmetics','3','beauty'],
  ['software','ind_software','9 & 42','tech'],
  ['restaurant','ind_restaurant','43','eats'],
  ['jewellery','ind_jewellery','14','gems'],
  ['electronics','ind_electronics','9','tech'],
  ['furniture','ind_furniture','20','home'],
  ['education','ind_education','41','learn'],
  ['medical','ind_medical','5 & 44','care'],
  ['other','ind_other','','']
];
function industrySel(){const s=$('#ind-business');const v=s?s.value:'any';return INDUSTRIES.find(x=>x[0]===v)||INDUSTRIES[0];}
/* ---------- v9: famous-brands watchlist matcher ----------
   Conservative by design: normalised exact match, spelling /
   transliteration variants (sakthi ~ shakthi, spacing and punctuation
   removed), and a token rule that requires every distinctive word of
   the famous name to be present. Generic words ("masala", "foods",
   "traders") never trigger on their own. A hit means "matches a
   well-known registered brand"; a miss NEVER means "clear". */
const WL_GENERIC=new Set(['masala','food','foods','traders','trading','company','co','ltd','pvt','private','limited','india','indian','global','international','group','store','stores','shop','shops','brand','brands','the','and','of','for','industries','industry','enterprises','enterprise','solutions','technologies','technology','systems','labs','lab','studio','studios','creations','ventures','holdings','associates','brothers','sons']);
function wlNorm(s){return latinize(String(s)).replace(/&/g,' and ').replace(/[^a-z0-9]+/g,' ').trim();}
function wlSquash(s){return wlNorm(s).replace(/ /g,'');}
function wlVariants(sq){
  const out=new Set();
  if(!sq)return out;
  out.add(sq);
  const a=sq.replace(/sh/g,'s'),b=sq.replace(/ph/g,'f'),c=sq.replace(/(.)\1+/g,'$1');
  out.add(a);out.add(b);out.add(c);
  out.add(a.replace(/ph/g,'f'));out.add(a.replace(/(.)\1+/g,'$1'));out.add(b.replace(/(.)\1+/g,'$1'));
  out.add(sq.replace(/sh/g,'s').replace(/ph/g,'f').replace(/(.)\1+/g,'$1'));
  return out;
}
function wlEntryHit(raw,entry){
  const q=wlSquash(raw);if(q.length<2)return false;
  const qv=wlVariants(q),ev=wlVariants(wlSquash(entry.n));
  for(const v of qv)if(ev.has(v))return true;
  const qToks=new Set(wlNorm(raw).split(' ').filter(Boolean));
  const eToks=wlNorm(entry.n).split(' ').filter(Boolean);
  const distinct=eToks.filter(x=>x.length>=2&&!WL_GENERIC.has(x));
  if(distinct.length&&distinct.every(x=>qToks.has(x))&&qToks.size<=eToks.length+2)return true;
  return false;
}
function watchlistMatch(raw,indKey){
  if(typeof WATCHLIST==='undefined')return null;
  let groups;
  if(indKey&&indKey!=='any'&&indKey!=='other'&&WATCHLIST[indKey])groups=[indKey,'any'];
  else groups=Object.keys(WATCHLIST);
  for(const g of groups){
    const list=WATCHLIST[g]||[];
    for(const entry of list){
      if(wlEntryHit(raw,entry))return {entry:entry,group:g};
    }
  }
  return null;
}
/* Stricter test for suggestions: a candidate is dropped if it matches
   the watchlist anywhere — or merely contains a famous name (or is
   contained in one). Better to drop a suggestion than to recommend
   riding on a famous brand. */
function wlBlocks(label){
  if(typeof WATCHLIST==='undefined')return false;
  const q=wlSquash(label);if(q.length<2)return false;
  for(const g of Object.keys(WATCHLIST)){
    for(const entry of WATCHLIST[g]){
      if(wlEntryHit(label,entry))return true;
      const e=wlSquash(entry.n);
      if(e.length>=5&&(q.indexOf(e)!==-1||e.indexOf(q)!==-1))return true;
      for(const v of wlVariants(e)){if(v.length>=5&&q.indexOf(v)!==-1)return true;}
    }
  }
  return false;
}

/* ---------- v9: "Your next steps" guide ----------
   Official links only, no affiliate links, registrar-neutral wording.
   Every visible line is translated (plain, simple words); the only
   English that remains is the official names of offices and portals,
   which are proper names. WIPO's Global Brand DB is the only register
   here that accepts the name in the URL, so it is the only prefilled
   search link. */
const NS_COUNTRIES=[['in','ns_c_in'],['ae','ns_c_ae'],['us','ns_c_us'],['uk','ns_c_uk'],['eu','ns_c_eu'],['other','ns_c_other']];
let nsCountry='in';
function nsLinks(country,raw){
  const wipo='https://branddb.wipo.int/en/quicksearch?by=brandName&v='+enc(raw)+'&rows=30&sort=score%20desc&start=0';
  switch(country){
    case 'ae':return{
      search:['UAE Ministry of Economy & Tourism','https://www.moet.gov.ae/en/w/trademark-inquiry'],
      file:['UAE Ministry of Economy & Tourism','https://www.moet.gov.ae/en/services'],
      company:['UAE Government Portal — u.ae','https://u.ae/en/information-and-services/business']};
    case 'us':return{
      search:['USPTO','https://tmsearch.uspto.gov/'],
      file:['USPTO TEAS','https://teas.uspto.gov/'],
      company:['US SBA','https://www.sba.gov/business-guide/launch-your-business/register-your-business']};
    case 'uk':return{
      search:['UK IPO','https://trademarks.ipo.gov.uk/ipo-tmcase'],
      file:['GOV.UK','https://www.gov.uk/how-to-register-a-trade-mark'],
      company:['Companies House — GOV.UK','https://www.gov.uk/limited-company-formation/register-your-company']};
    case 'eu':return{
      search:['EUIPO','https://euipo.europa.eu/eSearch/'],
      file:['EUIPO','https://www.euipo.europa.eu/en/trade-marks/before-applying/apply-now'],
      company:['WIPO Directory','https://www.wipo.int/members/en/']};
    case 'other':return{
      search:['WIPO Global Brand Database',wipo],
      file:['WIPO Madrid','https://www.wipo.int/madrid/en/'],
      company:['WIPO Directory','https://www.wipo.int/members/en/']};
    default:return{
      search:['IP India','https://tmrsearch.ipindia.gov.in/tmrpublicsearch/'],
      file:['IP India e-Filing','https://ipindiaonline.gov.in/trademarkefiling/'],
      company:['MCA','https://www.mca.gov.in/']};
  }
}
function nsStepData(ctx){
  const L=nsLinks(nsCountry,ctx.raw);
  const cls=ctx.ind&&ctx.ind[2]?(' — '+t('sum_tm_class',{classes:ctx.ind[2]})):'';
  return [
    {title:t('ns_s1_t'),line:t('ns_s1_line',{cls:cls}),link:t('ns_l_search')+': '+L.search[0],href:L.search[1]},
    {title:t('ns_s2_t'),line:t('ns_s2_line'),link:t('ns_l_file')+': '+L.file[0],href:L.file[1]},
    {title:t('ns_s3_t'),line:t('ns_s3_'+nsCountry)||t('ns_s3_other'),link:t('ns_l_company')+': '+L.company[0],href:L.company[1]},
    {title:t('ns_s4_t'),line:ctx.comFree?t('ns_s4_free'):t('ns_s4_pick'),link:t('ns_l_results'),href:'#sumSlot'},
    {title:t('ns_s5_t'),line:t('ns_s5_line'),link:t('ns_l_social'),href:'#bizSocial'}
  ];
}
function nsStepRow(st){
  const ext=st.href&&st.href.charAt(0)!=='#';
  return `<li><span class="stepn" aria-hidden="true"></span><div class="stepb"><p class="stept">${esc(st.title)}</p><p class="stepd">${esc(st.line)}</p>${st.href?`<a class="checklink" href="${st.href}"${ext?' target="_blank" rel="noopener"':''}>${esc(st.link)}</a>`:''}</div></li>`;
}
function nextStepsCard(){
  const opts=NS_COUNTRIES.map(c=>`<option value="${c[0]}"${c[0]===nsCountry?' selected':''}>${esc(t(c[1]))}</option>`).join('');
  const vbtn=VOICE_OK?`<button type="button" class="voicebtn" id="nsVoice">🔊 ${esc(t('voice_steps'))}</button>`:'';
  return `<div class="rcard" id="nextSteps"><h2>${esc(t('ns_h'))}</h2><p class="rsub">${esc(t('ns_sub'))}</p>${vbtn}<div class="countryrow"><label for="nsCountry">${esc(t('ns_country'))}</label><select id="nsCountry" class="indsel">${opts}</select></div><div id="nsBody"></div><p class="guideline">${esc(t('ns_guide'))}</p></div>`;
}
function renderNextSteps(ctx){
  const body=$('#nsBody');if(!body)return;
  body.innerHTML=`<ol class="steps">`+nsStepData(ctx).map(nsStepRow).join('')+`</ol>`;
}

/* ---------- v9: voice assistant (Web Speech API) ----------
   Free, on-device speech synthesis. Speech starts only on a tap,
   never automatically. If the device has no voice for the language,
   we still speak with the language set (device default voice) —
   we never block. Buttons exist only when speechSynthesis does. */
const VOICE_OK=('speechSynthesis' in window);
const VOICE_LANG={en:'en',hi:'hi-IN',ta:'ta-IN',ar:'ar-SA',es:'es-ES',ur:'ur-PK'};
let voiceState=null;
if(VOICE_OK){try{speechSynthesis.getVoices();speechSynthesis.addEventListener('voiceschanged',()=>{try{speechSynthesis.getVoices();}catch(e){}});}catch(e){}}
function pickVoice(){
  const target=VOICE_LANG[LANG]||'en';
  let vs=[];try{vs=speechSynthesis.getVoices()||[];}catch(e){}
  const norm=s=>(s||'').replace('_','-').toLowerCase();
  let v=vs.find(x=>norm(x.lang)===norm(target));
  if(!v&&LANG==='ar')v=vs.find(x=>norm(x.lang)==='ar-eg');
  if(!v){const base=target.split('-')[0];v=vs.find(x=>norm(x.lang).split('-')[0]===base);}
  return {voice:v||null,lang:v?v.lang:target};
}
function stopVoice(){
  if(!VOICE_OK)return;
  try{speechSynthesis.cancel();}catch(e){}
  if(voiceState&&voiceState.btn&&voiceState.btn.isConnected)voiceState.btn.innerHTML=voiceState.label;
  voiceState=null;
}
function speakChunks(btn,chunks){
  if(!VOICE_OK||!btn||!chunks||!chunks.length)return;
  if(voiceState){const same=voiceState.btn===btn;stopVoice();if(same)return;}
  const pv=pickVoice();
  voiceState={btn:btn,label:btn.innerHTML};
  btn.innerHTML='⏹ '+esc(t('voice_stop'));
  const texts=chunks.filter(x=>x&&String(x).trim());
  let i=0;
  const next=()=>{
    if(!voiceState)return;
    if(i>=texts.length){stopVoice();return;}
    const u=new SpeechSynthesisUtterance(String(texts[i++]));
    u.lang=pv.lang;if(pv.voice)u.voice=pv.voice;
    u.onend=next;u.onerror=next;
    try{speechSynthesis.speak(u);}catch(e){stopVoice();}
  };
  next();
}
let bizSpeech=[],webSpeech=[];
function buildSuggestions(label,ind){
  const out=[];const push=v=>{if(v&&v!==label&&v.length>=2&&!out.includes(v))out.push(v);};
  ['get','go','try'].forEach(p=>push(p+label));
  ['hq','labs','studio'].forEach(s=>push(label+s));
  const vd=label.replace(/[aeiou]/g,'');
  if(vd.length>=3)push(vd);
  if(ind&&ind[3]){push(label+ind[3]);push('get'+label+ind[3]);}
  push('the'+label);push(label+'app');
  return out.slice(0,12);
}
async function runBusiness(animate){
  const input=$('#in-business');const raw=input.value.trim();
  const label=idnLabel(raw);
  if(!raw||label.length<2){showErr('#err-business',t('err_short_biz'));input.focus();return;}
  hideErr('#err-business');
  stopVoice();
  const ind=industrySel();
  lastBiz={raw,label,ind:ind[0]};
  const run=++bizRun;
  const box=$('#results-business');
  const btn=$('#btn-business');btn.disabled=true;btn.textContent=t('checking_btn');
  box.innerHTML=`<div id="sumSlot"><div class="statusline" role="status">${esc(t('checking_name',{name:raw}))}</div></div>
  <div id="tmSlot"></div>
  ${grpLive()}
  <div class="rcard"><h2>${esc(t('sec_domains'))}</h2><p class="rsub">${esc(t('sec_domains_sub'))}</p><div id="domRows">${TLDS.map(x=>domainRow(label,x,'checking')).join('')}</div></div>
  <div id="varSlot"></div>
  ${grpExtra()}
  <div class="rcard quiet"><h2>${esc(t('ae_h'))}</h2><p class="rsub">${esc(t('ae_sub'))}</p>${linkRow(t('ae_name'),t('ae_d',{name:label+'.ae'}),'https://whois.aeda.net.ae/',t('btn_check_on',{name:'aeDA'}))}</div>
  <div class="rcard quiet" id="bizSocial"><h2>${esc(t('sec_social'))}</h2><p class="rsub">${esc(t('sec_social_sub',{handle:handleify(raw)}))}</p>${[
    linkRow('Instagram','instagram.com/'+handleify(raw),'https://www.instagram.com/'+handleify(raw)+'/',t('btn_check_on',{name:'Instagram'})),
    linkRow('TikTok','tiktok.com/@'+handleify(raw),'https://www.tiktok.com/@'+handleify(raw),t('btn_check_on',{name:'TikTok'})),
    linkRow('YouTube','youtube.com/@'+handleify(raw),'https://www.youtube.com/@'+handleify(raw),t('btn_check_on',{name:'YouTube'})),
    linkRow('X','x.com/'+handleify(raw),'https://x.com/'+handleify(raw),t('btn_check_on',{name:'X'})),
    linkRow('Facebook','facebook.com/'+handleify(raw),'https://www.facebook.com/'+handleify(raw),t('btn_check_on',{name:'Facebook'}))
  ].join('')}</div>
  <div class="rcard quiet"><h2>${esc(t('sec_company'))}</h2><p class="rsub">${esc(t('sec_company_sub'))}</p>${linkRow(t('co_google'),t('co_google_d',{name:raw}),'https://www.google.com/search?q='+enc('"'+raw+'"'),t('btn_check_on',{name:'Google'}))}${linkRow(t('co_mca'),t('co_mca_d'),'https://www.mca.gov.in/mcafoportal/checkCompanyName.do',t('btn_check_on',{name:'MCA'}))}</div>
  ${tmCard({raw:raw,ind:ind,id:'tmBiz'},'quiet')}
  <div class="cta"><h2>${esc(t('cta_h'))}</h2><p>${esc(t('cta_p'))}</p><a href="https://webtechqo.com" target="_blank" rel="noopener">${esc(t('cta_btn'))}</a></div>
  <div id="nsSlot"></div>
  ${shareCard()}
  ${honestBox(t('honest'))}`;
  if(animate)box.scrollIntoView({behavior:'smooth',block:'start'});
  const tmSlot=$('#tmSlot');
  if(tmSlot){
    const hit=watchlistMatch(raw,ind[0]);
    if(hit){
      const hitLine=(ind[0]==='any'||ind[0]==='other')?t('tm_watch_hit_any'):t('tm_watch_hit',{industry:t(ind[1])});
      const dl=hit.entry.d?(hit.entry.d[LANG]||hit.entry.d.en||''):'';
      tmSlot.innerHTML=`<div class="rcard tmwatch hit"><h2>🔴 ${esc(t('tm_watch_h'))}</h2><p class="tmhit">${esc(hitLine)}</p><p class="tmbrand">${esc(t('tm_watch_brand',{brand:hit.entry.n}))}</p>${dl?`<p class="tmdetail">${esc(dl)}</p>`:''}</div>`;
    }else{
      tmSlot.innerHTML=`<div class="rcard tmwatch clear"><h2>🟢 ${esc(t('tm_watch_h'))}</h2><p class="tmclear">${esc(t('tm_watch_clear'))}</p><p class="tmsim">${esc(t('tm_similar'))}</p><p class="rsub" style="margin:8px 0 0"><a class="varlink" href="#tmBiz">${esc(t('var_sub_link'))}</a></p></div>`;
    }
  }
  const results={};
  const renderSummary=(final)=>{
    if(run!==bizRun)return;
    const comSt=results.com;
    if(!comSt)return;
    const slot=$('#sumSlot');
    if(!slot)return;
    const cls=comSt==='available'?'good':comSt==='taken'?'bad':'meh';
    const hkey=comSt==='available'?'sum_h_avail':comSt==='taken'?'sum_h_taken':'sum_h_unknown';
    const strip=`<div class="tldstrip">${TLDS.map(x=>{const st=results[x]||'checking';return `<span class="tldchip"><span class="vdot ${st==='available'?'free':st}"></span>.${x}</span>`;}).join('')}</div>`;
    let h=`<div class="verdict ${cls}" role="status"><div class="sumhead"><span class="bigdot ${comSt}"></span><span class="sumh">${esc(t(hkey,{dom:label+'.com'}))}</span></div>${strip}`;
    if(final){
      const freeCount=TLDS.filter(x=>results[x]==='available').length;
      const checkedCount=TLDS.filter(x=>results[x]==='available'||results[x]==='taken').length;
      const line=comSt==='available'?t('v_good',{dom:label+'.com',total:TLDS.length,free:freeCount})
        :comSt==='taken'?t('v_bad',{dom:label+'.com',free:freeCount})
        :t('v_meh',{dom:label+'.com',free:freeCount});
      let indLine='';
      if(ind[0]!=='any'){indLine=t('sum_checked_for',{industry:t(ind[1])});if(ind[2])indLine+=' — '+t('sum_tm_class',{classes:ind[2]});}
      h+=`<span class="sumcount">${esc(t('sum_checked_live',{n:checkedCount}))}</span><span class="sumline">${esc(line)}</span>${indLine?`<span class="sumind">${esc(indLine)}</span>`:''}<span class="nx">${esc(t('sum_next_biz'))}</span><span class="tmnote">${esc(t('sum_tm_note'))}</span>`;
      const wlHit=watchlistMatch(raw,ind[0]);
      bizSpeech=[t(hkey,{dom:label+'.com'}),line,t('sum_tm_note'),
        wlHit?(((ind[0]==='any'||ind[0]==='other')?t('tm_watch_hit_any'):t('tm_watch_hit',{industry:t(ind[1])}))+' '+t('tm_watch_brand',{brand:wlHit.entry.n}))
              :t('tm_watch_clear')];
      const vbtnHtml=VOICE_OK?`<button type="button" class="sumact voicebtn" data-voice="biz">🔊 ${esc(t('voice_listen'))}</button>`:'';
      if(comSt==='available')h+=`<div class="sumacts">${vbtnHtml}<a class="sumact go" href="https://webtechqo.com" target="_blank" rel="noopener">${esc(t('cta_btn'))}</a></div>`;
      else if(comSt==='taken')h+=`<div class="sumacts">${vbtnHtml}<button type="button" class="sumact alt" data-scrollvar>${esc(t('sum_try_var'))}</button></div>`;
      else if(VOICE_OK)h+=`<div class="sumacts">${vbtnHtml}</div>`;
      h+='</div>';
      if(TLDS.some(x=>results[x]==='unknown'))h+=`<p class="rsub">${esc(t('unknown_note'))}</p>`;
    }else{
      h+=`<span class="nx">${esc(t('sum_checking_more'))}</span></div>`;
    }
    slot.innerHTML=h;
    const vb=slot.querySelector('[data-scrollvar]');
    if(vb)vb.addEventListener('click',()=>{const vs=$('#varSlot');if(vs)vs.scrollIntoView({behavior:'smooth',block:'start'});});
    const vbtn=slot.querySelector('[data-voice="biz"]');
    if(vbtn)vbtn.addEventListener('click',()=>speakChunks(vbtn,bizSpeech));
  };
  await Promise.all(TLDS.map(async tld=>{
    const st=await checkDomain(label,tld);
    results[tld]=st;
    if(run!==bizRun)return;
    const rows=$('#domRows');
    if(rows)rows.children[TLDS.indexOf(tld)].outerHTML=domainRow(label,tld,st);
    renderSummary(false);
  }));
  if(run!==bizRun)return;
  btn.disabled=false;btn.textContent=t('btn_check_name');
  renderSummary(true);
  const nsSlot=$('#nsSlot');
  if(nsSlot){
    const nsCtx={raw:raw,ind:ind,comFree:results.com==='available'};
    nsSlot.innerHTML=nextStepsCard();
    renderNextSteps(nsCtx);
    const nsSel=$('#nsCountry');
    if(nsSel)nsSel.addEventListener('change',()=>{nsCountry=nsSel.value;renderNextSteps(nsCtx);});
    const nsVb=$('#nsVoice');
    if(nsVb)nsVb.addEventListener('click',()=>speakChunks(nsVb,[t('ns_h')].concat(nsStepData(nsCtx).map(s=>s.title+'. '+s.line))));
  }
  if(results.com==='taken'){
    const varSlot=$('#varSlot');
    if(varSlot){
      /* Suggestions must pass every check we can run: no famous-brand
         match (watchlist, any industry), .com free AND .in free —
         both asked live from the registries. Anything that fails a
         check is never shown under "Names that passed our checks". */
      const cands=buildSuggestions(label,ind).filter(c=>!wlBlocks(c));
      const varRow=(c,st)=>{
        const chipTxt=st==='available'?t('var_available'):st==='taken'?t('var_taken'):st==='unknown'?t('var_unknown'):t('var_checking');
        const chipCls=st==='available'?'free':st==='taken'?'taken':st==='unknown'?'unknown':'checking';
        return `<div class="row varrow st-${st}" data-label="${esc(c)}" tabindex="0" role="button" title="${esc(t('btn_check'))}">${stateDot(st)}<div class="what"><div class="nm mono">${esc(c+'.com')}</div></div><span class="chip ${chipCls}">${esc(chipTxt)}</span></div>`;
      };
      varSlot.innerHTML=`<div class="rcard"><h2>${esc(t('var_h'))}</h2><p class="rsub">✅ ${esc(t('var_checked'))}</p><p class="rsub">⚠️ ${esc(t('var_notchecked'))} <a class="varlink" href="#tmBiz">${esc(t('var_sub_link'))}</a></p><div id="varRows">${cands.map(c=>varRow(c,'checking')).join('')}</div><p class="rsub" style="margin:10px 0 0"><a class="varlink" href="#nextSteps">${esc(t('ns_from_var'))}</a></p></div>`;
      const passed={};
      await Promise.all(cands.map(async c=>{
        const stCom=await checkDomain(c,'com');
        let st;
        if(stCom==='taken')st='taken';
        else if(stCom==='unknown')st='unknown';
        else{const stIn=await checkDomain(c,'in');st=stIn==='available'?'available':stIn==='unknown'?'unknown':'taken';}
        passed[c]=st;
        if(run!==bizRun)return;
        const rows=$('#varRows');if(!rows)return;
        const idx=cands.indexOf(c);
        if(rows.children[idx])rows.children[idx].outerHTML=varRow(c,st);
      }));
      if(run!==bizRun)return;
      const rows=$('#varRows');
      if(rows){
        const shown=cands.filter(c=>passed[c]==='available');
        rows.innerHTML=shown.map(c=>varRow(c,'available')).join('');
        if(!shown.length)rows.insertAdjacentHTML('afterend',`<p class="rsub">${esc(t('var_none'))}</p>`);
      }
      varSlot.querySelectorAll('.varrow').forEach(r=>{const go=()=>{input.value=r.dataset.label;runBusiness(true);};r.addEventListener('click',go);r.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go();}});});
    }
  }
  markCheckDone();
  bindShareCards(box);
}
$('#form-business').addEventListener('submit',e=>{e.preventDefault();runBusiness(true);});
/* ---------- v9: Website tab — the domain check on its own ---------- */
let webRun=0;
async function runWebsite(animate){
  const input=$('#in-website');const raw=input.value.trim();
  const label=idnLabel(raw);
  if(!raw||label.length<2){showErr('#err-website',t('err_short_biz'));input.focus();return;}
  hideErr('#err-website');
  stopVoice();
  lastWeb={raw,label};
  const run=++webRun;
  const box=$('#results-website');
  const btn=$('#btn-website');btn.disabled=true;btn.textContent=t('checking_btn');
  box.innerHTML=`<div id="sumSlotW"><div class="statusline" role="status">${esc(t('checking_name',{name:raw}))}</div></div>
  ${grpLive()}
  <div class="rcard"><h2>${esc(t('sec_domains'))}</h2><p class="rsub">${esc(t('sec_domains_sub'))}</p><div id="domRowsW">${TLDS.map(x=>domainRow(label,x,'checking')).join('')}</div></div>
  <p class="rsub">${esc(t('ns_tobrand'))}</p>
  <div class="cta"><h2>${esc(t('cta_h'))}</h2><p>${esc(t('cta_p'))}</p><a href="https://webtechqo.com" target="_blank" rel="noopener">${esc(t('cta_btn'))}</a></div>
  ${shareCard()}
  ${honestBox(t('honest'))}`;
  if(animate)box.scrollIntoView({behavior:'smooth',block:'start'});
  const results={};
  const renderSummaryW=(final)=>{
    if(run!==webRun)return;
    const comSt=results.com;
    if(!comSt)return;
    const slot=$('#sumSlotW');
    if(!slot)return;
    const cls=comSt==='available'?'good':comSt==='taken'?'bad':'meh';
    const hkey=comSt==='available'?'sum_h_avail':comSt==='taken'?'sum_h_taken':'sum_h_unknown';
    const strip=`<div class="tldstrip">${TLDS.map(x=>{const st=results[x]||'checking';return `<span class="tldchip"><span class="vdot ${st==='available'?'free':st}"></span>.${x}</span>`;}).join('')}</div>`;
    let h=`<div class="verdict ${cls}" role="status"><div class="sumhead"><span class="bigdot ${comSt}"></span><span class="sumh">${esc(t(hkey,{dom:label+'.com'}))}</span></div>${strip}`;
    if(final){
      const checkedCount=TLDS.filter(x=>results[x]==='available'||results[x]==='taken').length;
      webSpeech=[t(hkey,{dom:label+'.com'}),comSt==='available'?t('web_fast'):comSt==='taken'?t('ns_tobrand'):''];
      const vbtnHtml=VOICE_OK?`<button type="button" class="sumact voicebtn" data-voice="web">🔊 ${esc(t('voice_listen'))}</button>`:'';
      h+=`<span class="sumcount">${esc(t('sum_checked_live',{n:checkedCount}))}</span>`;
      if(comSt==='available')h+=`<span class="sumline">${esc(t('web_fast'))}</span><div class="sumacts">${vbtnHtml}<a class="sumact go" href="https://webtechqo.com" target="_blank" rel="noopener">${esc(t('cta_btn'))}</a></div>`;
      else if(comSt==='taken')h+=`<div class="sumacts">${vbtnHtml}<button type="button" class="sumact alt" data-gobrand>${esc(t('sum_as_brand'))}</button></div>`;
      else if(VOICE_OK)h+=`<div class="sumacts">${vbtnHtml}</div>`;
      h+='</div>';
      if(TLDS.some(x=>results[x]==='unknown'))h+=`<p class="rsub">${esc(t('unknown_note'))}</p>`;
    }else{
      h+=`<span class="nx">${esc(t('sum_checking_more'))}</span></div>`;
    }
    slot.innerHTML=h;
    const gb=slot.querySelector('[data-gobrand]');
    if(gb)gb.addEventListener('click',()=>{const bi=$('#in-business');if(bi)bi.value=raw;selectTab('business',false);runBusiness(true);});
    const vbtn=slot.querySelector('[data-voice="web"]');
    if(vbtn)vbtn.addEventListener('click',()=>speakChunks(vbtn,webSpeech));
  };
  await Promise.all(TLDS.map(async tld=>{
    const st=await checkDomain(label,tld);
    results[tld]=st;
    if(run!==webRun)return;
    const rows=$('#domRowsW');
    if(rows)rows.children[TLDS.indexOf(tld)].outerHTML=domainRow(label,tld,st);
    renderSummaryW(false);
  }));
  if(run!==webRun)return;
  btn.disabled=false;btn.textContent=t('btn_check_name');
  renderSummaryW(true);
  markCheckDone();
  bindShareCards(box);
}
$('#form-website').addEventListener('submit',e=>{e.preventDefault();runWebsite(true);});

/* ---------- Movie title ---------- */
const TITLE_IDEAS=['Nizhal — Shadow','Vaazhvin Thooral — Rain of Life','Oru Nodi — One Second','Meendum Varuven — I Will Return','Thooral — Drizzle','Iravin Kural — Voice of the Night','Pudhu Vidiyal — New Dawn','Kaatru Veliyidai — Where the Wind Rests','Maruvaarthai — The Other Word','Ninaivugal — Memories','Second Sunrise','The Last Train Home','Paper Moon Rising','A Letter Never Sent','The Silent Harbour','Midnight Harvest','The Glass River','One More Day','Echoes of Tomorrow','The Unwritten Chapter'];
function runMovie(animate){
  const input=$('#in-movie');const raw=input.value.trim();
  if(raw.length<2){showErr('#err-movie',t('err_short_movie'));input.focus();return;}
  hideErr('#err-movie');lastMovie={raw};
  const box=$('#results-movie');
  box.innerHTML=`<div class="statusline" role="status">${esc(t('m_verdict',{name:raw}))}</div>
  ${grpSelf()}
  <div class="rcard"><h2>${esc(t('m_sec_h'))}</h2><p class="rsub">${esc(t('m_sec_sub'))}</p>${[
    linkRow('IMDb',t('m_imdb_d'),'https://www.imdb.com/find/?q='+enc(raw)+'&s=tt',t('btn_check_on',{name:'IMDb'})),
    linkRow('Wikipedia',t('m_wiki_d'),'https://en.wikipedia.org/w/index.php?search='+enc(raw+' film'),t('btn_check_on',{name:'Wikipedia'})),
    linkRow('YouTube',t('m_yt_d'),'https://www.youtube.com/results?search_query='+enc(raw+' film'),t('btn_check_on',{name:'YouTube'})),
    linkRow('Google',t('m_google_d'),'https://www.google.com/search?q='+enc('"'+raw+'" film OR movie'),t('btn_check_on',{name:'Google'}))
  ].join('')}${honestBox(t('m_note'))}</div>
  ${tmCard()}
  ${shareCard()}`;
  markCheckDone();
  bindShareCards(box);
  if(animate)box.scrollIntoView({behavior:'smooth',block:'start'});
}
$('#form-movie').addEventListener('submit',e=>{e.preventDefault();runMovie(true);});
$('#ideas-movie').innerHTML=TITLE_IDEAS.map(x=>{const parts=x.split(' — ');return `<button type="button" class="chipidea" data-title="${esc(parts[0])}">${esc(x)}</button>`;}).join('');
$('#ideas-movie').querySelectorAll('.chipidea').forEach(c=>c.addEventListener('click',()=>{$('#in-movie').value=c.dataset.title;runMovie(true);}));

/* ---------- Baby name ---------- */
function runBaby(animate){
  const input=$('#in-baby');const raw=input.value.trim();
  if(raw.length<2){showErr('#err-baby',t('err_short_baby'));input.focus();return;}
  hideErr('#err-baby');lastBaby={raw};
  const box=$('#results-baby');
  box.innerHTML=`<div class="statusline" role="status">${esc(t('b_verdict',{name:raw}))}</div>
  ${grpSelf()}
  <div class="rcard"><h2>${esc(t('b_sec1_h'))}</h2><p class="rsub">${esc(t('b_sec1_sub'))}</p>${[
    linkRow('BehindTheName','behindthename.com/name/'+raw.toLowerCase(),'https://www.behindthename.com/name/'+enc(raw.toLowerCase()),t('btn_lookup_on',{name:'BehindTheName'})),
    linkRow('Google',t('b_google_d',{name:raw}),'https://www.google.com/search?q='+enc(raw+' name meaning origin'),t('btn_lookup_on',{name:'Google'}))
  ].join('')}</div>
  <div class="rcard"><h2>${esc(t('b_sec2_h'))}</h2><p class="rsub">${esc(t('b_sec2_sub'))}</p>${[
    linkRow('BehindTheName',t('b_sec2_h'),'https://www.behindthename.com/name/'+enc(raw.toLowerCase())+'/rating',t('btn_lookup_on',{name:'BehindTheName'})),
    linkRow('Google',t('b_common_d',{name:raw}),'https://www.google.com/search?q='+enc('how common is the name '+raw),t('btn_lookup_on',{name:'Google'}))
  ].join('')}${honestBox(t('b_note'))}</div>
  ${shareCard()}`;
  markCheckDone();
  bindShareCards(box);
  if(animate)box.scrollIntoView({behavior:'smooth',block:'start'});
}
$('#form-baby').addEventListener('submit',e=>{e.preventDefault();runBaby(true);});

/* ---------- Baby name browser: curated names by starting letter ----------
   Only names whose meanings are commonly and confidently attested are
   listed — a name we cannot state a meaning for is left out, never guessed.
   The collection grows over time. Meanings are shown in English, the
   language of the reference sources, in every UI language. */
const BABY_NAMES={
A:[['Aarav','peaceful, melodious sound'],['Aisha','alive and well'],['Alexander','defender of men'],['Amelia','hard-working'],['Anaya','without equal'],['Aria','melody, air'],['Arjun','bright and shining'],['Ava','life'],['Advait','unique, non-dual'],['Adam','man; of the earth'],['Alice','noble'],['Alina','bright and beautiful'],['Arnav','the ocean'],['Ayla','moonlight'],['Akira','bright and clear'],['Anika','grace'],['Asher','happy and blessed'],['Aaradhya','worthy of worship'],['Ahmed','highly praised'],['Aanya','gracious']],
B:[['Benjamin','son of the right hand'],['Bella','beautiful'],['Bhavya','grand and splendid'],['Bilal','refreshing water'],['Bhanu','the sun'],['Bodhi','enlightenment'],['Brianna','strong and noble'],['Beatriz','she who brings happiness'],['Bhavna','feeling, emotion'],['Bruno','brown-haired'],['Bianca','white, pure'],['Badr','the full moon'],['Beena','a musical instrument'],['Basil','royal, kingly']],
C:[['Charlotte','free'],['Charan','feet; a place of refuge'],['Chloe','blooming, fresh'],['Cyrus','the sun; a lord'],['Chandni','moonlight'],['Caleb','faithful and devoted'],['Camila','a young attendant'],['Chirag','a lamp'],['Clara','bright and clear'],['Chetan','consciousness, life'],['Celeste','heavenly'],['Charvi','beautiful and lovely'],['Cian','ancient, enduring'],['Chaitanya','consciousness']],
D:[['Dev','divine'],['Diya','a little lamp'],['Daniel','God is my judge'],['David','beloved'],['Deepika','a little lamp'],['Dhruv','the pole star; firm'],['Daisy',"day's eye — a flower"],['Danish','knowledge and wisdom'],['Divya','divine, heavenly'],['Darius','possessing goodness'],['Disha','direction'],['Dylan','son of the sea'],['Daksh','capable and skilled'],['Delia','from the island of Delos'],['Devika','a little goddess']],
E:[['Ethan','strong and firm'],['Elena','bright, shining light'],['Emma','universal, whole'],['Elias','the Lord is my God'],['Eva','life'],['Ekta','unity'],['Emir','a prince, a commander'],['Elina','bright light'],['Eklavya','famous for his devotion'],['Eduardo','wealthy guardian'],['Eira','snow'],['Elif','slender; the first letter'],['Enzo','ruler of the home'],['Eshan','the sun; Lord Shiva']],
F:[['Fatima','captivating'],['Farhan','joyful, merry'],['Felix','happy and fortunate'],['Fiona','fair, white'],['Faiz','grace; victorious'],['Freya','a lady; goddess of love'],['Farah','joy'],['Firoz','victorious'],['Falaq','daybreak'],['Femi','love me'],['Farida','unique and precious'],['Fintan','white fire'],['Fiza','a gentle breeze'],['Fleur','a flower']],
G:[['Gaurav','pride and honour'],['Gayatri','a sacred hymn'],['Gabriel','God is my strength'],['Grace',"God's favour; elegance"],['Gautam','dispeller of darkness'],['Gita','a song'],['George','a farmer, worker of the earth'],['Gia','God is gracious'],['Ganesh','lord of all hosts'],['Gauri','fair; goddess Parvati'],['Gopal','a cowherd; Lord Krishna'],['Gul','a flower'],['Gwen','white and blessed'],['Gibran','the restorer']],
H:[['Harish','a name of Lord Vishnu and Shiva'],['Hassan','handsome and good'],['Hannah','grace'],['Harini','deer-like; graceful'],['Henry','ruler of the home'],['Hema','golden'],['Hugo','mind and intellect'],['Harsh','joy and delight'],['Hania','happy and delighted'],['Hrishikesh','lord of the senses'],['Hana','a flower; grace'],['Harpreet','one who loves God'],['Hiba','a gift'],['Hafiz','a guardian; one who memorises the Quran']],
I:[['Ishaan','the sun'],['Ibrahim','father of many nations'],['Isla','an island'],['Imran','prosperity'],['Inaya','care and protection'],['Ivan','God is gracious'],['Ishita','greatness; desired'],['Idris','studious; a prophet'],['Indira','beauty; goddess Lakshmi'],['Irfan','knowledge and gratitude'],['Ira','the earth; watchful'],['Isaac','laughter']],
J:[['Jai','victory'],['Jahnavi','the river Ganges'],['James','the supplanter'],['Jasmine','the jasmine flower'],['Jatin','an ascetic; a name of Shiva'],['Jayden','thankful'],['Janani','a mother'],['Joseph','God will add'],['Jeevan','life'],['Julia','youthful'],['Junaid','a young warrior'],['Juhi','a jasmine flower'],['Jason','a healer']],
K:[['Kabir','the great one'],['Kavya','poetry'],['Krishna','divine; the dark one'],['Kiara','bright and famous'],['Kunal','a lotus'],['Kiran','a ray of light'],['Kaya','pure'],['Karthik','bestower of courage'],['Kashish','attraction, charm'],['Kevin','handsome and beloved'],['Kamal','a lotus flower'],['Kian','a king; ancient'],['Kajal','kohl for the eyes'],['Khalid','eternal, immortal']],
L:[['Lakshmi','goddess of wealth and fortune'],['Liam','resolute protector'],['Lavanya','grace and beauty'],['Lucas','bringer of light'],['Lekha','writing; a letter'],['Leo','a lion'],['Layla','night'],['Lokesh','lord of the world'],['Latha','a slender vine'],['Lorenzo','crowned with laurel'],['Lina','tender and delicate'],['Lalit','beautiful and elegant'],['Leela','divine play'],['Levi','joined in harmony']],
M:[['Meera','a devotee of Lord Krishna'],['Muhammad','the praised one'],['Maya','a magical illusion'],['Manish','wise; of the mind'],['Mira','wonderful'],['Madhav','sweet as honey; Lord Krishna'],['Mateo','gift of God'],['Malini','fragrant'],['Milan','a union, a meeting'],['Manya','respected and worthy'],['Marcus','dedicated to Mars'],['Mahesh','the great lord; Shiva'],['Megha','a cloud'],['Mikael','who is like God']],
N:[['Nikhil','complete and entire'],['Naina','the eyes'],['Noah','rest and comfort'],['Nabil','noble'],['Nandini','delightful; a daughter'],['Navin','new, fresh'],['Nora','light; honour'],['Nasir','a helper'],['Nayana','beautiful eyes'],['Nikita','unconquered'],['Naeem','blessing and comfort'],['Nisha','night'],['Noel','Christmas'],['Nitya','eternal']],
O:[['Om','the sacred first sound'],['Olivia','an olive tree'],['Omar','flourishing and long-lived'],['Ojas','vital energy'],['Oliver','an olive tree; peaceful'],['Onkar','the divine Om'],['Oscar',"God's spear"],['Oviya','a beautiful painting'],['Oksana','praise to God'],['Orhan','a great leader']],
P:[['Pranav','a sacred salutation (Om)'],['Priya','beloved'],['Peter','a rock'],['Pavitra','pure and sacred'],['Parvati','daughter of the mountains'],['Patrick','a nobleman'],['Padma','a lotus'],['Pablo','small and humble'],['Pooja','worship and prayer'],['Pradeep','a lamp; light'],['Penelope','a weaver'],['Prakash','light, radiance'],['Pavan','a pure breeze'],['Pearl','a pearl']],
Q:[['Qadir','capable and powerful'],['Qamar','the moon'],['Qasim','one who distributes'],['Quentin','the fifth'],['Qirat','beautiful recitation'],['Qusai','distant']],
R:[['Rahul','capable and efficient'],['Riya','a singer'],['Rajesh','king of kings'],['Rania','queenly'],['Rohan','ascending; blossoming'],['Rani','a queen'],['Ryan','a little king'],['Rashid','rightly guided'],['Rekha','a fine line'],['Ravi','the sun'],['Rachel','a ewe; innocent'],['Ramesh','Lord Vishnu'],['Ritu','a season'],['Rafael','God has healed']],
S:[['Sarah','a princess'],['Sanjay','victorious'],['Sana','radiance and brilliance'],['Samir','a cheerful companion'],['Shreya','beautiful and auspicious'],['Salman','safe and secure'],['Shalini','modest, courteous'],['Santiago','Saint James'],['Sharmila','shy'],['Suraj','the sun'],['Sofia','wisdom'],['Sandeep','a lighted lamp'],['Sahana','patience'],['Sebastian','venerable, revered'],['Sahil','the shore; a guide']],
T:[['Tara','a star'],['Tejas','brilliance and sharpness'],['Tariq','the morning star'],['Tanvi','beautiful and delicate'],['Tobias','God is good'],['Tarun','young and youthful'],['Tania','a fairy queen'],['Tamim','complete and perfect'],['Thamarai','a lotus (Tamil)'],['Tanishq','a precious jewel'],['Tala','a palm tree'],['Tejal','bright and lustrous'],['Talha','a tall tree'],['Thiago','Saint James']],
U:[['Uday','the rising of the sun'],['Uma','goddess Parvati; splendour'],['Umar','flourishing, long-lived'],['Usha','dawn'],['Ujjwal','bright and radiant'],['Urmila','an enchantress'],['Ulric','wolf power'],['Ubaid','a small servant of God']],
V:[['Varun','lord of the waters'],['Vaishnavi','a devotee of Lord Vishnu'],['Victor','the conqueror'],['Vandana','praise and worship'],['Vikram','valour and courage'],['Veda','sacred knowledge'],['Vishal','grand and vast'],['Vaibhav','grandeur and prosperity'],['Vinay','modest and humble'],['Vanya','God is gracious'],['Vivek','wisdom and discernment'],['Valentina','strong and healthy'],['Vidya','knowledge and learning'],['Vera','faith']],
W:[['Waqar','dignity and majesty'],['Wasim','handsome and graceful'],['William','resolute protector'],['Walid','a newborn child'],['Wendy','a friend'],['Wafa','loyalty and faithfulness'],['Wren','a small bird']],
X:[['Xander','defender of men'],['Xavier','bright; the new house'],['Xenia','hospitality'],['Xiomara','ready for battle'],['Ximena','a listener']],
Y:[['Yash','fame and glory'],['Yasmin','a jasmine flower'],['Yusuf','God increases'],['Yuvraj','a young prince'],['Yara','a small butterfly'],['Yogesh','a master of yoga'],['Yashvi','famous and glorious'],['Yohan','God is gracious'],['Yashoda','mother of Lord Krishna'],['Yannis','God is gracious (Greek)']],
Z:[['Zara','a blooming flower'],['Zayn','beauty and grace'],['Zoya','loving and alive'],['Zahra','a bright flower'],['Zaid','growth and prosperity'],['Zubair','strong and powerful'],['Zia','light and splendour'],['Zidan','one who increases'],['Zeeshan','dignified and glorious'],['Zaynab','a fragrant flowering tree']]
};
let babyLetter='A';
function renderBabyLetter(L){
  babyLetter=L;
  const holder=$('#babyLetters');
  if(holder)holder.querySelectorAll('.lchip').forEach(c=>c.classList.toggle('on',c.dataset.l===L));
  const box=$('#babyList');
  if(!box)return;
  const list=BABY_NAMES[L]||[];
  box.innerHTML=list.map(n=>`<div class="row namerow" data-name="${esc(n[0])}" tabindex="0" role="button"><div class="what"><div class="nm">${esc(n[0])}</div><div class="ds">${esc(n[1])}</div></div><span class="chip mid">${esc(t('b_btn_lookup'))}</span></div>`).join('');
  box.querySelectorAll('.namerow').forEach(r=>{
    const go=()=>{$('#in-baby').value=r.dataset.name;runBaby(true);};
    r.addEventListener('click',go);
    r.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go();}});
  });
}
$('#babyLetters').innerHTML='ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(L=>`<button type="button" class="lchip${L==='A'?' on':''}" data-l="${L}" aria-label="Names starting with ${L}">${L}</button>`).join('');
$('#babyLetters').querySelectorAll('.lchip').forEach(c=>c.addEventListener('click',()=>renderBabyLetter(c.dataset.l)));
renderBabyLetter('A');

/* ---------- Username ---------- */
function runUsername(animate){
  const input=$('#in-username');const raw=input.value.trim();
  const h=handleify(raw);
  if(h.length<2){showErr('#err-username',t('err_short_user'));input.focus();return;}
  hideErr('#err-username');lastUser={raw};
  const box=$('#results-username');
  const vars=[h+'hq',h+'official','the'+h,h+'.official','its'+h,h+'qo'];
  box.innerHTML=`<div class="statusline" role="status">${esc(t('u_sum',{handle:h}))}</div>
  ${grpSelf()}
  <div class="rcard"><h2>${esc(t('u_sec_h'))}</h2><p class="rsub">${esc(t('u_sec_sub',{handle:h}))}</p>${[
    linkRow('Instagram','instagram.com/'+h,'https://www.instagram.com/'+h+'/',t('btn_check_on',{name:'Instagram'})),
    linkRow('TikTok','tiktok.com/@'+h,'https://www.tiktok.com/@'+h,t('btn_check_on',{name:'TikTok'})),
    linkRow('YouTube','youtube.com/@'+h,'https://www.youtube.com/@'+h,t('btn_check_on',{name:'YouTube'})),
    linkRow('X','x.com/'+h,'https://x.com/'+h,t('btn_check_on',{name:'X'})),
    linkRow('Twitch','twitch.tv/'+h,'https://www.twitch.tv/'+h,t('btn_check_on',{name:'Twitch'})),
    linkRow('Reddit','reddit.com/user/'+h,'https://www.reddit.com/user/'+h,t('btn_check_on',{name:'Reddit'}))
  ].join('')}${honestBox(t('u_note'))}</div>
  <div class="rcard"><h2>${esc(t('varu_h'))}</h2><p class="rsub">${esc(t('varu_sub'))}</p><div class="ideas">${vars.map(v=>`<button type="button" class="chipidea varuchip" data-v="${esc(v)}">@${esc(v)}</button>`).join('')}</div></div>
  ${shareCard()}`;
  markCheckDone();
  bindShareCards(box);
  box.querySelectorAll('.varuchip').forEach(c=>c.addEventListener('click',()=>{input.value=c.dataset.v;runUsername(true);}));
  if(animate)box.scrollIntoView({behavior:'smooth',block:'start'});
}
$('#form-username').addEventListener('submit',e=>{e.preventDefault();runUsername(true);});

/* ---------- App name ---------- */
function runApp(animate){
  const input=$('#in-app');const raw=input.value.trim();
  if(raw.length<2){showErr('#err-app',t('err_short_app'));input.focus();return;}
  hideErr('#err-app');lastApp={raw};
  const box=$('#results-app');
  box.innerHTML=`<div class="statusline" role="status">${esc(t('a_sum',{name:raw}))}</div>
  ${grpSelf()}
  <div class="rcard"><h2>${esc(t('a_sec_h'))}</h2><p class="rsub">${esc(t('a_sec_sub'))}</p>${[
    linkRow('Google Play',t('a_play_d'),'https://play.google.com/store/search?q='+enc(raw)+'&c=apps',t('btn_check_on',{name:'Google Play'})),
    linkRow('App Store',t('a_ios_d'),'https://apps.apple.com/us/search?term='+enc(raw),t('btn_check_on',{name:'App Store'})),
    linkRow('Google',t('a_google_d',{name:raw}),'https://www.google.com/search?q='+enc('"'+raw+'" app'),t('btn_check_on',{name:'Google'}))
  ].join('')}${honestBox(t('a_note'))}</div>
  ${tmCard()}
  ${shareCard()}`;
  markCheckDone();
  bindShareCards(box);
  if(animate)box.scrollIntoView({behavior:'smooth',block:'start'});
}
$('#form-app').addEventListener('submit',e=>{e.preventDefault();runApp(true);});

/* ---------- Book title ---------- */
function runBook(animate){
  const input=$('#in-book');const raw=input.value.trim();
  if(raw.length<2){showErr('#err-book',t('err_short_book'));input.focus();return;}
  hideErr('#err-book');lastBook={raw};
  const box=$('#results-book');
  box.innerHTML=`<div class="statusline" role="status">${esc(t('bk_sum',{name:raw}))}</div>
  ${grpSelf()}
  <div class="rcard"><h2>${esc(t('bk_sec_h'))}</h2><p class="rsub">${esc(t('bk_sec_sub'))}</p>${[
    linkRow('Amazon Books',t('bk_amazon_d'),'https://www.amazon.com/s?k='+enc(raw)+'&i=stripbooks',t('btn_check_on',{name:'Amazon Books'})),
    linkRow('Google Books',t('bk_gbooks_d'),'https://www.google.com/search?tbm=bks&q='+enc('intitle:"'+raw+'"'),t('btn_check_on',{name:'Google Books'})),
    linkRow('ISBN Search',t('bk_isbn_d'),'https://isbnsearch.org/search?s='+enc(raw),t('btn_check_on',{name:'ISBN Search'}))
  ].join('')}${honestBox(t('bk_note'))}</div>
  ${shareCard()}`;
  markCheckDone();
  bindShareCards(box);
  if(animate)box.scrollIntoView({behavior:'smooth',block:'start'});
}
$('#form-book').addEventListener('submit',e=>{e.preventDefault();runBook(true);});

/* ---------- Band / Artist ---------- */
function runBand(animate){
  const input=$('#in-band');const raw=input.value.trim();
  if(raw.length<2){showErr('#err-band',t('err_short_band'));input.focus();return;}
  hideErr('#err-band');lastBand={raw};
  const box=$('#results-band');
  box.innerHTML=`<div class="statusline" role="status">${esc(t('bd_sum',{name:raw}))}</div>
  ${grpSelf()}
  <div class="rcard"><h2>${esc(t('bd_sec_h'))}</h2><p class="rsub">${esc(t('bd_sec_sub'))}</p>${[
    linkRow('Spotify',t('bd_spotify_d'),'https://open.spotify.com/search/'+enc(raw),t('btn_check_on',{name:'Spotify'})),
    linkRow('YouTube',t('bd_yt_d'),'https://www.youtube.com/results?search_query='+enc(raw),t('btn_check_on',{name:'YouTube'})),
    linkRow('Apple Music',t('bd_apple_d'),'https://music.apple.com/us/search?term='+enc(raw),t('btn_check_on',{name:'Apple Music'})),
    linkRow('Google',t('bd_google_d',{name:raw}),'https://www.google.com/search?q='+enc('"'+raw+'" band OR artist OR music'),t('btn_check_on',{name:'Google'}))
  ].join('')}${honestBox(t('bd_note'))}</div>
  ${shareCard()}`;
  markCheckDone();
  bindShareCards(box);
  if(animate)box.scrollIntoView({behavior:'smooth',block:'start'});
}
$('#form-band').addEventListener('submit',e=>{e.preventDefault();runBand(true);});

/* ---------- Pet & Gaming ---------- */
const PET_IDEAS=['Milo','Luna','Coco','Simba','Mochi','Teddy','Pepper','Ruby','Oreo','Bruno','Misty','Chikoo'];
const GAME_IDEAS=['ShadowFox','VortexQueen','PixelRider','NightHavoc','ZenBlade','TurboNova','GhostByte','IronWolf','NeonSpectre','BlazeFury','SilentArrow','QuantumLeap'];
function runPet(animate){
  const input=$('#in-pet');const raw=input.value.trim();
  const h=handleify(raw);
  if(h.length<2){showErr('#err-pet',t('err_short_pet'));input.focus();return;}
  hideErr('#err-pet');lastPet={raw};
  const box=$('#results-pet');
  box.innerHTML=`<div class="statusline" role="status">${esc(t('p_sum',{name:raw}))}</div>
  ${grpSelf()}
  <div class="rcard"><h2>${esc(t('p_sec_h'))}</h2><p class="rsub">${esc(t('p_sec_sub'))}</p>${[
    linkRow('Steam',t('p_steam_d'),'https://steamcommunity.com/id/'+h,t('btn_check_on',{name:'Steam'})),
    linkRow('Steam Search',t('p_steamsearch_d'),'https://steamcommunity.com/search/users/#text='+enc(raw),t('btn_check_on',{name:'Steam'})),
    linkRow('Xbox',t('p_xbox_d'),'https://www.xbox.com/en-US/search/results?keyword='+enc(raw),t('btn_check_on',{name:'Xbox'})),
    linkRow('PlayStation',t('p_ps_d'),'https://www.playstation.com/en-us/search/?q='+enc(raw),t('btn_check_on',{name:'PlayStation'}))
  ].join('')}</div>
  ${shareCard()}`;
  markCheckDone();
  bindShareCards(box);
  if(animate)box.scrollIntoView({behavior:'smooth',block:'start'});
}
$('#form-pet').addEventListener('submit',e=>{e.preventDefault();runPet(true);});
$('#ideas-pet').innerHTML=PET_IDEAS.map(n=>`<button type="button" class="chipidea petidea">${esc(n)}</button>`).join('');
$('#ideas-game').innerHTML=GAME_IDEAS.map(n=>`<button type="button" class="chipidea gameidea">${esc(n)}</button>`).join('');
document.querySelectorAll('.petidea,.gameidea').forEach(c=>c.addEventListener('click',()=>{$('#in-pet').value=c.textContent.trim();runPet(true);}));

applyI18n();
