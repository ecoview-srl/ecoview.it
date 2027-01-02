// Una specie per riga: "nome|nome scientifico|nota". "#" apre un gruppo.
// La posizione (u1, m1...) identifica i dati salvati: non spostare e non togliere righe.
// Le specie nuove si aggiungono dal pannello di validazione, non da qui.
export const ELENCHI = {
u: `#Oche, cigni e anatre
Oca selvatica|Anser anser|M reg, W irr
Oca lombardella|Anser albifrons|A1 (PE 1986)
Oca del Canada|Branta canadensis|A1 (PE 1984)
Cigno reale|Cygnus olor|M irr
Cigno selvatico|Cygnus cygnus|A1 (CH 1993)
Volpoca|Tadorna tadorna|M reg
Casarca|Tadorna ferruginea|A (I a)
Canapiglia|Anas strepera|M reg, W
Fischione|Anas penelope|M reg, W
Germano reale|Anas platyrhynchos|SB, M reg, W
Mestolone|Anas clypeata|M reg, W
Codone|Anas acuta|M reg, W irr, B irr (CH 1990)
Marzaiola|Anas querquedula|M reg
Alzavola|Anas crecca|M reg, W, B irr*
Fistione turco|Netta rufina|M reg, W
Moriglione|Aythya ferina|M reg, W, E reg, B (2020, 2021)
Moretta tabaccata|Aythya nyroca|M reg, B irr*
Moretta|Aythya fuligula|M reg, W
Moretta grigia|Aythya marila|A2 (AQ 1992, AQ 2008)
Edredone|Somateria mollissima|A5 (CH 1995, CH 2002, CH 2007, TE 2009, TE 2018)
Orchetto marino|Melanitta nigra|A2 (PE 2004, CH 2007)
Orco marino|Melanitta fusca|A1 (TE 2024)
Moretta codona|Clangula hyemalis|A2 (PE 1988, TE 2017)
Quattrocchi|Bucephala clangula|M irr, W irr
Pesciaiola|Mergus albellus|A2 (AQ 2009, AQ 2010)
Smergo maggiore|Mergus merganser|A (TE 2015)
Smergo minore|Mergus serrator|M irr, W irr
#Coturnice, quaglia e fagiano
Coturnice|Alectoris graeca|SB
Coturnice orientale|Alectoris chukar|A1 (TE 2018), I
Pernice rossa|Alectoris rufa|SB, I
Starna|Perdix perdix|SB, I?
Quaglia|Coturnix coturnix|M reg, B
Fagiano comune|Phasianus colchicus|SB, I
#Strolaghe, berte, svassi e fenicottero
Strolaga minore|Gavia stellata|M irr
Strolaga mezzana|Gavia arctica|M irr, W
Strolaga maggiore|Gavia immer|A1 (CH 2007)
Berta maggiore|Calonectris diomedea|M reg, W irr
Berta minore|Puffinus puffinus|M irr, W irr
Tuffetto|Tachybaptus ruficollis|SB, M reg, W
Svasso maggiore|Podiceps cristatus|SB, M reg, W
Svasso collorosso|Podiceps grisegena|A4 (PE 1994, PE 2003, TE 2018, CH 2019)
Svasso cornuto|Podiceps auritus|A6 (tra AQ 2002 e CH 2024)
Svasso piccolo|Podiceps nigricollis|M reg, W
Fenicottero|Phoenicopterus ruber|M irr, W irr
#Cicogne, ibis e aironi
Tantalo africano|Mycteria ibis|A1 (AQ 2000), I
Cicogna nera|Ciconia nigra|M reg, W irr
Cicogna bianca|Ciconia ciconia|M reg, B irr (AQ 1989)
Ibis sacro|Threskiornis aethiopicus|A1 (AQ 2024)
Mignattaio|Plegadis falcinellus|M reg
Spatola|Platalea leucorodia|M reg
Tarabuso|Botaurus stellaris|M reg, W irr
Tarabusino|Ixobrychus minutus|M reg, B
Nitticora|Nycticorax nycticorax|M reg, B, W irr
Sgarza ciuffetto|Ardeola ralloides|M reg, B irr
Airone guardabuoi|Bubulcus ibis|M reg, W, B
Airone cenerino|Ardea cinerea|M reg, W, B
Airone rosso|Ardea purpurea|M reg
Airone bianco maggiore|Egretta alba|M reg, W par
Garzetta|Egretta garzetta|M reg, W par, B (PE 1996, TE 2021)
Airone schistaceo|Egretta gularis|A1 (TE 2021)
#Pellicani, sule e cormorani
Pellicano comune|Pelecanus onocrotalus|A1 (PE 2007), I
Sula|Morus bassanus|M irr, W irr
Marangone minore|Phalacrocorax pygmaeus|M irr, W, B
Marangone dal ciuffo|Phalacrocorax aristotelis|A3 (TE 2017, CH 2020, CH 2021)
Cormorano|Phalacrocorax carbo|M reg, W
#Rapaci diurni
Falco pescatore|Pandion haliaetus|M reg
Nibbio bianco|Elanus caeruleus|A1 (TE 2016)
Gipeto|Gypaetus barbatus|A1 (AQ 1975)
Capovaccaio|Neophron percnopterus|A6 (tra TE 1993 e AQ 2022)
Falco pecchiaiolo|Pernis apivorus|M reg, B
Grifone|Gyps fulvus|SB, M reg
Avvoltoio monaco|Aegypius monachus|A3 (AQ 2017, AQ 2018, AQ 2022)
Biancone|Circaetus gallicus|M reg, B
Aquila anatraia minore|Aquila pomarina|A1 (CH 1993)
Aquila anatraia maggiore|Aquila clanga|A1 (PE 2000)
Aquila minore|Aquila pennata|M reg, W irr
Aquila reale|Aquila chrysaetos|SB, M irr
Sparviere levantino|Accipiter brevipes|A1 (CH 2020, in conferma COI)
Sparviere|Accipiter nisus|SB, M reg, W
Astore|Accipiter gentilis|SB, M reg
Falco di palude|Circus aeruginosus|M reg, W par
Albanella reale|Circus cyaneus|M reg, W
Albanella pallida|Circus macrourus|A (TE 2017, TE 2019, AQ 2020, AQ 2021)
Albanella minore|Circus pygargus|M reg, B
Nibbio reale|Milvus milvus|SB, M reg, W par
Nibbio bruno|Milvus migrans|M reg, B
Aquila di mare|Haliaeetus albicilla|A1 (PE 2008)
Poiana calzata|Buteo lagopus|M irr, W irr
Poiana codabianca|Buteo rufinus|M irr
Poiana|Buteo buteo|SB, M reg, W
#Ubara, rallidi e gru
Ubara asiatica|Chlamydotis macqueenii|A1 (CH 1997)
Porciglione|Rallus aquaticus|B, M reg, W
Re di quaglie|Crex crex|A4 (TE 2005, TE 2017, AQ 2019, CH 2021)
Schiribilla|Porzana parva|M reg
Voltolino|Porzana porzana|M reg
Gallinella d'acqua|Gallinula chloropus|SB, M reg, W
Folaga|Fulica atra|SB, M reg, W
Gru|Grus grus|M reg, W irr
#Limicoli
Occhione|Burhinus oedicnemus|M irr, B
Beccaccia di mare|Haematopus ostralegus|M reg
Cavaliere d'Italia|Himantopus himantopus|M reg, B irr
Avocetta|Recurvirostra avosetta|M reg
Pavoncella|Vanellus vanellus|M reg, W
Piviere dorato|Pluvialis apricaria|M reg, W
Pivieressa|Pluvialis squatarola|M reg
Corriere grosso|Charadrius hiaticula|M reg, W irr
Corriere piccolo|Charadrius dubius|M reg, B, W irr
Fratino|Charadrius alexandrinus|M reg, B, W
Corriere mongolo|Charadrius mongolus|A1 (PE 2010)
Piviere tortolino|Charadrius morinellus|M reg, B irr* (CH-AQ 1993)
Beccaccia|Scolopax rusticola|M reg, W par, B
Frullino|Lymnocryptes minimus|M irr
Croccolone|Gallinago media|M reg
Beccaccino|Gallinago gallinago|M reg, W
Pittima reale|Limosa limosa|M reg
Pittima minore|Limosa lapponica|M irr
Chiurlo piccolo|Numenius phaeopus|M irr
Chiurlo maggiore|Numenius arquata|M reg, W irr
Totano moro|Tringa erythropus|M reg
Pettegola|Tringa totanus|M reg
Albastrello|Tringa stagnatilis|M irr
Pantana|Tringa nebularia|M reg
Piro piro culbianco|Tringa ochropus|M reg, W
Piro piro boschereccio|Tringa glareola|M reg
Piro piro semipalmato|Tringa semipalmata|A1 (CH 2008)
Piro piro piccolo|Actitis hypoleucos|M reg, B, W
Voltapietre|Arenaria interpres|M reg
Piovanello maggiore|Calidris canutus|A (TE 2021)
Piovanello tridattilo|Calidris alba|M reg
Gambecchio comune|Calidris minuta|M reg, W irr
Gambecchio nano|Calidris temminckii|M irr
Piovanello comune|Calidris ferruginea|M reg
Piovanello pancianera|Calidris alpina|M reg
Combattente|Philomachus pugnax|M reg, W par
Falaropo beccosottile|Phalaropus lobatus|A1 (TE 2024)
Falaropo beccolargo|Phalaropus fulicarius|A1 (CH 2010)
Pernice di mare|Glareola pratincola|A (ante 1980, TE 2018)
#Gabbiani, sterne e labbi
Gabbiano tridattilo|Rissa tridactyla|M irr
Gabbiano roseo|Larus genei|M reg
Gabbiano comune|Larus ridibundus|M reg, W, E
Gabbianello|Larus minutus|M reg, W irr
Gabbiano corso|Larus audouinii|M irr
Gabbiano corallino|Larus melanocephalus|M reg, W, E
Gavina|Larus canus|M reg, W
Gavina americana|Larus delawarensis|A2 (PE 2005, PE 2007)
Mugnaiaccio|Larus marinus|M irr
Gabbiano reale nordico|Larus argentatus|M reg, W
Gabbiano reale pontico|Larus cachinnans|M reg, W
Gabbiano reale|Larus michahellis|M reg, W, B irr, E
Zafferano|Larus fuscus|M reg, W
Sterna zampenere|Gelochelidon nilotica|M irr
Sterna maggiore|Sterna caspia|M irr
Beccapesci|Sterna sandvicensis|M reg, W par
Fraticello|Sterna albifrons|M reg
Sterna comune|Sterna hirundo|M reg
Mignattino piombato|Chlidonias hybridus|M reg
Mignattino alibianche|Chlidonias leucopterus|M reg
Mignattino|Chlidonias niger|M reg
Stercorario mezzano|Stercorarius pomarinus|A (ante 1980)
Labbo|Stercorarius parasiticus|M irr
Labbo codalunga|Stercorarius longicaudus|A (ante 1980, PE 2010)
#Colombi e cuculi
Piccione selvatico|Columba livia|SB
Colombella|Columba oenas|M irr, B irr
Colombaccio|Columba palumbus|SB, M reg, W
Tortora dal collare|Streptopelia decaocto|SB
Tortora|Streptopelia turtur|M reg, B
Cuculo dal ciuffo|Clamator glandarius|A1 (TE 2016)
Cuculo|Cuculus canorus|M reg, B
#Rapaci notturni
Barbagianni|Tyto alba|SB
Assiolo|Otus scops|M reg, B
Gufo reale|Bubo bubo|SB
Allocco|Strix aluco|SB
Civetta|Athene noctua|SB
Gufo comune|Asio otus|M reg, W, B
Gufo di palude|Asio flammeus|M reg, W irr
#Succiacapre, rondoni, gruccione e upupa
Succiacapre|Caprimulgus europaeus|M reg, B
Rondone maggiore|Apus melba|M reg, B
Rondone|Apus apus|M reg, B
Rondone pallido|Apus pallidus|M reg, B
Ghiandaia marina|Coracias garrulus|M reg, B
Martin pescatore|Alcedo atthis|SB, M reg, W
Gruccione|Merops apiaster|M reg, B
Upupa|Upupa epops|M reg, B
#Picchi
Torcicollo|Jynx torquilla|M reg, B, W par
Picchio rosso minore|Dendrocopos minor|SB
Picchio rosso mezzano|Dendrocopos medius|SB
Picchio dalmatino|Dendrocopos leucotos|SB
Picchio rosso maggiore|Dendrocopos major|SB, M reg, W
Picchio nero|Dryocopus martius|A3 (AQ 1990, CH 1991, CH 1992)
Picchio verde|Picus viridis|SB
#Falchi
Grillaio|Falco naumanni|M reg, W irr, B irr
Gheppio|Falco tinnunculus|SB, M reg, W
Falco cuculo|Falco vespertinus|M reg
Falco della Regina|Falco eleonorae|A6 (tra CH 2001 e CH 2022)
Smeriglio|Falco columbarius|M reg, W
Lodolaio|Falco subbuteo|M reg, B
Lanario|Falco biarmicus|SB
Sacro|Falco cherrug|A3 (AQ 2004, AQ 2007), I?
Falco pellegrino|Falco peregrinus|SB, M reg, W irr
#Parrocchetti
Parrocchetto monaco|Myiopsitta monachus|A1 (PE 2023), I
Parrocchetto dal collare|Psittacula krameri|I
#Averle e rigogolo
Averla piccola|Lanius collurio|M reg, B
Averla cenerina|Lanius minor|M reg, B
Averla maggiore|Lanius excubitor|W irr
Averla capirossa|Lanius senator|M reg, B
Rigogolo|Oriolus oriolus|M reg, B
#Corvidi
Ghiandaia|Garrulus glandarius|SB, M par, W
Gazza|Pica pica|SB
Gracchio corallino|Pyrrhocorax pyrrhocorax|SB
Gracchio alpino|Pyrrhocorax graculus|SB
Taccola|Corvus monedula|SB
Cornacchia grigia|Corvus cornix|SB, M irr
Corvo imperiale|Corvus corax|SB, M reg, W
#Beccofrusone, cince, pendolino e basettino
Beccofrusone|Bombycilla garrulus|A1 (TE 1988)
Cincia mora|Periparus ater|SB, M par, W
Cincia bigia|Poecile palustris|SB, M par, W
Cinciarella|Cyanistes caeruleus|SB, M par, W
Cinciallegra|Parus major|SB, M par
Pendolino|Remiz pendulinus|SB, M reg, W
Basettino|Panurus biarmicus|M irr, W irr
#Allodole
Tottavilla|Lullula arborea|SB, M irr, W par
Allodola|Alauda arvensis|SB, M reg, W
Cappellaccia|Galerida cristata|SB, M irr
Calandrella|Calandrella brachydactyla|M reg, B
Calandra|Melanocorypha calandra|SB, M irr, W irr
#Rondini
Topino|Riparia riparia|M reg, B
Rondine|Hirundo rustica|M reg, B
Rondine montana|Ptyonoprogne rupestris|M reg, B, W par
Balestruccio|Delichon urbicum|M reg, B
Rondine rossiccia|Hirundo daurica|M irr
#Codibugnolo, luì e cannaiole
Usignolo di fiume|Cettia cetti|SB, M par, W par
Codibugnolo|Aegithalos caudatus|SB, M par, W par
Luì grosso|Phylloscopus trochilus|M reg
Luì piccolo|Phylloscopus collybita|M reg, B
Luì bianco|Phylloscopus bonelli|M reg, B
Luì verde|Phylloscopus sibilatrix|M reg, B
Luì di Pallas|Phylloscopus proregulus|A1 (AQ 2014)
Luì di Hume|Phylloscopus humei|A1 (TE 2010)
Cannareccione|Acrocephalus arundinaceus|M reg, B
Forapaglie castagnolo|Acrocephalus melanopogon|M reg, W par
Forapaglie|Acrocephalus schoenobaenus|M reg
Cannaiola comune|Acrocephalus scirpaceus|M reg, B
Cannaiola verdognola|Acrocephalus palustris|M reg, B
Canapino comune|Hippolais polyglotta|M reg, B
Canapino maggiore|Hippolais icterina|M reg
Salciaiola|Locustella luscinioides|A1 (PE 2008)
Beccamoschino|Cisticola juncidis|SB, M par, W par
#Capinera, bigie e sterpazzole
Usignolo del Giappone|Leiothrix lutea|SB, N (CH 2009, CH 2014)
Magnanina comune|Sylvia undata|SB, M reg, W par
Capinera|Sylvia atricapilla|SB, M reg, W
Beccafico|Sylvia borin|M reg, B?
Bigiarella|Sylvia curruca|M reg
Bigia grossa occidentale|Sylvia hortensis|M reg, B
Sterpazzola|Sylvia communis|M reg, B
Sterpazzola della Sardegna|Sylvia conspicillata|M reg, B
Sterpazzolina comune|Sylvia cantillans|M reg, B
Occhiocotto|Sylvia melanocephala|SB, M reg, W par
#Regoli, scricciolo, picchio muratore e rampichini
Fiorrancino|Regulus ignicapilla|SB, M reg, W
Regolo|Regulus regulus|SB, M reg, W
Scricciolo|Troglodytes troglodytes|SB, M reg, W
Picchio muratore|Sitta europaea|SB, M par, W
Picchio muraiolo|Tichodroma muraria|SB, M par, W
Rampichino alpestre|Certhia familiaris|SB
Rampichino comune|Certhia brachydactyla|SB, M reg, W
#Storni, merli e tordi
Storno roseo|Pastor roseus|A2 (TE 2018, TE 2021)
Storno|Sturnus vulgaris|SB, M reg, W
Merlo dal collare|Turdus torquatus|M reg, B, W
Merlo|Turdus merula|SB, M reg, W
Cesena|Turdus pilaris|M reg, W
Tordo sassello|Turdus iliacus|M reg, W
Tordo bottaccio|Turdus philomelos|SB par, M reg, W
Tordela|Turdus viscivorus|SB, M reg, W
#Pettirosso, balie, codirossi e culbianchi
Pigliamosche|Muscicapa striata|M reg, B
Pettirosso|Erithacus rubecula|SB, M reg, W
Pettazzurro|Luscinia svecica|M irr
Usignolo|Luscinia megarhynchos|M reg, B
Codazzurro|Tarsiger cyanurus|A1 (AQ 2016)
Balia nera|Ficedula hypoleuca|M reg
Balia dal collare|Ficedula albicollis|M reg, B
Balia caucasica|Ficedula semitorquata|A3 (AQ 2010, CH 2011, AQ 2021)
@330|Pigliamosche pettirosso|Ficedula parva|A1 (AQ 2025)
Codirosso spazzacamino|Phoenicurus ochruros|SB, M reg, W
Codirosso comune|Phoenicurus phoenicurus|M reg, B
Codirossone|Monticola saxatilis|M reg, B
Passero solitario|Monticola solitarius|SB, M reg, W
Stiaccino|Saxicola rubetra|M reg, B
Saltimpalo|Saxicola torquata|SB, M reg, W
Saltimpalo siberiano|Saxicola maurus|A1 (CH 2022)
Culbianco|Oenanthe oenanthe|M reg, B
Culbianco isabellino|Oenanthe isabellina|A1 (TE 2017)
Culbianco di Seebohm|Oenanthe seebohmi|A1 (AQ 2020)
Monachella|Oenanthe hispanica|M irr
Monachella orientale|Oenanthe melanoleuca|M reg, B
#Merlo acquaiolo, passeri e sordone
Merlo acquaiolo|Cinclus cinclus|SB, M reg, W
Passera d'Italia|Passer italiae|SB, M par
Passera sarda|Passer hispaniolensis|SB
Passera mattugia|Passer montanus|SB
Passera lagia|Petronia petronia|SB
Fringuello alpino|Montifringilla nivalis|SB
Sordone|Prunella collaris|SB, M reg, W
Passera scopaiola|Prunella modularis|B, M reg, W
#Ballerine e pispole
Cutrettola|Motacilla flava|M reg, B
Ballerina gialla|Motacilla cinerea|SB, M reg, W
Ballerina bianca|Motacilla alba|SB, M reg, W
Calandro|Anthus campestris|M reg, B
Pispola|Anthus pratensis|M reg, W
Prispolone|Anthus trivialis|M reg, B
Pispola golarossa|Anthus cervinus|M reg
Spioncello|Anthus spinoletta|M reg, B, W
#Fringuelli, cardellino e affini
Fringuello|Fringilla coelebs|SB, M reg, W
Peppola|Fringilla montifringilla|M reg, W
Frosone|Coccothraustes coccothraustes|SB, M reg, W
Ciuffolotto|Pyrrhula pyrrhula|SB, M reg, W
Ciuffolotto scarlatto|Carpodacus erythrinus|A1 (TE 2023)
Verdone|Chloris chloris|SB, M reg, W
Fanello|Linaria cannabina|SB, M reg, W
Organetto|Acanthis cabaret|A1 (AQ 2018)
Crociere|Loxia curvirostra|SB, M reg, W
Cardellino|Carduelis carduelis|SB, M reg, W
Verzellino|Serinus serinus|SB, M reg, W
Lucherino|Spinus spinus|M reg, W, B
#Zigoli
Strillozzo|Miliaria calandra|SB, M reg, W
Zigolo giallo|Emberiza citrinella|SB, M reg
Zigolo golarossa|Emberiza leucocephalos|A1 (AQ 1989)
Zigolo muciatto|Emberiza cia|SB, M reg, W
Ortolano|Emberiza hortulana|M reg, B, W irr
Zigolo nero|Emberiza cirlus|SB, M reg, W
Zigolo capinero|Emberiza melanocephala|M reg, B
Migliarino di palude|Emberiza schoeniclus|M reg, W
Zigolo delle nevi|Plectrophenax nivalis|M irr`,
m: `#Insettivori
Riccio europeo|Erinaceus europaeus|
Talpa romana|Talpa romana|
Talpa cieca|Talpa caeca|
Toporagno appenninico|Sorex samniticus|da verificare
Toporagno del Vallese|Sorex antinorii|da verificare
Toporagno nano|Sorex minutus|da verificare
Toporagno acquatico|Neomys fodiens|da verificare
Toporagno acquatico di Miller|Neomys milleri|da verificare
Crocidura ventrebianco|Crocidura leucodon|da verificare
Crocidura minore|Crocidura suaveolens|da verificare
Mustiolo|Suncus etruscus|da verificare
#Chirotteri
Rinolofo maggiore|Rhinolophus ferrumequinum|
Rinolofo minore|Rhinolophus hipposideros|
Rinolofo euriale|Rhinolophus euryale|
Miniottero|Miniopterus schreibersii|
Vespertilio mustacchino|Myotis mystacinus|
Vespertilio maggiore|Myotis myotis|
Vespertilio di Blyth|Myotis blythii|
Vespertilio di Capaccini|Myotis capaccinii|
Vespertilio di Brandt|Myotis brandtii|
Vespertilio di Bechstein|Myotis bechsteinii|
Vespertilio di Natterer (gruppo)|Myotis nattereri s.l.|
Vespertilio di Daubenton|Myotis daubentonii|
Vespertilio smarginato|Myotis emarginatus|
Pipistrello nano|Pipistrellus pipistrellus|
Pipistrello albolimbato|Pipistrellus kuhlii|
Pipistrello pigmeo|Pipistrellus pygmaeus|
Pipistrello di Savi|Hypsugo savii|
Serotino comune|Eptesicus serotinus|
Nottola comune|Nyctalus noctula|
Orecchione comune|Plecotus auritus|
Orecchione meridionale|Plecotus austriacus|
Barbastello|Barbastella barbastellus|
Molosso di Cestoni|Tadarida teniotis|
#Lepri e conigli
Lepre europea|Lepus europaeus|
Lepre italica|Lepus corsicanus|
Coniglio selvatico|Oryctolagus cuniculus|da verificare
Silvilago|Sylvilagus floridanus|Alloctona
#Roditori
Scoiattolo comune|Sciurus vulgaris|
Ghiro|Glis glis|
Moscardino|Muscardinus avellanarius|
Quercino|Eliomys quercinus|
Istrice|Hystrix cristata|
Arvicola delle nevi|Chionomys nivalis|
Arvicola di Savi|Microtus savii|
Arvicola bruzia|Microtus brachycercus|da verificare
Arvicola rossastra|Myodes glareolus|
Arvicola acquatica italiana|Arvicola italicus|
Topo selvatico|Apodemus sylvaticus|da verificare
Topo selvatico dal collo giallo|Apodemus flavicollis|da verificare
Topolino domestico|Mus domesticus|da verificare
Ratto nero|Rattus rattus|da verificare
Surmolotto|Rattus norvegicus|da verificare
Nutria|Myocastor coypus|Alloctona, da verificare
#Carnivori
Orso bruno marsicano|Ursus arctos marsicanus|
Lupo|Canis lupus|
Volpe|Vulpes vulpes|
Gatto selvatico|Felis silvestris|
Lontra|Lutra lutra|
Tasso|Meles meles|
Martora|Martes martes|
Faina|Martes foina|
Puzzola|Mustela putorius|
Donnola|Mustela nivalis|
Visone americano|Neovison vison|Alloctona
Procione|Procyon lotor|Alloctona, segnalazioni sporadiche
#Ungulati
Camoscio appenninico|Rupicapra pyrenaica ornata|
Cervo|Cervus elaphus|
Capriolo|Capreolus capreolus|
Cinghiale|Sus scrofa|
Daino|Dama dama|da verificare
#Cetacei
Tursiope|Tursiops truncatus|da verificare`,
a: `#Salamandre, tritoni e geotritoni
Salamandra pezzata|Salamandra salamandra|
Salamandrina dagli occhiali settentrionale|Salamandrina perspicillata|
Geotritone italiano|Speleomantes italicus|
Tritone crestato italiano|Triturus carnifex|
Tritone italiano|Lissotriton italicus|
Tritone punteggiato|Lissotriton vulgaris|
#Rane, rospi e raganelle
Ululone appenninico|Bombina pachypus|
Rospo comune|Bufo bufo|
Rospo smeraldino|Bufotes balearicus|
Raganella italiana|Hyla intermedia|
Rane verdi|Pelophylax bergeri / kl. hispanicus|
Rana agile|Rana dalmatina|
Rana appenninica|Rana italica|
Rana temporaria|Rana temporaria|Monti della Laga`,
r: `#Testuggini e tartarughe
Testuggine palustre europea|Emys orbicularis|
Testuggine di Hermann|Testudo hermanni|
Testuggine palustre americana|Trachemys scripta|Alloctona
Tartaruga marina comune|Caretta caretta|
#Gechi, lucertole e orbettino
Geco verrucoso|Hemidactylus turcicus|
Geco comune|Tarentola mauritanica|
Luscengola|Chalcides chalcides|
Ramarro occidentale|Lacerta bilineata|
Lucertola muraiola|Podarcis muralis|
Lucertola campestre|Podarcis siculus|
Orbettino italiano|Anguis veronensis|
#Serpenti
Biacco|Hierophis viridiflavus|
Cervone|Elaphe quatuorlineata|
Saettone comune|Zamenis longissimus|
Saettone meridionale|Zamenis lineatus|Molise, da verificare
Colubro liscio|Coronella austriaca|
Colubro di Riccioli|Coronella girondica|
Biscia dal collare|Natrix natrix s.l.|
Natrice tassellata|Natrix tessellata|
Vipera comune|Vipera aspis|
Vipera dell'Orsini|Vipera ursinii|`
};
