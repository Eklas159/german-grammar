// Quiz question bank for The Ultimate German Fluency Builder System
// Each question links to a grammar section id (section-N) on index.html
// type: 'mc' (multiple choice) or 'fill' (typed, fuzzy-matched)
const Q = [

// ===== SECTION 2: 4-CASE MASTER FRAMEWORK (A1) =====
{sec:2, level:"A1", type:"mc", q:"Ich sehe ___ Mann. (der Mann)", choices:["der","den","dem","des"], answer:"den", explain:"Direct object of 'sehen' → Accusative. Masculine Acc = den."},
{sec:2, level:"A1", type:"mc", q:"___ Hund schläft. (der Hund, subject)", choices:["Der","Den","Dem","Des"], answer:"Der", explain:"Subject of the sentence → Nominative."},
{sec:2, level:"A1", type:"mc", q:"Ich gebe ___ Kind ein Buch. (das Kind)", choices:["das","dem","den","des"], answer:"dem", explain:"Indirect object (to whom?) → Dative. Neuter Dat = dem."},
{sec:2, level:"A1", type:"fill", q:"Das Auto ___ Lehrers ist rot. (des/dem/den — possession, der Lehrer)", answer:"des", explain:"Possession → Genitive. Masculine Gen = des (+ noun -s)."},
{sec:2, level:"A2", type:"mc", q:"Er hilft ___ Frau. (die Frau — helfen forces a case)", choices:["die","der","den","des"], answer:"der", explain:"helfen forces Dative. Feminine Dat = der."},

// ===== SECTION 3: N-DEKLINATION (A2/B1) =====
{sec:3, level:"B1", type:"mc", q:"Ich kenne ___ gut. (der Student, Accusative)", choices:["der Student","den Student","den Studenten","dem Studenten"], answer:"den Studenten", explain:"N-Deklination masculine noun: adds -en in Acc/Dat/Gen singular."},
{sec:3, level:"B1", type:"mc", q:"Die Noten ___ sind gut. (der Student, Genitive)", choices:["des Studenten","des Students","dem Studenten","den Studenten"], answer:"des Studenten", explain:"N-Deklination applies in Genitive too: des Studenten."},
{sec:3, level:"A2", type:"fill", q:"Er gibt dem ___ (Junge → correct dative form) einen Ball.", answer:"Jungen", explain:"der Junge is N-Deklination: dem Jungen in Dative."},

// ===== SECTION 4: CASE-FORCING PREPOSITIONS =====
{sec:4, level:"A1", type:"mc", q:"Das Geschenk ist ___. (für + du)", choices:["für dich","für dir","für du","für den dich"], answer:"für dich", explain:"'für' is FUDGO → Accusative. 'dich' is the Acc form of du."},
{sec:4, level:"A1", type:"mc", q:"Ich komme ___ dem Bus. (aus — case?)", choices:["Nominative","Accusative","Dative","Genitive"], answer:"Dative", explain:"'aus' always takes Dative."},
{sec:4, level:"A2", type:"mc", q:"___ des Wetters bleibe ich zu Hause. (because of)", choices:["Wegen","Trotz","Während","Für"], answer:"Wegen", explain:"'wegen' = because of, takes Genitive."},
{sec:4, level:"A2", type:"fill", q:"Ich fahre mit ___ Zug. (der Zug, Dative)", answer:"dem", explain:"'mit' forces Dative → mit dem Zug."},

// ===== SECTION 4b: TWO-WAY PREPOSITIONS =====
{sec:4, level:"A2", type:"mc", q:"Ich gehe in ___. (movement, der Park)", choices:["der Park","den Park","dem Park","des Parks"], answer:"den Park", explain:"Two-way preposition + movement (wohin?) → Accusative."},
{sec:4, level:"A2", type:"mc", q:"Ich sitze in ___. (location, der Park)", choices:["der Park","den Park","dem Park","des Parks"], answer:"dem Park", explain:"Two-way preposition + location (wo?) → Dative."},
{sec:4, level:"B1", type:"mc", q:"Er legt das Buch auf ___. (movement, der Tisch)", choices:["der Tisch","den Tisch","dem Tisch","des Tisches"], answer:"den Tisch", explain:"legen = action of placing (movement) → Accusative."},
{sec:4, level:"B1", type:"mc", q:"Das Buch liegt auf ___. (location, der Tisch)", choices:["der Tisch","den Tisch","dem Tisch","des Tisches"], answer:"dem Tisch", explain:"liegen = state of resting (location) → Dative."},

// ===== SECTION 5: ADJECTIVE ENDINGS =====
{sec:5, level:"A2", type:"fill", q:"der kalt___ Kaffee (weak ending, Nom M)", answer:"e", explain:"After 'der' (shows case) → weak ending. Nom M weak = -e."},
{sec:5, level:"A2", type:"fill", q:"ein kalt___ Kaffee (mixed ending, Nom M)", answer:"er", explain:"'ein' has no ending in Nom M, so adjective carries it: -er."},
{sec:5, level:"B1", type:"fill", q:"mit frisch___ Milch (strong ending, Dat F, no article)", answer:"er", explain:"No article → strong ending. Dat F strong = -er."},
{sec:5, level:"B1", type:"fill", q:"ein frisch___ Bier (mixed ending, Nom N)", answer:"es", explain:"'ein' shows no ending in Nom N → adjective takes -es."},
{sec:5, level:"B1", type:"fill", q:"die klein___ Kinder (weak ending, Nom Plural)", answer:"en", explain:"Weak plural is always -en, in every case."},

// ===== SECTION 6: WORD ORDER =====
{sec:6, level:"A1", type:"mc", q:"Which word order is correct?", choices:["Heute ich gehe in den Park.","Heute gehe ich in den Park.","Ich heute gehe in den Park.","Gehe ich heute in den Park."], answer:"Heute gehe ich in den Park.", explain:"V2 rule: the conjugated verb is always in position 2, subject flips after it (inversion)."},
{sec:6, level:"A2", type:"mc", q:"Which sentence correctly uses 'weil' (subordinating)?", choices:["..., weil ich bin müde.","..., weil ich müde bin.","..., weil bin ich müde.","..., ich weil müde bin."], answer:"..., weil ich müde bin.", explain:"'weil' sends the conjugated verb to the END of the clause."},
{sec:6, level:"B1", type:"mc", q:"Which uses 'trotzdem' correctly?", choices:["Trotzdem ich gehe spazieren.","Es regnet. Trotzdem gehe ich spazieren.","Ich gehe spazieren, trotzdem es regnet.","Trotzdem es regnet gehe ich."], answer:"Es regnet. Trotzdem gehe ich spazieren.", explain:"'trotzdem' is an adverbial connector (like 'deshalb') → takes position 1, verb stays in position 2 (inversion), it is NOT subordinating."},

// ===== SECTION 7: VERB CONJUGATION (PRESENT) =====
{sec:7, level:"A1", type:"fill", q:"du mach___ (machen, du-form)", answer:"st", explain:"du-ending is always -st: du machst."},
{sec:7, level:"A1", type:"fill", q:"er arbeit___ (arbeiten, er-form — note the buffer letter)", answer:"et", explain:"Stems ending in -t/-d get a buffer -e-: er arbeitet."},
{sec:7, level:"A1", type:"fill", q:"wir mach___ (machen, wir-form)", answer:"en", explain:"wir/sie(pl)/Sie always take -en."},

// ===== SECTION 7b: PERFEKT (haben vs sein) =====
{sec:7, level:"A2", type:"mc", q:"Ich ___ nach Berlin gefahren. (fahren = movement A→B)", choices:["habe","bin","hatte","war"], answer:"bin", explain:"Movement from A to B uses 'sein' as the auxiliary in Perfekt."},
{sec:7, level:"A2", type:"mc", q:"Ich ___ das Buch gelesen. (lesen = no movement/change of state)", choices:["bin","habe","werde","war"], answer:"habe", explain:"Most verbs without movement or change-of-state use 'haben' as the default — lesen is one of them."},
{sec:7, level:"A2", type:"fill", q:"Partizip II of 'sehen' (irregular, ge- + changed stem + -en)", answer:"gesehen", explain:"Irregular participles: ge- + changed stem + -en."},
{sec:7, level:"A2", type:"fill", q:"Partizip II of 'machen' (regular, ge- + stem + -t)", answer:"gemacht", explain:"Regular participles: ge- + stem + -t."},
{sec:7, level:"B1", type:"mc", q:"Perfekt of a verb starting with 'ver-' (inseparable prefix) — does it take 'ge-'?", choices:["Yes, always","No, inseparable prefixes never take ge-","Only in questions","Only with sein"], answer:"No, inseparable prefixes never take ge-", explain:"be-, emp-, ent-, er-, ge-, miss-, ver-, zer- never add ge- in the participle: verstanden, not geverstanden."},

// ===== SECTION 7c: PLUSQUAMPERFEKT (B1) =====
{sec:7, level:"B1", type:"mc", q:"Nachdem ich gegessen ___, ging ich spazieren.", choices:["habe","hatte","bin","war"], answer:"hatte", explain:"'nachdem' + an earlier past action → Plusquamperfekt (hatte/war + Partizip II), main clause in Präteritum/Perfekt."},

// ===== SECTION 8: MODAL VERBS =====
{sec:8, level:"A1", type:"fill", q:"ich ___ Klavier spielen. (können, ich-form)", answer:"kann", explain:"ich/er forms of modals are identical and drop the umlaut: ich kann, er kann."},
{sec:8, level:"A2", type:"mc", q:"Du ___ das nicht machen! = 'You must NOT do that.'", choices:["musst","darfst","sollst","kannst"], answer:"darfst", explain:"'darf nicht' = forbidden/prohibition, not 'muss nicht' (which means 'don't have to')."},
{sec:8, level:"A2", type:"mc", q:"Du ___ das nicht machen. = 'You don't have to do that.' (no obligation)", choices:["darfst","musst","sollst","willst"], answer:"musst", explain:"'muss nicht' = no obligation. This is the classic müssen-nicht vs. dürfen-nicht trap."},

// ===== SECTION 9: NEGATION =====
{sec:9, level:"A1", type:"mc", q:"Ich trinke ___ Kaffee. (no article noun, negation)", choices:["nicht","kein","keinen","keine"], answer:"keinen", explain:"'kein' negates a noun that would otherwise take 'ein/no article'; here Kaffee is masc. Acc → keinen."},
{sec:9, level:"A1", type:"mc", q:"Ich verstehe das ___.", choices:["kein","nicht","keine","keinen"], answer:"nicht", explain:"'nicht' negates the whole verb/statement, placed at the end here."},
{sec:9, level:"A2", type:"mc", q:"Er ist ___ müde.", choices:["kein","keine","nicht","keinen"], answer:"nicht", explain:"'nicht' goes before adjectives."},

// ===== SECTION 10: PRONOUN CASES =====
{sec:10, level:"A1", type:"fill", q:"Ich sehe ___ jeden Tag. (er, Accusative)", answer:"ihn", explain:"er → Acc = ihn."},
{sec:10, level:"A1", type:"fill", q:"Er gibt ___ das Buch. (ich, Dative — 'to me')", answer:"mir", explain:"ich → Dat = mir."},
{sec:10, level:"A2", type:"mc", q:"Das Geschenk ist für ___. (du, after 'für')", choices:["du","dich","dir","dein"], answer:"dich", explain:"'für' forces Accusative → dich."},

// ===== SECTION 11: CONNECTORS =====
{sec:11, level:"B1", type:"mc", q:"Which conjunction sends the verb to the END of the clause?", choices:["und","aber","weil","oder"], answer:"weil", explain:"'weil' is subordinating → verb-final. und/aber/oder are coordinating (ADUSO) → no change to word order."},
{sec:11, level:"B1", type:"mc", q:"Which is an adverbial connector requiring inversion (verb stays position 2, but subject flips)?", choices:["dass","wenn","deshalb","obwohl"], answer:"deshalb", explain:"deshalb/trotzdem/dann take position 1 and trigger inversion — they are not subordinating conjunctions."},

// ===== SECTION 12: REFLEXIVE VERBS =====
{sec:12, level:"B1", type:"mc", q:"Ich wasche ___ die Hände. (there IS another Acc object: die Hände)", choices:["mich","mir","mein","meiner"], answer:"mir", explain:"Rule: if another Accusative object exists, the reflexive pronoun becomes Dative."},
{sec:12, level:"A2", type:"mc", q:"Ich wasche ___. (no other object)", choices:["mich","mir","mein","meins"], answer:"mich", explain:"No other Acc object → reflexive stays Accusative."},

// ===== SECTION 13: SEPARABLE / INSEPARABLE VERBS =====
{sec:13, level:"A2", type:"mc", q:"Ich rufe dich morgen ___. (anrufen, present tense)", choices:["an","rufe an","ruf an","gerufen"], answer:"an", explain:"Separable prefix detaches and moves to the end of the main clause."},
{sec:13, level:"B1", type:"fill", q:"Perfekt of 'anrufen' (separable, regular)", answer:"angerufen", explain:"Separable verbs put -ge- between the prefix and the stem: an-ge-rufen."},
{sec:13, level:"B1", type:"fill", q:"Perfekt of 'verstehen' (inseparable — no ge-)", answer:"verstanden", explain:"Inseparable prefixes never take ge-."},

// ===== SECTION 14: VERBS THAT FORCE DATIVE =====
{sec:14, level:"A2", type:"mc", q:"Ich helfe ___ Bruder. (mein Bruder — helfen forces which case?)", choices:["mein","meinen","meinem","meines"], answer:"meinem", explain:"helfen always takes Dative, regardless of what looks like a direct object."},
{sec:14, level:"B1", type:"mc", q:"Das Kleid gefällt ___. (ich — gefallen forces Dative)", choices:["mich","mir","ich","meiner"], answer:"mir", explain:"gefallen = 'to please' always takes Dative: 'the dress pleases me'."},
{sec:14, level:"B1", type:"fill", q:"Ich gebe ___ Mann das Buch. (der Mann → Dative, double-object verb)", answer:"dem", explain:"geben: person = Dative, thing = Accusative. dem Mann das Buch."},

// ===== SECTION 15: COMPARISON =====
{sec:15, level:"A2", type:"fill", q:"gut → ___ → am besten (comparative, irregular)", answer:"besser", explain:"gut/besser/besten is one of the 'big 3' totally irregular comparisons."},
{sec:15, level:"A2", type:"fill", q:"groß → ___ (comparative, umlaut rule)", answer:"größer", explain:"One-syllable adjectives with a/o/u usually add an umlaut in the comparative."},
{sec:15, level:"B1", type:"mc", q:"Berlin ist ___ als München. (bigger than)", choices:["groß","größer","am größten","mehr groß"], answer:"größer", explain:"German never uses 'mehr' for short adjectives — always the -er suffix."},

// ===== SECTION 16: KONJUNKTIV II =====
{sec:16, level:"B1", type:"mc", q:"Wenn ich reich ___, würde ich ein Haus kaufen.", choices:["bin","war","wäre","werde"], answer:"wäre", explain:"Hypothetical 'if' clauses use Konjunktiv II: wäre (would be)."},
{sec:16, level:"B1", type:"mc", q:"___ Sie mir bitte helfen? (polite request)", choices:["Können","Könnten","Kann","Konnten"], answer:"Könnten", explain:"Könnten (Konjunktiv II of können) is the polite form for requests."},

// ===== SECTION 17: RELATIVE CLAUSES =====
{sec:17, level:"B1", type:"mc", q:"Der Mann, ___ hier wohnt, ist nett. (subject role inside the clause)", choices:["den","der","dem","dessen"], answer:"der", explain:"Relative pronoun matches gender of 'Mann' (M) and its role (subject = Nom) → der."},
{sec:17, level:"B1", type:"mc", q:"Der Film, ___ wir gesehen haben, war gut. (object role: what did we see?)", choices:["der","den","dem","dessen"], answer:"den", explain:"Object role inside the clause → Accusative → den (masculine)."},
{sec:17, level:"B1", type:"mc", q:"Der Mann, ___ Auto rot ist, ist mein Nachbar. (possession: whose car?)", choices:["der","den","dessen","deren"], answer:"dessen", explain:"Possession inside a relative clause, masculine antecedent → dessen."},

// ===== SECTION 18: VERB + PREPOSITION COMBOS =====
{sec:18, level:"B1", type:"mc", q:"Ich warte ___ den Bus. (wait for)", choices:["für","auf","um","nach"], answer:"auf", explain:"warten auf + Accusative is a fixed combination (must be memorized)."},
{sec:18, level:"B1", type:"mc", q:"Ich interessiere mich ___ Kunst. (be interested in)", choices:["an","für","von","auf"], answer:"für", explain:"sich interessieren für + Accusative is a fixed combination."},
{sec:18, level:"B1", type:"mc", q:"Sie hat Angst ___ der Prüfung. (afraid of)", choices:["von","vor","auf","für"], answer:"vor", explain:"Angst haben vor + Dative is a fixed combination."},
{sec:18, level:"B1", type:"fill", q:"Ich warte auf den Bus. → Ich warte ___. (da-compound, thing not person)", answer:"darauf", explain:"For things (not people), replace 'auf + object' with 'darauf'."},

// ===== SECTION 19: PASSIVE VOICE =====
{sec:19, level:"B1", type:"mc", q:"Active: Man baut das Haus. → Passive:", choices:["Das Haus baut.","Das Haus wird gebaut.","Das Haus ist gebaut.","Das Haus hat gebaut."], answer:"Das Haus wird gebaut.", explain:"Passive Präsens = werden (conjugated) + Partizip II."},
{sec:19, level:"B1", type:"mc", q:"Perfekt passive uses which special form of 'werden' as the participle?", choices:["geworden","worden","gewesen","geworfen"], answer:"worden", explain:"In Perfekt Passiv, 'worden' (not 'geworden') is used: Das Haus ist gebaut worden."},

// ===== SECTION 20: ZU + INFINITIVE =====
{sec:20, level:"B1", type:"mc", q:"Ich versuche, früh ___. (aufstehen, zu-infinitive with separable verb)", choices:["zu aufstehen","aufzustehen","aufstehen zu","zu stehen auf"], answer:"aufzustehen", explain:"With separable verbs, 'zu' goes BETWEEN the prefix and the stem: auf-zu-stehen."},
{sec:20, level:"A2", type:"mc", q:"Ich ___ gehen. (muss — does 'zu' appear with modal verbs?)", choices:["muss zu","muss","zu muss","müsse zu"], answer:"muss", explain:"Modal verbs never take 'zu' before the infinitive."},

// ===== SECTION 22: IMPERATIVE =====
{sec:22, level:"A2", type:"fill", q:"lesen → du-imperative (irregular e→ie stem change applies here)", answer:"Lies", explain:"e→i/ie stem-changing verbs keep that change in the du-imperative: Lies!"},
{sec:22, level:"A2", type:"mc", q:"fahren → du-imperative (does a→ä apply here?)", choices:["Fähr!","Fahr!","Fahre!","Führ!"], answer:"Fahr!", explain:"a→ä umlaut changes do NOT carry into the du-imperative, only e→i/ie changes do."},

// ===== SECTION 23: NOUN GENDER PATTERNS =====
{sec:23, level:"A1", type:"mc", q:"Which gender do nouns ending in -ung always have?", choices:["der (m)","die (f)","das (n)","varies"], answer:"die (f)", explain:"-ung, -heit, -keit, -schaft are always feminine, no exceptions."},
{sec:23, level:"A1", type:"mc", q:"Which gender do -chen/-lein diminutives always have?", choices:["der (m)","die (f)","das (n)","varies"], answer:"das (n)", explain:"All diminutives ending in -chen/-lein are neuter, e.g. das Mädchen."},

// ===== SECTION 25: PLURAL FORMATION =====
{sec:25, level:"A2", type:"mc", q:"Most feminine nouns take which plural ending?", choices:["-e","-er","-(e)n","-s"], answer:"-(e)n", explain:"~90% of feminine nouns take -(e)n in the plural."},
{sec:25, level:"A2", type:"fill", q:"das Kind → plural (neuter, -er + sometimes umlaut)", answer:"Kinder", explain:"Neuter nouns often take -er in the plural: das Kind → die Kinder."},


// ===================================================================
// EXPANDED QUESTION BANK — added for full A1–B1 exam coverage
// ===================================================================

// ===== SECTION 1: CASE-DECISION FLOWCHART (previously untested) =====
{sec:1, level:"A2", type:"mc", q:"According to the case flowchart, if a noun follows a two-way preposition and there is MOVEMENT (wohin?), which case applies?", choices:["Nominative","Accusative","Dative","Genitive"], answer:"Accusative", explain:"Two-way prepositions + movement (wohin?) → Accusative, per the flowchart."},
{sec:1, level:"A2", type:"mc", q:"Ich sehe ___ Frau. Using the flowchart: no preposition, 'sehen' is a normal transitive verb — which case?", choices:["Nominative","Accusative","Dative","Genitive"], answer:"Accusative", explain:"No preposition, no case-forcing verb → most transitive verbs take Accusative (Q2 of the flowchart)."},
{sec:1, level:"A1", type:"mc", q:"Following the flowchart: a noun with no preposition, not the object of a case-forcing verb, and it IS the one doing the action — what case?", choices:["Nominative","Accusative","Dative","Genitive"], answer:"Nominative", explain:"Q3: subject of the sentence → Nominative."},
{sec:1, level:"A2", type:"mc", q:"Das Auto gefällt ___ Bruder. Flowchart: no preposition, but 'gefallen' is Dative-forcing. Which case?", choices:["Nominative","Accusative","Dative","Genitive"], answer:"Dative", explain:"Q2: gefallen/helfen/danken etc. always force Dative, regardless of what looks like a direct object."},
{sec:1, level:"B1", type:"mc", q:"Wegen ___ Wetters bleibe ich zu Hause. Which flowchart group does 'wegen' belong to?", choices:["FUDGO (Accusative)","Dative prepositions","Two-way prepositions","Genitive prepositions (wegen/trotz/während/statt)"], answer:"Genitive prepositions (wegen/trotz/während/statt)", explain:"wegen, trotz, während, (an)statt are the Genitive-forcing preposition group on the flowchart."},
{sec:1, level:"A2", type:"mc", q:"Er gibt ___ Kind ein Buch. Flowchart: 'geben' takes two objects. Which part is Dative?", choices:["The thing given (Buch)","The person receiving (Kind)","Both are Accusative","Neither — this needs Genitive"], answer:"The person receiving (Kind)", explain:"Two-object verbs (geben, zeigen, schenken): person = Dative, thing = Accusative."},

// ===== SECTION 2: 4-CASE MASTER FRAMEWORK (more practice) =====
{sec:2, level:"A1", type:"mc", q:"___ Katze schläft. (die Katze, subject)", choices:["Die","Der","Den","Dem"], answer:"Die", explain:"Subject → Nominative. Feminine Nom = die."},
{sec:2, level:"A2", type:"mc", q:"Ich kaufe ___ Brot. (das Brot, direct object)", choices:["das","dem","des","der"], answer:"das", explain:"Direct object → Accusative. Neuter Acc = das (same as Nom for neuter)."},
{sec:2, level:"B1", type:"fill", q:"Die Farbe ___ Autos gefällt mir. (des/dem/den — possession, das Auto)", answer:"des", explain:"Possession → Genitive. Neuter Gen = des (+ noun -s): des Autos."},

// ===== SECTION 3: N-DEKLINATION (more practice) =====
{sec:3, level:"B1", type:"fill", q:"Ich helfe dem ___ (der Kollege → correct dative form)", answer:"Kollegen", explain:"der Kollege is N-Deklination: adds -n/-en in all cases except Nom singular."},
{sec:3, level:"B1", type:"mc", q:"Which noun does NOT follow N-Deklination?", choices:["der Student","der Junge","der Herr","der Lehrer"], answer:"der Lehrer", explain:"der Lehrer is a regular masculine noun (-er ending); Student, Junge, and Herr are classic N-Deklination nouns."},
{sec:3, level:"A2", type:"mc", q:"Ich sehe ___ (der Herr, Accusative — N-Deklination irregular: adds only -n)", choices:["der Herr","den Herr","den Herrn","dem Herrn"], answer:"den Herrn", explain:"'der Herr' is N-Deklination but takes only -n (not -en): den Herrn, dem Herrn, des Herrn."},

// ===== SECTION 4: PREPOSITIONS (more practice) =====
{sec:4, level:"A1", type:"mc", q:"Ich komme ___ Deutschland. (from, origin)", choices:["von","aus","bei","zu"], answer:"aus", explain:"'aus' = origin/from a place, and always takes Dative."},
{sec:4, level:"A2", type:"mc", q:"Das Geschenk ist ___ meine Mutter. (for)", choices:["für","um","durch","gegen"], answer:"für", explain:"'für' is part of the FUDGO group (für/um/durch/gegen/ohne) → always Accusative."},
{sec:4, level:"B1", type:"mc", q:"___ des Regens bleiben wir drinnen. (despite)", choices:["Wegen","Trotz","Während","Statt"], answer:"Trotz", explain:"'trotz' = despite/in spite of, takes Genitive (like wegen, während, statt)."},

// ===== SECTION 5: ADJECTIVE ENDINGS (more practice) =====
{sec:5, level:"A2", type:"fill", q:"das klein___ Kind (weak ending, Nom N)", answer:"e", explain:"After 'das' (article shows case) → weak ending. Nom N weak = -e."},
{sec:5, level:"B1", type:"fill", q:"gut___ Kaffee (strong ending, Nom M, no article)", answer:"er", explain:"No article → strong ending, which mimics the der-word endings. Nom M strong = -er."},
{sec:5, level:"B1", type:"fill", q:"mit meinem gut___ Freund (mixed ending, Dat M, possessive article)", answer:"en", explain:"Possessives take mixed endings like 'ein'. Dat M mixed = -en."},

// ===== SECTION 6: WORD ORDER (more practice) =====
{sec:6, level:"A1", type:"mc", q:"Which word order is correct? (time expression in Position 1)", choices:["Ich morgen fahre nach Berlin.","Morgen ich fahre nach Berlin.","Morgen fahre ich nach Berlin.","Fahre morgen ich nach Berlin."], answer:"Morgen fahre ich nach Berlin.", explain:"V2 rule: whatever comes first, the conjugated verb stays in position 2 — the subject moves after it."},
{sec:6, level:"A2", type:"mc", q:"Which sentence correctly uses 'dass' (subordinating)?", choices:["Ich glaube, dass er kommt morgen.","Ich glaube, dass er morgen kommt.","Ich glaube, dass kommt er morgen.","Ich glaube dass, er morgen kommt."], answer:"Ich glaube, dass er morgen kommt.", explain:"'dass' is subordinating → sends the conjugated verb to the very end of its clause."},
{sec:6, level:"B1", type:"mc", q:"Which correctly places a pronoun object and a noun object together?", choices:["Ich gebe es dem Mann.","Ich gebe dem Mann es.","Ich gebe es zum Mann.","Ich gebe dem Mann zu es."], answer:"Ich gebe es dem Mann.", explain:"When one object is a pronoun and the other a noun, the pronoun comes first regardless of case."},

// ===== SECTION 7: VERB CONJUGATION / PERFEKT / PLUSQUAMPERFEKT (more practice) =====
{sec:7, level:"A1", type:"fill", q:"ich hei___ (heißen, ich-form — stem already ends in -ß)", answer:"ße", explain:"For regular verbs, the ich-form is the bare stem + -e: ich heiße. (A few verbs like the modals and wissen are exceptions, covered separately.)"},
{sec:7, level:"A1", type:"fill", q:"du/er fähr___ (fahren, er-form — stem-vowel change a→ä)", answer:"t", explain:"Strong verbs with a→ä change: du fährst, er fährt (stem change + regular -t ending)."},
{sec:7, level:"A2", type:"mc", q:"Ich ___ zu Hause geblieben. (bleiben = stay/remain)", choices:["habe","bin","hatte","werde"], answer:"bin", explain:"bleiben is one of the sein-bleiben-werden exceptions that use 'sein' even without movement."},
{sec:7, level:"B1", type:"mc", q:"Bevor ich ankam, ___ der Zug schon abgefahren. (an earlier past action before another past action)", choices:["habe","hatte","bin","war"], answer:"war", explain:"Plusquamperfekt with sein-verbs: war + Partizip II. abfahren = movement → sein."},

// ===== SECTION 8: MODAL VERBS (more practice) =====
{sec:8, level:"A1", type:"fill", q:"ihr ___ (müssen, ihr-form)", answer:"müsst", explain:"ihr-form of modals is regular: ihr müsst (drops the umlaut/vowel change that only affects ich/du/er)."},
{sec:8, level:"A2", type:"mc", q:"___ ich das Fenster öffnen? (asking permission)", choices:["Muss","Soll","Darf","Will"], answer:"Darf", explain:"'dürfen' = to be allowed to → the correct verb for asking permission."},
{sec:8, level:"B1", type:"mc", q:"Du ___ das machen — es ist eine gute Idee. (soft suggestion)", choices:["darfst","musst","solltest","kannst"], answer:"solltest", explain:"'solltest' (Konjunktiv II of sollen) is used for soft advice/suggestions — 'you should'."},

// ===== SECTION 9: NEGATION (more practice) =====
{sec:9, level:"A1", type:"mc", q:"Ich habe ___ Zeit. (no article noun, negation)", choices:["nicht","kein","keine","keinen"], answer:"keine", explain:"Zeit is feminine, no article → negated with declined 'kein': keine Zeit."},
{sec:9, level:"A2", type:"mc", q:"Ich gehe heute ___ ins Kino. (negating the whole action)", choices:["kein","keine","nicht","keinen"], answer:"nicht", explain:"'nicht' negates verbs/whole statements; 'kein' only negates nouns with an indefinite article or no article."},

// ===== SECTION 10: PRONOUN CASES (more practice) =====
{sec:10, level:"A1", type:"fill", q:"Er kennt ___ gut. (sie [she], Accusative)", answer:"sie", explain:"sie (she) → Acc = sie (same form as Nom for feminine)."},
{sec:10, level:"A2", type:"fill", q:"Wir helfen ___ gern. (sie [they], Dative)", answer:"ihnen", explain:"sie (they) → Dat = ihnen."},
{sec:10, level:"A1", type:"mc", q:"Kannst du ___ helfen? (mich/mir — helfen forces Dative)", choices:["mich","mir","mein","meiner"], answer:"mir", explain:"helfen always takes Dative, so the pronoun must be Dative: mir."},

// ===== SECTION 11: CONNECTORS (more practice) =====
{sec:11, level:"B1", type:"mc", q:"Which is a coordinating conjunction (ADUSO) that does NOT change word order?", choices:["weil","dass","aber","obwohl"], answer:"aber", explain:"aber (part of ADUSO: aber, denn, und, sondern, oder) is coordinating — it doesn't affect word order."},
{sec:11, level:"B1", type:"mc", q:"Which correctly uses 'obwohl' (subordinating)?", choices:["Obwohl es regnet, ich gehe raus.","Obwohl es regnet, gehe ich raus.","Obwohl regnet es, gehe ich raus.","Es regnet, obwohl gehe ich raus."], answer:"Obwohl es regnet, gehe ich raus.", explain:"'obwohl' sends the verb to the end of its own clause; the main clause after the comma still follows V2."},

// ===== SECTION 12: REFLEXIVE VERBS (more practice) =====
{sec:12, level:"A2", type:"fill", q:"Ich freue ___ auf die Ferien. (sich freuen, ich-form reflexive)", answer:"mich", explain:"sich freuen is reflexive; ich-form reflexive pronoun = mich (Accusative, no other object)."},
{sec:12, level:"B1", type:"mc", q:"Ich putze ___ die Zähne. (there IS another Acc object: die Zähne)", choices:["mich","mir","mein","meins"], answer:"mir", explain:"Rule: with another Accusative object present, the reflexive pronoun shifts to Dative."},

// ===== SECTION 13: SEPARABLE / INSEPARABLE VERBS (more practice) =====
{sec:13, level:"A2", type:"mc", q:"Ich stehe jeden Tag um sechs Uhr ___. (aufstehen, present tense)", choices:["auf","stehe auf","gestanden","auf stehe"], answer:"auf", explain:"Separable prefix 'auf-' detaches and moves to the end of the main clause."},
{sec:13, level:"B1", type:"fill", q:"Perfekt of 'einkaufen' (separable, regular)", answer:"eingekauft", explain:"Separable verbs insert -ge- between prefix and stem: ein-ge-kauft."},

// ===== SECTION 14: VERBS THAT FORCE DATIVE (more practice) =====
{sec:14, level:"A2", type:"mc", q:"Das Auto gehört ___ Vater. (mein Vater — gehören forces Dative)", choices:["mein","meinen","meinem","meines"], answer:"meinem", explain:"gehören ('to belong to') always takes Dative."},
{sec:14, level:"B1", type:"mc", q:"Ich danke ___ für die Hilfe. (du — danken forces Dative)", choices:["dich","dir","du","deiner"], answer:"dir", explain:"danken always takes Dative: dir, not dich."},

// ===== SECTION 15: COMPARISON (more practice) =====
{sec:15, level:"A2", type:"fill", q:"viel → ___ → am meisten (comparative, irregular)", answer:"mehr", explain:"viel/mehr/meisten is another totally irregular comparison (along with gut/besser/best and gern/lieber/liebst)."},
{sec:15, level:"B1", type:"mc", q:"Dieser Film ist genauso spannend ___ der andere. (equal comparison)", choices:["als","wie","so","dass"], answer:"wie", explain:"'genauso ... wie' = equal comparison ('just as ... as'); 'als' is only used with a comparative (-er) form."},

// ===== SECTION 16: KONJUNKTIV II (more practice) =====
{sec:16, level:"B1", type:"mc", q:"Wenn ich Zeit ___, würde ich dich besuchen.", choices:["habe","hatte","hätte","habte"], answer:"hätte", explain:"Hypothetical wenn-clauses use Konjunktiv II: hätte (would have)."},
{sec:16, level:"B1", type:"mc", q:"An deiner Stelle ___ ich das nicht machen. (hypothetical advice)", choices:["werde","würde","wurde","werden"], answer:"würde", explain:"würde + Infinitiv is the all-purpose Konjunktiv II form for hypotheticals: 'In your place, I wouldn't do that.'"},

// ===== SECTION 17: RELATIVE CLAUSES (more practice) =====
{sec:17, level:"B1", type:"mc", q:"Die Frau, ___ ich geholfen habe, ist meine Nachbarin. (helfen forces Dative)", choices:["die","der","den","deren"], answer:"der", explain:"helfen forces Dative inside the clause; feminine Dat relative pronoun = der."},
{sec:17, level:"B1", type:"mc", q:"Die Kinder, ___ hier spielen, sind laut. (subject role, plural)", choices:["die","der","denen","deren"], answer:"die", explain:"Subject role (Nom) for plural antecedent → die."},

// ===== SECTION 18: VERB + PREPOSITION COMBOS (more practice) =====
{sec:18, level:"B1", type:"mc", q:"Ich denke oft ___ meine Kindheit. (think about/of)", choices:["an","über","von","auf"], answer:"an", explain:"denken an + Accusative is a fixed combination meaning 'to think of/about'."},
{sec:18, level:"B1", type:"mc", q:"Er freut sich ___ das Geschenk, das er bekommen hat. (already happened — pleased about)", choices:["auf","für","über","an"], answer:"über", explain:"sich freuen über + Accusative = pleased about something that already happened (contrast with sich freuen auf = looking forward to something future)."},

// ===== SECTION 19: PASSIVE VOICE (more practice) =====
{sec:19, level:"B1", type:"mc", q:"Active: Der Koch kocht die Suppe. → Passive:", choices:["Die Suppe kocht.","Die Suppe wird gekocht.","Die Suppe ist gekocht.","Die Suppe hat gekocht."], answer:"Die Suppe wird gekocht.", explain:"Present passive = werden (conjugated) + Partizip II: wird gekocht."},
{sec:19, level:"B1", type:"mc", q:"Präteritum passive of 'bauen': Das Haus ___ gebaut.", choices:["wird","wurde","ist","war"], answer:"wurde", explain:"Präteritum Passiv uses 'wurde' (Präteritum of werden) + Partizip II."},

// ===== SECTION 20: ZU + INFINITIVE (more practice) =====
{sec:20, level:"B1", type:"mc", q:"Es macht Spaß, Deutsch ___. (learn)", choices:["lernen","zu lernen","lerne","gelernt"], answer:"zu lernen", explain:"Impersonal expressions like 'Es macht Spaß, ...' are followed by zu + infinitive."},
{sec:20, level:"B1", type:"mc", q:"Er hat keine Lust, das Zimmer ___. (aufräumen, zu-infinitive with separable verb)", choices:["zu aufräumen","aufzuräumen","aufräumen zu","zu räumen auf"], answer:"aufzuräumen", explain:"With separable verbs, 'zu' is inserted between the prefix and the stem: auf-zu-räumen."},

// ===== SECTION 21: POSSESSIVE PRONOUNS (previously untested) =====
{sec:21, level:"A1", type:"fill", q:"Das ist ___ Buch. (mein — Nom N, no ending needed)", answer:"mein", explain:"Possessives decline like 'ein'. Nom Neuter 'ein' has no ending, so 'mein' stays bare."},
{sec:21, level:"A2", type:"fill", q:"Ich sehe sein___ Hund. (Acc M — possessive takes the same ending as 'ein' would)", answer:"en", explain:"Acc M 'einen' → the possessive also takes -en: seinen Hund."},
{sec:21, level:"A2", type:"mc", q:"Ich fahre mit ___ Mutter. (meine Mutter, Dat F)", choices:["mein","meine","meiner","meinen"], answer:"meiner", explain:"Dat F 'einer' → possessive = meiner: mit meiner Mutter."},
{sec:21, level:"A1", type:"mc", q:"Wie ist ___ Name? (du → your, informal)", choices:["dein","deine","deinen","deiner"], answer:"dein", explain:"Name is masculine, Nom → 'dein' takes no ending, just like 'ein'."},
{sec:21, level:"B1", type:"mc", q:"Which possessive pronoun matches 'wir' (our)?", choices:["euer","ihr","unser","sein"], answer:"unser", explain:"wir → unser (our); ihr (you all) → euer; sie/Sie → ihr/Ihr."},

// ===== SECTION 22: IMPERATIVE (more practice) =====
{sec:22, level:"A1", type:"fill", q:"kommen → du-imperative", answer:"Komm", explain:"Regular verb: drop the -st ending from the du-form (du kommst → Komm!)."},
{sec:22, level:"A2", type:"mc", q:"nehmen → du-imperative (e→i stem change)", choices:["Nehm!","Nimm!","Nehme!","Nehmst!"], answer:"Nimm!", explain:"e→i stem-changing verbs keep the change in the du-imperative: nehmen → Nimm!"},

// ===== SECTION 23: NOUN GENDER PATTERNS (more practice) =====
{sec:23, level:"A1", type:"mc", q:"Which gender do nouns ending in -heit or -keit always have?", choices:["der (m)","die (f)","das (n)","varies"], answer:"die (f)", explain:"-heit/-keit are always feminine, just like -ung and -schaft."},
{sec:23, level:"A2", type:"mc", q:"Which gender do days, months, and seasons typically have?", choices:["der (m)","die (f)","das (n)","varies"], answer:"der (m)", explain:"Days (der Montag), months (der Januar), and seasons (der Sommer) are masculine as a category."},
{sec:23, level:"B1", type:"mc", q:"Which gender do nouns ending in -ismus typically have?", choices:["der (m)","die (f)","das (n)","varies"], answer:"der (m)", explain:"-ismus nouns (der Tourismus, der Optimismus) are masculine."},

// ===== SECTION 24: TOP 25 IRREGULAR VERBS (previously untested) =====
{sec:24, level:"A2", type:"fill", q:"Präteritum of 'gehen' (er-form)", answer:"ging", explain:"gehen → ging → ist gegangen (irregular, one of the Top 25)."},
{sec:24, level:"A2", type:"fill", q:"Partizip II of 'nehmen'", answer:"genommen", explain:"nehmen → nahm → hat genommen."},
{sec:24, level:"B1", type:"mc", q:"Ich bin drei Kilometer gelaufen. Welches Hilfsverb braucht 'laufen' hier?", choices:["haben","sein","werden","können"], answer:"sein", explain:"As a change of location (A→B), 'laufen' takes 'sein' by default: ist gelaufen. Note this isn't absolute — 'Ich habe eine Stunde gelaufen' (haben) is also used when the activity/duration itself, not the destination, is in focus."},
{sec:24, level:"A1", type:"fill", q:"Präteritum of 'haben' (ich-form)", answer:"hatte", explain:"haben → hatte → hat gehabt (one of the two most common irregulars, alongside sein → war)."},
{sec:24, level:"B1", type:"fill", q:"Partizip II of 'bleiben' (irregular, takes sein)", answer:"geblieben", explain:"bleiben → blieb → ist geblieben."},
{sec:24, level:"B1", type:"mc", q:"Welches Verb bedeutet 'to know' im Sinne von Fakten (nicht Personen)?", choices:["kennen","wissen","denken","können"], answer:"wissen", explain:"wissen = to know facts (ich weiß); kennen = to know people/places (ich kenne)."},

// ===== SECTION 25: PLURAL FORMATION (more practice) =====
{sec:25, level:"A1", type:"fill", q:"der Tisch → plural (masculine, -e ending)", answer:"Tische", explain:"Many masculine nouns take -e in the plural: der Tisch → die Tische."},
{sec:25, level:"A2", type:"mc", q:"Which plural ending do most foreign/loan words take?", choices:["-e","-er","-(e)n","-s"], answer:"-s", explain:"Foreign loanwords like das Auto, das Hobby usually take -s in the plural."},
{sec:25, level:"A1", type:"fill", q:"die Frau → plural (feminine, -en ending)", answer:"Frauen", explain:"Feminine nouns overwhelmingly take -(e)n: die Frau → die Frauen."},

// ===== SECTION 26: HIGH-FREQUENCY SENTENCE PATTERNS (previously untested) =====
{sec:26, level:"A1", type:"mc", q:"Ich esse ___ Pizza. (expressing that you like eating it)", choices:["gern","lieber","am liebsten","gut"], answer:"gern", explain:"Verb + gern(e) = expressing liking an activity."},
{sec:26, level:"A2", type:"mc", q:"Ich trinke Kaffee, aber ich trinke ___ Tee. (preference)", choices:["gern","lieber","am liebsten","besser"], answer:"lieber", explain:"lieber = preference between two things (comparative of gern)."},
{sec:26, level:"A2", type:"mc", q:"Von allen Jahreszeiten mag ich den Sommer ___. (favorite)", choices:["gern","lieber","am liebsten","besten"], answer:"am liebsten", explain:"am liebsten = superlative of gern, expressing the overall favorite."},
{sec:26, level:"A1", type:"mc", q:"___ einen Park in der Stadt. (there is/are)", choices:["Es ist","Es gibt","Es hat","Es sind"], answer:"Es gibt", explain:"'Es gibt' + Accusative = 'there is/are', regardless of singular/plural."},
{sec:26, level:"A2", type:"mc", q:"Ich finde den Film ___. (opinion pattern: Ich finde + Acc + Adjective)", choices:["interessant sein","ist interessant","interessant","zu interessant"], answer:"interessant", explain:"Opinion pattern: Ich finde + Accusative object + adjective, no extra verb needed."},
{sec:26, level:"B1", type:"mc", q:"___ ich mehr Zeit habe, ___ mehr kann ich lernen. (the more... the more)", choices:["Wenn ... dann","Je ... desto","Ob ... oder","Weil ... deshalb"], answer:"Je ... desto", explain:"'Je + comparative ..., desto + comparative ...' is the fixed 'the more...the more' pattern."},

// ===== SECTION 27: HIGH-DANGER ERROR ELIMINATION ZONE (previously untested) =====
{sec:27, level:"A1", type:"mc", q:"Which is correct for 'I'm cold'?", choices:["Ich bin kalt.","Mir ist kalt.","Ich habe kalt.","Ich fühle kalt."], answer:"Mir ist kalt.", explain:"German expresses this feeling with Dative 'mir', not 'ich bin' — a classic beginner trap."},
{sec:27, level:"A2", type:"mc", q:"Which is correct for visiting a friend?", choices:["Ich besuche mein Freund.","Ich besuche meinen Freund.","Ich besuche meinem Freund.","Ich besuche meines Freundes."], answer:"Ich besuche meinen Freund.", explain:"besuchen takes a direct (Accusative) object: meinen Freund."},
{sec:27, level:"A1", type:"mc", q:"Which is correct for 'That's for you' (informal)?", choices:["Das ist für du.","Das ist für dich.","Das ist für dir.","Das ist für deiner."], answer:"Das ist für dich.", explain:"'für' forces Accusative on the pronoun too: dich, not du."},
{sec:27, level:"A2", type:"mc", q:"Which correctly says 'I am 25 years old'?", choices:["Ich bin 25 Jahre.","Ich bin 25 Jahre alt.","Ich habe 25 Jahre.","Ich bin alt 25 Jahre."], answer:"Ich bin 25 Jahre alt.", explain:"German always needs 'alt' when stating age — omitting it is a very common beginner mistake."},
{sec:27, level:"A2", type:"mc", q:"Which correctly expresses 'I went' (movement, Perfekt)?", choices:["Ich habe gegeht.","Ich bin gegangen.","Ich habe gegangen.","Ich bin gegeht."], answer:"Ich bin gegangen.", explain:"gehen = movement → sein + irregular participle gegangen — 'gegeht' does not exist."},
{sec:27, level:"A2", type:"mc", q:"Which correctly means 'You must not smoke'?", choices:["Du musst nicht rauchen.","Du darfst nicht rauchen.","Du kannst nicht rauchen.","Du sollst nicht rauchen."], answer:"Du darfst nicht rauchen.", explain:"'muss nicht' = don't have to (no obligation); 'darf nicht' = forbidden. The two are commonly confused."},
{sec:27, level:"A2", type:"mc", q:"Which correctly says 'He is going home' (direction)?", choices:["Er geht zu Hause.","Er geht nach Hause.","Er ist nach Hause.","Er geht zum Hause."], answer:"Er geht nach Hause.", explain:"'nach Hause' = going home (direction); 'zu Hause' = at home (location) — a very common mix-up."},
{sec:27, level:"B1", type:"mc", q:"Which correctly means 'He is taller than me'?", choices:["Er ist mehr groß als ich.","Er ist größer als ich.","Er ist größer wie ich.","Er ist mehr größer als ich."], answer:"Er ist größer als ich.", explain:"German never uses 'mehr' for short-adjective comparatives, and the comparison word is 'als', not 'wie'."},

// ===== SECTION 28: NUMBERS, TIME & QUESTIONS (previously untested) =====
{sec:28, level:"A1", type:"mc", q:"Which question word asks 'Who?' (subject, Nominative)?", choices:["Wen?","Wem?","Wer?","Wessen?"], answer:"Wer?", explain:"Wer = who (Nom); Wen = whom (Acc); Wem = to whom (Dat); Wessen = whose (Gen)."},
{sec:28, level:"A2", type:"mc", q:"Which question word asks about direction ('where to')?", choices:["Wo?","Wohin?","Woher?","Wann?"], answer:"Wohin?", explain:"Wo = location; Wohin = direction/destination; Woher = origin."},
{sec:28, level:"A1", type:"mc", q:"Which question word means 'Why?'", choices:["Wie?","Was?","Warum?","Wann?"], answer:"Warum?", explain:"Warum = why; Wie = how; Wann = when."},
{sec:28, level:"A2", type:"fill", q:"am Montag, im Januar — which case do time expressions with 'am'/'im' always use? (answer in German)", answer:"Dativ", explain:"'am' (an dem) and 'im' (in dem) are contracted Dative forms — time expressions with them are always Dative."},
{sec:28, level:"A1", type:"mc", q:"Which pair means 'always / never'?", choices:["oft / manchmal","immer / nie","jetzt / gerade","heute / morgen"], answer:"immer / nie", explain:"immer = always, nie = never."},
{sec:28, level:"A1", type:"mc", q:"Which question word asks 'Whose?' (Genitive)?", choices:["Wer?","Wen?","Wessen?","Wem?"], answer:"Wessen?", explain:"Wessen = whose, the Genitive question word."},

// ===== SECTION 29: FLUENCY ACCELERATOR FRAMES (previously untested) =====
{sec:29, level:"A2", type:"mc", q:"Which frame politely asks for help?", choices:["Ich möchte helfen.","Können Sie mir helfen?","Ich habe geholfen.","Helfen Sie!"], answer:"Können Sie mir helfen?", explain:"'Können Sie mir ... helfen?' is the standard polite-request frame."},
{sec:29, level:"B1", type:"mc", q:"Which frame correctly expresses 'It depends'?", choices:["Es kommt darauf an.","Es geht darauf an.","Es hängt darauf.","Es kommt davon."], answer:"Es kommt darauf an.", explain:"'Es kommt darauf an' is the fixed idiom for 'it depends'."},
{sec:29, level:"B1", type:"mc", q:"Which frame means 'I'm looking forward to the weekend'?", choices:["Ich freue mich auf das Wochenende.","Ich freue mich über das Wochenende.","Ich freue mich für das Wochenende.","Ich freue mich an das Wochenende."], answer:"Ich freue mich auf das Wochenende.", explain:"'sich freuen auf' + Accusative = looking forward to something in the future."},
{sec:29, level:"B1", type:"mc", q:"Which correctly uses the 'sowohl...als auch' (both...and) frame?", choices:["Sowohl er oder sie spricht Deutsch.","Sowohl er als auch sie sprechen Deutsch.","Sowohl er, aber sie spricht Deutsch.","Sowohl er wie sie spricht Deutsch."], answer:"Sowohl er als auch sie sprechen Deutsch.", explain:"'Sowohl ... als auch ...' = both...and..., and with two subjects joined this way the verb is plural."},
{sec:29, level:"B1", type:"mc", q:"Which frame correctly expresses 'I find it hard to get up early'?", choices:["Es fällt mir schwer, früh aufzustehen.","Es fällt mich schwer, früh aufzustehen.","Es fällt mir schwer, früh aufstehen.","Ich falle schwer, früh aufzustehen."], answer:"Es fällt mir schwer, früh aufzustehen.", explain:"'Es fällt mir schwer, ... zu + Infinitiv' takes a Dative pronoun (mir) and the zu-infinitive."},
{sec:29, level:"A2", type:"mc", q:"Which frame means 'I'm planning to learn German'?", choices:["Ich habe vor, Deutsch zu lernen.","Ich habe vor, Deutsch lernen.","Ich habe vor zu, Deutsch lernen.","Ich vor habe, Deutsch zu lernen."], answer:"Ich habe vor, Deutsch zu lernen.", explain:"'Ich habe vor, ... zu + Infinitiv' = I plan/intend to..."},

];
