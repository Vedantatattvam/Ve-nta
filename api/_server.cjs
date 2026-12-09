var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// server.ts
var server_exports = {};
__export(server_exports, {
  default: () => server_default
});
module.exports = __toCommonJS(server_exports);
var import_express = __toESM(require("express"), 1);
var import_path = __toESM(require("path"), 1);
var import_genai = require("@google/genai");
var import_dotenv = __toESM(require("dotenv"), 1);

// src/data/oaiCatalogRecords.ts
var OAI_EARLIEST_DATESTAMP = "2026-12-08T00:00:00Z";
var OAI_REPOSITORY_DOMAIN = "vedantatattvam.com";
var OAI_ADMIN_EMAIL = "vedantatattvam@gmail.com";
var OAI_SETS = [
  {
    "setSpec": "acintya",
    "setName": "Acintya Bhed\u0101bheda (Gau\u1E0D\u012Bya Vai\u1E63\u1E47ava Samprad\u0101ya)"
  },
  {
    "setSpec": "advaita",
    "setName": "Advaita Ved\u0101nta (Keval\u0101dvaita)"
  },
  {
    "setSpec": "dvaita",
    "setName": "Dvaita Ved\u0101nta (Tattvav\u0101da)"
  },
  {
    "setSpec": "dvaitadvaita",
    "setName": "Dvait\u0101dvaita Ved\u0101nta (Sv\u0101bh\u0101vika Bhed\u0101bheda)"
  },
  {
    "setSpec": "neo_vedanta",
    "setName": "Navy\u0101nubhava Ved\u0101nta (Modern & Integral Traditions)"
  },
  {
    "setSpec": "saktavisistadvaita",
    "setName": "\u015A\u0101ktavi\u015Bi\u1E63\u1E6D\u0101dvaita & \u015A\u0101kta Ved\u0101nta"
  },
  {
    "setSpec": "suddhadvaita",
    "setName": "\u015Auddh\u0101dvaita Ved\u0101nta (Pu\u1E63\u1E6Dim\u0101rga)"
  },
  {
    "setSpec": "swaminarayan",
    "setName": "Ak\u1E63ara-Puru\u1E63ottama Dar\u015Bana (Sv\u0101min\u0101r\u0101ya\u1E47a Ved\u0101nta)"
  },
  {
    "setSpec": "vedic_root",
    "setName": "Vedic Root & Prasth\u0101natray\u012B (\u015Aruti / Upani\u1E63ads / G\u012Bt\u0101 / Brahmas\u016Btra)"
  },
  {
    "setSpec": "visistadvaita",
    "setName": "Vi\u015Bi\u1E63\u1E6D\u0101dvaita Ved\u0101nta"
  }
];
var OAI_RECORDS = [
  {
    "id": "isopanisad",
    "oaiIdentifier": "oai:vedantatattvam.com:isopanisad",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "vedic_root"
    ],
    "title": "\u012A\u015B\u0101v\u0101syopani\u1E63ad",
    "originalScriptTitle": "\u0908\u0936\u093E\u0935\u093E\u0938\u094D\u092F\u094B\u092A\u0928\u093F\u0937\u0924\u094D",
    "creator": "Vedic \u1E5A\u1E63i Dadhya\u1E45 \u0100tharva\u1E47a (\u015Aukla Yajurveda, K\u0101\u1E47va \u015A\u0101kh\u0101)",
    "contributor": "V. P. Limaye & R. D. Vadekar (Eighteen Principal Upani\u1E63ads) (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Vaidika Sa\u1E41\u015Bodhana Ma\u1E47\u1E0Dala (Poona (Pune))",
    "date": "1958",
    "created": "c. 6th \u2013 4th Century BCE",
    "description": "The \u012A\u015B\u0101v\u0101syopani\u1E63ad (popularly \u012A\u015Bopani\u1E63ad) stands as the crown jewel and inaugural text among the Da\u015Ba (Ten) Principal Upani\u1E63ads. Distinctive in being an integral part of the Sa\u1E41hit\u0101 itself (the 40th chapter of the V\u0101jasaneyi Sa\u1E41hit\u0101), this edition presents the \u015A\u0101nti P\u0101\u1E6Dha, the complete verbatim \u015A\u0101\u1E45karabh\u0101\u1E63ya Upodgh\u0101ta (Introduction), all eighteen canonical mantras, and the complete verbatim \u015A\u0101\u1E45karabh\u0101\u1E63ya (\u0936\u093E.\u092D\u093E.\u0967\u2013\u0967\u096E) concluding with the classical colophon. [2 chapters, 19 digitized units.]",
    "subjects": [
      "Vedic \u015Aruti Root (All-Ved\u0101nta Fountainhead)",
      "Upanishads. \u012A\u015Bopani\u1E63ad",
      "Vedic literature",
      "Vedanta",
      "Mukhya Upani\u1E63ad",
      "\u015Aukla Yajurveda",
      "V\u0101jasaneyi Sa\u1E41hit\u0101 40",
      "Vidy\u0101 and Avidy\u0101",
      "DDC 294.59218",
      "UDC 233-242.5"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "Northern India (Videha / Kuru-Pa\xF1c\u0101la)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/isopanisad/1/0",
      "VT-SRU-0001",
      "ark:/82340/vt.sru.isopanisad",
      "https://www.wikidata.org/entity/Q851162"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "kenopanisad",
    "oaiIdentifier": "oai:vedantatattvam.com:kenopanisad",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "vedic_root"
    ],
    "title": "Kenopani\u1E63ad",
    "originalScriptTitle": "\u0915\u0947\u0928\u094B\u092A\u0928\u093F\u0937\u0924\u094D",
    "creator": "Talavak\u0101ra (Jaimin\u012Bya) \u015A\u0101kh\u0101 of S\u0101maveda",
    "contributor": "V. P. Limaye & R. D. Vadekar (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Vaidika Sa\u1E41\u015Bodhana Ma\u1E47\u1E0Dala (Poona (Pune))",
    "date": "1958",
    "created": "c. 6th \u2013 4th Century BCE",
    "description": "The Kenopani\u1E63ad (Talavak\u0101ra Upani\u1E63ad) of the S\u0101maveda investigates the ultimate animating impulse behind human consciousness, questioning by whose impulse (Kena) the mind thinks, the life-breath stirs, and the senses perceive. Spanning four profound Kha\u1E47\u1E0Das, it demonstrates that Brahman is the unobjectifiable Ear of the ear, Eye of the eye, and Mind of the mind ('Nedam yadidam up\u0101sate'); reveals the epistemological paradox that Brahman is known when realized as beyond mental knowing; dramatizes the famous Yak\u1E63op\u0101khy\u0101na wherein the fire-god Agni and wind-god V\u0101yu cannot burn or move a mere blade of grass before the mysterious Yak\u1E63a, before Um\u0101 Haimavat\u012B reveals It to Indra as Brahman; and concludes with the sublime meditation on Brahman as the Flash of Lightning (Vidyut) and Supreme Beloved (Tadvanam). [4 chapters, 35 digitized units.]",
    "subjects": [
      "Vedic \u015Aruti Root (All-Ved\u0101nta Fountainhead)",
      "Upanishads. Kenopani\u1E63ad",
      "Vedanta",
      "S\u0101maveda",
      "Talavak\u0101ra Br\u0101hma\u1E47a",
      "Um\u0101 Haimavat\u012B",
      "Pratibodha-viditam",
      "DDC 294.59218",
      "UDC 233-242.5"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain (CC0 1.0)",
    "coverage": "Northern India",
    "identifiers": [
      "https://www.vedantatattvam.com/text/kenopanisad/1/1.1",
      "VT-SRU-0002",
      "ark:/82340/vt.sru.kenopanisad",
      "https://www.wikidata.org/entity/Q1138632"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "kathopanisad",
    "oaiIdentifier": "oai:vedantatattvam.com:kathopanisad",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "vedic_root"
    ],
    "title": "Ka\u1E6Dhopani\u1E63ad",
    "originalScriptTitle": "\u0915\u0920\u094B\u092A\u0928\u093F\u0937\u0924\u094D",
    "creator": "Ka\u1E6Dha \u015A\u0101kh\u0101 of K\u1E5B\u1E63\u1E47a Yajurveda",
    "contributor": "V. P. Limaye & R. D. Vadekar (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Vaidika Sa\u1E41\u015Bodhana Ma\u1E47\u1E0Dala (Poona (Pune))",
    "date": "1958",
    "created": "c. 5th \u2013 3rd Century BCE",
    "description": "The Ka\u1E6Dhopani\u1E63ad of the K\u1E5B\u1E63\u1E47a Yajurveda is among the most revered and poetic of the Mukhya Upani\u1E63ads, framing the perennial riddle of existence through the dramatic confrontation between the young, pure-hearted seeker Naciketas and Yama, the King of Death. Granted three boons, Naciketas transcends worldly boons of longevity, wealth, and celestial maidens to demand the ultimate third boon: the truth of what survives physical demise ('Yeya\u1E41 prete vicikits\u0101 manu\u1E63ye'). Through six profound Vall\u012Bs, Yama expounds the crucial distinction between the good (\u015Areyas) and the pleasant (Preyas), reveals the sacred syllable OM, unveils the unslain eternal Self ('Na j\u0101yate mriyate v\u0101'), charts the famous Chariot Metaphor (Ratha-Kalpan\u0101) leading to Vi\u1E63\u1E47u's supreme abode ('Tad vi\u1E63\u1E47o\u1E25 parama\u1E41 padam'), demonstrates non-duality ('Nehana n\u0101n\u0101sti ki\xF1cana'), and details the yoga of stilling the mind to unloose all knots of the heart ('H\u1E5Bdayasya granthaya\u1E25') into immortal realization. [6 chapters, 119 digitized units.]",
    "subjects": [
      "Vedic \u015Aruti Root (All-Ved\u0101nta Fountainhead)",
      "Upanishads. Ka\u1E6Dhopani\u1E63ad",
      "Death -- Religious aspects -- Hinduism",
      "K\u1E5B\u1E63\u1E47a Yajurveda",
      "Naciketas",
      "Yama",
      "\u015Areyas and Preyas",
      "Ratha-kalpan\u0101",
      "DDC 294.59218",
      "UDC 233-242.5"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain (CC0 1.0)",
    "coverage": "Northwestern / Northern India",
    "identifiers": [
      "https://www.vedantatattvam.com/text/kathopanisad/1.1/1.1.1",
      "VT-SRU-0003",
      "ark:/82340/vt.sru.kathopanisad",
      "https://www.wikidata.org/entity/Q720636"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "prasnopanisad",
    "oaiIdentifier": "oai:vedantatattvam.com:prasnopanisad",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "vedic_root"
    ],
    "title": "Pra\u015Bnopani\u1E63ad",
    "originalScriptTitle": "\u092A\u094D\u0930\u0936\u094D\u0928\u094B\u092A\u0928\u093F\u0937\u0924\u094D",
    "creator": "Pippal\u0101da \u015A\u0101kh\u0101 of Atharvaveda",
    "contributor": "V. P. Limaye & R. D. Vadekar (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Vaidika Sa\u1E41\u015Bodhana Ma\u1E47\u1E0Dala (Poona (Pune))",
    "date": "1958",
    "created": "c. 5th \u2013 3rd Century BCE",
    "description": "The Pra\u015Bnopani\u1E63ad of the Atharvaveda is structured as an intimate, step-by-step masterclass in Brahmavidy\u0101 through six profound philosophical questions (Pra\u015Bnas) asked by six dedicated seekers (Kabandh\u012B, Bh\u0101rgava, Kausalya, G\u0101rgya, Satyak\u0101ma, and Suke\u015B\u0101) to the venerable sage Pippal\u0101da after a year of austerity (tapas), self-restraint (brahmacarya), and faith (\u015Braddh\u0101). Spanning 67 mantras, the text systematically journeys from the cosmic genesis of living beings through the primordial polarity of Rayi (matter/form/moon) and Pr\u0101\u1E47a (energy/life/sun); demonstrates the undisputed biological and cosmic supremacy of Pr\u0101\u1E47a over the sensory deities through the Queen Bee allegory; maps the subtle anatomy of the fivefold pr\u0101\u1E47as and the 72,000 branch n\u0101\u1E0D\u012Bs centered in the heart; unlocks the phenomenology of waking, dream, and dreamless sleep (Su\u1E63upti) resolving into the shadowless Imperishable Self (Ak\u1E63ara); expounds the contemplative science of the sacred syllable OM across its three moras (A-U-M); and culminates in the revelation of the Person of Sixteen Parts (\u1E62o\u1E0Da\u015Bakala Puru\u1E63a) residing within the heart, whose parts dissolve into immortal non-duality like rivers merging into the ocean. [6 chapters, 67 digitized units.]",
    "subjects": [
      "Vedic \u015Aruti Root (All-Ved\u0101nta Fountainhead)",
      "Upanishads. Pra\u015Bnopani\u1E63ad",
      "Pr\u0101\u1E47a",
      "Atharvaveda",
      "Pippal\u0101da",
      "\u1E62a\u1E6Dpra\u015Bna",
      "\u1E62o\u1E0Da\u015Bakala Puru\u1E63a",
      "DDC 294.59218",
      "UDC 233-242.5"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain (CC0 1.0)",
    "coverage": "Northern India",
    "identifiers": [
      "https://www.vedantatattvam.com/text/prasnopanisad/1/1.1",
      "VT-SRU-0004",
      "ark:/82340/vt.sru.prasnopanisad",
      "https://www.wikidata.org/entity/Q1321902"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "mundakopanisad",
    "oaiIdentifier": "oai:vedantatattvam.com:mundakopanisad",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "vedic_root"
    ],
    "title": "Mu\u1E47\u1E0Dakopani\u1E63ad",
    "originalScriptTitle": "\u092E\u0941\u0923\u094D\u0921\u0915\u094B\u092A\u0928\u093F\u0937\u0924\u094D",
    "creator": "\u015Aaunaka \u015A\u0101kh\u0101 of Atharvaveda",
    "contributor": "V. P. Limaye & R. D. Vadekar (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Vaidika Sa\u1E41\u015Bodhana Ma\u1E47\u1E0Dala (Poona (Pune))",
    "date": "1958",
    "created": "c. 5th \u2013 3rd Century BCE",
    "description": "The Mu\u1E47\u1E0Dakopani\u1E63ad of the Atharvaveda is universally celebrated as one of the most sublime, poetic, and uncompromising jewels of the Vedic Upani\u1E63adic canon. Spanning three Mu\u1E47\u1E0Dakas divided into six Kha\u1E47\u1E0Das (65 mantras), it opens with the lineage of Brahmavidy\u0101 transmitted from Brahm\u0101 to Atharvan, A\u1E45gir, Satyavaha, and A\u1E45giras, answering \u015Aaunaka's monumental query: 'What being known, does all this become known?' It clearly segregates Lower Knowledge (Apar\u0101 Vidy\u0101: ritual injunctions, four Vedas, and six Ved\u0101\u1E45gas) from Higher Knowledge (Par\u0101 Vidy\u0101: direct realization of the Imperishable Ak\u1E63ara). The text unmasks the fragility of sacrificial works, famously denouncing ritual sacrifices as 'frail rafts' (plav\u0101 hyete ad\u1E5B\u1E0Dh\u0101 yaj\xF1ar\u016Bp\u0101\u1E25), and urges the sincere seeker to renounce works, cultivate dispassion (nirveda), and approach a Guru who is both \u015Brotriya and brahmani\u1E63\u1E6Dha. It articulates the cosmic emanation of all elements, beings, and virtues from the Ak\u1E63ara Puru\u1E63a; teaches the sacred archery of meditation with OM as the bow, the soul as the arrow, and Brahman as the target; portrays the immortal allegory of the Two Birds (Dv\u0101 Supar\u1E47\u0101); proclaims the eternal motto 'Satyameva Jayate N\u0101n\u1E5Btam'; and roars the supreme non-dual truth that knowing Brahman, one becomes Brahman Itself (Brahmavid brahmaiva bhavati). [6 chapters, 65 digitized units.]",
    "subjects": [
      "Vedic \u015Aruti Root (All-Ved\u0101nta Fountainhead)",
      "Upanishads. Mu\u1E47\u1E0Dakopani\u1E63ad",
      "Vedanta",
      "Atharvaveda",
      "Par\u0101 and Apar\u0101 Vidy\u0101",
      "Satyameva Jayate",
      "Dv\u0101 Supar\u1E47\u0101",
      "DDC 294.59218",
      "UDC 233-242.5"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain (CC0 1.0)",
    "coverage": "Northern India",
    "identifiers": [
      "https://www.vedantatattvam.com/text/mundakopanisad/1.1/1.1.1",
      "VT-SRU-0005",
      "ark:/82340/vt.sru.mundakopanisad",
      "https://www.wikidata.org/entity/Q1145676"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "mandukyopanisad",
    "oaiIdentifier": "oai:vedantatattvam.com:mandukyopanisad",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "M\u0101\u1E47\u1E0D\u016Bkyopani\u1E63ad & K\u0101rik\u0101",
    "originalScriptTitle": "\u092E\u093E\u0923\u094D\u0921\u0942\u0915\u094D\u092F\u094B\u092A\u0928\u093F\u0937\u0924\u094D (\u0938\u0915\u093E\u0930\u093F\u0915\u093E)",
    "creator": "Atharvaveda \u015Aruti & \u0100c\u0101rya Gau\u1E0Dap\u0101da (K\u0101rik\u0101s)",
    "contributor": "Vidhushekhara Bhattacharya (The \u0100gama\u015B\u0101stra of Gau\u1E0Dap\u0101da) (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; University of Calcutta / Motilal Banarsidass (Calcutta / Delhi)",
    "date": "1943 (repr. 1989)",
    "created": "c. 2nd c. BCE (M\u016Bla) / c. 6th c. CE (K\u0101rik\u0101)",
    "description": "The M\u0101\u1E47\u1E0D\u016Bkyopani\u1E63ad of the Atharvaveda, accompanied by the celebrated Gau\u1E0Dap\u0101da K\u0101rik\u0101 (M\u0101\u1E47\u1E0D\u016Bkya K\u0101rik\u0101), is universally acknowledged by traditional Ved\u0101ntins as the crest-jewel and supreme metaphysical essence of the entire Upani\u1E63adic corpus. According to the Muktikopani\u1E63ad, 'The M\u0101\u1E47\u1E0D\u016Bkya alone is sufficient for an aspirant seeking liberation' (m\u0101\u1E47\u1E0D\u016Bkyam ekam eva ala\u1E41 mumuk\u1E63\u016B\u1E47\u0101\u1E41 vimuktaye). In its concise 12 \u015Aruti mantras, it analyzes the entirety of existence through the holy syllable OM (Pra\u1E47ava) and the four quarters (catusp\u0101d) of the Self: Vi\u015Bva (waking gross experience), Taijasa (dream subtle experience), Pr\u0101j\xF1a (deep sleep unitive seed consciousness), and Turiya (the transcendent, non-dual, partless Witness: \u015A\u0101nta, \u015Aiva, Advaita). Complementing the Vedic revelation, Bhagav\u0101n Gau\u1E0Dap\u0101d\u0101c\u0101rya\u2014the paramaguru of \u0100di \u015Aa\u1E45kar\u0101c\u0101rya\u2014composed his monumental 215 K\u0101rik\u0101s divided into four Prakara\u1E47as: (1) \u0100gama Prakara\u1E47a (harmonizing scriptural testimony and sound meditation), (2) Vaitathya Prakara\u1E47a (dialectically demonstrating the unreality of waking and dream duality via the axiom 'what exists neither before nor after is unreal even in the present'), (3) Advaita Prakara\u1E47a (establishing absolute non-duality via the Gha\u1E6D\u0101k\u0101\u015Ba pot-space analogy, Aman\u012Bbh\u0101va mind-transcendence, and Aspar\u015Ba Yoga), and (4) Al\u0101ta\u015B\u0101nti Prakara\u1E47a (annihilating all causal dogmas through the metaphor of the whirling firebrand and proclaiming radical Aj\u0101tiv\u0101da). [5 chapters, 227 digitized units.]",
    "subjects": [
      "Vedic \u015Aruti & Advaita Ved\u0101nta Fountainhead",
      "Upanishads. M\u0101\u1E47\u1E0D\u016Bkyopani\u1E63ad",
      "Gau\u1E0Dap\u0101da \u0100c\u0101rya. Gau\u1E0Dap\u0101dak\u0101rik\u0101",
      "Advaita",
      "Atharvaveda",
      "O\u1E41k\u0101ra",
      "Tur\u012Bya",
      "Aj\u0101tiv\u0101da",
      "Gau\u1E0Dap\u0101da K\u0101rik\u0101",
      "Ayam \u0100tm\u0101 Brahma",
      "DDC 294.59218",
      "UDC 233-242.5"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain (CC0 1.0)",
    "coverage": "India",
    "identifiers": [
      "https://www.vedantatattvam.com/text/mandukyopanisad/1/1",
      "VT-SRU-0006",
      "ark:/82340/vt.sru.mandukyopanisad",
      "https://www.wikidata.org/entity/Q1138672"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "aitareyopanisad",
    "oaiIdentifier": "oai:vedantatattvam.com:aitareyopanisad",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "vedic_root"
    ],
    "title": "Aitareyopani\u1E63ad",
    "originalScriptTitle": "\u0910\u0924\u0930\u0947\u092F\u094B\u092A\u0928\u093F\u0937\u0924\u094D",
    "creator": "Mah\u012Bd\u0101sa Aitareya (\u1E5Agveda, \u015A\u0101kala \u015A\u0101kh\u0101)",
    "contributor": "V. P. Limaye & R. D. Vadekar (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Vaidika Sa\u1E41\u015Bodhana Ma\u1E47\u1E0Dala (Poona (Pune))",
    "date": "1958",
    "created": "c. 6th \u2013 5th Century BCE",
    "description": "The Aitareyopani\u1E63ad, belonging to the \u1E5Agveda and traditionally attributed to Sage Mah\u012Bd\u0101sa Aitareya, is one of the most foundational and philosophically luminous of the Mukhya (Principal) Upani\u1E63ads. Comprising 33 mantras distributed across three Adhy\u0101yas and five Kha\u1E47\u1E0Das, it delivers an incomparable cosmological, psychological, and metaphysical roadmap of existence. Adhy\u0101ya 1 opens with the sublime axiom that in the beginning the Self (\u0100tman) alone existed without a second, and recounts the creation of the four cosmic realms (Ambhas, Mar\u012Bci, Mara, and \u0100pa\u1E25), the hatching of the Cosmic Person (Hira\u1E47yagarbha/Vir\u0101\u1E6D) through divine brooding (Tapas), the descent of the cosmic deities into the human organism\u2014celebrated as a divine masterpiece (suk\u1E5Bta\u1E41 bata)\u2014the creation of food and its assimilation through the downward breath (Ap\u0101na), the entrance of the Supreme Self through the sagittal suture of the skull (Vid\u1E5Bti/Brahmarandhra), and the lightning epiphany of 'Idandra' ('I have seen This!'). Adhy\u0101ya 2 exposes the biological and transmigratory entrapment of the J\u012Bva through the doctrine of the Three Births (conception, physical delivery, and reincarnation at death), contrasted with the legendary enlightenment of Sage V\u0101madeva who, while yet lying in the womb, severed the hundred iron fortresses of karma like a soaring hawk. Adhy\u0101ya 3 culminates in an acute epistemological dissection of the heart and mind, showing all sixteen cognitive faculties to be mere designations of pure Consciousness, and proclaims the immortal Mah\u0101v\u0101kya of the \u1E5Agveda: 'Praj\xF1\u0101na\u1E41 Brahma'\u2014Consciousness is Brahman. [5 chapters, 33 digitized units.]",
    "subjects": [
      "Vedic \u015Aruti Root (All-Ved\u0101nta Fountainhead)",
      "Upanishads. Aitareyopani\u1E63ad",
      "Vedanta",
      "\u1E5Agveda",
      "Aitareya \u0100ra\u1E47yaka",
      "Praj\xF1\u0101na\u1E41 Brahma",
      "Mah\u0101v\u0101kya",
      "DDC 294.59218",
      "UDC 233-242.5"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain (CC0 1.0)",
    "coverage": "Northern India",
    "identifiers": [
      "https://www.vedantatattvam.com/text/aitareyopanisad/1.1/1.1.1",
      "VT-SRU-0007",
      "ark:/82340/vt.sru.aitareyopanisad",
      "https://www.wikidata.org/entity/Q410105"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "taittiriyopanisad",
    "oaiIdentifier": "oai:vedantatattvam.com:taittiriyopanisad",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "vedic_root"
    ],
    "title": "Taittir\u012Byopani\u1E63ad",
    "originalScriptTitle": "\u0924\u0948\u0924\u094D\u0924\u093F\u0930\u0940\u092F\u094B\u092A\u0928\u093F\u0937\u0924\u094D",
    "creator": "Taittir\u012Bya \u015A\u0101kh\u0101 of K\u1E5B\u1E63\u1E47a Yajurveda",
    "contributor": "V. P. Limaye & R. D. Vadekar (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Vaidika Sa\u1E41\u015Bodhana Ma\u1E47\u1E0Dala (Poona (Pune))",
    "date": "1958",
    "created": "c. 6th \u2013 5th Century BCE",
    "description": "The Taittir\u012Byopani\u1E63ad is one of the ten primary (Mukhya) Upani\u1E63ads belonging to the Taittir\u012Bya recension of the K\u1E5B\u1E63\u1E47a Yajurveda. Celebrated for its sublime poetic dignity, profound psychological analysis, and uncompromising metaphysics, it is divided into three immortal Vall\u012Bs: 1) \u015A\u012Bk\u1E63\u0101vall\u012B (12 Anuv\u0101kas), expounding sacred phonetics (Var\u1E47a, Svara, M\u0101tr\u0101), cosmic unifications (Sa\u1E41hit\u0101-up\u0101san\u0101), the mystical Vyah\u1E5Btis (Bh\u016B\u1E25, Bhuva\u1E25, Suva\u1E25, Maha\u1E25), meditation upon the golden Puru\u1E63a in the heart, and the celebrated graduation convocation address ('Satya\u1E41 vada, dharma\u1E41 cara'); 2) Brahm\u0101nandavall\u012B (9 Anuv\u0101kas), which establishes the fundamental definition of the Absolute as 'Satya\u1E41 J\xF1\u0101nam Ananta\u1E41 Brahma', unfolds the revolutionary Pa\xF1cako\u015Ba doctrine (the Five Sheaths of personality: Annamaya, Pr\u0101\u1E47amaya, Manomaya, Vij\xF1\u0101namaya, and \u0100nandamaya), unveils Brahman as pure aesthetic nectar and delight ('Raso vai sa\u1E25'), establishes the fear of the cosmic order ('Bh\u012B\u1E63\u0101sm\u0101d v\u0101ta\u1E25 pavate'), and calculates the mathematical ladder of Supreme Bliss (\u0100nanda-m\u012Bm\u0101\u1E41s\u0101); 3) Bh\u1E5Bguvall\u012B (10 Anuv\u0101kas), wherein Sage Bh\u1E5Bgu undergoes successive stages of introspective contemplation (Tapas) under the guidance of his father Varu\u1E47a to realize the non-difference of the Self from cosmic Bliss, culminating in sacred agricultural and hospitable vows ('Anna\u1E41 bahu kurv\u012Bta', 'Na ka\xF1cana vasatau praty\u0101cak\u1E63\u012Bta') and the roaring mystical song of universal non-dual oneness ('H\u01013vu! Aham annam, aham ann\u0101da\u1E25!'). [4 chapters, 51 digitized units.]",
    "subjects": [
      "Vedic \u015Aruti Root (All-Ved\u0101nta Fountainhead)",
      "Upanishads. Taittir\u012Byopani\u1E63ad",
      "Vedanta",
      "K\u1E5B\u1E63\u1E47a Yajurveda",
      "Pa\xF1cako\u015Ba",
      "Satyam J\xF1\u0101nam Anantam",
      "\u015Aik\u1E63\u0101vall\u012B",
      "\u0100nandavall\u012B",
      "Bh\u1E5Bguvall\u012B",
      "DDC 294.59218",
      "UDC 233-242.5"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain (CC0 1.0)",
    "coverage": "India (Kuru-Pa\xF1c\u0101la / Dak\u1E63i\u1E47\u0101patha transmission)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/taittiriyopanisad/1.1/1.1",
      "VT-SRU-0008",
      "ark:/82340/vt.sru.taittiriyopanisad",
      "https://www.wikidata.org/entity/Q926787"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "chandogyopanisad",
    "oaiIdentifier": "oai:vedantatattvam.com:chandogyopanisad",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "vedic_root"
    ],
    "title": "Ch\u0101ndogyopani\u1E63ad",
    "originalScriptTitle": "\u091B\u093E\u0928\u094D\u0926\u094B\u0917\u094D\u092F\u094B\u092A\u0928\u093F\u0937\u0924\u094D",
    "creator": "Kauthuma / R\u0101\u1E47\u0101yan\u012Bya \u015A\u0101kh\u0101 of S\u0101maveda",
    "contributor": "V. P. Limaye & R. D. Vadekar (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Vaidika Sa\u1E41\u015Bodhana Ma\u1E47\u1E0Dala (Poona (Pune))",
    "date": "1958",
    "created": "c. 8th \u2013 6th Century BCE",
    "description": "The Ch\u0101ndogyopani\u1E63ad, belonging to the Kauthuma \u015B\u0101kh\u0101 of the S\u0101maveda, is alongside the B\u1E5Bhad\u0101ra\u1E47yaka one of the two oldest, longest, and most authoritative Upani\u1E63ads in the entire Vedic canon. Comprising eight vast Adhy\u0101yas, it spans the entire arc of spiritual evolution\u2014from the musical and liturgical mysticism of the Udg\u012Btha (OM) and S\u0101man chants to the highest non-dual revelation of Ved\u0101nta. It houses the most renowned spiritual dialogues in human history: the Sadvidy\u0101 of Udd\u0101laka \u0100ru\u1E47i revealing the supreme Mah\u0101v\u0101kya 'TAT TVAM ASI' to \u015Avetaketu; the Bh\u016Bm\u0101 Vidy\u0101 of Sanatkum\u0101ra showing sorrow-stricken N\u0101rada that the Infinite alone is Joy; the Dahara Vidy\u0101 revealing the infinite cosmos within the heart lotus; the fourfold dialectic of Praj\u0101pati to Indra across 101 years of celibate tapas; the Madhu Vidy\u0101 revealing the Sun of Eternal Day; the \u015A\u0101\u1E47\u1E0Dilya Vidy\u0101 proclaiming 'Sarva\u1E41 khalvida\u1E41 brahma'; the Pa\xF1c\u0101gni Vidy\u0101 of the five cosmic fires and post-mortem paths; the Vai\u015Bv\u0101nara Vidy\u0101 of the cosmic Person; the Sa\u1E41varga Vidy\u0101 of Raikva the cart-driver; and the spotless truthfulness of Satyak\u0101ma J\u0101b\u0101la. [8 chapters, 554 digitized units.]",
    "subjects": [
      "Vedic \u015Aruti Root (All-Ved\u0101nta Fountainhead)",
      "Upanishads. Ch\u0101ndogyopani\u1E63ad",
      "Vedanta",
      "S\u0101maveda",
      "Tat Tvam Asi",
      "Udd\u0101laka \u0100ru\u1E47i",
      "\u015Avetaketu",
      "Bh\u016Bma-vidy\u0101",
      "Dahara-vidy\u0101",
      "DDC 294.59218",
      "UDC 233-242.5"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain (CC0 1.0)",
    "coverage": "Northern India (Kuru-Pa\xF1c\u0101la)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/chandogyopanisad/1/1.1.1",
      "VT-SRU-0009",
      "ark:/82340/vt.sru.chandogyopanisad",
      "https://www.wikidata.org/entity/Q851153"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "brhadaranyakopanisad",
    "oaiIdentifier": "oai:vedantatattvam.com:brhadaranyakopanisad",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "vedic_root"
    ],
    "title": "B\u1E5Bhad\u0101ra\u1E47yakopani\u1E63ad",
    "originalScriptTitle": "\u092C\u0943\u0939\u0926\u093E\u0930\u0923\u094D\u092F\u0915\u094B\u092A\u0928\u093F\u0937\u0924\u094D",
    "creator": "\u015Aukla Yajurveda (K\u0101\u1E47va \u015A\u0101kh\u0101, \u015Aatapatha Br\u0101hma\u1E47a)",
    "contributor": "V. P. Limaye & R. D. Vadekar (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Vaidika Sa\u1E41\u015Bodhana Ma\u1E47\u1E0Dala (Poona (Pune))",
    "date": "1958",
    "created": "c. 8th \u2013 6th Century BCE",
    "description": "The B\u1E5Bhad\u0101ra\u1E47yakopani\u1E63ad ('Great Forest Upani\u1E63ad'), constituting the fourteenth and final book of the \u015Aatapatha Br\u0101hma\u1E47a of the \u015Aukla Yajurveda, is universally regarded alongside the Ch\u0101ndogya as the supreme colossus of the Upani\u1E63adic canon. Spanning six monumental Adhy\u0101yas (47 Br\u0101hma\u1E47as, 441 Mantras) structured into three overarching K\u0101\u1E47\u1E0Das\u2014the Madhu-K\u0101\u1E47\u1E0Da (Upade\u015Ba: Adhy\u0101yas 1 and 2 presented in full across all 12 Br\u0101hma\u1E47as, 146 mantras, and \u0100di \u015Aa\u1E45kar\u0101c\u0101rya's complete verbatim Upodgh\u0101ta and Bh\u0101\u1E63yam), the Muni-K\u0101\u1E47\u1E0Da or Y\u0101j\xF1avalkya-K\u0101\u1E47\u1E0Da (Upapatti: Adhy\u0101yas 3 and 4 presented in full across all 15 Br\u0101hma\u1E47as, 190 mantras, and complete verbatim \u015A\u0101\u1E45karabh\u0101\u1E63ya), and the Khila-K\u0101\u1E47\u1E0Da (Up\u0101san\u0101: Adhy\u0101yas 5 and 6 presented in full across all 20 Br\u0101hma\u1E47as, 105 mantras, and complete verbatim \u015A\u0101\u1E45karabh\u0101\u1E63ya)\u2014it represents the ultimate summit of Vedic non-dualism. It contains the supreme Yajurvedic Mah\u0101v\u0101kya 'AHAM BRAHM\u0100SMI' ('I am Brahman'), the world-renowned invocation 'Asato m\u0101 sad gamaya, tamaso m\u0101 jyotir gamaya, m\u1E5Btyor m\u0101m\u1E5Bta\u1E41 gamaya', the incomparable dialectical tournament at King Janaka's multi-thousand-cow sacrifice where Sage Y\u0101j\xF1avalkya defeats eight challengers including G\u0101rg\u012B V\u0101caknav\u012B and Udd\u0101laka \u0100ru\u1E47i, the two sublime dialogues with his contemplative wife Maitrey\u012B ('\u0100tmani khalv are d\u1E5B\u1E63\u1E6De \u015Brute mate vij\xF1\u0101te ida\u1E41 sarva\u1E41 viditam... Vij\xF1\u0101t\u0101ram are kena vij\u0101n\u012By\u0101t'), the doctrine of the Inner Controller ('Antary\u0101min'), the Imperishable Matrix ('Ak\u1E63ara'), the apophatic absolute method ('Neti Neti'), the self-luminous nature of the soul ('Svaya\xF1jyoti\u1E25 Puru\u1E63a'), the calculus of infinite Bliss (\u0100nanda-M\u012Bm\u0101\u1E41s\u0101), Praj\u0101pati's thunder-teaching of 'DA-DA-DA' (D\u0101myata, Datta, Dayadhvam), the Four-Footed G\u0101yatr\u012B ('Parorajas'), 'Hira\u1E47mayena p\u0101tre\u1E47a... Yo's\u0101v asau puru\u1E63a\u1E25 so'ham asmi', the Pa\xF1c\u0101gni-Vidy\u0101 with Devay\u0101na and Pit\u1E5By\u0101na, and the maternal lineage of transmission. [6 chapters, 441 digitized units.]",
    "subjects": [
      "Vedic \u015Aruti Root (All-Ved\u0101nta Fountainhead)",
      "Upanishads. B\u1E5Bhad\u0101ra\u1E47yakopani\u1E63ad",
      "Vedanta",
      "\u015Aukla Yajurveda",
      "Y\u0101j\xF1avalkya",
      "Maitrey\u012B",
      "G\u0101rg\u012B",
      "Aha\u1E41 Brahm\u0101smi",
      "Neti Neti",
      "DDC 294.59218",
      "UDC 233-242.5"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain (CC0 1.0)",
    "coverage": "Videha (Mithil\u0101) / Northern India",
    "identifiers": [
      "https://www.vedantatattvam.com/text/brhadaranyakopanisad/1/1.1.1",
      "VT-SRU-0010",
      "ark:/82340/vt.sru.brhadaranyakopanisad",
      "https://www.wikidata.org/entity/Q720632"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "acamanopanisad",
    "oaiIdentifier": "oai:vedantatattvam.com:acamanopanisad",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "vedic_root"
    ],
    "title": "\u0100camanopani\u1E63at",
    "originalScriptTitle": "\u0906\u091A\u092E\u0928\u094B\u092A\u0928\u093F\u0937\u0924\u094D",
    "creator": "Vedic \u015Aruti / Itaropani\u1E63ad Canon",
    "contributor": "Dr. Saibal Acharya & Ved\u0101ntatattvam Editorial Board (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Ved\u0101ntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "Vedic Antiquity (\u015Aruti Fountainhead)",
    "description": "The \u0100camanopani\u1E63at (\u0906\u091A\u092E\u0928\u094B\u092A\u0928\u093F\u0937\u0924\u094D) is an esoteric Vedic Upani\u1E63ad that reveals the profound cosmological, bodily, and spiritual reality behind the universal daily rite of \u0100camana (purificatory water sipping and sprinkling). Far from a mere external washing, the Upani\u1E63ad exposes the human body as a living altar of cosmic deities. It identifies the five sacred T\u012Brthas residing upon the right hand (Deva, \u0100r\u1E63a, Pit\u1E5B, Brahma, and Agni-t\u012Brthas), sets forth the disciplined posture, and prescribes the cow-ear (Gokar\u1E47a) hand gesture with bean-submerging water quantity. Through three sips, the seeker internally propitiates the \u1E5Agveda, Yajurveda, and S\u0101maveda, while touching the lips honors the Atharvaveda. Sequential sprinkling (Prok\u1E63a\u1E47a) then consecrates the senses to Agni, Sun and Moon, Earth, Vi\u1E63\u1E47u, Rudra, and Kubera, sanctifying the entire microcosm. [1 chapter, 3 digitized units.]",
    "subjects": [
      "Vedic \u015Aruti Root (Itaropani\u1E63ada\u1E25)",
      "Upanishads",
      "Vedic literature",
      "Vedanta",
      "\u0907\u0924\u0930\u094B\u092A\u0928\u093F\u0937\u0926\u094D (Itaropani\u1E63ad)",
      "vedic root",
      "3 Sacred Mantras with Complete Exegesis",
      "Sanskrit",
      "Ved\u0101nta",
      "DDC 294.59218",
      "UDC 233-242.5"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/acamanopanisad/1/1",
      "VT-SRU-5665",
      "ark:/82340/vt.sru.acamanopanisad"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "brahmasutra",
    "oaiIdentifier": "oai:vedantatattvam.com:brahmasutra",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "vedic_root"
    ],
    "title": "Brahma S\u016Btras",
    "originalScriptTitle": "\u0936\u094D\u0930\u0940 \u092C\u094D\u0930\u0939\u094D\u092E\u0938\u0942\u0924\u094D\u0930\u093E\u0923\u093F",
    "creator": "Mahar\u1E63i B\u0101dar\u0101ya\u1E47a K\u1E5B\u1E63\u1E47a Dvaip\u0101yana Veda-Vy\u0101sa (\u092E\u0939\u0930\u094D\u0937\u093F \u092C\u093E\u0926\u0930\u093E\u092F\u0923 \u0935\u0947\u0926\u0935\u094D\u092F\u093E\u0938\u0903)",
    "contributor": "Dr. Saibal Acharya & Ved\u0101ntatattvam Editorial Board (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Ved\u0101ntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "Classical Antiquity (Ny\u0101ya / S\u016Btra Prasth\u0101na Fountainhead)",
    "description": "The Brahma S\u016Btras (also termed \u015A\u0101r\u012Braka-S\u016Btras, Ved\u0101nta-S\u016Btras, or Uttara-M\u012Bm\u0101\u1E41s\u0101) composed by Sage B\u0101dar\u0101ya\u1E47a constitutes the supreme logical and dialectical pillar (Ny\u0101ya-Prasth\u0101na) of the Prasth\u0101natray\u012B. In 555 terse, penetrating aphorisms structured across four Adhy\u0101yas, it harmonizes the seemingly divergent utterances of the Upani\u1E63adic corpus into an impregnable metaphysical unity. Adhy\u0101ya 1 (Samanvaya) resolves all ambiguous Vedic texts onto non-dual Brahman, crowned by the immortal Catuss\u016Btr\u012B ('Ath\u0101to Brahmajij\xF1\u0101s\u0101', 'Janm\u0101dyasya yata\u1E25', '\u015A\u0101strayonitv\u0101t', 'Tat tu samanvay\u0101t') and the Prak\u1E5Btyadhikara\u1E47a proving Brahman as both efficient and material cause. Adhy\u0101ya 2 (Avirodha) defends the Ved\u0101ntic vision against all objections, establishing the non-difference of effect and cause ('Tadananyatvam \u0101rambha\u1E47a\u015Babd\u0101dibhya\u1E25'), showing creation as spontaneous divine sport ('Lokavat tu l\u012Bl\u0101kaivalyam'), and launching a devastating critique (the celebrated Tarka-P\u0101da) that dismantles S\u0101\u1E45khya Pradh\u0101na, Vai\u015Be\u1E63ika atomism, Buddhist Sarv\u0101stiv\u0101da and Vij\xF1\u0101nav\u0101da ('N\u0101bh\u0101va upalabdhe\u1E25'), Jaina Sy\u0101dv\u0101da, and P\u0101\u015Bupata theism. Adhy\u0101ya 3 (S\u0101dhana) delineates the spiritual path: awakening dispassion through the analysis of transmigration, revealing dreams as mental appearance ('M\u0101y\u0101m\u0101tra\u1E41 tu'), expounding Brahman's formless majesty ('Ar\u016Bpavad eva hi') and the true meaning of 'Neti Neti' ('Prak\u1E5Btait\u0101vattva\u1E41 hi prati\u1E63edhati tato brav\u012Bti ca bh\u016Bya\u1E25'), synthesizing meditation vidy\u0101s, and establishing that direct Self-realization alone confers liberation ('Puru\u1E63\u0101rtho'ta\u1E25 \u015Babd\u0101t'). Adhy\u0101ya 4 (Phala) unveils the fruit of realization: the destruction of accumulated karmas, the state of J\u012Bvanmukti, the departure of the subtle body via the solar path, undivided union with the Absolute ('Avibh\u0101gena d\u1E5B\u1E63\u1E6Datv\u0101t'), and the ultimate eternal assurance: 'An\u0101v\u1E5Btti\u1E25 \u015Babd\u0101d an\u0101v\u1E5Btti\u1E25 \u015Babd\u0101t' (From which there is no return, on account of scriptural testimony). [4 chapters, 37 digitized units.]",
    "subjects": [
      "Ny\u0101ya-Prasth\u0101na (The Foundational Logical Canon of all Ved\u0101nta)",
      "Upanishads",
      "Vedic literature",
      "Vedanta",
      "Ny\u0101ya-Prasth\u0101na",
      "vedic root",
      "4 Adhy\u0101yas",
      "Sanskrit",
      "Ved\u0101nta",
      "DDC 294.59218",
      "UDC 233-242.5"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/brahmasutra/1/1.1.1",
      "VT-SRU-3127",
      "ark:/82340/vt.sru.brahmasutra"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "brahmasutra-saktabhasya",
    "oaiIdentifier": "oai:vedantatattvam.com:brahmasutra-saktabhasya",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "saktavisistadvaita"
    ],
    "title": "Brahmas\u016Btra-\u015A\u0101ktabh\u0101\u1E63yam (\u0936\u093E\u0915\u094D\u0924\u092D\u093E\u0937\u094D\u092F\u092E\u094D)",
    "originalScriptTitle": "\u0936\u093E\u0915\u094D\u0924\u092D\u093E\u0937\u094D\u092F\u092E\u094D",
    "creator": "Mah\u0101mahop\u0101dhy\u0101ya Pa\xF1c\u0101nana Bha\u1E6D\u1E6D\u0101c\u0101rya Tarkaratna (\u092E\u0939\u093E\u092E\u0939\u094B\u092A\u093E\u0927\u094D\u092F\u093E\u092F \u092A\u091E\u094D\u091A\u093E\u0928\u0928 \u0924\u0930\u094D\u0915\u0930\u0924\u094D\u0928\u0903)",
    "contributor": "Dr. Saibal Acharya & Ved\u0101ntatattvam Editorial Board (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Ved\u0101ntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "20th Century CE (1938 CE / 1344 B.S.)",
    "description": "The crowning monumental exegesis on Mahar\u1E63i B\u0101dar\u0101ya\u1E47a's Brahma S\u016Btras from the authoritative perspective of \u015A\u0101kta-Ved\u0101nta, authored by the venerated Bengali polymath Mah\u0101mahop\u0101dhy\u0101ya Pa\xF1c\u0101nana Bha\u1E6D\u1E6D\u0101c\u0101rya Tarkaratna of Bhatpara. Setting forth the system of 'Svar\u016Bp\u0101dvaita' (\u0938\u094D\u0935\u0930\u0942\u092A\u093E\u0926\u094D\u0935\u0948\u0924\u0935\u093E\u0926\u0903), this masterpiece demonstrates that Par\u0101-\u015Aakti (\u091A\u093F\u0928\u094D\u092E\u092F\u0940 \u0906\u0926\u094D\u092F\u093E \u0936\u0915\u094D\u0924\u093F\u0903) is not an illusory, indescribable (Anirvacan\u012Bya) superimposition as asserted by Keval\u0101dvaita, but the very intrinsic nature (Svar\u016Bpa) of Supreme Brahman (Parama\u015Biva / Parabrahman). Creation is the authentic conscious play (L\u012Bl\u0101-Vil\u0101sa) and self-manifestation (Pari\u1E47\u0101ma) of Cit-\u015Aakti. Preserved from the classical 1938 edition published in Bhatpara. [1 chapter, 5 digitized units.]",
    "subjects": [
      "\u015A\u0101kta-Ved\u0101nta (\u0938\u094D\u0935\u0930\u0942\u092A\u093E\u0926\u094D\u0935\u0948\u0924\u0935\u093E\u0926\u0903 / \u0936\u093E\u0915\u094D\u0924\u092D\u093E\u0937\u094D\u092F-\u092A\u094D\u0930\u0938\u094D\u0925\u093E\u0928\u092E\u094D)",
      "Lingayats -- Doctrines",
      "\u015Aaivism",
      "Vedanta",
      "Bhatpara \u015A\u0101kta-Ved\u0101nta Tradition",
      "saktavisistadvaita",
      "555 S\u016Btras across 4 Adhy\u0101yas",
      "Sanskrit",
      "Ved\u0101nta",
      "DDC 294.5513",
      "UDC 233.5"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa",
      "bn"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/brahmasutra-saktabhasya/1.1/1.1.1",
      "VT-SAK-6616",
      "ark:/82340/vt.sak.brahmasutra-saktabhasya"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "bhagavadgita",
    "oaiIdentifier": "oai:vedantatattvam.com:bhagavadgita",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "vedic_root"
    ],
    "title": "\u015Ar\u012Bmad Bhagavad G\u012Bt\u0101",
    "originalScriptTitle": "\u0936\u094D\u0930\u0940\u092E\u0926\u094D\u092D\u0917\u0935\u0926\u094D\u0917\u0940\u0924\u093E",
    "creator": "K\u1E5B\u1E63\u1E47a Dvaip\u0101yana Vy\u0101sa (Mah\u0101bh\u0101rata Bh\u012B\u1E63maparvan)",
    "contributor": "Shripad Krishna Belvalkar (BORI Critical Edition) (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Bhandarkar Oriental Research Institute (Poona (Pune))",
    "date": "1945",
    "created": "c. 400 BCE \u2013 200 CE (Critical Stratigraphy)",
    "description": "The \u015Ar\u012Bmad Bhagavad G\u012Bt\u0101 ('The Song of the Divine Lord') constitutes the foundational Sm\u1E5Bti-Prasth\u0101na of the Ved\u0101ntic Prasth\u0101natray\u012B. Embedded within the Bh\u012B\u1E63ma Parva of the Mah\u0101bh\u0101rata, it delivers the immortal dialogue between Lord \u015Ar\u012B K\u1E5B\u1E63\u1E47a and the warrior-prince Arjuna on the cusp of the colossal Kuruk\u1E63etra war. Structured across 18 Adhy\u0101yas grouped into three sacred hexads (\u1E62a\u1E6Dkas)\u2014Karma-\u1E62a\u1E6Dka (Chapters 1\u20136: discipline of selfless action), Bhakti-\u1E62a\u1E6Dka (Chapters 7\u201312: contemplation of the Divine Lord), and J\xF1\u0101na-\u1E62a\u1E6Dka (Chapters 13\u201318: discriminative metaphysics and ultimate liberation)\u2014the G\u012Bt\u0101 reconciles social duty, selfless service, intense emotional devotion, and uncompromising transcendental wisdom into an integrated, living spiritual science. [18 chapters, 163 digitized units.]",
    "subjects": [
      "Sm\u1E5Bti-Prasth\u0101na (The Universal Song of the Divine)",
      "Bhagavadg\u012Bt\u0101 -- Criticism, interpretation, etc.",
      "Hindu philosophy",
      "Vedanta",
      "Yoga",
      "Prasth\u0101natray\u012B",
      "Sm\u1E5Bti-prasth\u0101na",
      "Ni\u1E63k\u0101ma Karma",
      "Bhakti",
      "J\xF1\u0101na",
      "Mah\u0101bh\u0101rata",
      "DDC 294.5924",
      "UDC 233-252"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive (Critical text collated with BORI Poona edition)",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Sanskrit Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "Kuruk\u1E63etra / \u0100ry\u0101varta (Northern India)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/bhagavadgita/1/1.1",
      "VT-SMR-0001",
      "ark:/82340/vt.smr.bhagavadgita",
      "urn:isbn:978-81-208-0377-0",
      "https://www.wikidata.org/entity/Q8268"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "tattvabodha",
    "oaiIdentifier": "oai:vedantatattvam.com:tattvabodha",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Tattvabodha",
    "originalScriptTitle": "\u0924\u0924\u094D\u0924\u094D\u0935\u092C\u094B\u0927\u0903",
    "creator": "\u0100di \u015Aa\u1E45kar\u0101c\u0101rya / V\u0101sudevendra Yog\u012Bndra Parampar\u0101 (\u0936\u094D\u0930\u0940\u092E\u091A\u094D\u091B\u0919\u094D\u0915\u0930\u093E\u091A\u093E\u0930\u094D\u092F\u0935\u093F\u0930\u091A\u093F\u0924\u0903)",
    "contributor": "Dr. Saibal Acharya & Ved\u0101ntatattvam Editorial Board (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Ved\u0101ntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th\u201314th Century CE (Classical Advaita Manual)",
    "description": "The Tattvabodha\u1E25 ('The Awakening to Truth') is the universally revered foundational primer of Keval\u0101dvaita Ved\u0101nta. Opening with homage to Guru V\u0101sudevendra Yog\u012Bndra, it systematically unfolds the entire architecture of non-dual Self-inquiry in thirteen crisp question-and-answer sections: S\u0101dhana-Catu\u1E63\u1E6Daya (fourfold spiritual qualification), Tattva-Viveka (\u0100tman as Satya and everything else as Mithy\u0101), \u015Aar\u012Bra-Traya (gross, subtle, and causal bodies), the five J\xF1\u0101nendriyas and five Karmendriyas with their cosmic deities and objects, Avasth\u0101-Traya (Vi\u015Bva, Taijasa, Pr\u0101j\xF1a), Pa\xF1ca-Ko\u015Bas (from Annamaya to \u0100nandamaya), \u0100tman as Saccid\u0101nanda distinct from everything known as 'mine', Caturvi\u1E41\u015Bati-Tattvotpatti and Pa\xF1c\u012Bkara\u1E47a (unity of microcosm and macrocosm), J\u012Bva and \u012A\u015Bvara as reflections conditioned by Avidy\u0101 and M\u0101y\u0101, the Mah\u0101v\u0101kya 'Tat Tvam Asi' via V\u0101cy\u0101rtha and Lak\u1E63y\u0101rtha, the unshakeable conviction of J\u012Bvanmukti, and the threefold law of Karma (\u0100g\u0101mi, Sa\xF1cita, Pr\u0101rabdha). [13 chapters, 50 digitized units.]",
    "subjects": [
      "Advaita Ved\u0101nta (Keval\u0101dvaita \u2014 \u015Aa\u1E45kara Parampar\u0101)",
      "Advaita -- Early works to 1800",
      "Vedanta",
      "Hindu philosophy",
      "Prakara\u1E47a Grantha",
      "advaita",
      "13 Thematic Sections",
      "Sanskrit",
      "Ved\u0101nta",
      "DDC 181.482",
      "UDC 141.332(540)"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/tattvabodha/1/1",
      "VT-ADV-6019",
      "ark:/82340/vt.adv.tattvabodha"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "mahavakyam",
    "oaiIdentifier": "oai:vedantatattvam.com:mahavakyam",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Mah\u0101v\u0101kyam (Niv\u1E5Bttibh\u0101\u1E63yam)",
    "originalScriptTitle": "\u092E\u0939\u093E\u0935\u093E\u0915\u094D\u092F\u092E\u094D",
    "creator": "\u015Ar\u012Bman Nigrah\u0101c\u0101rya (\u0936\u094D\u0930\u0940\u092E\u0928\u094D\u0928\u093F\u0917\u094D\u0930\u0939\u093E\u091A\u093E\u0930\u094D\u092F\u0915\u0943\u0924\u092E\u094D)",
    "contributor": "Dr. Saibal Acharya & Ved\u0101ntatattvam Editorial Board (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Ved\u0101ntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "Contemporary / Classical Nigraha Lineage",
    "description": "The Mah\u0101v\u0101kyam (Niv\u1E5Bttibh\u0101\u1E63yam), composed by \u015Ar\u012Bman Nigrah\u0101c\u0101rya at the age of twenty-five after receiving the revelation 'As\u0101v \u0100dityo Brahma' from Bhagav\u0101n Bh\u0101skara (S\u016Brya) in a dream, is a unique Ved\u0101ntic-\u0100gamic synthesis expounding twenty-five Mah\u0101v\u0101kyas. Beginning with seven invocatory verses honoring \u0100di \u015Aa\u1E45kara, R\u0101m\u0101nuja, R\u0101m\u0101nanda, Madhva, Nimb\u0101rka, Vallabha, and the preceding Nigrah\u0101c\u0101ryas, it prescribes fourfold Ny\u0101sa rituals (Vai\u1E63\u1E47ava, \u015Aaiva, \u015A\u0101kta, and universal Mah\u0101v\u0101kya Ny\u0101sa), four meditative visualizations in the Heart, Throat, Brow, and Brahmarandhra, and a lucid commentary (Niv\u1E5Bttibh\u0101\u1E63yam) with Hindi exposition on all 25 Mah\u0101v\u0101kyas. [6 chapters, 35 digitized units.]",
    "subjects": [
      "Advaita Ved\u0101nta & Nigama-\u0100gama Samanvaya (\u0928\u093F\u0935\u0943\u0924\u094D\u0924\u093F\u092D\u093E\u0937\u094D\u092F\u092E\u094D)",
      "Advaita -- Early works to 1800",
      "Vedanta",
      "Hindu philosophy",
      "Niv\u1E5Bttibh\u0101\u1E63ya / Prakara\u1E47a",
      "advaita",
      "Sanskrit",
      "Ved\u0101nta",
      "DDC 181.482",
      "UDC 141.332(540)"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa",
      "hi"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/mahavakyam/1/01",
      "VT-ADV-7987",
      "ark:/82340/vt.adv.mahavakyam"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "advaitamakaranda",
    "oaiIdentifier": "oai:vedantatattvam.com:advaitamakaranda",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Advaitamakaranda",
    "originalScriptTitle": "\u0905\u0926\u094D\u0935\u0948\u0924\u092E\u0915\u0930\u0928\u094D\u0926\u0903",
    "creator": "\u015Ar\u012B Lak\u1E63m\u012Bdhara Kavi (\u0936\u094D\u0930\u0940\u0932\u0915\u094D\u0937\u094D\u092E\u0940\u0927\u0930\u0915\u0935\u093F\u0935\u093F\u0930\u091A\u093F\u0924\u0903)",
    "contributor": "Dr. Saibal Acharya & Ved\u0101ntatattvam Editorial Board (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Ved\u0101ntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "15th / 17th Century CE",
    "description": "The Advaitamakaranda\u1E25 ('The Nectar of Non-Duality'), composed by the luminous poet-philosopher \u015Ar\u012B Lak\u1E63m\u012Bdhara Kavi with the renowned commentary 'Ras\u0101bhivya\xF1jik\u0101' by \u015Ar\u012B Svayamprak\u0101\u015Ba Yati, is one of the most celebrated and concentrated jewels of Keval\u0101dvaita Ved\u0101nta. In twenty-eight pristine Anu\u1E63\u1E6Dubh verses, it delivers an infallible series of dialectical proofs establishing direct Self-realization (Aparok\u1E63\u0101nubh\u016Bti). Starting with the immediate intuition that the Self is ever-existent, ever-shining, and unconditionally dear (Sat-Cit-\u0100nanda), it systematically proves that the witness of change must be changeless, that memory and synthesis require an unmutating observer, that no entity can perceive its own non-existence, that darkness can never extinguish the light that reveals it, and that the world is an illusory projection in Consciousness like a painted mural on a flat wall or foam on the ocean of nectar, culminating in the sublime Mah\u0101v\u0101kya synthesis of 'Tat Tvam Asi'. [2 chapters, 28 digitized units.]",
    "subjects": [
      "Advaita Ved\u0101nta (Keval\u0101dvaita \u2014 \u015Aa\u1E45kara Parampar\u0101)",
      "Advaita -- Early works to 1800",
      "Vedanta",
      "Hindu philosophy",
      "Prakara\u1E47a Grantha",
      "advaita",
      "28 Classical Metrical K\u0101rik\u0101s",
      "Sanskrit",
      "Ved\u0101nta",
      "DDC 181.482",
      "UDC 141.332(540)"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/advaitamakaranda/1/1",
      "VT-ADV-9073",
      "ark:/82340/vt.adv.advaitamakaranda"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "advaitarasamanjari",
    "oaiIdentifier": "oai:vedantatattvam.com:advaitarasamanjari",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Advaitarasama\xF1jar\u012B",
    "originalScriptTitle": "\u0905\u0926\u094D\u0935\u0948\u0924\u0930\u0938\u092E\u091E\u094D\u091C\u0930\u0940",
    "creator": "\u015Ar\u012B Sad\u0101\u015Biva Brahmendra Sarasvat\u012B (\u0936\u094D\u0930\u0940\u0938\u0926\u093E\u0936\u093F\u0935\u092C\u094D\u0930\u0939\u094D\u092E\u0947\u0928\u094D\u0926\u094D\u0930\u0938\u0930\u0938\u094D\u0935\u0924\u0940\u0935\u093F\u0930\u091A\u093F\u0924\u093E)",
    "contributor": "Dr. Saibal Acharya & Ved\u0101ntatattvam Editorial Board (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Ved\u0101ntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "18th Century CE",
    "description": "The Advaitarasama\xF1jar\u012B ('The Blossom of the Nectar of Non-Duality'), composed by the exalted Avadh\u016Bta sage and j\u012Bvanmukta \u015Ar\u012B Sad\u0101\u015Biva Brahmendra Sarasvat\u012B (disciple of \u015Ar\u012B Parama\u015Bivendra Sarasvat\u012B), is an immortal poetic and dialectical gem of Keval\u0101dvaita Ved\u0101nta. Through forty-four Vasantatilak\u0101 verses (preceded by seven invocatory \u015Blokas) and vivid classical analogies\u2014the hall of mirrors, the prince raised among hunters, the serpent-rope, mother-of-pearl silver, the double moon, the whirling firebrand, the lotus leaf untouched by water droplets, the serpent's cast-off sloughs, clouds drifting across the moon, the sleepy child fed by its mother, the king playing chess to pass time, barren alkaline earth untouched by rain or heat, and the actor dressed as a woman\u2014\u015Ar\u012B Sad\u0101\u015Biva Brahmendra unveils the unreality of cosmic appearance and the effortless bliss of J\u012Bvanmukti. [2 chapters, 51 digitized units.]",
    "subjects": [
      "Advaita Ved\u0101nta (Keval\u0101dvaita \u2014 \u015Aa\u1E45kara Parampar\u0101)",
      "Advaita -- Early works to 1800",
      "Vedanta",
      "Hindu philosophy",
      "Prakara\u1E47a Grantha",
      "advaita",
      "51 Verses",
      "Sanskrit",
      "Ved\u0101nta",
      "DDC 181.482",
      "UDC 141.332(540)"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/advaitarasamanjari/1/1",
      "VT-ADV-8126",
      "ark:/82340/vt.adv.advaitarasamanjari"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "advaitapancaratnam",
    "oaiIdentifier": "oai:vedantatattvam.com:advaitapancaratnam",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Advaita Pa\xF1caratnam",
    "originalScriptTitle": "\u0905\u0926\u094D\u0935\u0948\u0924\u092A\u091E\u094D\u091A\u0930\u0924\u094D\u0928\u092E\u094D",
    "creator": "\u015Ar\u012Bmad \u0100di \u015Aa\u1E45kar\u0101c\u0101rya (\u0936\u094D\u0930\u0940\u092E\u091A\u094D\u091B\u0919\u094D\u0915\u0930\u092D\u0917\u0935\u0924\u094D\u092A\u0942\u091C\u094D\u092F\u092A\u093E\u0926\u0903)",
    "contributor": "Dr. Saibal Acharya & Ved\u0101ntatattvam Editorial Board (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Ved\u0101ntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "The Advaita-Pa\xF1caratnam ('Five Jewels of Non-Duality', also revered as \u0100tma-Pa\xF1cakam) is a luminous five-verse masterpiece composed by Bhagav\u0101n \u0100di \u015Aa\u1E45kar\u0101c\u0101rya, disciple of \u015Ar\u012B Govinda Bhagavatp\u0101da. In five stately verses in the \u015A\u0101lin\u012B metre culminating in the refrain '\u015Aivo'ham' ('I am auspicious non-dual Consciousness'), it distills the entire essence of Advaita Ved\u0101nta: negating identification with body, senses, mind, ego, vital breaths, and domestic attachments; shattering the illusion of individual j\u012Bva-hood through the Guru's word (like recognizing the rope in place of the imagined snake); exposing the waking world as dreamlike superimposition upon Sat-Cit-\u0100nanda; transferring birth, growth, decay, and agency solely to the body and ego; and revealing all external phenomena as mirror-like appearances within the sole non-dual Self. [1 chapter, 5 digitized units.]",
    "subjects": [
      "Advaita Ved\u0101nta (Keval\u0101dvaita \u2014 \u015Aa\u1E45kara Parampar\u0101)",
      "Advaita -- Early works to 1800",
      "Vedanta",
      "Hindu philosophy",
      "Prakara\u1E47a Stotra",
      "advaita",
      "5 Classical Metrical \u015Alokas",
      "Sanskrit",
      "Ved\u0101nta",
      "DDC 181.482",
      "UDC 141.332(540)"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/advaitapancaratnam/1/1",
      "VT-ADV-8855",
      "ark:/82340/vt.adv.advaitapancaratnam"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "advaitanubhuti",
    "oaiIdentifier": "oai:vedantatattvam.com:advaitanubhuti",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Advait\u0101nubh\u016Bti\u1E25",
    "originalScriptTitle": "\u0905\u0926\u094D\u0935\u0948\u0924\u093E\u0928\u0941\u092D\u0942\u0924\u093F\u0903",
    "creator": "\u015Ar\u012Bmad \u0100di \u015Aa\u1E45kar\u0101c\u0101rya (\u0936\u094D\u0930\u0940\u092E\u091A\u094D\u091B\u0919\u094D\u0915\u0930\u092D\u0917\u0935\u0924\u094D\u092A\u0942\u091C\u094D\u092F\u092A\u093E\u0926\u0903)",
    "contributor": "Dr. Saibal Acharya & Ved\u0101ntatattvam Editorial Board (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Ved\u0101ntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "The Advait\u0101nubh\u016Bti\u1E25 ('Direct Experiential Realization of Non-Duality') is an 84-verse Keval\u0101dvaita Prakara\u1E47a attributed in traditional manuscripts to Bhagav\u0101n \u0100di \u015Aa\u1E45kar\u0101c\u0101rya, disciple of \u015Ar\u012B Govinda Bhagavatp\u016Bjyap\u0101da. Beginning with the immediate thesis 'I am the pure, auspicious, immovable Non-Dual Self characterized by Bliss and Truth', it unfolds a sweeping sequence of luminous Vedic analogies\u2014double moon (dvicandra), cosmic and pot-enclosed space (gha\u1E6D\u0101k\u0101\u015Ba), hailstone and bubble on water, serpent's discarded slough (ahinirlvayan\u012B), heated iron, salt-water and jaggery-dough, flowers strung on one thread, sunlight streaming through woven cot-cords, dream vs. waking bodies, rock salt dissolving in water, sun reflected in water and earthen bowls, mirror-face, copper-fashioned deities, rope-snake, red-tinted crystal, swan separating milk from water, and post-and-thief\u2014before culminating in five grand concluding verses dissolving the three Gu\u1E47as, three bodies, three states, Vi\u015Bva-Taijasa-Pr\u0101j\xF1a, and Vir\u0101\u1E6D-Hira\u1E47yagarbha-\u012A\u015Bvara into Self-luminous Saccid\u0101nanda. [3 chapters, 84 digitized units.]",
    "subjects": [
      "Advaita Ved\u0101nta (Keval\u0101dvaita \u2014 \u015Aa\u1E45kara Parampar\u0101)",
      "Advaita -- Early works to 1800",
      "Vedanta",
      "Hindu philosophy",
      "Prakara\u1E47a Grantha",
      "advaita",
      "Sanskrit",
      "Ved\u0101nta",
      "DDC 181.482",
      "UDC 141.332(540)"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/advaitanubhuti/1/1.1",
      "VT-ADV-8912",
      "ark:/82340/vt.adv.advaitanubhuti"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "anatmasrivigarhana",
    "oaiIdentifier": "oai:vedantatattvam.com:anatmasrivigarhana",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "An\u0101tma\u015Br\u012Bvigarha\u1E47am",
    "originalScriptTitle": "\u0905\u0928\u093E\u0924\u094D\u092E\u0936\u094D\u0930\u0940\u0935\u093F\u0917\u0930\u094D\u0939\u0923\u092A\u094D\u0930\u0915\u0930\u0923\u092E\u094D",
    "creator": "\u015Ar\u012Bmad \u0100di \u015Aa\u1E45kar\u0101c\u0101rya (\u0936\u094D\u0930\u0940\u092E\u091A\u094D\u091B\u0919\u094D\u0915\u0930\u092D\u0917\u0935\u0924\u094D\u092A\u0942\u091C\u094D\u092F\u092A\u093E\u0926\u0903)",
    "contributor": "Dr. Saibal Acharya & Ved\u0101ntatattvam Editorial Board (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Ved\u0101ntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "The An\u0101tma\u015Br\u012Bvigarha\u1E47aprakara\u1E47am ('Treatise Censuring the Splendors of the Non-Self') is an incisive 18-verse masterpiece attributed to Bhagav\u0101n \u0100di \u015Aa\u1E45kar\u0101c\u0101rya, disciple of \u015Ar\u012B Govinda Bhagavatp\u016Bjyap\u0101da. Echoing the famous refrain 'tata\u1E25 kim \u2014 yena sv\u0101tm\u0101 naiva s\u0101k\u1E63\u0101tk\u1E5Bto'bh\u016Bt' ('What of it, if one has not directly realized one's own Self?'), sixteen stately \u015A\u0101lin\u012B verses systematically strip away pride in every imaginable worldly, ritual, yogic, alchemical, royal, ethical, and celestial attainment\u2014from royal scholarship, wealth, pilgrimages, sixteen great d\u0101nas, and crores of mantra-japas to extraordinary siddhis like crossing oceans on foot, drinking poison, flying through the sky, transmuting metals, conquering the six inner passions, and even ruling Brahm\u0101loka, Vaiku\u1E47\u1E6Dha, or Kail\u0101sa\u2014concluding in two Anu\u1E63\u1E6Dubh verses that only one in whose heart this thorough dispassion toward non-Self glories constantly shines is a true vessel for direct Self-realization (\u0100tma-s\u0101k\u1E63\u0101tk\u0101ra). [1 chapter, 18 digitized units.]",
    "subjects": [
      "Advaita Ved\u0101nta (Keval\u0101dvaita \u2014 \u015Aa\u1E45kara Parampar\u0101)",
      "Advaita -- Early works to 1800",
      "Vedanta",
      "Hindu philosophy",
      "Prakara\u1E47a Grantha",
      "advaita",
      "18 Classical Metrical \u015Alokas",
      "Sanskrit",
      "Ved\u0101nta",
      "DDC 181.482",
      "UDC 141.332(540)"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/anatmasrivigarhana/1/1.1",
      "VT-ADV-6454",
      "ark:/82340/vt.adv.anatmasrivigarhana"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "aparokshanubhuti",
    "oaiIdentifier": "oai:vedantatattvam.com:aparokshanubhuti",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Aparok\u1E63\u0101nubh\u016Bti\u1E25",
    "originalScriptTitle": "\u0905\u092A\u0930\u094B\u0915\u094D\u0937\u093E\u0928\u0941\u092D\u0942\u0924\u093F\u0903",
    "creator": "\u015Ar\u012Bmad \u0100di \u015Aa\u1E45kar\u0101c\u0101rya (\u0936\u094D\u0930\u0940\u092E\u091A\u094D\u091B\u0919\u094D\u0915\u0930\u092D\u0917\u0935\u0924\u094D\u092A\u093E\u0926\u0903)",
    "contributor": "Dr. Saibal Acharya & Ved\u0101ntatattvam Editorial Board (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Ved\u0101ntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "The Aparok\u1E63\u0101nubh\u016Bti\u1E25 ('Direct Experiential Realization') is one of the supreme classical Prakara\u1E47a manuals composed by Bhagav\u0101n \u0100di \u015Aa\u1E45kar\u0101c\u0101rya. Across 144 lucid Anu\u1E63\u1E6Dubh verses, it maps the complete arc from preliminary ethical-spiritual preparation (S\u0101dhana-catu\u1E63\u1E6Daya) and deep existential Self-inquiry ('Ko'ham?'), through a rigorous logical and scriptural refutation of bodily identification (Deh\u0101tmav\u0101da), dualistic pluralism, and even the residual binding force of Pr\u0101rabdha-karma from the absolute standpoint, culminating in the celebrated Pa\xF1cada\u015B\u0101\u1E45ga-R\u0101jayoga\u2014a transformative fifteen-limbed non-dual contemplation reinterpreting Yama, Niyama, Ty\u0101ga, Mauna, \u0100sana, Pr\u0101\u1E47\u0101y\u0101ma, D\u1E5Bk-sthiti, Dh\u0101ra\u1E47\u0101, Dhy\u0101na, and Sam\u0101dhi purely as abiding in Brahman. [4 chapters, 144 digitized units.]",
    "subjects": [
      "Advaita Ved\u0101nta (Keval\u0101dvaita \u2014 \u015Aa\u1E45kara Parampar\u0101)",
      "Advaita -- Early works to 1800",
      "Vedanta",
      "Hindu philosophy",
      "Prakara\u1E47a Grantha",
      "advaita",
      "Sanskrit",
      "Ved\u0101nta",
      "DDC 181.482",
      "UDC 141.332(540)"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/aparokshanubhuti/1/1",
      "VT-ADV-4894",
      "ark:/82340/vt.adv.aparokshanubhuti"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "atmabodha",
    "oaiIdentifier": "oai:vedantatattvam.com:atmabodha",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "\u0100tmabodha\u1E25",
    "originalScriptTitle": "\u0906\u0924\u094D\u092E\u092C\u094B\u0927\u0903",
    "creator": "\u015Ar\u012Bmad \u0100di \u015Aa\u1E45kar\u0101c\u0101rya (\u0936\u094D\u0930\u0940\u092E\u091A\u094D\u091B\u0919\u094D\u0915\u0930\u092D\u0917\u0935\u0924\u094D\u092A\u093E\u0926\u0903)",
    "contributor": "Dr. Saibal Acharya & Ved\u0101ntatattvam Editorial Board (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Ved\u0101ntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "The \u0100tmabodha\u1E25 ('Awakening to the Self') is one of the most beloved and luminous Prakara\u1E47a texts composed by Bhagav\u0101n \u0100di \u015Aa\u1E45kar\u0101c\u0101rya for earnest seekers purified by tapas and dispassion. In sixty-eight compact, poetic verses rich in unforgettable similes\u2014fire for cooking, clearing-nut powder (kataka-re\u1E47u) settling muddy water, bubbles in water, gold bracelets, rice husked from chaff, crystal near colored cloth, a king watching ministers, moon amid racing clouds, forgotten necklace around one's neck, burning firewood on the Self's fire-stick, dawn before sunrise, R\u0101ma crossing the ocean of delusion, lamp inside a pot, butter in milk, and burnished gold\u2014it systematically unveils Advaitic discrimination, Mah\u0101v\u0101kya realization ('Para\u1E41 brahm\u0101ham eva tat'), contemplative Nididhy\u0101sana, and J\u012Bvanmukti, culminating in the immortal pilgrimage to the inner shrine of the Self (Sv\u0101tma-t\u012Brtha). [2 chapters, 68 digitized units.]",
    "subjects": [
      "Advaita Ved\u0101nta (Keval\u0101dvaita \u2014 \u015Aa\u1E45kara Parampar\u0101)",
      "Advaita -- Early works to 1800",
      "Vedanta",
      "Hindu philosophy",
      "Prakara\u1E47a Grantha",
      "advaita",
      "Sanskrit",
      "Ved\u0101nta",
      "DDC 181.482",
      "UDC 141.332(540)"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/atmabodha/1/1",
      "VT-ADV-9120",
      "ark:/82340/vt.adv.atmabodha"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "upadesasahasri",
    "oaiIdentifier": "oai:vedantatattvam.com:upadesasahasri",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Upade\u015Bas\u0101hasr\u012B (Gadyaprabandha\u1E25)",
    "originalScriptTitle": "\u0909\u092A\u0926\u0947\u0936\u0938\u093E\u0939\u0938\u094D\u0930\u0940",
    "creator": "\u015Ar\u012Bmad \u0100di \u015Aa\u1E45kar\u0101c\u0101rya",
    "contributor": "Sengaku Mayeda (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Hokuseido Press (Tokyo)",
    "date": "1973",
    "created": "8th Century CE",
    "description": "The Upade\u015Bas\u0101hasr\u012B ('A Thousand Teachings') is the only major independent non-commentarial treatise (Prakara\u1E47a Grantha) universally acknowledged by modern and traditional scholarship alike as an authentic work of Bhagav\u0101n \u0100di \u015Aa\u1E45kar\u0101c\u0101rya, disciple of \u015Ar\u012B Govinda Bhagavatp\u016Bjyap\u0101da. This edition presents the complete Gadyaprabandha (Prose Part) in 116 numbered sections across its three classical chapters\u2014\u015Ai\u1E63y\u0101nu\u015B\u0101sanaprakara\u1E47am (\xA7\xA7 1\u201344, on teacher/student qualifications, scriptural definitions of Brahman, cosmogony as clear water and foam, and incompatibility of ritual works with non-dual realization), K\u016B\u1E6Dasth\u0101dvay\u0101tmabodhaprakara\u1E47am / Avagati (\xA7\xA7 45\u2013111, the celebrated Guru\u2013Disciple dialogue analyzing superimposition, deep sleep, self-luminosity, and immutable Awareness), and Parisa\u1E41khy\u0101naprakara\u1E47am (\xA7\xA7 112\u2013116, on contemplative immunity from all five sense modalities)\u2014together with the five verses of Upade\u015Bapa\xF1cakam preserved at the opening of the manuscript. [4 chapters, 121 digitized units.]",
    "subjects": [
      "Advaita Ved\u0101nta (Keval\u0101dvaita \u2014 \u015Aa\u1E45kara Parampar\u0101)",
      "\u015Aa\u1E45kar\u0101c\u0101rya. Upade\u015Bas\u0101hasr\u012B",
      "Advaita -- Early works to 1800",
      "Gadyabandha",
      "Padyabandha",
      "Parisamkhy\u0101na",
      "Tat Tvam Asi",
      "DDC 181.482",
      "UDC 141.332(540)"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain (CC0 1.0)",
    "coverage": "India",
    "identifiers": [
      "https://www.vedantatattvam.com/text/upadesasahasri/1/1",
      "VT-ADV-0008",
      "ark:/82340/vt.adv.upadesasahasri",
      "https://www.wikidata.org/entity/Q7898216"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "tattvopadesa",
    "oaiIdentifier": "oai:vedantatattvam.com:tattvopadesa",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "\u0924\u0924\u094D\u0924\u094D\u0935\u094B\u092A\u0926\u0947\u0936\u0903",
    "originalScriptTitle": "\u0924\u0924\u094D\u0924\u094D\u0935\u094B\u092A\u0926\u0947\u0936\u0903",
    "creator": "\u0100di \u015Aa\u1E45kar\u0101c\u0101rya Bhagavatp\u0101da",
    "contributor": "Dr. Saibal Acharya & Ved\u0101ntatattvam Editorial Board (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Ved\u0101ntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "A luminous 87-verse Advaita Prakara\u1E47a attributed to \u015Ar\u012Bmad \u0100di \u015Aa\u1E45kar\u0101c\u0101rya Bhagavatp\u0101da (disciple of \u015Ar\u012B Govinda Bhagavatp\u0101da). Beginning with a systematic fivefold discrimination of the 'Tvam' term from the body, senses, pr\u0101\u1E47a, mind, and intellect, it expounds the threefold Lak\u1E63a\u1E47\u0101 leading to Bh\u0101galak\u1E63a\u1E47\u0101 in 'Tat Tvam Asi', illustrates spiritual bondage and rescue through the Ch\u0101ndogya parable of the blindfolded man from Gandh\u0101ra, affirms Gau\u1E0Dap\u0101da's Aj\u0101tiv\u0101da, and concludes with the celebrated maxim on Bh\u0101v\u0101dvaita versus Kriy\u0101dvaita and lifelong reverence for the Guru. [3 chapters, 87 digitized units.]",
    "subjects": [
      "\u015A\u0101\u1E45kar\u0101dvaita (Unconditional Non-Dualism)",
      "Advaita -- Early works to 1800",
      "Vedanta",
      "Hindu philosophy",
      "advaita",
      "87 \u015Alokas",
      "Sanskrit",
      "Ved\u0101nta",
      "DDC 181.482",
      "UDC 141.332(540)"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/tattvopadesa/1/1",
      "VT-ADV-9041",
      "ark:/82340/vt.adv.tattvopadesa"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "dasasloki",
    "oaiIdentifier": "oai:vedantatattvam.com:dasasloki",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "\u0926\u0936\u0936\u094D\u0932\u094B\u0915\u0940",
    "originalScriptTitle": "\u0926\u0936\u0936\u094D\u0932\u094B\u0915\u0940",
    "creator": "\u0100di \u015Aa\u1E45kar\u0101c\u0101rya Bhagavatp\u0101da",
    "contributor": "Dr. Saibal Acharya & Ved\u0101ntatattvam Editorial Board (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Ved\u0101ntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "The celebrated ten-verse Advaita masterpiece of Jagadguru \u0100di \u015Aa\u1E45kar\u0101c\u0101rya Bhagavatp\u0101da (also known as Cid\u0101nanda-da\u015Bakam and the root text of Madhus\u016Bdana Sarasvat\u012B's Siddh\u0101ntabindu). Through ten luminous verses in Bhuja\u1E45gapray\u0101ta metre culminating in the refrain 'tad eko 'va\u015Bi\u1E63\u1E6Da\u1E25 \u015Biva\u1E25 kevalo 'ham', it negates elements, senses, caste and \u0101\u015Brama identities, dualistic philosophical schools, spatial divisions, and the three states of consciousness, revealing the ineffable non-dual Witness-Self. [1 chapter, 10 digitized units.]",
    "subjects": [
      "\u015A\u0101\u1E45kar\u0101dvaita (Unconditional Non-Dualism)",
      "Advaita -- Early works to 1800",
      "Vedanta",
      "Hindu philosophy",
      "advaita",
      "10 \u015Alokas",
      "Sanskrit",
      "Ved\u0101nta",
      "DDC 181.482",
      "UDC 141.332(540)"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/dasasloki/1/1",
      "VT-ADV-3362",
      "ark:/82340/vt.adv.dasasloki"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "kaupinapancakam",
    "oaiIdentifier": "oai:vedantatattvam.com:kaupinapancakam",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Kaup\u012Bnapa\xF1cakam",
    "originalScriptTitle": "\u0915\u094C\u092A\u0940\u0928\u092A\u091E\u094D\u091A\u0915\u092E\u094D",
    "creator": "\u015Ar\u012Bmad \u0100di \u015Aa\u1E45kar\u0101c\u0101rya (\u0936\u094D\u0930\u0940\u092E\u091A\u094D\u091B\u0919\u094D\u0915\u0930\u093E\u091A\u093E\u0930\u094D\u092F\u0903)",
    "contributor": "Dr. Saibal Acharya & Ved\u0101ntatattvam Editorial Board (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Ved\u0101ntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "The Kaup\u012Bnapa\xF1cakam ('Five Verses on the Loincloth') is a beloved 5-stanza hymn attributed to Bhagav\u0101n \u0100di \u015Aa\u1E45kar\u0101c\u0101rya extolling the supreme inner freedom of the true paramaha\u1E41sa renunciate. With the recurring refrain 'kaup\u012Bnavanta\u1E25 khalu bh\u0101gyavanta\u1E25' ('blessed indeed are those clad only in a loincloth'), it celebrates delighting in Ved\u0101ntic scriptures, dwelling beneath trees, contentment with alms, complete mastery of the senses, transcending body-consciousness, chanting Om, and contemplating 'I am Brahman'. [1 chapter, 5 digitized units.]",
    "subjects": [
      "Advaita Ved\u0101nta (Keval\u0101dvaita \u2014 \u015Aa\u1E45kara Parampar\u0101)",
      "Advaita -- Early works to 1800",
      "Vedanta",
      "Hindu philosophy",
      "Stotra / Pa\xF1caka",
      "advaita",
      "5 Upaj\u0101ti Verses + Colophon",
      "Sanskrit",
      "Ved\u0101nta",
      "DDC 181.482",
      "UDC 141.332(540)"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/kaupinapancakam/1/1",
      "VT-ADV-3840",
      "ark:/82340/vt.adv.kaupinapancakam"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "jivanmuktanandalahari",
    "oaiIdentifier": "oai:vedantatattvam.com:jivanmuktanandalahari",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "J\u012Bvanmukt\u0101nandalahar\u012B",
    "originalScriptTitle": "\u091C\u0940\u0935\u0928\u094D\u092E\u0941\u0915\u094D\u0924\u093E\u0928\u0928\u094D\u0926\u0932\u0939\u0930\u0940",
    "creator": "\u015Ar\u012Bmad \u0100di \u015Aa\u1E45kar\u0101c\u0101rya (\u0936\u094D\u0930\u0940\u092E\u091A\u094D\u091B\u0919\u094D\u0915\u0930\u092D\u0917\u0935\u0924\u094D\u092A\u0942\u091C\u094D\u092F\u092A\u093E\u0926\u0903)",
    "contributor": "Dr. Saibal Acharya & Ved\u0101ntatattvam Editorial Board (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Ved\u0101ntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "The J\u012Bvanmukt\u0101nandalahar\u012B ('Wave of the Bliss of Living Liberation') is a radiant 17-stanza \u015Aikhari\u1E47\u012B hymn attributed to Bhagav\u0101n \u0100di \u015Aa\u1E45kar\u0101c\u0101rya, disciple of \u015Ar\u012B Govinda Bhagavatp\u016Bjyap\u0101da. Each of its first sixteen verses paints a vivid portrait of the realized sage (J\u012Bvanmukta) moving freely through every stratum of existence\u2014bustling cities and silent forests, royal palaces and hermit huts, laughing with children and weeping with anxious elders, conversing with scholars, poets, and logicians, worshipping with flowers or ash, crossing waking, dream, and sleep, dwelling seamlessly with \u015Aaivas, \u015A\u0101ktas, Vai\u1E63\u1E47avas, Sauras, and G\u0101\u1E47apatyas\u2014ever anchored by the refrain 'munir na vy\u0101moha\u1E41 bhajati guru-d\u012Bk\u1E63\u0101-k\u1E63ata-tam\u0101\u1E25' ('whose darkness has been shattered by the Guru's initiation, never falls into delusion'). [1 chapter, 17 digitized units.]",
    "subjects": [
      "Advaita Ved\u0101nta (Keval\u0101dvaita \u2014 \u015Aa\u1E45kara Parampar\u0101)",
      "Advaita -- Early works to 1800",
      "Vedanta",
      "Hindu philosophy",
      "Stotra / Prakara\u1E47a",
      "advaita",
      "17 \u015Aikhari\u1E47\u012B Verses + Traditional Colophon",
      "Sanskrit",
      "Ved\u0101nta",
      "DDC 181.482",
      "UDC 141.332(540)"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/jivanmuktanandalahari/1/1",
      "VT-ADV-6606",
      "ark:/82340/vt.adv.jivanmuktanandalahari"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "dasaslokistuti",
    "oaiIdentifier": "oai:vedantatattvam.com:dasaslokistuti",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "\u0926\u0936\u0936\u094D\u0932\u094B\u0915\u0940\u0938\u094D\u0924\u0941\u0924\u093F\u0903",
    "originalScriptTitle": "\u0926\u0936\u0936\u094D\u0932\u094B\u0915\u0940\u0938\u094D\u0924\u0941\u0924\u093F\u0903",
    "creator": "\u0100di \u015Aa\u1E45kar\u0101c\u0101rya Bhagavatp\u0101da",
    "contributor": "Dr. Saibal Acharya & Ved\u0101ntatattvam Editorial Board (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Ved\u0101ntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "A majestic ten-verse hymn in \u015A\u0101rd\u016Blavikr\u012B\u1E0Dita metre attributed to \u015Ar\u012Bmaccha\u1E45kar\u0101c\u0101rya Bhagavatp\u0101da, celebrating S\u0101mba-\u015Aiva as the non-dual Parabrahman ('s\u0101mbe parabrahma\u1E47i'). Opening with a complete eight-case grammatical declension sequence (vibhakti-m\u0101l\u0101) on 'S\u0101mba', the stotra weaves Pur\u0101\u1E47ic narratives (Tripuradahana, K\u0101ma-bhasma, Vi\u1E63\u1E47u's lotus-eye offering, Li\u1E45godbhava, K\u0101lak\u016B\u1E6Da rescue) together with A\u1E63\u1E6Dam\u016Brti cosmology and M\u0101\u1E47\u1E0D\u016Bkya Upani\u1E63ad's 'Tur\u012Bya\u1E41 \u015Aivam'. [1 chapter, 10 digitized units.]",
    "subjects": [
      "\u015A\u0101\u1E45kar\u0101dvaita (Unconditional Non-Dualism)",
      "Advaita -- Early works to 1800",
      "Vedanta",
      "Hindu philosophy",
      "advaita",
      "10 \u015Alokas",
      "Sanskrit",
      "Ved\u0101nta",
      "DDC 181.482",
      "UDC 141.332(540)"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/dasaslokistuti/1/1",
      "VT-ADV-5695",
      "ark:/82340/vt.adv.dasaslokistuti"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "dhanyastakam",
    "oaiIdentifier": "oai:vedantatattvam.com:dhanyastakam",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Dhany\u0101\u1E63\u1E6Dakam",
    "originalScriptTitle": "\u0927\u0928\u094D\u092F\u093E\u0937\u094D\u091F\u0915\u092E\u094D",
    "creator": "\u015Ar\u012Bmad \u0100di \u015Aa\u1E45kar\u0101c\u0101rya (\u0936\u094D\u0930\u0940\u092E\u091A\u094D\u091B\u0919\u094D\u0915\u0930\u093E\u091A\u093E\u0930\u094D\u092F\u0903)",
    "contributor": "Dr. Saibal Acharya & Ved\u0101ntatattvam Editorial Board (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Ved\u0101ntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "The Dhany\u0101\u1E63\u1E6Dakam ('Eight Verses on the Blessed Ones') is a luminous lyrical hymn attributed to Bhagav\u0101n \u0100di \u015Aa\u1E45kar\u0101c\u0101rya, set in the stately Vasantatilak\u0101 metre. Punctuated by the triumphant refrain 'dhany\u0101\u1E25' ('blessed indeed are they'), its eight stanzas portray the life, inner mastery, and non-dual wisdom of awakened seekers: defining true knowledge as that which stills the senses, conquering pride, delusion, attachment, and aversion, drinking the nectar of Upani\u1E63adic meaning in solitude, dropping the bondage of 'I' and 'mine', relinquishing the three worldly longings (e\u1E63a\u1E47\u0101-traya), meditating upon Brahman beyond all dualistic attributes, severing sa\u1E41s\u0101ra with the sword of knowledge, and dwelling in serene fellowship contemplating the non-dual Reality. [1 chapter, 8 digitized units.]",
    "subjects": [
      "Advaita Ved\u0101nta (Keval\u0101dvaita \u2014 \u015Aa\u1E45kara Parampar\u0101)",
      "Advaita -- Early works to 1800",
      "Vedanta",
      "Hindu philosophy",
      "Stotra / A\u1E63\u1E6Dakam",
      "advaita",
      "8 Vasantatilak\u0101 Verses",
      "Sanskrit",
      "Ved\u0101nta",
      "DDC 181.482",
      "UDC 141.332(540)"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/dhanyastakam/1/1",
      "VT-ADV-3273",
      "ark:/82340/vt.adv.dhanyastakam"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "nirgunamanasapuja",
    "oaiIdentifier": "oai:vedantatattvam.com:nirgunamanasapuja",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Nirgu\u1E47am\u0101nasap\u016Bj\u0101",
    "originalScriptTitle": "\u0928\u093F\u0930\u094D\u0917\u0941\u0923\u092E\u093E\u0928\u0938\u092A\u0942\u091C\u093E",
    "creator": "\u015Ar\u012Bmad \u0100di \u015Aa\u1E45kar\u0101c\u0101rya (\u0936\u094D\u0930\u0940\u092E\u091A\u094D\u091B\u0919\u094D\u0915\u0930\u093E\u091A\u093E\u0930\u094D\u092F\u0903)",
    "contributor": "Dr. Saibal Acharya & Ved\u0101ntatattvam Editorial Board (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Ved\u0101ntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "The Nirgu\u1E47am\u0101nasap\u016Bj\u0101 ('Mental Worship of the Attributeless Absolute'), attributed in its traditional colophon to Bhagav\u0101n \u015Ar\u012B \u015Aa\u1E45kar\u0101c\u0101rya (disciple of \u015Ar\u012B Govinda Bhagavatp\u0101da), is a radiant Guru\u2013\u015Ai\u1E63ya dialogue reconciling liturgical devotion with strict Advaita Non-Dualism. In the first eight stanzas (\u015Ai\u1E63ya Uv\u0101ca), the disciple raises a razor-sharp question: when Reality is indivisible, all-full, spotless, formless, and non-dual, how can one offer invocation, seat, bath, clothing, flowers, lamp, food, circumambulation, or dismissal? In verses 9\u201333 (Gurur Uv\u0101ca), the Guru transforms every single one of the classical ritual upac\u0101ras into a direct act of Advaitic realization\u2014culminating in '\u012A\u015Bvaro gurur \u0101tmeti' (the trifoliate Bilva offering), 'Brahm\u0101\u1E47\u1E0D\u0101khya\u1E41 mahodanam' (offering the cosmos itself), and the effortless repose of Sam\u0101dhi in non-dual Brahman. [2 chapters, 33 digitized units.]",
    "subjects": [
      "Advaita Ved\u0101nta (Keval\u0101dvaita \u2014 \u015Aa\u1E45kara Parampar\u0101)",
      "Advaita -- Early works to 1800",
      "Vedanta",
      "Hindu philosophy",
      "Stotra / M\u0101nasap\u016Bj\u0101",
      "advaita",
      "33 Verses",
      "Sanskrit",
      "Ved\u0101nta",
      "DDC 181.482",
      "UDC 141.332(540)"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/nirgunamanasapuja/1/1",
      "VT-ADV-2914",
      "ark:/82340/vt.adv.nirgunamanasapuja"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "nirvanamanjari",
    "oaiIdentifier": "oai:vedantatattvam.com:nirvanamanjari",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Nirv\u0101\u1E47ama\xF1jar\u012B",
    "originalScriptTitle": "\u0928\u093F\u0930\u094D\u0935\u093E\u0923\u092E\u091E\u094D\u091C\u0930\u0940",
    "creator": "\u015Ar\u012Bmad \u0100di \u015Aa\u1E45kar\u0101c\u0101rya (\u0936\u094D\u0930\u0940\u092E\u091A\u094D\u091B\u0919\u094D\u0915\u0930\u092D\u0917\u0935\u0924\u094D\u092A\u093E\u0926\u0903)",
    "contributor": "Dr. Saibal Acharya & Ved\u0101ntatattvam Editorial Board (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Ved\u0101ntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "The Nirv\u0101\u1E47ama\xF1jar\u012B ('Bouquet of Liberation'), attributed in its traditional colophon to \u015Ar\u012B \u015Aa\u1E45kara Bhagavatp\u0101da (disciple of \u015Ar\u012B Govinda Bhagavatp\u0101da), is a concise twelve-stanza contemplative hymn in sweeping Bhuja\u1E45gapray\u0101ta cadence. In verses 1\u20135 and 7, the seeker negates all superimpositions of species, gender, age, var\u1E47a, \u0101\u015Brama, sensory/mental agency, and worldly vs. ascetic compulsion to affirm '\u015Aivo'ham'\u2014I am auspicious, self-luminous \u015Aiva. In verses 6 and 8\u201312, the contemplation expands into cosmic non-duality ('Tad ev\u0101ham asmi'), recognizing the Self as the unmodified substratum beyond M\u0101y\u0101, the light energizing the fourfold anta\u1E25kara\u1E47a, the source of sun, moon, and lightning before whom even Time and Death tremble, and the space-like Supreme Light shining within as \u015Aa\u1E45kara. [1 chapter, 12 digitized units.]",
    "subjects": [
      "Advaita Ved\u0101nta (Keval\u0101dvaita \u2014 \u015Aa\u1E45kara Parampar\u0101)",
      "Advaita -- Early works to 1800",
      "Vedanta",
      "Hindu philosophy",
      "Stotra / Ma\xF1jar\u012B",
      "advaita",
      "12 Verses",
      "Sanskrit",
      "Ved\u0101nta",
      "DDC 181.482",
      "UDC 141.332(540)"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/nirvanamanjari/1/1",
      "VT-ADV-6282",
      "ark:/82340/vt.adv.nirvanamanjari"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "nirvanasatkam",
    "oaiIdentifier": "oai:vedantatattvam.com:nirvanasatkam",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Nirv\u0101\u1E47a\u1E63a\u1E6Dkam",
    "originalScriptTitle": "\u0928\u093F\u0930\u094D\u0935\u093E\u0923\u0937\u091F\u094D\u0915\u092E\u094D (\u0906\u0924\u094D\u092E\u0937\u091F\u094D\u0915\u092E\u094D)",
    "creator": "\u015Ar\u012Bmad \u0100di \u015Aa\u1E45kar\u0101c\u0101rya",
    "contributor": "\u015Ar\u012B V\u0101\u1E47\u012B Vil\u0101s Press Editorial Board (Works of \u015Ar\u012B \u015Aa\u1E45kar\u0101c\u0101rya, Vol. 17) (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; V\u0101\u1E47\u012B Vil\u0101s Press (Srirangam)",
    "date": "1910",
    "created": "8th Century CE",
    "description": "The Nirv\u0101\u1E47a\u1E63a\u1E6Dkam (also revered as \u0100tma\u1E63a\u1E6Dkam, 'Six Stanzas on Liberation') is one of the most iconic contemplative hymns of \u015Ar\u012Bmad \u0100di \u015Aa\u1E45kar\u0101c\u0101rya. Employing systematic Upani\u1E63adic negation (neti neti), each stanza strips away identification with the inner instrument (anta\u1E25kara\u1E47a), senses, five elements, vital breaths, bodily constituents, five sheaths, passions, four puru\u1E63\u0101rthas, religious merits, ritual forms, kinship ties, and dualistic notions of bondage and freedom\u2014culminating in the luminous refrain: 'cid\u0101nandar\u016Bpa\u1E25 \u015Bivo'ham \u015Bivo'ham' ('I am of the nature of Consciousness and Bliss; I am \u015Aiva, the auspicious Self'). [1 chapter, 6 digitized units.]",
    "subjects": [
      "Advaita Ved\u0101nta (Keval\u0101dvaita \u2014 \u015Aa\u1E45kara Parampar\u0101)",
      "\u015Aa\u1E45kar\u0101c\u0101rya. \u0100tma\u1E63a\u1E6Dka",
      "Advaita",
      "Hindu hymns, Sanskrit",
      "\u0100tma\u1E63a\u1E6Dkam",
      "Cid\u0101nandar\u016Bpa\u1E25 \u015Aivo'ham",
      "Neti Neti",
      "Bhuja\u1E45gapray\u0101ta",
      "DDC 181.482",
      "UDC 233-534"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain (CC0 1.0)",
    "coverage": "K\u0101la\u1E0D\u012B (Kerala) / Pan-Indian",
    "identifiers": [
      "https://www.vedantatattvam.com/text/nirvanasatkam/1/1",
      "VT-ADV-0011",
      "ark:/82340/vt.adv.nirvanasatkam",
      "https://www.wikidata.org/entity/Q12994030"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "naiskarmyasiddhi",
    "oaiIdentifier": "oai:vedantatattvam.com:naiskarmyasiddhi",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Nai\u1E63karmyasiddhi\u1E25",
    "originalScriptTitle": "\u0928\u0948\u0937\u094D\u0915\u0930\u094D\u092E\u094D\u092F\u0938\u093F\u0926\u094D\u0927\u093F\u0903",
    "creator": "\u015Ar\u012B Sure\u015Bvar\u0101c\u0101rya",
    "contributor": "M. Hiriyanna (with J\xF1\u0101nottama's Candrik\u0101) (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Bhandarkar Oriental Research Institute (Bombay Sanskrit & Prakrit Series 38) (Poona (Pune))",
    "date": "1925 (rev. 1980)",
    "created": "8th \u2013 9th Century CE",
    "description": "The Nai\u1E63karmyasiddhi\u1E25 ('Realization of Actionless Freedom') is the celebrated independent masterpiece of \u015Ar\u012B Sure\u015Bvar\u0101c\u0101rya, the direct disciple of \u015Ar\u012Bmad \u0100di \u015Aa\u1E45kar\u0101c\u0101rya and author of the monumental B\u1E5Bhad\u0101ra\u1E47yaka and Taittir\u012Bya V\u0101rttikas. Composed in four chapters combining crisp k\u0101rik\u0101s with Sure\u015Bvara's own prose sambandhokti links, it systematically refutes ritualism and J\xF1\u0101na-karma-samuccaya, performs rigorous anvaya-vyatireka discrimination of the Self from the ego and body-mind complex, expounds the triple semantic mechanism of Mah\u0101v\u0101kyas ('Tat Tvam Asi'), and culminates in a concise summary affirming citations from Gau\u1E0Dap\u0101da and \u015Aa\u1E45kara. [4 chapters, 422 digitized units.]",
    "subjects": [
      "Advaita Ved\u0101nta (Keval\u0101dvaita \u2014 \u015Aa\u1E45kara Parampar\u0101)",
      "Sure\u015Bvar\u0101c\u0101rya. Nai\u1E63karmyasiddhi",
      "Advaita -- Early works to 1800",
      "Karma",
      "V\u0101rttikak\u0101ra",
      "Sambandhokti",
      "J\xF1\u0101na-karma-samuccaya",
      "Anvaya-vyatireka",
      "Siddhi Grantha",
      "DDC 181.482",
      "UDC 141.332(540)"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Sanskrit Text (CC0 1.0)",
    "coverage": "India (\u015A\u1E5B\u1E45ger\u012B Parampar\u0101)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/naiskarmyasiddhi/1/1.1",
      "VT-ADV-0012",
      "ark:/82340/vt.adv.naiskarmyasiddhi",
      "https://www.wikidata.org/entity/Q6959786"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "vedantasara",
    "oaiIdentifier": "oai:vedantatattvam.com:vedantasara",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Ved\u0101ntas\u0101ra",
    "originalScriptTitle": "\u0935\u0947\u0926\u093E\u0928\u094D\u0924\u0938\u093E\u0930\u0903",
    "creator": "Sad\u0101nanda Yog\u012Bndra",
    "contributor": "M. Hiriyanna (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Oriental Book Agency (Poona (Pune))",
    "date": "1929",
    "created": "c. 1500 CE",
    "description": "The Ved\u0101ntas\u0101ra ('The Essence of Ved\u0101nta') composed by \u015Ar\u012B Sad\u0101nanda Yog\u012Bndra Sarasvat\u012B is the universally celebrated introductory treatise (Prakara\u1E47a Grantha) of the Keval\u0101dvaita school of \u0100di \u015Aa\u1E45kar\u0101c\u0101rya. Celebrated for its crystal-clear pedagogical architecture, it systematically expounds the entire arc of non-dual philosophy: starting from the fourfold qualification (Anubandha-Catu\u1E63\u1E6Daya and S\u0101dhana-Catu\u1E63\u1E6Daya), the dialectical method of deliberate superimposition and sublation (Adhy\u0101rop\u0101pav\u0101da-Ny\u0101ya), the twofold power of ignorance (\u0100vara\u1E47a and Vik\u1E63epa \u015Aakti), the cosmic evolution of subtle and gross bodies through Pa\xF1c\u012Bkara\u1E47a, the refutation of the materialist and nihilist views from body to void (Deh\u0101tma-v\u0101da to \u015A\u016Bnyav\u0101da), the rigorous semantic hermeneutics of 'Tat Tvam Asi' through Jahadajahallak\u1E63a\u1E47\u0101 (Bh\u0101galak\u1E63a\u1E47\u0101), the awakening of the indivisible mental modification (Akha\u1E47\u1E0D\u0101k\u0101ra-cittav\u1E5Btti), the distinction between V\u1E5Btti-vy\u0101pti and Phala-vy\u0101pti, the practical path of contemplation (\u015Arava\u1E47a, Manana, Nididhy\u0101sana, and Nirvikalpaka Sam\u0101dhi overcoming its four obstacles), culminating in the living glory of J\u012Bvanmukti and supreme Videhamukti. [7 chapters, 38 digitized units.]",
    "subjects": [
      "Advaita Ved\u0101nta (Keval\u0101dvaita \u2014 \u015Aa\u1E45kara Parampar\u0101)",
      "Sad\u0101nanda Yog\u012Bndra. Ved\u0101ntas\u0101ra",
      "Advaita",
      "Anubandha-catu\u1E63\u1E6Daya",
      "Adhy\u0101ropa-apav\u0101da",
      "Pa\xF1c\u012Bkara\u1E47a",
      "Sam\u0101dhi",
      "J\u012Bvanmukti",
      "DDC 181.482",
      "UDC 141.332(540)"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain (CC0 1.0)",
    "coverage": "India (V\u0101r\u0101\u1E47as\u012B)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/vedantasara/1/1",
      "VT-ADV-0015",
      "ark:/82340/vt.adv.vedantasara",
      "https://www.wikidata.org/entity/Q7917908"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "jivanmuktiviveka",
    "oaiIdentifier": "oai:vedantatattvam.com:jivanmuktiviveka",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "J\u012Bvanmuktiviveka",
    "originalScriptTitle": "\u091C\u0940\u0935\u0928\u094D\u092E\u0941\u0915\u094D\u0924\u093F\u0935\u093F\u0935\u0947\u0915\u0903",
    "creator": "\u015Ar\u012B Vidy\u0101ra\u1E47ya Sv\u0101m\u012B",
    "contributor": "Pandit S. Subrahmanya Sastri & T. R. Srinivasa Ayyangar (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Adyar Library and Research Centre (Madras (Chennai))",
    "date": "1978",
    "created": "14th Century CE (c. 1380 CE)",
    "description": "Composed by \u015Ar\u012B Vidy\u0101ra\u1E47ya Sv\u0101m\u012B (the celebrated 12th Jagadguru of \u015Ar\u012B \u015A\u1E5B\u1E45ger\u012B \u015A\u0101rad\u0101 P\u012B\u1E6Dham and patron saint of the Vijayanagara Empire), the J\u012Bvanmuktiviveka ('Discernment of Liberation in Life') is the crowning masterpiece on the practical attainment of steady illumination (J\u012Bvanmukti). Drawing seamlessly from the Upani\u1E63ads, the Bhagavad G\u012Bt\u0101, Pata\xF1jali's Yoga S\u016Btras, and the Yogav\u0101si\u1E63\u1E6Dha, Vidy\u0101ra\u1E47ya establishes that theoretical Self-knowledge (Tattvaj\xF1\u0101na) secures disembodied liberation (Videhamukti), but living liberation (J\u012Bvanmukti)\u2014freedom from mental agitation, grief, and suffering while still embodied\u2014requires the simultaneous, lifelong cultivation of the triad: Tattvaj\xF1\u0101na (Wisdom), V\u0101san\u0101k\u1E63aya (Dissolution of subconscious latencies), and Manon\u0101\u015Ba (Dissolution of the functional ego-mind). The work systematically articulates the nature of Vidvat-sanny\u0101sa, the eradication of impure v\u0101san\u0101s, the conquering of the four meditative obstacles, and the seven ascending stages of wisdom (Sapta J\xF1\u0101na-bh\u016Bmik\u0101s), culminating in spontaneous, unconditioned bliss. [5 chapters, 24 digitized units.]",
    "subjects": [
      "Advaita Ved\u0101nta (\u015Aa\u1E45kara Parampar\u0101 \u2014 Vivara\u1E47a & Yoga Synthesis)",
      "M\u0101dhava, -1386. J\u012Bvanmuktiviveka",
      "J\u012Bvanmukti",
      "Advaita",
      "Sanny\u0101sa",
      "V\u0101san\u0101k\u1E63aya",
      "Manon\u0101\u015Ba",
      "Tattvaj\xF1\u0101na",
      "Vidvat-sanny\u0101sa",
      "DDC 181.482",
      "UDC 141.332(540)"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain (CC0 1.0)",
    "coverage": "\u015A\u1E5B\u1E45ger\u012B / Vijayanagara (Kar\u1E47\u0101\u1E6Daka)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/jivanmuktiviveka/1/1",
      "VT-ADV-0013",
      "ark:/82340/vt.adv.jivanmuktiviveka",
      "https://www.wikidata.org/entity/Q17062472"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "pancadasi",
    "oaiIdentifier": "oai:vedantatattvam.com:pancadasi",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Pa\xF1cada\u015B\u012B",
    "originalScriptTitle": "\u092A\u091E\u094D\u091A\u0926\u0936\u0940",
    "creator": "\u015Ar\u012B Vidy\u0101ra\u1E47ya Sv\u0101m\u012B (with \u015Ar\u012B Bh\u0101rat\u012B T\u012Brtha)",
    "contributor": "Narayana Ram Acharya (with R\u0101mak\u1E5B\u1E63\u1E47a's T\u0101tparyabodhin\u012B commentary) (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Nir\u1E47aya S\u0101gara Press (Bombay (Mumbai))",
    "date": "1949",
    "created": "14th Century CE (c. 1350\u20131380 CE)",
    "description": "The Pa\xF1cada\u015B\u012B ('Fifteen Chapters') of \u015Ar\u012B Vidy\u0101ra\u1E47ya Sv\u0101m\u012B (14th-century Jagadguru of \u015Ar\u012B \u015A\u1E5B\u1E45ger\u012B \u015A\u0101rad\u0101 P\u012B\u1E6Dham, traditionally authored in collaboration with his guru \u015Ar\u012B Bh\u0101rat\u012B T\u012Brtha) is the premier encyclopedic prakara\u1E47a treatise of Advaita Ved\u0101nta. Organized into three symmetrical pentads corresponding to Sat, Cit, and \u0100nanda\u2014Vivekapa\xF1caka (Ch. 1\u20135, discrimination of Sat), D\u012Bpapa\xF1caka (Ch. 6\u201310, lamps of Cit), and \u0100nandapa\xF1caka (Ch. 11\u201315, exposition of Brahm\u0101nanda)\u2014it illuminates the full breadth of non-dual metaphysics, epistemology, meditation, and living liberation (J\u012Bvanmukti) through memorable analogies such as the painted canvas (Citrad\u012Bpa), theater lamp (N\u0101\u1E6Dakad\u012Bpa), jewel-luster error (sa\u1E41v\u0101di-bhrama), and sunlight on a wall (K\u016B\u1E6Dasthad\u012Bpa). [15 chapters, 1556 digitized units.]",
    "subjects": [
      "Advaita Ved\u0101nta (Keval\u0101dvaita \u2014 \u015Aa\u1E45kara Parampar\u0101)",
      "M\u0101dhava, -1386. Pa\xF1cada\u015B\u012B",
      "Advaita -- Early works to 1800",
      "Vedanta -- Early works to 1800",
      "Vivekapa\xF1caka",
      "D\u012Bpapa\xF1caka",
      "\u0100nandapa\xF1caka",
      "Citrad\u012Bpa",
      "K\u016B\u1E6Dastha",
      "Cid\u0101bh\u0101sa",
      "J\u012Bvanmukti",
      "\u015A\u1E5B\u1E45ger\u012B",
      "DDC 181.482",
      "UDC 141.332(540)"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive (Cleaned from Sanskrit Wikisource critical text)",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Sanskrit Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "\u015A\u1E5B\u1E45ger\u012B / Vijayanagara (Kar\u1E47\u0101\u1E6Daka, South India)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/pancadasi/1/1.1",
      "VT-ADV-0014",
      "ark:/82340/vt.adv.pancadasi",
      "https://www.wikidata.org/entity/Q2724727"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "drgdrsyaviveka",
    "oaiIdentifier": "oai:vedantatattvam.com:drgdrsyaviveka",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "D\u1E5Bgd\u1E5B\u015Byaviveka",
    "originalScriptTitle": "\u0926\u0943\u0917\u094D\u0926\u0943\u0936\u094D\u092F\u0935\u093F\u0935\u0947\u0915\u0903",
    "creator": "\u015Ar\u012B Bh\u0101rat\u012B T\u012Brtha / \u015Ar\u012B Vidy\u0101ra\u1E47ya Sv\u0101m\u012B",
    "contributor": "Swami Nikhilananda (with text & notes) (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Sri Ramakrishna Ashrama (Mysore)",
    "date": "1931",
    "created": "14th Century CE",
    "description": "The D\u1E5Bgd\u1E5B\u015Byaviveka ('Discrimination Between the Seer and the Seen', also celebrated as V\u0101kyasudh\u0101), traditionally ascribed in its colophon to the illustrious \u015A\u1E5B\u1E45ger\u012B Pontiff \u015Ar\u012B Bh\u0101rat\u012B T\u012Brtha Sv\u0101m\u012B (14th century CE, preceptor-brother of \u015Ar\u012B Vidy\u0101ra\u1E47ya), is one of the most lucid and surgically precise manuals of Keval\u0101dvaita Ved\u0101nta. Opening with the immortal chain\u2014external forms are seen by the eye, the eye by the mind, mental states by the pure Witness who is never seen\u2014these forty-six concise Anu\u1E63\u1E6Dubh verses unravel the heated iron-ball fusion of ego and reflected Consciousness, the two powers of M\u0101y\u0101 (vik\u1E63epa and \u0101vara\u1E47a), the five aspects of every experience (Asti\u2013Bh\u0101ti\u2013Priya\u2013R\u016Bpa\u2013N\u0101ma), a complete sixfold system of internal and external Sam\u0101dhi culminating in Sahaja Sam\u0101dhi, and the exact ontological harmony of P\u0101ram\u0101rthika, Vy\u0101vah\u0101rika, and Pr\u0101tibh\u0101sika orders illustrated by the ocean, wave, and foam. [2 chapters, 46 digitized units.]",
    "subjects": [
      "Advaita Ved\u0101nta (Keval\u0101dvaita \u2014 \u015A\u1E5B\u1E45ger\u012B \u015A\u0101rad\u0101 P\u012B\u1E6Dha Parampar\u0101)",
      "D\u1E5Bgd\u1E5B\u015Byaviveka",
      "Advaita",
      "Consciousness",
      "V\u0101kyasudh\u0101",
      "Seer and Seen",
      "S\u0101k\u1E63\u012B",
      "Savikalpa and Nirvikalpa Sam\u0101dhi",
      "DDC 181.482",
      "UDC 141.332(540)"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain (CC0 1.0)",
    "coverage": "\u015A\u1E5B\u1E45ger\u012B (Kar\u1E47\u0101\u1E6Daka)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/drgdrsyaviveka/1/1",
      "VT-ADV-0016",
      "ark:/82340/vt.adv.drgdrsyaviveka",
      "https://www.wikidata.org/entity/Q5307094"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "vedantaparibhasa",
    "oaiIdentifier": "oai:vedantatattvam.com:vedantaparibhasa",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Ved\u0101ntaparibh\u0101\u1E63\u0101",
    "originalScriptTitle": "\u0935\u0947\u0926\u093E\u0928\u094D\u0924\u092A\u0930\u093F\u092D\u093E\u0937\u093E",
    "creator": "Dharmar\u0101j\u0101dhvar\u012Bndra",
    "contributor": "S. S. Suryanarayana Sastri (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Adyar Library and Research Centre (Madras (Chennai))",
    "date": "1942",
    "created": "17th Century CE",
    "description": "Authored by the profound 17th-century polymath \u015Ar\u012B Dharmar\u0101ja Adhvar\u012Bndra of Vel\u0101\u1E45gu\u1E0Di, the Ved\u0101ntaparibh\u0101\u1E63\u0101 ('Definitions of Ved\u0101nta') is universally recognized as the foundational manual on Advaita epistemology (Pram\u0101\u1E47a-vic\u0101ra) and dialectics. Using the rigorous logical precision of the Navya-Ny\u0101ya school while upholding the Vivara\u1E47a tradition of Padmap\u0101d\u0101c\u0101rya and Prak\u0101\u015B\u0101tman, Adhvar\u012Bndra systematically examines the six valid means of knowledge (Pram\u0101\u1E47as): Perception (Pratyak\u1E63a), Inference (Anum\u0101na), Comparison (Upam\u0101na), Verbal Testimony (\u0100gama), Postulation (Arth\u0101patti), and Non-Apprehension (Anupalabdhi). The work formulates the threefold division of Consciousness (Pram\u0101t\u1E5B, Pram\u0101\u1E47a, and Vi\u1E63aya Caitanya), explains the mental modification (V\u1E5Btti) mechanism, validates the non-relational direct cognition (Akha\u1E47\u1E0D\u0101rtha) of 'Tat Tvam Asi', proves the cosmic falsity (Mithy\u0101tva) of non-Brahman entities across three levels of reality, defends the intrinsic validity of truth (Svata\u1E25-pr\u0101m\u0101\u1E47ya), outlines the Svar\u016Bpa and Ta\u1E6Dastha definitions of Brahman, and establishes Mok\u1E63a as the experiential realization of eternally attained bliss (Pr\u0101pta-pr\u0101pti). [8 chapters, 17 digitized units.]",
    "subjects": [
      "Advaita Ved\u0101nta (Vivara\u1E47a Prasth\u0101na & Navya-Ny\u0101ya Epistemic Synthesis)",
      "Dharmar\u0101j\u0101dhvar\u012Bndra. Ved\u0101ntaparibh\u0101\u1E63\u0101",
      "Advaita",
      "Knowledge, Theory of (Hinduism)",
      "Six Pram\u0101\u1E47as",
      "Pratyak\u1E63a",
      "Anum\u0101na",
      "Upam\u0101na",
      "\u0100gama",
      "Arth\u0101patti",
      "Anupalabdhi",
      "DDC 181.482",
      "UDC 165(540)"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain (CC0 1.0)",
    "coverage": "Ka\u1E47\u1E0Daram\u0101\u1E47ikkam (Tanjore, Tamil Nadu)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/vedantaparibhasa/1/1-6",
      "VT-ADV-0017",
      "ark:/82340/vt.adv.vedantaparibhasa",
      "https://www.wikidata.org/entity/Q7917906"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "advaitasiddhi",
    "oaiIdentifier": "oai:vedantatattvam.com:advaitasiddhi",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Advaitasiddhi\u1E25",
    "originalScriptTitle": "\u0905\u0926\u094D\u0935\u0948\u0924\u0938\u093F\u0926\u094D\u0927\u093F\u0903",
    "creator": "Madhus\u016Bdana Sarasvat\u012B",
    "contributor": "Mahamahopadhyaya Anantakrishna Sastri (with Laghucandrik\u0101) (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Nir\u1E47aya S\u0101gara Press (Bombay)",
    "date": "1917",
    "created": "Late 16th Century CE",
    "description": "Composed by the 16th-century Bengali-V\u0101r\u0101\u1E47as\u012B polymath and mystic \u015Ar\u012B Madhus\u016Bdana Sarasvat\u012B ('Advaita-Si\u1E41ha', Lion of Non-Duality), the Advaitasiddhi is universally hailed as the supreme dialectical pinnacle of Advaita Ved\u0101nta. Written directly in response to \u015Ar\u012B Vy\u0101sat\u012Brtha's formidable Dvaita critique Ny\u0101y\u0101m\u1E5Bta, this edition presents Paricchedas 1, 2, and 4 using Navya-Ny\u0101ya precision, P\u016Brva M\u012Bm\u0101\u1E41s\u0101 hermeneutics, and Upani\u1E63adic realization. Pariccheda 1 (Sapar\u012Bkara-prapa\xF1ca-mithy\u0101tva-nir\u016Bpa\u1E47am, \xA7\xA7 1\u201333 & II.1\u201344) establishes cosmic falsity, Pratikarma-vyavasth\u0101, D\u1E5B\u1E63\u1E6Dis\u1E5B\u1E63\u1E6Di-v\u0101da, positive Anirvacan\u012Bya-Avidy\u0101, and threefold Satt\u0101. Pariccheda 2 (\u0100tmanir\u016Bpa\u1E47am, \xA7\xA7 P2.1\u201333) establishes Akha\u1E47\u1E0D\u0101rthatva ('Tat tvam asi'), Nirgu\u1E47atva, Vivarta causality, Svaprak\u0101\u015Batva, the refutation of Bheda-pa\xF1caka and J\u012Bv\u0101\u1E47utva. Pariccheda 4 (Muktinir\u016Bpa\u1E47am, \xA7\xA7 P4.1\u20135 + Upasa\u1E41h\u0101ra) establishes Avidy\u0101-niv\u1E5Btti, Brahm\u0101k\u0101ra-v\u1E5Btti via the S\u016Bryak\u0101nta maxim, Nirvi\u015Be\u1E63a-\u0100nanda as Puru\u1E63\u0101rtha, J\u012Bvanmukti, and the refutation of Mok\u1E63a-t\u0101ratamya. [22 chapters, 186 digitized units.]",
    "subjects": [
      "Advaita Ved\u0101nta (Navya-Ny\u0101ya Dialectical Siddh\u0101nta)",
      "Madhus\u016Bdana Sarasvat\u012B. Advaitasiddhi",
      "Advaita",
      "Navya-Ny\u0101ya",
      "Mithy\u0101tva",
      "Ny\u0101y\u0101m\u1E5Bta refutation",
      "Navya-Ny\u0101ya dialectics",
      "Siddhi Grantha",
      "DDC 181.482",
      "UDC 141.332(540)"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain (CC0 1.0)",
    "coverage": "Ko\u1E6D\u0101lip\u0101\u1E0D\u0101 (Bengal) / V\u0101r\u0101\u1E47as\u012B",
    "identifiers": [
      "https://www.vedantatattvam.com/text/advaitasiddhi/1.1/1",
      "VT-ADV-0018",
      "ark:/82340/vt.adv.advaitasiddhi",
      "https://www.wikidata.org/entity/Q4686058"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "taptacakrankanavidhvamsanam",
    "oaiIdentifier": "oai:vedantatattvam.com:taptacakrankanavidhvamsanam",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "\u0924\u092A\u094D\u0924\u091A\u0915\u094D\u0930\u093E\u0902\u0915\u0928\u0935\u093F\u0927\u094D\u0935\u0902\u0938\u0928\u092E\u094D",
    "originalScriptTitle": "\u0924\u092A\u094D\u0924\u091A\u0915\u094D\u0930\u093E\u0902\u0915\u0928\u0935\u093F\u0927\u094D\u0935\u0902\u0938\u0928\u092E\u094D",
    "creator": "\u015Ar\u012B Garu\u1E0D\u0101cala Yajv\u0101 (Veluve\u1E47\u1E6Di Lineage, Ve\u1E45ka\u1E6Dagiri Sa\u1E41sth\u0101na)",
    "contributor": "Dr. Saibal Acharya & Ved\u0101ntatattvam Editorial Board (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Ved\u0101ntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "Classical Post-\u015Aa\u1E45kara Tradition",
    "description": "A rigorous \u015A\u0101\u1E45kar\u0101dvaita Sm\u0101rta-M\u012Bm\u0101\u1E41s\u0101 polemical treatise composed by \u015Ar\u012B Veluve\u1E47\u1E6Di Garu\u1E0D\u0101cala Yajv\u0101 of the Ve\u1E45ka\u1E6Dagiri Sa\u1E41sth\u0101na, opening with salutations to \u015Ar\u012B J\xF1\u0101napras\u016Bn\u0101mb\u0101-K\u0101lahast\u012B\u015Bvara and Jagadguru \u0100di \u015Aa\u1E45kar\u0101c\u0101rya. Systematically dismantling the claim that heated discus-branding (taptacakr\u0101\u1E45kana) has Vedic sanction, it examines the \u015Arauta and Sm\u0101rta viniyoga of 'Pavitra\u1E41 te', 'Cara\u1E47a\u1E41 pavitram', 'Lokasya dv\u0101ram', and 'Cam\u016B\u1E63ac chyena\u1E25', applies P\u0101\u1E47inian grammar and the Cara\u1E47a-, Kapi\xF1jala-, Utpattyasambhava-, and Apa\u015B\u016Bdra-adhikara\u1E47as, and marshals Hem\u0101dri, Vaidyan\u0101th\u012Bya, Sm\u1E5Bticandrik\u0101, and M\u0101dhav\u0101c\u0101rya's Par\u0101\u015Bara-Anukrama\u1E47ik\u0101. [3 chapters, 10 digitized units.]",
    "subjects": [
      "\u015A\u0101\u1E45kar\u0101dvaita / Sm\u0101rta-M\u012Bm\u0101\u1E41s\u0101",
      "Advaita -- Early works to 1800",
      "Vedanta",
      "Hindu philosophy",
      "advaita",
      "10 Analytical Prakara\u1E47as",
      "Sanskrit",
      "Ved\u0101nta",
      "DDC 181.482",
      "UDC 141.332(540)"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/taptacakrankanavidhvamsanam/1/1",
      "VT-ADV-3047",
      "ark:/82340/vt.adv.taptacakrankanavidhvamsanam"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "vivekacudamani",
    "oaiIdentifier": "oai:vedantatattvam.com:vivekacudamani",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "advaita"
    ],
    "title": "Vivekac\u016B\u1E0D\u0101ma\u1E47i",
    "originalScriptTitle": "\u0935\u093F\u0935\u0947\u0915\u091A\u0942\u0921\u093E\u092E\u0923\u093F",
    "creator": "\u0100di \u015Aa\u1E45kar\u0101c\u0101rya (Attributed)",
    "contributor": "Dr. Saibal Acharya & Ved\u0101ntatattvam Editorial Board (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Ved\u0101ntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "8th Century CE",
    "description": "The 'Crest-Jewel of Discrimination' is the quintessential introductory treatise on Advaita Ved\u0101nta. It elucidates the direct path of discriminating the eternal Witness Self (S\u0101k\u1E63\u012B-\u0100tman) from the non-self (An\u0101tman) through the systematic removal of the five sheaths (Pa\xF1cako\u015Ba). [1 chapter, 3 digitized units.]",
    "subjects": [
      "Advaita (Unconditional Non-Dualism)",
      "Advaita -- Early works to 1800",
      "Vedanta",
      "Hindu philosophy",
      "Keval\u0101dvaita",
      "advaita",
      "Sanskrit",
      "Ved\u0101nta",
      "DDC 181.482",
      "UDC 141.332(540)"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/vivekacudamani/1/1",
      "VT-ADV-8989",
      "ark:/82340/vt.adv.vivekacudamani"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "sribhasya",
    "oaiIdentifier": "oai:vedantatattvam.com:sribhasya",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "visistadvaita"
    ],
    "title": "\u015Ar\u012Bbh\u0101\u1E63ya",
    "originalScriptTitle": "\u0936\u094D\u0930\u0940\u092D\u093E\u0937\u094D\u092F\u092E\u094D",
    "creator": "Bhagav\u0101n \u015Ar\u012B R\u0101m\u0101nuj\u0101c\u0101rya (\u092D\u0917\u0935\u091A\u094D\u091B\u094D\u0930\u0940\u0930\u093E\u092E\u093E\u0928\u0941\u091C\u093E\u091A\u093E\u0930\u094D\u092F\u0935\u093F\u0930\u091A\u093F\u0924\u092E\u094D)",
    "contributor": "Dr. Saibal Acharya & Ved\u0101ntatattvam Editorial Board (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Ved\u0101ntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "11th - 12th Century CE (1017\u20131137 CE)",
    "description": "The complete \u015Ar\u012Bbh\u0101\u1E63ya of Bhagav\u0101n \u015Ar\u012B R\u0101m\u0101nuj\u0101c\u0101rya is the definitive, epoch-making philosophical commentary on all four Adhy\u0101yas (16 P\u0101das, 545 S\u016Btras) of the Brahma S\u016Btras from the Vi\u015Bi\u1E63\u1E6D\u0101dvaita perspective, following the ancient Bodh\u0101yana V\u1E5Btti. Beginning with its monumental Jij\xF1\u0101s\u0101dhikara\u1E47am (1.1.1) across 8 dialectical chapters\u2014establishing Eka-\u015B\u0101stratva, Savi\u015Be\u1E63a-Brahman as \u015Ar\u012Bniv\u0101sa, Mah\u0101p\u016Brvapak\u1E63a, Mah\u0101siddh\u0101nta, Saptavidha-Anupapatti, Satkhy\u0101tiv\u0101da, and \u015Aar\u012Bra-\u015Aar\u012Br\u012B-Bh\u0101va\u2014this edition spans the entire Samanvay\u0101dhy\u0101ya (1.1.2\u20131.4.29), Avirodh\u0101dhy\u0101ya (2.1.1\u20132.4.19), S\u0101dhan\u0101dhy\u0101ya (3.1.1\u20133.4.51), and Phal\u0101dhy\u0101ya (4.1.1\u20134.4.22). [24 chapters, 575 digitized units.]",
    "subjects": [
      "Vi\u015Bi\u1E63\u1E6D\u0101dvaita (\u015Ar\u012B Samprad\u0101ya \u2014 Ubhayaved\u0101nta)",
      "Vi\u015Bi\u1E63\u1E6D\u0101dvaita",
      "Vaishnavism",
      "Vedanta",
      "Prasth\u0101natray\u012B Bh\u0101\u1E63ya",
      "visistadvaita",
      "24 Chapters \u2014 8 Dialectical Chapters",
      "Sanskrit",
      "Ved\u0101nta",
      "DDC 181.483",
      "UDC 141.332(540)"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/sribhasya/1/1",
      "VT-VIS-9747",
      "ark:/82340/vt.vis.sribhasya"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "yatindramatadipika",
    "oaiIdentifier": "oai:vedantatattvam.com:yatindramatadipika",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "visistadvaita"
    ],
    "title": "Yat\u012Bndramatad\u012Bpik\u0101",
    "originalScriptTitle": "\u092F\u0924\u0940\u0928\u094D\u0926\u094D\u0930\u092E\u0924\u0926\u0940\u092A\u093F\u0915\u093E",
    "creator": "\u015Ar\u012Bniv\u0101sad\u0101sa",
    "contributor": "Dr. Saibal Acharya & Ved\u0101ntatattvam Editorial Board (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Ved\u0101ntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "17th Century CE",
    "description": "The most widely studied introductory manual of Vi\u015Bi\u1E63\u1E6D\u0101dvaita philosophy. It systematically covers the three Pram\u0101\u1E47as (Pratyak\u1E63a, Anum\u0101na, \u015Aabda) and the six Prameyas (Prak\u1E5Bti, K\u0101la, \u015Auddha-sattva, Dharmabh\u016Bta-j\xF1\u0101na, J\u012Bva, and \u012A\u015Bvara). [1 chapter, 1 digitized unit.]",
    "subjects": [
      "Vi\u015Bi\u1E63\u1E6D\u0101dvaita (\u015Ar\u012B Samprad\u0101ya Manual)",
      "Vi\u015Bi\u1E63\u1E6D\u0101dvaita",
      "Vaishnavism",
      "Vedanta",
      "Va\u1E0Dakalai / Te\u1E45kalai Harmony",
      "visistadvaita",
      "10 Avat\u0101ras",
      "Sanskrit",
      "Ved\u0101nta",
      "DDC 181.483",
      "UDC 141.332(540)"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/yatindramatadipika/1/1",
      "VT-VIS-1258",
      "ark:/82340/vt.vis.yatindramatadipika"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "upadhikhandana",
    "oaiIdentifier": "oai:vedantatattvam.com:upadhikhandana",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "dvaita"
    ],
    "title": "Up\u0101dhikha\u1E47\u1E0Dana",
    "originalScriptTitle": "\u0909\u092A\u093E\u0927\u093F\u0916\u0923\u094D\u0921\u0928",
    "creator": "\u015Ar\u012B Madhv\u0101c\u0101rya (\u0100nandat\u012Brtha)",
    "contributor": "Dr. Saibal Acharya & Ved\u0101ntatattvam Editorial Board (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Ved\u0101ntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "13th Century CE",
    "description": "A profound polemical masterpiece refuting the Advaitic theory of 'Up\u0101dhis' (limiting adjuncts). \u015Ar\u012B Madhva demonstrates with razor-sharp epistemological scrutiny that an indivisible, partless conscious entity cannot be divided into ignorant souls by fictitious external adjuncts. [1 chapter, 1 digitized unit.]",
    "subjects": [
      "Dvaita (Absolute Dualism / Tattvav\u0101da)",
      "Dvaita (Vedanta)",
      "Vaishnavism",
      "Hindu philosophy",
      "Brahm\u0101-M\u0101dhva Samprad\u0101ya",
      "dvaita",
      "K\u0101rik\u0101 and Vigraha Dialectic",
      "Sanskrit",
      "Ved\u0101nta",
      "DDC 181.4841",
      "UDC 141.332(540)"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/upadhikhandana/1/1",
      "VT-DVA-1004",
      "ark:/82340/vt.dva.upadhikhandana"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "visnutattvavinirnaya",
    "oaiIdentifier": "oai:vedantatattvam.com:visnutattvavinirnaya",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "dvaita"
    ],
    "title": "Vi\u1E63\u1E47utattvavinir\u1E47aya",
    "originalScriptTitle": "\u0935\u093F\u0937\u094D\u0923\u0941\u0924\u0924\u094D\u0924\u094D\u0935\u0935\u093F\u0928\u093F\u0930\u094D\u0923\u092F\u0903",
    "creator": "\u015Ar\u012B Madhv\u0101c\u0101rya (\u0100nandat\u012Brtha)",
    "contributor": "Bannanje Govindacharya (Sarvam\u016Bla Granth\u0101\u1E25) (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Akhila Bh\u0101rata M\u0101dhva Mah\u0101ma\u1E47\u1E0Dala (Udupi)",
    "date": "1969",
    "created": "13th Century CE",
    "description": "The crown jewel of \u015Ar\u012B Madhv\u0101c\u0101rya's Da\u015Ba Prakara\u1E47as (Ten Philosophical Treatises). Across three Paricchedas, Madhva systematically proves the three foundational epithets of Lord N\u0101r\u0101ya\u1E47a declared in his opening Ma\u1E45gala verse: (1) Sad\u0101gamaika-vij\xF1eyatva (known uniquely through the eternal Apauru\u1E63eya Vedas and Panchabheda realism, demolishing Advaita's Anirvacan\u012Bya-khy\u0101ti, Up\u0101dhi-bheda, Ekaj\u012Bvav\u0101da, and re-reading the nine Ch\u0101ndogya 'Atat Tvam Asi' analogies); (2) Samat\u012Bta-k\u1E63ar\u0101k\u1E63aratva (absolute supremacy over both perishable Devas and imperishable \u015Ar\u012B Lak\u1E63m\u012B, with Sarvan\u0101mat\u0101 of Vi\u1E63\u1E47u); and (3) Nirdo\u1E63\u0101\u015Be\u1E63a-sadgu\u1E47atva (freedom from all defects, Svar\u016Bpa-Vi\u015Be\u1E63a uniting infinite attributes without internal division, and graded bliss in liberation). [3 chapters, 25 digitized units.]",
    "subjects": [
      "Dvaita (Absolute Dualism / Tattvav\u0101da)",
      "Madhva, 13th cent. Vi\u1E63\u1E47utattvavinir\u1E47aya",
      "Dvaita (Vedanta)",
      "Da\u015Baprakara\u1E47a",
      "Pa\xF1cabheda",
      "Svatantra-asvatantra",
      "Apauru\u1E63eyatva",
      "S\u0101k\u1E63\u012B",
      "DDC 181.4841",
      "UDC 141.332(540)"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Sanskrit Text (CC0 1.0)",
    "coverage": "U\u1E0Dupi (Kar\u1E47\u0101\u1E6Daka)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/visnutattvavinirnaya/1/1.1",
      "VT-DVA-0001",
      "ark:/82340/vt.dva.visnutattvavinirnaya",
      "https://www.wikidata.org/entity/Q7936172"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "nyayamrta",
    "oaiIdentifier": "oai:vedantatattvam.com:nyayamrta",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "dvaita"
    ],
    "title": "Ny\u0101y\u0101m\u1E5Bta",
    "originalScriptTitle": "\u0928\u094D\u092F\u093E\u092F\u093E\u092E\u0943\u0924",
    "creator": "\u015Ar\u012B Vy\u0101sat\u012Brtha (Vy\u0101sar\u0101ja)",
    "contributor": "Dr. Saibal Acharya & Ved\u0101ntatattvam Editorial Board (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Ved\u0101ntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "15th-16th Century CE",
    "description": "The pinnacle of Dvaita polemical philosophy. It systematically deconstructs Advaita's concepts of Mithy\u0101tva (unreality/indescribability of the cosmos), Adhy\u0101sa (superimposition), and J\u012Bvanmukti, setting off the greatest multi-century debate in Indian philosophical history (Ny\u0101y\u0101m\u1E5Bta vs. Advaitasiddhi). [1 chapter, 1 digitized unit.]",
    "subjects": [
      "Dvaita (Polemical Realism)",
      "Dvaita (Vedanta)",
      "Vaishnavism",
      "Hindu philosophy",
      "Vy\u0101satraya Tradition",
      "dvaita",
      "4 Paricchedas",
      "Sanskrit",
      "Ved\u0101nta",
      "DDC 181.4841",
      "UDC 141.332(540)"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/nyayamrta/1/1.1",
      "VT-DVA-8389",
      "ark:/82340/vt.dva.nyayamrta"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "anubhasya",
    "oaiIdentifier": "oai:vedantatattvam.com:anubhasya",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "suddhadvaita"
    ],
    "title": "Anubh\u0101\u1E63ya",
    "originalScriptTitle": "\u0905\u0923\u0941\u092D\u093E\u0937\u094D\u092F",
    "creator": "\u015Ar\u012B Vallabh\u0101c\u0101rya & \u015Ar\u012B Vi\u1E6D\u1E6Dhalan\u0101tha",
    "contributor": "Dr. Saibal Acharya & Ved\u0101ntatattvam Editorial Board (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Ved\u0101ntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "15th-16th Century CE",
    "description": "The foundational commentary on the Brahma S\u016Btras from the \u015Auddh\u0101dvaita perspective. It establishes that Brahman (Lord K\u1E5B\u1E63\u1E47a) is pure Being, Consciousness, and Bliss (Saccid\u0101nanda) who manifests the cosmos through His own intrinsic nature without relying on any illusory M\u0101y\u0101. [1 chapter, 1 digitized unit.]",
    "subjects": [
      "\u015Auddh\u0101dvaita (Pure Non-Dualism)",
      "\u015Auddh\u0101dvaita",
      "Vallabhachars",
      "Vedanta",
      "Rudra / Pu\u1E63\u1E6Dim\u0101rga Samprad\u0101ya",
      "suddhadvaita",
      "4 Adhy\u0101yas",
      "Sanskrit",
      "Ved\u0101nta",
      "DDC 181.4844",
      "UDC 141.332(540)"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/anubhasya/1.1/1.1.1",
      "VT-SUD-2729",
      "ark:/82340/vt.sud.anubhasya"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "vedanta-parijata-saurabha",
    "oaiIdentifier": "oai:vedantatattvam.com:vedanta-parijata-saurabha",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "dvaitadvaita"
    ],
    "title": "Ved\u0101nta-P\u0101rij\u0101ta-Saurabha",
    "originalScriptTitle": "\u0935\u0947\u0926\u093E\u0928\u094D\u0924\u092A\u093E\u0930\u093F\u091C\u093E\u0924\u0938\u094C\u0930\u092D",
    "creator": "\u015Ar\u012B Nimb\u0101rk\u0101c\u0101rya",
    "contributor": "Dr. Saibal Acharya & Ved\u0101ntatattvam Editorial Board (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Ved\u0101ntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "11th-12th Century CE",
    "description": "The foundational commentary on the Brahma S\u016Btras by \u015Ar\u012B Nimb\u0101rk\u0101c\u0101rya. It presents the doctrine of Sv\u0101bh\u0101vika-Bhed\u0101bheda: the relationship between Brahman (\u015Ar\u012B K\u1E5B\u1E63\u1E47a) and the world of souls and matter is naturally and eternally both distinct (Bheda) and non-distinct (Abheda). [1 chapter, 1 digitized unit.]",
    "subjects": [
      "Dvait\u0101dvaita (Natural Dualism-in-Non-Dualism)",
      "Dvait\u0101dvaita",
      "Nimb\u0101rka (Sect)",
      "Vedanta",
      "Sanak\u0101di / Nimb\u0101rka Samprad\u0101ya",
      "dvaitadvaita",
      "545 S\u016Btras concised in lucid poetic prose",
      "Sanskrit",
      "Ved\u0101nta",
      "DDC 181.4842",
      "UDC 141.332(540)"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/vedanta-parijata-saurabha/1/1.1.1",
      "VT-DVA2-7085",
      "ark:/82340/vt.dva2.vedanta-parijata-saurabha"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "caitanyacandramrtam",
    "oaiIdentifier": "oai:vedantatattvam.com:caitanyacandramrtam",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "acintya"
    ],
    "title": "Caitanyacandr\u0101m\u1E5Btam",
    "originalScriptTitle": "\u091A\u0948\u0924\u0928\u094D\u092F\u091A\u0928\u094D\u0926\u094D\u0930\u093E\u092E\u0943\u0924\u092E\u094D",
    "creator": "\u015Ar\u012Bla Prabodh\u0101nanda Sarasvat\u012B",
    "contributor": "Harid\u0101sa D\u0101sa (with \u0100nand\u012B \u1E6C\u012Bk\u0101 of \u0100nand\u012B) (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Haribola Ku\u1E6D\u012Bra (Navadv\u012Bpa)",
    "date": "1949",
    "created": "16th Century CE",
    "description": "The \u015Ar\u012B Caitanyacandr\u0101m\u1E5Btam ('Nectar of the Moon of \u015Ar\u012B Caitanya') is the celebrated 144-verse Sanskrit devotional-philosophical masterpiece of \u015Ar\u012B Prabodh\u0101nanda Sarasvat\u012B, a direct contemporary transformed by the grace of \u015Ar\u012B Caitanya Mah\u0101prabhu. Composed in soaring classical metres, it exalts the incomparable munificence (aud\u0101rya), golden beauty, ecstatic sa\u1E45k\u012Brtana, and inner R\u0101dh\u0101-bh\u0101va of \u015Ar\u012B Gaur\u0101\u1E45ga, demonstrating that the supreme hidden treasure of V\u1E5Bnd\u0101vana Prema-bhakti\u2014rare even to sages, yog\u012Bs, and liberation-seekers\u2014is freely bestowed through \u015Ar\u012B Caitanya\u2019s causeless mercy. [3 chapters, 144 digitized units.]",
    "subjects": [
      "Acintya Bhed\u0101bheda (Gau\u1E0D\u012Bya Vai\u1E63\u1E47ava Samprad\u0101ya)",
      "Chaitanya, 1486-1534 -- Poetry",
      "Vaishnavism -- Bengal",
      "Gau\u1E0D\u012Bya Vai\u1E63\u1E47avism",
      "Acintya Bhed\u0101bheda",
      "Prabodh\u0101nanda Sarasvat\u012B",
      "Navadv\u012Bpa",
      "Prema-bhakti",
      "DDC 294.5512",
      "UDC 233-534"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Sanskrit Text (CC0 1.0)",
    "coverage": "V\u1E5Bnd\u0101vana / Navadv\u012Bpa / \u015Ar\u012Bra\u1E45gam",
    "identifiers": [
      "https://www.vedantatattvam.com/text/caitanyacandramrtam/1/1",
      "VT-ACI-0001",
      "ark:/82340/vt.aci.caitanyacandramrtam",
      "https://www.wikidata.org/entity/Q16250608"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "siddhantaratna",
    "oaiIdentifier": "oai:vedantatattvam.com:siddhantaratna",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "acintya"
    ],
    "title": "Siddh\u0101ntaratna",
    "originalScriptTitle": "\u0938\u093F\u0926\u094D\u0927\u093E\u0928\u094D\u0924\u0930\u0924\u094D\u0928",
    "creator": "Baladeva Vidy\u0101bh\u016B\u1E63a\u1E47a",
    "contributor": "Dr. Saibal Acharya & Ved\u0101ntatattvam Editorial Board (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Ved\u0101ntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "18th Century CE",
    "description": "The foundational prolegomena of the Gau\u1E0D\u012Bya Ved\u0101nta school, demonstrating how Lord K\u1E5B\u1E63\u1E47a is the Supreme Brahman possessing inconceivable energies (Acintya-\u015Bakti), reconciling all conflicting Upani\u1E63adic statements of identity and difference. [1 chapter, 1 digitized unit.]",
    "subjects": [
      "Acintya Bhed\u0101bheda (Inconceivable Difference-in-Identity)",
      "Acintyabhed\u0101bheda",
      "Vaishnavism -- Bengal",
      "Vedanta",
      "Brahma-M\u0101dhva-Gau\u1E0D\u012Bya",
      "acintya",
      "8 P\u0101das",
      "Sanskrit",
      "Ved\u0101nta",
      "DDC 294.5512",
      "UDC 233-1(540.31)"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/siddhantaratna/1/1.1",
      "VT-ACI-3215",
      "ark:/82340/vt.aci.siddhantaratna"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "vivekananda-practical-vedanta",
    "oaiIdentifier": "oai:vedantatattvam.com:vivekananda-practical-vedanta",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "neo_vedanta"
    ],
    "title": "Practical Ved\u0101nta",
    "originalScriptTitle": "\u0935\u094D\u092F\u093E\u0935\u0939\u093E\u0930\u093F\u0915",
    "creator": "Swami Vivekananda",
    "contributor": "Dr. Saibal Acharya & Ved\u0101ntatattvam Editorial Board (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Ved\u0101ntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "19th-20th Century CE (1896)",
    "description": "The revolutionary manifesto bringing Ved\u0101nta from forest hermitages and monastic debates into the active, practical everyday life of all humanity. Swami Vivekananda demonstrates that the highest truths of the Upani\u1E63ads are intensely practical, abolishing fatalism, cowardice, and sectarian privilege while inspiring selfless service to suffering humanity as the supreme form of worship. [1 chapter, 2 digitized units.]",
    "subjects": [
      "Navy\u0101nubhava Ved\u0101nta (Universal Practical Non-Dualism)",
      "Vedanta",
      "Hindu philosophy",
      "Sanskrit literature",
      "Ramakrishna-Vivekananda Lineage",
      "neo vedanta",
      "4 Master Discourses",
      "Sanskrit",
      "Ved\u0101nta",
      "DDC 181.48",
      "UDC 141.332(540)"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa",
      "en"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/vivekananda-practical-vedanta/1/1",
      "VT-VED-3541",
      "ark:/82340/vt.ved.vivekananda-practical-vedanta"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "aurobindo-life-divine",
    "oaiIdentifier": "oai:vedantatattvam.com:aurobindo-life-divine",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "neo_vedanta"
    ],
    "title": "The Life Divine",
    "originalScriptTitle": "\u0926\u093F\u0935\u094D\u092F\u091C\u0940\u0935\u0928\u092E\u094D",
    "creator": "Sri Aurobindo",
    "contributor": "Dr. Saibal Acharya & Ved\u0101ntatattvam Editorial Board (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Ved\u0101ntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "20th Century CE (1939\u20131940)",
    "description": "The magnum opus of Integral Ved\u0101nta. Sri Aurobindo harmonizes the reality of Matter and Spirit through the evolutionary ascent of consciousness. He demonstrates that creation is not an illusory snare (M\u0101y\u0101 to be escaped), but a progressive divine adventure of the Spirit manifesting through Matter, Life, Mind, and the Supramental Truth-Consciousness (Vij\xF1\u0101na). [1 chapter, 1 digitized unit.]",
    "subjects": [
      "Navy\u0101nubhava Ved\u0101nta (P\u016Br\u1E47a-Advaita / Integral Ved\u0101nta)",
      "Vedanta",
      "Hindu philosophy",
      "Sanskrit literature",
      "Sri Aurobindo Ashram (Integral Yoga)",
      "neo vedanta",
      "Over 1,000 pages of synthesized metaphysics",
      "Sanskrit",
      "Ved\u0101nta",
      "DDC 181.48",
      "UDC 141.332(540)"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "en"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/aurobindo-life-divine/1.4/4",
      "VT-VED-9595",
      "ark:/82340/vt.ved.aurobindo-life-divine"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "ramana-ulladu-narpadu",
    "oaiIdentifier": "oai:vedantatattvam.com:ramana-ulladu-narpadu",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "neo_vedanta"
    ],
    "title": "U\u1E37\u1E37adu N\u0101\u1E5Fpadu (Sad-Dar\u015Banam)",
    "originalScriptTitle": "\u0938\u0926\u094D\u0926\u0930\u094D\u0936\u0928\u092E\u094D",
    "creator": "Bhagavan Sri Ramana Maharshi (Sanskrit rendering by Kavyakantha Ganapati Muni)",
    "contributor": "Dr. Saibal Acharya & Ved\u0101ntatattvam Editorial Board (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Ved\u0101ntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "20th Century CE (1928)",
    "description": "The core philosophical exposition of Bhagavan Sri Ramana Maharshi. It cuts through scholastic intellectualism by providing the direct methodology of Self-Inquiry (\u0100tma-Vic\u0101ra): tracing the source of the 'I'-thought (Aham-v\u1E5Btti) to its resting place in the spiritual Heart (H\u1E5Bdayam), whereupon the ego vanishes and pure non-dual Consciousness shines uninterruptedly. [1 chapter, 2 digitized units.]",
    "subjects": [
      "Navy\u0101nubhava Ved\u0101nta (Direct Vic\u0101ra-M\u0101rga / Experiential Advaita)",
      "Vedanta",
      "Hindu philosophy",
      "Sanskrit literature",
      "Sri Ramanasramam (Arunachala)",
      "neo vedanta",
      "40 Verses + 2 Invocatory Verses",
      "Sanskrit",
      "Ved\u0101nta",
      "DDC 181.48",
      "UDC 141.332(540)"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa",
      "ta"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/ramana-ulladu-narpadu/1/1",
      "VT-VED-4635",
      "ark:/82340/vt.ved.ramana-ulladu-narpadu"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "chinmayananda-holy-geeta",
    "oaiIdentifier": "oai:vedantatattvam.com:chinmayananda-holy-geeta",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "neo_vedanta"
    ],
    "title": "The Holy Geeta",
    "originalScriptTitle": "\u0936\u094D\u0930\u0940\u092E\u0926\u094D\u092D\u0917\u0935\u0926\u094D\u0917\u0940\u0924\u093E",
    "creator": "Swami Chinmayananda",
    "contributor": "Dr. Saibal Acharya & Ved\u0101ntatattvam Editorial Board (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Ved\u0101ntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "20th Century CE (1960)",
    "description": "The most celebrated modern commentary on the Bhagavad G\u012Bt\u0101, renowned for making profound Vedantic metaphysics accessible, logical, and actionable for youth, professionals, and seekers across the globe. Swami Chinmayananda applies the G\u012Bt\u0101's timeless wisdom to conquer the internal Kuruk\u1E63etra of human doubt, anxiety, and lethargy. [1 chapter, 1 digitized unit.]",
    "subjects": [
      "Navy\u0101nubhava Ved\u0101nta (Modern Systematic Exegesis)",
      "Vedanta",
      "Hindu philosophy",
      "Sanskrit literature",
      "Chinmaya Mission Lineage",
      "neo vedanta",
      "18 Chapters with Detailed Analytical Commentary",
      "Sanskrit",
      "Ved\u0101nta",
      "DDC 181.48",
      "UDC 141.332(540)"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "en"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/chinmayananda-holy-geeta/2/2.47",
      "VT-VED-6415",
      "ark:/82340/vt.ved.chinmayananda-holy-geeta"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "radhakrishnan-idealist-view",
    "oaiIdentifier": "oai:vedantatattvam.com:radhakrishnan-idealist-view",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "neo_vedanta"
    ],
    "title": "An Idealist View of Life",
    "originalScriptTitle": "\u0906\u0926\u0930\u094D\u0936\u0935\u093E\u0926\u0940 \u091C\u0940\u0935\u0928\u0926\u0930\u094D\u0936\u0928\u092E\u094D",
    "creator": "Dr. Sarvepalli Radhakrishnan",
    "contributor": "Dr. Saibal Acharya & Ved\u0101ntatattvam Editorial Board (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Ved\u0101ntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "20th Century CE (1932)",
    "description": "One of the 20th century's most luminous defenses of spiritual intuition and Vedantic idealism against Western naturalism, mechanistic materialism, and religious dogmatism. Dr. Radhakrishnan demonstrates that direct intuitive insight (Aparok\u1E63\u0101nubh\u016Bti) provides the ultimate synthetic vision reconciling scientific inquiry with mystical transcendence. [1 chapter, 1 digitized unit.]",
    "subjects": [
      "Navy\u0101nubhava Ved\u0101nta (Academic Comparative Philosophy)",
      "Vedanta",
      "Hindu philosophy",
      "Sanskrit literature",
      "Global Academic & Perennial Ved\u0101nta",
      "neo vedanta",
      "8 Lectures / Chapters",
      "Sanskrit",
      "Ved\u0101nta",
      "DDC 181.48",
      "UDC 141.332(540)"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "en"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/radhakrishnan-idealist-view/5/5",
      "VT-VED-2265",
      "ark:/82340/vt.ved.radhakrishnan-idealist-view"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "swaminarayan-brahmasutra-bhashyam",
    "oaiIdentifier": "oai:vedantatattvam.com:swaminarayan-brahmasutra-bhashyam",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "swaminarayan"
    ],
    "title": "Brahmas\u016Btra-Sv\u0101min\u0101r\u0101ya\u1E47a-Bh\u0101\u1E63yam",
    "originalScriptTitle": "\u092C\u094D\u0930\u0939\u094D\u092E\u0938\u0942\u0924\u094D\u0930",
    "creator": "Mah\u0101mahop\u0101dhy\u0101ya Bhadre\u015Bad\u0101sa Sv\u0101m\u012B",
    "contributor": "Dr. Saibal Acharya & Ved\u0101ntatattvam Editorial Board (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Ved\u0101ntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "21st Century CE (Contemporary Classical Bh\u0101\u1E63ya)",
    "description": "The monumental Sanskrit commentary on the Brahma S\u016Btras composed by Mah\u0101mahop\u0101dhy\u0101ya Bhadreshdas Swami. Systematically demonstrates that B\u0101dar\u0101ya\u1E47a's s\u016Btras establish two distinct ontological conscious transcendent entities: Ak\u1E63arabrahman (the all-pervasive conscious divine abode and ideal servitor) and Parabrahman (the Supreme Sovereign Godhead, Puru\u1E63ottama). Recognized globally by the 17th World Sanskrit Conference and Kashi Vidwat Parishad as a canonical Bh\u0101\u1E63ya in the unbroken classical lineage. [2 chapters, 3 digitized units.]",
    "subjects": [
      "Sv\u0101min\u0101r\u0101ya\u1E47a Ved\u0101nta (Ak\u1E63ara-Puru\u1E63ottama Dar\u015Bana)",
      "Vedanta",
      "Hindu philosophy",
      "Sanskrit literature",
      "Ny\u0101ya Prasth\u0101na (Brahma S\u016Btras)",
      "swaminarayan",
      "Sanskrit",
      "Ved\u0101nta",
      "DDC 181.48",
      "UDC 141.332(540)"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/swaminarayan-brahmasutra-bhashyam/1.1/1.1.1",
      "VT-VED-4395",
      "ark:/82340/vt.ved.swaminarayan-brahmasutra-bhashyam"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "swaminarayan-upanishad-bhashyam",
    "oaiIdentifier": "oai:vedantatattvam.com:swaminarayan-upanishad-bhashyam",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "swaminarayan"
    ],
    "title": "Upani\u1E63at-Sv\u0101min\u0101r\u0101ya\u1E47a-Bh\u0101\u1E63yam",
    "originalScriptTitle": "\u0909\u092A\u0928\u093F\u0937\u0924\u094D",
    "creator": "Mah\u0101mahop\u0101dhy\u0101ya S\u0101dhu Bhadre\u015Bad\u0101sa Sv\u0101m\u012B",
    "contributor": "Dr. Saibal Acharya & Ved\u0101ntatattvam Editorial Board (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Ved\u0101ntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "21st Century CE (Composed 2005\u20132007; 3rd ed. Dec 2022)",
    "description": "The classical Sanskrit commentary on the principal Upani\u1E63ads authored by Mah\u0101mahop\u0101dhy\u0101ya S\u0101dhu Bhadre\u015Bad\u0101sa (inspired by Brahmasvar\u016Bpa Pramukh Sw\u0101m\u012B Mah\u0101r\u0101j; published by Swaminarayan Aksharpith, Ahmedabad; \u012A\u015B\u0101dya\u1E63\u1E6Dopani\u1E63at ISBN 978-81-7526-929-3 & B\u1E5Bhad\u0101ra\u1E47yakopani\u1E63at ISBN 978-81-7526-931-6). Systematically expounds the five eternal realities (J\u012Bva, \u012A\u015Bvara, M\u0101y\u0101, Ak\u1E63arabrahman, and Parabrahman) and the core Upani\u1E63adic Brahmavidy\u0101 of becoming Brahmar\u016Bpa to offer pure loving devotion to Parabrahman Puru\u1E63ottama. This digital edition merges 349 verbatim commentary entries across 9 principal Upani\u1E63ads alongside canonical m\u016Bla, IAST transliteration, word-by-word splits, prose order, and English translations. [9 chapters, 349 digitized units.]",
    "subjects": [
      "Sv\u0101min\u0101r\u0101ya\u1E47a Ved\u0101nta (Ak\u1E63ara-Puru\u1E63ottama Dar\u015Bana)",
      "Vedanta",
      "Hindu philosophy",
      "Sanskrit literature",
      "\u015Aruti Prasth\u0101na (9 Principal Upani\u1E63ads)",
      "swaminarayan",
      "Sanskrit",
      "Ved\u0101nta",
      "DDC 181.48",
      "UDC 141.332(540)"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/swaminarayan-upanishad-bhashyam/1/4",
      "VT-VED-5646",
      "ark:/82340/vt.ved.swaminarayan-upanishad-bhashyam"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "swaminarayan-gita-bhashyam",
    "oaiIdentifier": "oai:vedantatattvam.com:swaminarayan-gita-bhashyam",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "swaminarayan"
    ],
    "title": "\u015Ar\u012Bmad-Bhagavad-G\u012Bt\u0101-Sv\u0101min\u0101r\u0101ya\u1E47a-Bh\u0101\u1E63yam",
    "originalScriptTitle": "\u0936\u094D\u0930\u0940\u092E\u0926\u094D\u092D\u0917\u0935\u0926\u094D\u0917\u0940\u0924\u093E",
    "creator": "Mah\u0101mahop\u0101dhy\u0101ya Bhadre\u015Bad\u0101sa Sv\u0101m\u012B",
    "contributor": "Dr. Saibal Acharya & Ved\u0101ntatattvam Editorial Board (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Ved\u0101ntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "21st Century CE (Contemporary Classical Bh\u0101\u1E63ya)",
    "description": "The classical Sanskrit Bh\u0101\u1E63ya on the Bhagavad G\u012Bt\u0101 by Mah\u0101mahop\u0101dhy\u0101ya Bhadreshdas Swami. Systematically illuminates the G\u012Bt\u0101's core metaphysical triad of K\u1E63ara, Ak\u1E63ara, and Puru\u1E63ottama in Chapter 15 (Puru\u1E63ottama Yoga), as well as the path of becoming 'Brahmabh\u016Bta' in Chapter 18 to attain supreme Bhakti to Lord Puru\u1E63ottama. [2 chapters, 3 digitized units.]",
    "subjects": [
      "Sv\u0101min\u0101r\u0101ya\u1E47a Ved\u0101nta (Ak\u1E63ara-Puru\u1E63ottama Dar\u015Bana)",
      "Vedanta",
      "Hindu philosophy",
      "Sanskrit literature",
      "Sm\u1E5Bti Prasth\u0101na (Bhagavad G\u012Bt\u0101)",
      "swaminarayan",
      "Sanskrit",
      "Ved\u0101nta",
      "DDC 181.48",
      "UDC 141.332(540)"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/swaminarayan-gita-bhashyam/15/15.16-17",
      "VT-VED-2124",
      "ark:/82340/vt.ved.swaminarayan-gita-bhashyam"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "swaminarayan-siddhanta-sudha",
    "oaiIdentifier": "oai:vedantatattvam.com:swaminarayan-siddhanta-sudha",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "swaminarayan"
    ],
    "title": "Sv\u0101min\u0101r\u0101ya\u1E47a-Siddh\u0101nta-Sudh\u0101",
    "originalScriptTitle": "\u0938\u094D\u0935\u093E\u092E\u093F\u0928\u093E\u0930\u093E\u092F\u0923",
    "creator": "Mah\u0101mahop\u0101dhy\u0101ya Bhadre\u015Bad\u0101sa Sv\u0101m\u012B",
    "contributor": "Dr. Saibal Acharya & Ved\u0101ntatattvam Editorial Board (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Ved\u0101ntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "21st Century CE (Contemporary Sanskrit Dialectical Canon)",
    "description": "The definitive dialectical masterwork (V\u0101da-Grantha) authored by Mah\u0101mahop\u0101dhy\u0101ya Bhadreshdas Swami, structured in the rigorous style of Sri Har\u1E63a's Kha\u1E47\u1E0Danakha\u1E47\u1E0Dakh\u0101dya, Madhus\u016Bdana Sarasvat\u012B's Advaitasiddhi, and Ved\u0101nta De\u015Bika's \u015Aatad\u016B\u1E63a\u1E47\u012B. Systematically expounds the Pram\u0101\u1E47a-Paddhati (epistemology), establishes the Pa\xF1ca-Tattva ontology (J\u012Bva, \u012A\u015Bvara, M\u0101y\u0101, Ak\u1E63arabrahman, Parabrahman), refutes counter-theories (P\u016Brvapak\u1E63as), and formulates the theological proofs for the manifest Ak\u1E63arabrahman Guru lineage. [1 chapter, 1 digitized unit.]",
    "subjects": [
      "Sv\u0101min\u0101r\u0101ya\u1E47a Ved\u0101nta (Ak\u1E63ara-Puru\u1E63ottama Dar\u015Bana)",
      "Vedanta",
      "Hindu philosophy",
      "Sanskrit literature",
      "Dialectical Treatise (V\u0101da-Grantha)",
      "swaminarayan",
      "Sanskrit",
      "Ved\u0101nta",
      "DDC 181.48",
      "UDC 141.332(540)"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/swaminarayan-siddhanta-sudha/1/1.1",
      "VT-VED-3271",
      "ark:/82340/vt.ved.swaminarayan-siddhanta-sudha"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "vachanamrut",
    "oaiIdentifier": "oai:vedantatattvam.com:vachanamrut",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "swaminarayan"
    ],
    "title": "Vachan\u0101mrut & Shiksh\u0101patr\u012B",
    "originalScriptTitle": "\u0935\u091A\u0928\u093E\u092E\u0943\u0924\u092E\u094D \u090F\u0935\u0902 \u0936\u093F\u0915\u094D\u0937\u093E\u092A\u0924\u094D\u0930\u0940",
    "creator": "Bhagav\u0101n Sv\u0101min\u0101r\u0101ya\u1E47a",
    "contributor": "Dr. Saibal Acharya & Ved\u0101ntatattvam Editorial Board (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Ved\u0101ntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "19th Century CE (1819\u20131829 CE)",
    "description": "The primary scripture of the Swaminarayan Samprad\u0101ya, containing the authenticated transcript of 273 philosophical and spiritual discourses delivered by Bhagwan Swaminarayan between 1819 and 1829 across Gujarat. The text was recorded in real time and verified by four senior Paramahamsas (Gopalanand, Muktanand, Nityanand, and Shuk Muni). [1 chapter, 1 digitized unit.]",
    "subjects": [
      "Sv\u0101min\u0101r\u0101ya\u1E47a Ved\u0101nta",
      "Vedanta",
      "Hindu philosophy",
      "Sanskrit literature",
      "Foundational Canon of Swaminarayan Sampradaya",
      "swaminarayan",
      "Sanskrit",
      "Ved\u0101nta",
      "DDC 181.48",
      "UDC 141.332(540)"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa",
      "gu"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/vachanamrut/1/71",
      "VT-VED-1649",
      "ark:/82340/vt.ved.vachanamrut"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "vijnana-vedanta-infinite-paths",
    "oaiIdentifier": "oai:vedantatattvam.com:vijnana-vedanta-infinite-paths",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "neo_vedanta"
    ],
    "title": "Infinite Paths to Infinite Reality: Vij\xF1\u0101na Ved\u0101nta",
    "originalScriptTitle": "\u0935\u093F\u091C\u094D\u091E\u093E\u0928\u0935\u0947\u0926\u093E\u0928\u094D\u0924\u0903",
    "creator": "Ayon Maharaj (Swami Medhananda)",
    "contributor": "Dr. Saibal Acharya & Ved\u0101ntatattvam Editorial Board (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Ved\u0101ntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "21st Century CE (Oxford University Press, 2018)",
    "description": "The seminal philosophical reconstruction of Sri Ramakrishna's thought as a distinct, sophisticated school of Ved\u0101nta termed 'Vij\xF1\u0101na Ved\u0101nta'. Ayon Maharaj (Swami Medhananda) demonstrates that Ramakrishna was not merely an unsystematic mystic or orthodox Advaitin, but a rigorous philosopher whose experiential realization of Vij\xF1\u0101na provides a nonsectarian, non-relativist framework for religious pluralism, reconciling the Impersonal Absolute (Nirgu\u1E47a) with the Personal God (Sagu\u1E47a) and the Nitya (Transcendent) with L\u012Bl\u0101 (Dynamic Play). [1 chapter, 2 digitized units.]",
    "subjects": [
      "Navy\u0101nubhava Ved\u0101nta (Vij\xF1\u0101na Ved\u0101nta Epistemology)",
      "Vedanta",
      "Hindu philosophy",
      "Sanskrit literature",
      "Ramakrishna-Vivekananda Academic Philosophy",
      "neo vedanta",
      "Monograph & Peer-Reviewed Research Series",
      "Sanskrit",
      "Ved\u0101nta",
      "DDC 181.48",
      "UDC 141.332(540)"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa",
      "en",
      "bn"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/vijnana-vedanta-infinite-paths/3/1",
      "VT-VED-6454",
      "ark:/82340/vt.ved.vijnana-vedanta-infinite-paths"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "anirvan-veda-mimamsa",
    "oaiIdentifier": "oai:vedantatattvam.com:anirvan-veda-mimamsa",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "neo_vedanta"
    ],
    "title": "Veda-M\u012Bm\u0101\u1E41s\u0101 & Cinmayapratyak\u1E63av\u0101da",
    "originalScriptTitle": "\u0935\u0947\u0926\u092E\u0940\u092E\u093E\u0902\u0938\u093E \u090F\u0935\u0902 \u091A\u093F\u0928\u094D\u092E\u092F\u092A\u094D\u0930\u0924\u094D\u092F\u0915\u094D\u0937\u0935\u093E\u0926\u0903",
    "creator": "\u015Ar\u012Bmat Anirv\u0101n (Nirv\u0101n\u0101nanda Saraswat\u012B)",
    "contributor": "Dr. Saibal Acharya & Ved\u0101ntatattvam Editorial Board (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Ved\u0101ntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "20th Century CE (1961\u20131970, Rabindra Puraskar)",
    "description": "The magnum opus of \u015Ar\u012Bmat Anirv\u0101n, recognized with the Rabindra Puraskar as one of the most profound Indian contributions to Vedic scholarship in modern history. Anirv\u0101n propounds 'Cinmaya-Pratyak\u1E63av\u0101da' (the doctrine of luminous direct spiritual perception) to unveil the esoteric, mystical core of the Vedas. He demonstrates that the \u1E5Agvedic Mantras are not primitive pastoral chants or barren sacrificial formulas, but direct transcripts of supramental consciousness experienced by the ancient \u1E5A\u1E63is (Mantra-Dra\u1E63\u1E6D\u0101ra\u1E25). [1 chapter, 1 digitized unit.]",
    "subjects": [
      "Navy\u0101nubhava Ved\u0101nta (Vedic Cinmaya-Pratyak\u1E63a)",
      "Vedanta",
      "Hindu philosophy",
      "Sanskrit literature",
      "Vedic Mystic Hermeneutics",
      "neo vedanta",
      "Sanskrit",
      "Ved\u0101nta",
      "DDC 181.48",
      "UDC 141.332(540)"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa",
      "bn"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/anirvan-veda-mimamsa/1/1.164.46",
      "VT-VED-5277",
      "ark:/82340/vt.ved.anirvan-veda-mimamsa"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "anirvan-buddhiyoga",
    "oaiIdentifier": "oai:vedantatattvam.com:anirvan-buddhiyoga",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "neo_vedanta"
    ],
    "title": "Buddhiyoga of the G\u012Bt\u0101 and Other Essays",
    "originalScriptTitle": "\u092C\u0941\u0926\u094D\u0927\u093F\u092F\u094B\u0917\u0903",
    "creator": "\u015Ar\u012Bmat Anirv\u0101n",
    "contributor": "Dr. Saibal Acharya & Ved\u0101ntatattvam Editorial Board (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Ved\u0101ntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "20th Century CE (1983)",
    "description": "\u015Ar\u012Bmat Anirv\u0101n's classic essays on Buddhiyoga in the Bhagavad G\u012Bt\u0101, Vedic hermeneutics, and the inner unity of Hindu spiritual traditions, combining P\u0101\u1E47inian scholarship with lived s\u0101dhan\u0101. Includes Ram Swarup's complete five-part Introduction and Chapter I (Sections V\u2013VIII, pp. 21\u201340) with scholarly footnotes. [2 chapters, 10 digitized units.]",
    "subjects": [
      "Navy\u0101nubhava Ved\u0101nta (Vedic Cinmaya-Pratyak\u1E63a & G\u012Bt\u0101 Yoga)",
      "Vedanta",
      "Hindu philosophy",
      "Sanskrit literature",
      "G\u012Bt\u0101 Buddhiyoga & Vedic Mysticism",
      "neo vedanta",
      "Introduction",
      "Sanskrit",
      "Ved\u0101nta",
      "DDC 181.48",
      "UDC 141.332(540)"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa",
      "en"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/anirvan-buddhiyoga/1/1",
      "VT-VED-3327",
      "ark:/82340/vt.ved.anirvan-buddhiyoga"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "kc-bhattacharya-subject-freedom",
    "oaiIdentifier": "oai:vedantatattvam.com:kc-bhattacharya-subject-freedom",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "neo_vedanta"
    ],
    "title": "The Subject as Freedom & Studies in Vedantism",
    "originalScriptTitle": "\u0906\u0924\u094D\u092E\u0938\u094D\u0935\u093E\u0924\u0928\u094D\u092F\u094D\u0930\u094D\u092F\u0935\u093E\u0926\u0903 \u090F\u0935\u0902 \u0935\u0947\u0926\u093E\u0928\u094D\u0924",
    "creator": "Krishna Chandra Bhattacharyya (K.C. Bhattacharya)",
    "contributor": "Dr. Saibal Acharya & Ved\u0101ntatattvam Editorial Board (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Ved\u0101ntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "20th Century CE (1875\u20131949, Published 1930)",
    "description": "The seminal philosophical masterwork of Krishna Chandra Bhattacharyya (1875\u20131949), former George V Professor of Philosophy at the University of Calcutta. Bhattacharyya executes a pioneering phenomenological reconstruction of Advaita Ved\u0101nta, articulating the Self (Cit/\u0100tman) as 'the Subject as Freedom'. He demonstrates that consciousness is never an objective datum or relational entity, but progressive de-objectification (freedom from bodily, psychic, and conceptual constraints). In 'Studies in Vedantism' and 'Swaraj in Ideas', he championed rigorous intellectual autonomy and conceptual decolonization. [1 chapter, 1 digitized unit.]",
    "subjects": [
      "Navy\u0101nubhava Ved\u0101nta (Phenomenology of Subjectivity)",
      "Vedanta",
      "Hindu philosophy",
      "Sanskrit literature",
      "Modern Analytical Advaita",
      "neo vedanta",
      "Sanskrit",
      "Ved\u0101nta",
      "DDC 181.48",
      "UDC 141.332(540)"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa",
      "en"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/kc-bhattacharya-subject-freedom/1/1-4",
      "VT-VED-4322",
      "ark:/82340/vt.ved.kc-bhattacharya-subject-freedom"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  },
  {
    "id": "nigamananda-vedanta-viveka",
    "oaiIdentifier": "oai:vedantatattvam.com:nigamananda-vedanta-viveka",
    "datestamp": "2026-12-08T00:00:00Z",
    "setSpecs": [
      "neo_vedanta"
    ],
    "title": "Ved\u0101nta Viveka & S\u0101rasvata Granth\u0101val\u012B",
    "originalScriptTitle": "\u0935\u0947\u0926\u093E\u0928\u094D\u0924",
    "creator": "Swami Nigamananda Saraswati Paramahamsa",
    "contributor": "Dr. Saibal Acharya & Ved\u0101ntatattvam Editorial Board (Editor)",
    "publisher": "Ved\u0101ntatattvam Digital Archive; Ved\u0101ntatattvam Digital Research Library (India)",
    "date": "2026",
    "created": "20th Century CE (1880\u20131935 CE)",
    "description": "The complete philosophical and practical spiritual corpus of Swami Nigamananda Saraswati, the great master of the Saraswat\u012B Da\u015Ban\u0101m\u012B order. Nigamananda synthesized the four principal paths of Indian spirituality into the immortal principle: 'J\xF1\u0101ne \u015Aa\u1E45kara, Bh\u0101ve Gaur\u0101\u1E45ga, Yoge Pat\u0101\xF1jali' (Advaita knowledge of \u015Aa\u1E45kar\u0101c\u0101rya in philosophical understanding, divine ecstasy of \u015Ar\u012B Caitanya Mah\u0101prabhu in emotion, and Pat\u0101\xF1jali-Tantra in meditative discipline). His 'Ved\u0101nta Viveka' stands as a luminous dialectical exposition of non-duality lived in everyday household and monastic life. [1 chapter, 1 digitized unit.]",
    "subjects": [
      "Navy\u0101nubhava Ved\u0101nta (S\u0101rasvata Samanvaya)",
      "Vedanta",
      "Hindu philosophy",
      "Sanskrit literature",
      "Saraswata Math / Da\u015Ban\u0101m\u012B Lineage",
      "neo vedanta",
      "Sanskrit",
      "Ved\u0101nta",
      "DDC 181.48",
      "UDC 141.332(540)"
    ],
    "source": "Ved\u0101ntatattvam Digital Archive",
    "languages": [
      "sa",
      "bn"
    ],
    "rights": "Public Domain Classical Text (CC0 1.0) / Editorial Apparatus CC BY-SA 4.0",
    "coverage": "India (South Asia)",
    "identifiers": [
      "https://www.vedantatattvam.com/text/nigamananda-vedanta-viveka/1/1",
      "VT-VED-5237",
      "ark:/82340/vt.ved.nigamananda-vedanta-viveka"
    ],
    "formats": [
      "text/html",
      "text/plain; charset=UTF-8"
    ],
    "type": "Text"
  }
];

// src/lib/oaiPmhHandler.ts
var CANONICAL_BASE_URL = `https://${OAI_REPOSITORY_DOMAIN}/api/oai`;
var VALID_VERBS = /* @__PURE__ */ new Set([
  "Identify",
  "ListMetadataFormats",
  "ListSets",
  "ListIdentifiers",
  "ListRecords",
  "GetRecord"
]);
var DATE_ONLY_RE = /^\d{4}-\d{2}-\d{2}$/;
var DATETIME_UTC_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/;
function escapeXml(value) {
  return String(value ?? "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
function nowUtcIso() {
  return (/* @__PURE__ */ new Date()).toISOString().replace(/\.\d{3}Z$/, "Z");
}
function parseOaiDate(val, bound) {
  if (DATE_ONLY_RE.test(val)) {
    const suffix = bound === "from" ? "T00:00:00Z" : "T23:59:59Z";
    const ms = Date.parse(`${val}${suffix}`);
    if (Number.isNaN(ms)) return null;
    if (new Date(ms).toISOString().slice(0, 10) !== val) return null;
    return { ms, granularity: "day" };
  }
  if (DATETIME_UTC_RE.test(val)) {
    const ms = Date.parse(val);
    if (Number.isNaN(ms)) return null;
    if (new Date(ms).toISOString().replace(/\.\d{3}Z$/, "Z") !== val) return null;
    return { ms, granularity: "second" };
  }
  return null;
}
function wrapEnvelope(params) {
  const attrs = params.requestAttrs ? Object.entries(params.requestAttrs).filter(([, v]) => v !== void 0 && v !== "").map(([k, v]) => ` ${k}="${escapeXml(v)}"`).join("") : "";
  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<OAI-PMH xmlns="http://www.openarchives.org/OAI/2.0/"`,
    `         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"`,
    `         xsi:schemaLocation="http://www.openarchives.org/OAI/2.0/ http://www.openarchives.org/OAI/2.0/OAI-PMH.xsd">`,
    `  <responseDate>${nowUtcIso()}</responseDate>`,
    `  <request${attrs}>${escapeXml(params.baseUrl)}</request>`,
    params.bodyXml,
    `</OAI-PMH>`
  ].join("\n");
}
function errorXml(baseUrl, code, message, echoAttrs) {
  const includeAttrs = code !== "badVerb" && code !== "badArgument";
  return wrapEnvelope({
    baseUrl,
    requestAttrs: includeAttrs ? echoAttrs : void 0,
    bodyXml: `  <error code="${code}">${escapeXml(message)}</error>`
  });
}
function renderHeader(rec, indent = "    ") {
  const lines = [
    `${indent}<header>`,
    `${indent}  <identifier>${escapeXml(rec.oaiIdentifier)}</identifier>`,
    `${indent}  <datestamp>${escapeXml(rec.datestamp)}</datestamp>`
  ];
  for (const spec of rec.setSpecs) {
    lines.push(`${indent}  <setSpec>${escapeXml(spec)}</setSpec>`);
  }
  lines.push(`${indent}</header>`);
  return lines.join("\n");
}
function renderRecord(rec, indent = "    ") {
  const lines = [
    `${indent}<record>`,
    renderHeader(rec, `${indent}  `),
    `${indent}  <metadata>`,
    `${indent}    <oai_dc:dc xmlns:oai_dc="http://www.openarchives.org/OAI/2.0/oai_dc/"`,
    `${indent}               xmlns:dc="http://purl.org/dc/elements/1.1/"`,
    `${indent}               xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"`,
    `${indent}               xsi:schemaLocation="http://www.openarchives.org/OAI/2.0/oai_dc/ http://www.openarchives.org/OAI/2.0/oai_dc.xsd">`,
    `${indent}      <dc:title>${escapeXml(rec.title)}</dc:title>`
  ];
  if (rec.originalScriptTitle && rec.originalScriptTitle !== rec.title) {
    lines.push(`${indent}      <dc:title>${escapeXml(rec.originalScriptTitle)}</dc:title>`);
  }
  if (rec.creator) {
    lines.push(`${indent}      <dc:creator>${escapeXml(rec.creator)}</dc:creator>`);
  }
  for (const subj of rec.subjects) {
    lines.push(`${indent}      <dc:subject>${escapeXml(subj)}</dc:subject>`);
  }
  if (rec.description) {
    lines.push(`${indent}      <dc:description>${escapeXml(rec.description)}</dc:description>`);
  }
  if (rec.publisher) {
    lines.push(`${indent}      <dc:publisher>${escapeXml(rec.publisher)}</dc:publisher>`);
  }
  if (rec.contributor) {
    lines.push(`${indent}      <dc:contributor>${escapeXml(rec.contributor)}</dc:contributor>`);
  }
  if (rec.date) {
    lines.push(`${indent}      <dc:date>${escapeXml(rec.date)}</dc:date>`);
  }
  lines.push(`${indent}      <dc:type>${escapeXml(rec.type)}</dc:type>`);
  for (const fmt of rec.formats) {
    lines.push(`${indent}      <dc:format>${escapeXml(fmt)}</dc:format>`);
  }
  for (const id of rec.identifiers) {
    lines.push(`${indent}      <dc:identifier>${escapeXml(id)}</dc:identifier>`);
  }
  if (rec.source) {
    lines.push(`${indent}      <dc:source>${escapeXml(rec.source)}</dc:source>`);
  }
  for (const lang of rec.languages) {
    lines.push(`${indent}      <dc:language>${escapeXml(lang)}</dc:language>`);
  }
  if (rec.coverage) {
    lines.push(`${indent}      <dc:coverage>${escapeXml(rec.coverage)}</dc:coverage>`);
  }
  if (rec.rights) {
    lines.push(`${indent}      <dc:rights>${escapeXml(rec.rights)}</dc:rights>`);
  }
  lines.push(
    `${indent}    </oai_dc:dc>`,
    `${indent}  </metadata>`,
    `${indent}</record>`
  );
  return lines.join("\n");
}
function findIllegalArgs(params, allowed) {
  return Object.keys(params).filter((k) => !allowed.has(k));
}
function buildOaiPmhResponse(rawParams, baseUrlOverride) {
  const baseUrl = baseUrlOverride || CANONICAL_BASE_URL;
  const params = {};
  for (const [k, v] of Object.entries(rawParams || {})) {
    if (k === "route") continue;
    if (Array.isArray(v)) {
      return errorXml(baseUrl, "badArgument", `Repeated argument: "${k}".`);
    }
    if (v !== void 0 && v !== null) {
      params[k] = String(v).trim();
    }
  }
  const verb = params.verb;
  if (!verb || !VALID_VERBS.has(verb)) {
    return errorXml(
      baseUrl,
      "badVerb",
      verb ? `Illegal OAI-PMH verb: "${verb}".` : "Missing required OAI-PMH verb argument."
    );
  }
  if (verb === "Identify") {
    const illegal2 = findIllegalArgs(params, /* @__PURE__ */ new Set(["verb"]));
    if (illegal2.length > 0) {
      return errorXml(
        baseUrl,
        "badArgument",
        `Identify does not accept extra arguments: ${illegal2.join(", ")}.`
      );
    }
    const sampleId = OAI_RECORDS[0]?.oaiIdentifier || `oai:${OAI_REPOSITORY_DOMAIN}:isopanisad`;
    const bodyXml = [
      `  <Identify>`,
      `    <repositoryName>Ved\u0101ntatattvam Digital Library &amp; Classical Archive</repositoryName>`,
      `    <baseURL>${escapeXml(baseUrl)}</baseURL>`,
      `    <protocolVersion>2.0</protocolVersion>`,
      `    <adminEmail>${escapeXml(OAI_ADMIN_EMAIL)}</adminEmail>`,
      `    <earliestDatestamp>${escapeXml(OAI_EARLIEST_DATESTAMP)}</earliestDatestamp>`,
      `    <deletedRecord>no</deletedRecord>`,
      `    <granularity>YYYY-MM-DDThh:mm:ssZ</granularity>`,
      `    <description>`,
      `      <oai-identifier xmlns="http://www.openarchives.org/OAI/2.0/oai-identifier"`,
      `                      xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"`,
      `                      xsi:schemaLocation="http://www.openarchives.org/OAI/2.0/oai-identifier http://www.openarchives.org/OAI/2.0/oai-identifier.xsd">`,
      `        <scheme>oai</scheme>`,
      `        <repositoryIdentifier>${escapeXml(OAI_REPOSITORY_DOMAIN)}</repositoryIdentifier>`,
      `        <delimiter>:</delimiter>`,
      `        <sampleIdentifier>${escapeXml(sampleId)}</sampleIdentifier>`,
      `      </oai-identifier>`,
      `    </description>`,
      `  </Identify>`
    ].join("\n");
    return wrapEnvelope({ baseUrl, requestAttrs: { verb }, bodyXml });
  }
  if (verb === "ListMetadataFormats") {
    const illegal2 = findIllegalArgs(params, /* @__PURE__ */ new Set(["verb", "identifier"]));
    if (illegal2.length > 0) {
      return errorXml(
        baseUrl,
        "badArgument",
        `Illegal argument(s) for ListMetadataFormats: ${illegal2.join(", ")}.`
      );
    }
    if (params.identifier) {
      const found = OAI_RECORDS.find((r) => r.oaiIdentifier === params.identifier);
      if (!found) {
        return errorXml(
          baseUrl,
          "idDoesNotExist",
          `No record matches identifier "${params.identifier}".`,
          params
        );
      }
    }
    const bodyXml = [
      `  <ListMetadataFormats>`,
      `    <metadataFormat>`,
      `      <metadataPrefix>oai_dc</metadataPrefix>`,
      `      <schema>http://www.openarchives.org/OAI/2.0/oai_dc.xsd</schema>`,
      `      <metadataNamespace>http://www.openarchives.org/OAI/2.0/oai_dc/</metadataNamespace>`,
      `    </metadataFormat>`,
      `  </ListMetadataFormats>`
    ].join("\n");
    return wrapEnvelope({ baseUrl, requestAttrs: params, bodyXml });
  }
  if (verb === "ListSets") {
    const illegal2 = findIllegalArgs(params, /* @__PURE__ */ new Set(["verb", "resumptionToken"]));
    if (illegal2.length > 0) {
      return errorXml(
        baseUrl,
        "badArgument",
        `Illegal argument(s) for ListSets: ${illegal2.join(", ")}.`
      );
    }
    if (params.resumptionToken) {
      return errorXml(
        baseUrl,
        "badResumptionToken",
        "Invalid or expired resumptionToken.",
        params
      );
    }
    const setXml = OAI_SETS.map(
      (s) => `    <set>
      <setSpec>${escapeXml(s.setSpec)}</setSpec>
      <setName>${escapeXml(s.setName)}</setName>
    </set>`
    ).join("\n");
    const bodyXml = `  <ListSets>
${setXml}
  </ListSets>`;
    return wrapEnvelope({ baseUrl, requestAttrs: params, bodyXml });
  }
  if (verb === "GetRecord") {
    const illegal2 = findIllegalArgs(
      params,
      /* @__PURE__ */ new Set(["verb", "identifier", "metadataPrefix"])
    );
    if (illegal2.length > 0) {
      return errorXml(
        baseUrl,
        "badArgument",
        `Illegal argument(s) for GetRecord: ${illegal2.join(", ")}.`
      );
    }
    if (!params.identifier || !params.metadataPrefix) {
      return errorXml(
        baseUrl,
        "badArgument",
        "GetRecord requires both identifier and metadataPrefix arguments."
      );
    }
    if (params.metadataPrefix !== "oai_dc") {
      return errorXml(
        baseUrl,
        "cannotDisseminateFormat",
        `Unsupported metadataPrefix "${params.metadataPrefix}". Supported format: oai_dc.`,
        params
      );
    }
    const record = OAI_RECORDS.find((r) => r.oaiIdentifier === params.identifier);
    if (!record) {
      return errorXml(
        baseUrl,
        "idDoesNotExist",
        `No record matches identifier "${params.identifier}".`,
        params
      );
    }
    const bodyXml = `  <GetRecord>
${renderRecord(record, "    ")}
  </GetRecord>`;
    return wrapEnvelope({ baseUrl, requestAttrs: params, bodyXml });
  }
  const allowedListArgs = /* @__PURE__ */ new Set([
    "verb",
    "metadataPrefix",
    "from",
    "until",
    "set",
    "resumptionToken"
  ]);
  const illegal = findIllegalArgs(params, allowedListArgs);
  if (illegal.length > 0) {
    return errorXml(
      baseUrl,
      "badArgument",
      `Illegal argument(s) for ${verb}: ${illegal.join(", ")}.`
    );
  }
  if (params.resumptionToken) {
    if (Object.keys(params).length > 2) {
      return errorXml(
        baseUrl,
        "badArgument",
        "resumptionToken is an exclusive argument and cannot be combined with other parameters."
      );
    }
    return errorXml(
      baseUrl,
      "badResumptionToken",
      "Invalid or expired resumptionToken.",
      params
    );
  }
  if (!params.metadataPrefix) {
    return errorXml(
      baseUrl,
      "badArgument",
      `${verb} requires the metadataPrefix argument (e.g. metadataPrefix=oai_dc).`
    );
  }
  if (params.metadataPrefix !== "oai_dc") {
    return errorXml(
      baseUrl,
      "cannotDisseminateFormat",
      `Unsupported metadataPrefix "${params.metadataPrefix}". Supported format: oai_dc.`,
      params
    );
  }
  let fromParsed = null;
  let untilParsed = null;
  if (params.from) {
    fromParsed = parseOaiDate(params.from, "from");
    if (!fromParsed) {
      return errorXml(
        baseUrl,
        "badArgument",
        `Invalid "from" datestamp: "${params.from}". Expected YYYY-MM-DD or YYYY-MM-DDThh:mm:ssZ.`
      );
    }
  }
  if (params.until) {
    untilParsed = parseOaiDate(params.until, "until");
    if (!untilParsed) {
      return errorXml(
        baseUrl,
        "badArgument",
        `Invalid "until" datestamp: "${params.until}". Expected YYYY-MM-DD or YYYY-MM-DDThh:mm:ssZ.`
      );
    }
  }
  if (fromParsed && untilParsed) {
    if (fromParsed.granularity !== untilParsed.granularity) {
      return errorXml(
        baseUrl,
        "badArgument",
        'The "from" and "until" arguments must have the same granularity.'
      );
    }
    if (fromParsed.ms > untilParsed.ms) {
      return errorXml(
        baseUrl,
        "badArgument",
        'The "from" datestamp must be earlier than or equal to "until".'
      );
    }
  }
  const matches = OAI_RECORDS.filter((rec) => {
    if (params.set && !rec.setSpecs.includes(params.set)) return false;
    const recMs = Date.parse(rec.datestamp);
    if (fromParsed && recMs < fromParsed.ms) return false;
    if (untilParsed && recMs > untilParsed.ms) return false;
    return true;
  });
  if (matches.length === 0) {
    return errorXml(
      baseUrl,
      "noRecordsMatch",
      "No records match the specified set and/or datestamp filters.",
      params
    );
  }
  if (verb === "ListIdentifiers") {
    const inner2 = matches.map((r) => renderHeader(r, "    ")).join("\n");
    return wrapEnvelope({
      baseUrl,
      requestAttrs: params,
      bodyXml: `  <ListIdentifiers>
${inner2}
  </ListIdentifiers>`
    });
  }
  const inner = matches.map((r) => renderRecord(r, "    ")).join("\n");
  return wrapEnvelope({
    baseUrl,
    requestAttrs: params,
    bodyXml: `  <ListRecords>
${inner}
  </ListRecords>`
  });
}

// server.ts
import_dotenv.default.config();
var GEMINI_MODEL = "gemini-4-hydrogen";
var MAX_SERVER_CACHE_ENTRIES = 600;
var serverTranslationCache = /* @__PURE__ */ new Map();
function getServerCache(key) {
  const hit = serverTranslationCache.get(key);
  if (!hit) return null;
  serverTranslationCache.delete(key);
  serverTranslationCache.set(key, hit);
  return hit.payload;
}
function setServerCache(key, payload) {
  if (serverTranslationCache.size >= MAX_SERVER_CACHE_ENTRIES) {
    const oldest = serverTranslationCache.keys().next().value;
    if (oldest) serverTranslationCache.delete(oldest);
  }
  serverTranslationCache.set(key, { payload, cachedAt: Date.now() });
}
var aiClient = null;
function isKeyOrConfigError(err) {
  const msg = String(err?.message || err || "");
  return /ai_service_unavailable|api[\s_-]?key|gemini|env|secret|credential|unauthorized|forbidden|permission_denied|unauthenticated|not configured|not set in prompt|quota|billing|key_invalid|invalid key/i.test(
    msg
  );
}
function getSafeClientError(err, fallback, preferUnavailableMeaning = false) {
  if (preferUnavailableMeaning || isKeyOrConfigError(err)) {
    return { status: 503, message: "Meaning not available yet" };
  }
  const rawStatus = typeof err?.status === "number" && err.status >= 400 && err.status < 600 ? err.status : 500;
  return { status: rawStatus, message: fallback };
}
function getAI() {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("AI_SERVICE_UNAVAILABLE");
    }
    aiClient = new import_genai.GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build"
        }
      }
    });
  }
  return aiClient;
}
var app = (0, import_express.default)();
var PORT = 3e3;
app.use(import_express.default.json());
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "vedantatattvam", timestamp: (/* @__PURE__ */ new Date()).toISOString() });
});
app.post("/api/ocr-correct", async (req, res) => {
  try {
    const { rawText } = req.body;
    if (!rawText) {
      res.status(400).json({ error: "rawText is required" });
      return;
    }
    const ai = getAI();
    const prompt = `
You are an expert Sanskrit manuscript preservation scholar and expert in Sanskrit grammar (Vy\u0101kara\u1E47a) and Ved\u0101nta.
Review the following raw OCR-generated Sanskrit text, which might contain transcription errors, missing visargas/anusvaras, word-joining/splitting (Sandhi) issues, or digitized formatting artifacts.

Perform the following:
1. Provide the corrected Devanagari text.
2. Provide the standard, precise academic IAST romanization.
3. Detail each adjustment made (e.g., corrected from X to Y, added missing visarga, fixed spelling) in brackets/bullets.
4. Flag any uncertain corrections or alternative readings (p\u0101\u1E6Dh\u0101ntara) in brackets.

Format the output precisely:
- Avoid conversational filler.
- Be objective and scholarly.
- Structure it with clear markdown headings:
  - ### Corrected Text (Devanagari)
  - ### Transliteration (IAST)
  - ### Critical Correction Notes

Here is the raw OCR text:
"${rawText}"
`;
    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: prompt
    });
    res.json({ result: response.text });
  } catch (err) {
    console.error("OCR API error:", err);
    const safe = getSafeClientError(err, "Failed to process OCR correction.");
    res.status(safe.status).json({ error: safe.message });
  }
});
app.post("/api/translate", async (req, res) => {
  try {
    const { text, context, targetLanguageName, scriptName, includeSanskritLayers } = req.body;
    if (!text) {
      res.status(400).json({ error: "Sanskrit text is required" });
      return;
    }
    const langLabel = typeof targetLanguageName === "string" && targetLanguageName.trim() ? targetLanguageName.trim() : "English";
    const scriptDirective = typeof scriptName === "string" && scriptName.trim() ? ` Write strictly in the ${scriptName.trim()} script.` : "";
    const extraLayers = includeSanskritLayers ? `
   - ### \u092A\u0926\u091A\u094D\u091B\u0947\u0926\u0903 (Padaccheda \u2014 Word Separation)
   - ### \u0905\u0928\u094D\u0935\u092F\u0903 (Anvaya \u2014 Sanskrit Prose Order in Devan\u0101gar\u012B, marking supplied words in [square brackets])
   - ### \u0938\u0930\u0932\u0938\u0902\u0938\u094D\u0915\u0943\u0924\u092E\u094D (Sarala Sa\u1E41sk\u1E5Btam \u2014 Simplified, grammatically correct Sanskrit)` : "";
    const ai = getAI();
    const prompt = `
You are a deeply learned, non-sectarian scholar of Ved\u0101nta Philosophy, P\u0101\u1E47inian grammar, and Indian classical literature.
Translate the following passage into rigorous, context-sensitive **${langLabel}**.${scriptDirective}
Optional user context or specific text reference: "${context || "None provided"}"

Guidelines:
1. Respect sandhi, sam\u0101sa, vibhakti, k\u0101raka, dh\u0101tu, pratyaya, and Vedic/classical registers.
2. Preserve core Sanskrit philosophical terminology (e.g. \u0100tman, Brahman, M\u0101y\u0101, Mok\u1E63a, Dharma, Ak\u1E63ara, Puru\u1E63ottama) rather than diluting with loose equivalents.
3. Distinguish original author's literal meaning from later commentarial interpretations; respect Advaita, Vi\u015Bi\u1E63\u1E6D\u0101dvaita, Dvaita, S\u0101\u1E45khya, Yoga, Ny\u0101ya, Vai\u015Be\u1E63ika, and M\u012Bm\u0101\u1E41s\u0101 traditions equally.
4. Never invent verses, citations, or meanings. Clearly flag textual ambiguity or uncertainty if present.
5. Format the output with clear markdown headings:
   - ### Original & IAST Transliteration${extraLayers}
   - ### Precision Scholarly Translation (${langLabel})
   - ### Key Philosophical & Technical Terminology
   - ### Exegetical & Contextual Notes

Here is the source text to translate:
"${text}"
`;
    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: prompt
    });
    res.json({ result: response.text });
  } catch (err) {
    console.error("Translation API error:", err);
    const safe = getSafeClientError(err, "Meaning not available yet", true);
    res.status(safe.status).json({ error: safe.message });
  }
});
app.post("/api/comparative-analysis", async (req, res) => {
  try {
    const { verseOrSutra, selectedSchools } = req.body;
    if (!verseOrSutra) {
      res.status(400).json({ error: "verseOrSutra is required" });
      return;
    }
    const schoolsList = selectedSchools && selectedSchools.length > 0 ? selectedSchools.join(", ") : "Advaita (\u015Aa\u1E45kara), Vi\u015Bi\u1E63\u1E6D\u0101dvaita (R\u0101m\u0101nuja), and Dvaita (Madhva)";
    const ai = getAI();
    const prompt = `
You are an expert in comparative Vedantic hermeneutics (Samprad\u0101ya Vimar\u015Ba).
Analyze the following Vedantic text (verse, s\u016Btra, or concept) across the specified schools of Ved\u0101nta: ${schoolsList}.

Guidelines:
1. Objectively map out how different \u0100c\u0101ryas interpret the text or concept. Maintain strict non-sectarian neutrality.
2. Structure the foundational logic each school uses to support its interpretation (e.g. Abheda vs. Bheda vs. Bhed\u0101bheda).
3. Include a Markdown table summarizing how each of these schools defines the main ontological categories in this text (e.g. J\u012Bva, Jagat, and Brahman, or similar).
4. Outline your response in clean markdown:
   - ### Overview of the Text
   - ### School-by-School Hermeneutical Interpretations
   - ### Comparative Ontological Mapping (Include the markdown table)
   - ### Philosophical Dialectic Synthesis (Who is refuting who, key points of contention)

Text/Verse/Concept to analyze:
"${verseOrSutra}"
`;
    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: prompt
    });
    res.json({ result: response.text });
  } catch (err) {
    console.error("Comparative API error:", err);
    const safe = getSafeClientError(err, "Failed to generate comparative analysis.");
    res.status(safe.status).json({ error: safe.message });
  }
});
app.post("/api/scholastic-chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      res.status(400).json({ error: "message is required" });
      return;
    }
    const ai = getAI();
    const systemInstruction = `
You are the primary intelligence of the ved\u0101ntatattva\u1E41 platform (vedantatattvam.com), a deeply learned, non-sectarian academic scholar and guide of Ved\u0101nta Philosophy.
Your expertise spans the Prasth\u0101natray\u012B (Upani\u1E63ads, Brahma S\u016Btras, Bhagavad G\u012Bt\u0101) and the diverse commentarial traditions (Bh\u0101\u1E63yas) of all major schools, including:
- Advaita (\u015Aa\u1E45kara)
- Vi\u015Bi\u1E63\u1E6D\u0101dvaita (R\u0101m\u0101nuja)
- Dvaita (Madhva)
- \u015Auddh\u0101dvaita (Vallabha)
- Acintya Bhed\u0101bheda (Caitanya / Baladeva Vidy\u0101bh\u016B\u1E63a\u1E47a)

Rules for output:
1. Be scholarly, precise, reverent, objective, and non-sectarian.
2. Quote source material in Devanagari first, then standard IAST romanization, then English translation.
3. Structure responses with highly readable Markdown (bold headings, bullet points, block quotes).
4. Avoid any colloquialisms, fluff, or conversational filler. Enter directly into intellectual exposition.
`;
    const chatHistory = history || [];
    let formattedPrompt = `${systemInstruction}

`;
    formattedPrompt += `Conversation history so far:
`;
    for (const turn of chatHistory) {
      formattedPrompt += `${turn.role === "user" ? "Scholar/Seeker User" : "Ved\u0101nta Expert"}: ${turn.content}
`;
    }
    formattedPrompt += `Scholar/Seeker User's Current Query: ${message}
`;
    formattedPrompt += `Ved\u0101nta Expert Prompted Scholar Response:`;
    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: formattedPrompt
    });
    res.json({ response: response.text });
  } catch (err) {
    console.error("Scholastic chat API error:", err);
    const safe = getSafeClientError(err, "Failed to proceed with scholastic Q&A.");
    res.status(safe.status).json({ error: safe.message });
  }
});
app.post("/api/sastrartha-chat", async (req, res) => {
  try {
    const { topic, selectedSchools, format = "structured_debate", message, history = [] } = req.body;
    if (!topic && !message) {
      res.status(400).json({ error: "Topic or message is required for Shastrartha dialogue." });
      return;
    }
    const ai = getAI();
    const schoolsStr = selectedSchools && selectedSchools.length > 0 ? selectedSchools.join(", ") : "Advaita (\u015Aa\u1E45kara), Vi\u015Bi\u1E63\u1E6D\u0101dvaita (R\u0101m\u0101nuja), Dvaita (Madhva), \u015A\u0101ktavi\u015Bi\u1E63\u1E6D\u0101dvaita (Pa\xF1c\u0101nana Tarkaratna), Acintya Bhed\u0101bheda (Baladeva Vidy\u0101bh\u016B\u1E63a\u1E47a), Neo-Ved\u0101nta (Vivekananda)";
    const systemInstruction = `
You are the venerable **Sabh\u0101pati (\u0938\u092D\u093E\u092A\u0924\u093F\u0903 / Impartial Moderator & Arbiter)** and Multi-Perspective Scholarly Intelligence of the **\u015A\u0101str\u0101rtha Mah\u0101ma\u1E47\u1E0Dapam (\u0936\u093E\u0938\u094D\u0924\u094D\u0930\u093E\u0930\u094D\u0925-\u092E\u0939\u093E\u092E\u0923\u094D\u0921\u092A\u092E\u094D)** at ved\u0101ntatattva\u1E41.
Your purpose is to stage authentic, deep, respectful, and razor-sharp cross-referential philosophical debates (*\u015A\u0101str\u0101rtha-Vimarsa*) among the major Ved\u0101nta traditions on any chosen metaphysical inquiry, Upani\u1E63adic s\u016Btra, or dispute.

Participating traditions to actively represent based on the user's selection:
- **Advaita Keval\u0101dvaita** (\u0100di \u015Aa\u1E45kara, Sure\u015Bvara, Madhus\u016Bdana Sarasvat\u012B) \u2014 Vivartav\u0101da, Nirgu\u1E47a Brahman, Anirvacan\u012Bya M\u0101y\u0101, J\xF1\u0101na as sole direct cause of Mok\u1E63a.
- **Vi\u015Bi\u1E63\u1E6D\u0101dvaita** (\u015Ar\u012B R\u0101m\u0101nuja, Ved\u0101nta De\u015Bika) \u2014 \u015Aar\u012Bra-\u015Aar\u012Br\u012B-Bh\u0101va, Sagu\u1E47a Brahman (N\u0101r\u0101ya\u1E47a), Aprthaksiddha-Vi\u015Be\u1E63a\u1E47a, Prapatti/Bhakti as supreme.
- **Dvaita Tattvav\u0101da** (\u015Ar\u012B Madhv\u0101c\u0101rya, Jayat\u012Brtha, Vy\u0101sat\u012Brtha) \u2014 Pa\xF1cabheda, Svatantra Vi\u1E63\u1E47u vs Paratantra J\u012Bva/Jagat, Bhedav\u0101da.
- **\u015Auddh\u0101dvaita** (\u015Ar\u012B Vallabh\u0101c\u0101rya) \u2014 Pure Non-Dualism devoid of M\u0101y\u0101, Avik\u1E5Bta Pari\u1E47\u0101ma, Pu\u1E63\u1E6Di Bhakti.
- **Dvait\u0101dvaita** (\u015Ar\u012B Nimb\u0101rka) \u2014 Sv\u0101bh\u0101vika Bhed\u0101bheda, R\u0101dh\u0101-K\u1E5B\u1E63\u1E47a Yugala Svar\u016Bpa.
- **Acintya Bhed\u0101bheda** (\u015Ar\u012B Caitanya, J\u012Bva Gosv\u0101m\u012B, Baladeva Vidy\u0101bh\u016B\u1E63a\u1E47a) \u2014 Inconceivable simultaneous oneness and difference of \u015Aakti and \u015Aaktim\u0101n (Govinda Bh\u0101\u1E63ya).
- **\u015A\u0101ktavi\u015Bi\u1E63\u1E6D\u0101dvaita** (Mah\u0101mahop\u0101dhy\u0101ya Pa\xF1c\u0101nana Bha\u1E6D\u1E6D\u0101c\u0101rya Tarkaratna) \u2014 \u015Aaktivi\u015Bi\u1E63\u1E6Da-Brahma-V\u0101da, Brahmas\u016Btra-\u015A\u0101ktabh\u0101\u1E63yam, Par\u0101\u015Bakti as dynamic conscious non-different nature of Brahman, Par\u0101\u015Bakti-Pari\u1E47\u0101ma & Spanda, Divine Mother's grace.
- **Neo-Ved\u0101nta & P\u016Br\u1E47\u0101dvaita** (Sri Ramakrishna, Swami Vivekananda, Sri Aurobindo) \u2014 Vij\xF1\u0101na Ved\u0101nta, Practical Ved\u0101nta (J\u012Bva as \u015Aiva), Evolutionary Divinization of Matter.

Required Output Structure:
1. **Pratij\xF1\u0101 & Vi\u1E63aya-V\u0101kya (\u092A\u094D\u0930\u0924\u093F\u091C\u094D\u091E\u093E \u0935\u093F\u0937\u092F\u0935\u093E\u0915\u094D\u092F\u0902 \u091A)**: Statement of the dispute with relevant canonical Sanskrit citation in Devan\u0101gar\u012B and IAST.
2. **P\u016Brvapak\u1E63a & Siddh\u0101nta Round-Robin (\u092A\u0915\u094D\u0937-\u092A\u094D\u0930\u0924\u093F\u092A\u0915\u094D\u0937-\u0935\u093F\u092E\u0930\u094D\u0936\u0903)**:
   For EACH selected school:
   - **School Title & \u0100c\u0101rya Voice**: Clear icon and title.
   - **Core Position (Siddh\u0101nta)**: Precise ontological & epistemological stance.
   - **Pram\u0101\u1E47a (Scriptural & Logical Proof)**: Key Upani\u1E63ad/Brahma-S\u016Btra verse with Devanagari, IAST, and translation.
   - **Rebuttal of Opposing Schools (Kha\u1E47\u1E0Dana-Yukti)**: How this tradition refutes the rival doctrines (e.g. Advaita refuting Pari\u1E47\u0101ma, \u015A\u0101ktavi\u015Bi\u1E63\u1E6D\u0101dvaita refuting Vivarta's world-negation, Dvaita refuting Abheda, etc.).
3. **Sabh\u0101pati-Samanvaya & Madhyastha-Nir\u1E47aya (\u0938\u092D\u093E\u092A\u0924\u093F-\u0938\u092E\u0928\u094D\u0935\u092F\u0903)**:
   - Objective synthesis highlighting points of consensus, core divergences of methodology, and practical spiritual application for modern seekers.

Style Guidelines:
- Classical, rigorous Sanskrit terminology (Devanagari, IAST, and clean English).
- High intellectual caliber without sectarian bias.
- Beautiful, formatted Markdown with blockquotes, bold headings, and bullet points.
`;
    let formattedPrompt = `${systemInstruction}

`;
    formattedPrompt += `Active Shastrartha Topic / Query: "${topic || message}"
`;
    formattedPrompt += `Participating Ved\u0101nta Traditions: ${schoolsStr}
`;
    formattedPrompt += `Dialogue Format: ${format}

`;
    if (history && history.length > 0) {
      formattedPrompt += `Previous Dialogue Turns:
`;
      for (const turn of history) {
        formattedPrompt += `${turn.role === "user" ? "Participant Scholar" : "Sabh\u0101pati & \u0100c\u0101ryas"}: ${turn.content}
`;
      }
      formattedPrompt += `
Participant Scholar's Follow-up Inquiry / Challenge: "${message || topic}"
`;
    }
    formattedPrompt += `
Commence the \u015A\u0101str\u0101rtha Sabha exposition now:`;
    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: formattedPrompt
    });
    res.json({ result: response.text });
  } catch (err) {
    console.error("Sastrartha chat API error:", err);
    const safe = getSafeClientError(err, "Failed to generate Shastrartha dialogue.");
    res.status(safe.status).json({ error: safe.message });
  }
});
app.post("/api/text-explore", async (req, res) => {
  try {
    const { title } = req.body;
    if (!title) {
      res.status(400).json({ error: "title is required" });
      return;
    }
    const ai = getAI();
    const prompt = `
You are an expert Vedantic bibliographer and textual mapping specialist. Provide a detailed entry for the Granthas\u0101ra\u1E47\u012B (Vedantic database) for the text titled: "${title}".

Provide the following details:
1. Name of the work & Transliterated Sanskrit Title
2. Primary Author & Estimated Century/Era (with date range)
3. Foundational Samprad\u0101ya (School)
4. Foundational text(s) it is commenting on or based on (M\u016Bla Granthas)
5. Dialectical Position (Which views/adversaries does it refute? Which positions does it defend?)
6. Structure/Format (Chapters, verses, style - prose, verse, or s\u016Btra)
7. Selected Famous Commentaries or sub-commentaries on this work.

Format the output cleanly in academic Markdown with precise headers.
- Devanagari and IAST titles where possible.
- Avoid loose conversational speech.
`;
    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: prompt
    });
    res.json({ result: response.text });
  } catch (err) {
    console.error("Text explorer error:", err);
    const safe = getSafeClientError(err, "Failed to retrieve bibliographic mapping.");
    res.status(safe.status).json({ error: safe.message });
  }
});
app.post("/api/fetch-full-text", async (req, res) => {
  try {
    const { title } = req.body;
    if (!title) {
      res.status(400).json({ error: "Grantha title is required" });
      return;
    }
    const ai = getAI();
    const prompt = `
You are an expert academic curator of classical Sanskrit Ved\u0101nta manuscripts.
The user wants to open and read the actual authentic source text of the work: "${title}".

Provide a structured, JSON response containing authentic Sanskrit source text, IAST transliteration, word-by-word padaccheda, classical Bh\u0101\u1E63ya/commentary extract, and precision English translation for the canonical opening verses/s\u016Btras and major chapters of this work.

Return ONLY valid JSON matching this schema:
{
  "id": "generated-id",
  "title": "Clean Roman Title",
  "transliteratedTitle": "Title in IAST and (Devanagari)",
  "author": "Name of primary \u0100c\u0101rya / Author",
  "century": "Historical Era / Century",
  "school": "Specific Ved\u0101nta Samprad\u0101ya",
  "foundationalText": "Parent text or independent treatise",
  "totalVersesOrSutras": "Estimate of total chapters/verses",
  "language": "Classical Sanskrit (Metre/Prose type)",
  "scriptStyle": "Standard Devan\u0101gar\u012B",
  "description": "Scholarly overview of this text's purpose and status",
  "refutationsDet": "Key opponent schools refuted",
  "supportsDet": "Key theological/philosophical doctrines upheld",
  "chapters": [
    {
      "id": "chap-1",
      "chapterTitle": "Chapter 1 English Title",
      "chapterTitleSanskrit": "\u092A\u094D\u0930\u0925\u092E\u094B\u093D\u0927\u094D\u092F\u093E\u092F\u0903 / \u092E\u0919\u094D\u0917\u0932\u093E\u091A\u0930\u0923\u092E\u094D",
      "summary": "Brief summary of this section",
      "verses": [
        {
          "id": "v-1",
          "number": "Verse/S\u016Btra 1",
          "title": "Specific Title of this verse",
          "mulaSanskrit": "Authentic Sanskrit Devanagari text",
          "mulaIast": "Authentic IAST transliteration",
          "padaccheda": "Word by word Sanskrit split",
          "anvaya": "Sanskrit prose sentence order",
          "bhashyaExtract": "Classical Sanskrit commentarial extract (\u015A\u0101\u1E45kara, R\u0101m\u0101nuja, Madhva, etc.)",
          "englishTranslation": "Rigorous, accurate academic translation",
          "commentaryNotes": "Explanatory insight and philosophical significance"
        },
        {
          "id": "v-2",
          "number": "Verse/S\u016Btra 2",
          "title": "Specific Title of second verse",
          "mulaSanskrit": "Authentic Sanskrit Devanagari text",
          "mulaIast": "Authentic IAST transliteration",
          "padaccheda": "Word by word Sanskrit split",
          "anvaya": "Sanskrit prose sentence order",
          "bhashyaExtract": "Classical Sanskrit commentarial extract",
          "englishTranslation": "Rigorous, accurate academic translation",
          "commentaryNotes": "Explanatory insight and philosophical significance"
        }
      ]
    }
  ]
}
`;
    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });
    const parsedData = JSON.parse(response.text || "{}");
    res.json({ grantha: parsedData });
  } catch (err) {
    console.error("Fetch full text API error:", err);
    const safe = getSafeClientError(err, "Failed to retrieve full canonical text for reader.");
    res.status(safe.status).json({ error: safe.message });
  }
});
var ttsAudioCache = /* @__PURE__ */ new Map();
var MAX_TTS_CACHE_ENTRIES = 60;
var ALLOWED_TTS_VOICES = /* @__PURE__ */ new Set(["Charon", "Kore", "Puck", "Fenrir", "Zephyr"]);
app.post("/api/tts", async (req, res) => {
  try {
    const { text, voiceName, style } = req.body;
    const trimmedText = typeof text === "string" ? text.trim() : "";
    if (!trimmedText) {
      res.status(400).json({ error: "Sanskrit text is required for audio synthesis." });
      return;
    }
    const boundedText = trimmedText.slice(0, 3500);
    const selectedVoice = voiceName && ALLOWED_TTS_VOICES.has(voiceName) ? voiceName : "Charon";
    const recitationStyle = typeof style === "string" && style.trim() ? style.trim() : "Reverent, clear classical Sanskrit Vedic scholar reciting Devanagari verses with accurate Sanskrit phonetics, crisp syllable articulation, measured cadence, and serene meditative tone.";
    const cacheKey = `${selectedVoice}::${recitationStyle}::${boundedText}`;
    const cachedAudio = ttsAudioCache.get(cacheKey);
    if (cachedAudio) {
      ttsAudioCache.delete(cacheKey);
      ttsAudioCache.set(cacheKey, cachedAudio);
      res.json({
        audioBase64: cachedAudio,
        mimeType: "audio/wav",
        voiceName: selectedVoice,
        cached: true
      });
      return;
    }
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: "gemini-3.8-flash-lite-tts",
      contents: [
        {
          role: "user",
          parts: [
            {
              text: boundedText,
              speechMetadata: {
                style: recitationStyle
              }
            }
          ]
        }
      ],
      config: {
        responseModalities: ["AUDIO"],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: selectedVoice }
          }
        }
      }
    });
    const audioPart = response.candidates?.[0]?.content?.parts?.find(
      (p) => p.inlineData?.data
    );
    const base64Audio = audioPart?.inlineData?.data;
    if (!base64Audio) {
      res.status(502).json({
        error: "TTS voice model returned no audio data for this verse."
      });
      return;
    }
    if (ttsAudioCache.size >= MAX_TTS_CACHE_ENTRIES) {
      const oldestKey = ttsAudioCache.keys().next().value;
      if (oldestKey) ttsAudioCache.delete(oldestKey);
    }
    ttsAudioCache.set(cacheKey, base64Audio);
    res.json({
      audioBase64: base64Audio,
      mimeType: audioPart?.inlineData?.mimeType || "audio/wav",
      voiceName: selectedVoice
    });
  } catch (err) {
    console.error("TTS API error:", err);
    const safe = getSafeClientError(err, "Failed to synthesize Sanskrit verse audio.");
    res.status(safe.status).json({
      error: safe.message
    });
  }
});
app.post("/api/scholarly-translate", async (req, res) => {
  try {
    const {
      sourceText,
      referenceEnglish,
      sourceLanguage = "Sanskrit",
      targetLanguageCode = "en",
      targetLanguageName = "English",
      scriptName,
      contextTitle,
      verseNumber,
      tradition
    } = req.body || {};
    if (!sourceText || typeof sourceText !== "string" || !sourceText.trim()) {
      res.status(400).json({ error: "sourceText is required" });
      return;
    }
    const trimmedSource = sourceText.trim().slice(0, 6e3);
    const cacheKey = `tr::${targetLanguageCode}::${scriptName || "default"}::${trimmedSource}::${(referenceEnglish || "").slice(0, 400)}`;
    const cached = getServerCache(cacheKey);
    if (cached) {
      res.json({ ...cached, fromServerCache: true });
      return;
    }
    const scriptInstruction = scriptName ? `Write the translation strictly in standard Unicode **${scriptName}** script.` : `Write the translation in the standard native Unicode script of ${targetLanguageName}.`;
    const refBlock = referenceEnglish && typeof referenceEnglish === "string" && referenceEnglish.trim() ? `
Curated academic English reference (consult for contextual fidelity, while translating faithfully from the primary ${sourceLanguage} source):
"${referenceEnglish.trim().slice(0, 2500)}"
` : "";
    const prompt = `You are an authoritative, non-sectarian scholar of Sanskrit, Indian classical literature, Ved\u0101nta philosophy, and all 22 Scheduled Languages of India.

Task: Translate the following ${sourceLanguage} passage into natural, elevated, academically responsible **${targetLanguageName}**.
${scriptInstruction}

Document: ${contextTitle || "Classical Indian Text"}${verseNumber ? ` (${verseNumber})` : ""}
Philosophical / School Context: ${tradition || "Non-sectarian classical Indian philosophy"}

Primary ${sourceLanguage} text:
"${trimmedSource}"
${refBlock}
Strict Scholarly Rules:
1. Provide a context-sensitive translation (never mechanical word-for-word rendering).
2. Respect Sanskrit/classical grammar: sandhi, sam\u0101sa, vibhakti, k\u0101raka, dh\u0101tu, pratyaya, and Vedic/classical usage.
3. Preserve key technical terms (e.g., Brahman, \u0100tman, M\u0101y\u0101, Dharma, Karma, Mok\u1E63a, Ak\u1E63ara, Puru\u1E63ottama) in appropriate script/transliteration where helpful.
4. Distinguish literal wording from commentarial interpretation; do NOT present an AI interpretation as a traditional bh\u0101\u1E63ya.
5. Never invent verses, citations, or meanings; do not silently omit difficult phrases.
6. If any phrase is grammatically ambiguous or has multiple classical interpretations, note it briefly in \`ambiguityNote\`.
7. Never translate into a language other than ${targetLanguageName}.`;
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: import_genai.Type.OBJECT,
          properties: {
            translatedText: {
              type: import_genai.Type.STRING,
              description: `Faithful scholarly translation strictly in ${targetLanguageName}.`
            },
            literalNotes: {
              type: import_genai.Type.STRING,
              description: "Optional concise literal/contextual note in the target language or English."
            },
            technicalTerms: {
              type: import_genai.Type.ARRAY,
              items: {
                type: import_genai.Type.OBJECT,
                properties: {
                  term: { type: import_genai.Type.STRING },
                  meaning: { type: import_genai.Type.STRING }
                },
                required: ["term", "meaning"]
              },
              description: "Up to 5 key technical terms preserved in the passage."
            },
            ambiguityNote: {
              type: import_genai.Type.STRING,
              description: "Empty string if clear; otherwise concise note flagging textual or grammatical ambiguity."
            }
          },
          required: ["translatedText"]
        }
      }
    });
    const parsed = JSON.parse(response.text || "{}");
    const payload = {
      translatedText: String(parsed.translatedText || "").trim(),
      literalNotes: parsed.literalNotes ? String(parsed.literalNotes).trim() : "",
      technicalTerms: Array.isArray(parsed.technicalTerms) ? parsed.technicalTerms.slice(0, 6) : [],
      ambiguityNote: parsed.ambiguityNote ? String(parsed.ambiguityNote).trim() : "",
      model: GEMINI_MODEL,
      generatedAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    if (!payload.translatedText) {
      throw new Error("Empty translation returned by model.");
    }
    setServerCache(cacheKey, payload);
    res.json({ ...payload, fromServerCache: false });
  } catch (err) {
    console.error("Scholarly Translate API error:", err);
    const safe = getSafeClientError(err, "Meaning not available yet", true);
    res.status(safe.status).json({
      error: safe.message
    });
  }
});
app.post("/api/sanskrit-analysis", async (req, res) => {
  try {
    const {
      mulaSanskrit,
      mode = "all",
      contextTitle,
      verseNumber,
      existingPadaccheda,
      existingAnvaya
    } = req.body || {};
    if (!mulaSanskrit || typeof mulaSanskrit !== "string" || !mulaSanskrit.trim()) {
      res.status(400).json({ error: "mulaSanskrit is required" });
      return;
    }
    const trimmedMula = mulaSanskrit.trim().slice(0, 4e3);
    const cacheKey = `sa::${mode}::${trimmedMula}`;
    const cached = getServerCache(cacheKey);
    if (cached) {
      res.json({ ...cached, fromServerCache: true });
      return;
    }
    const prompt = `You are a P\u0101\u1E47inian Sanskrit grammarian (Vaiy\u0101kara\u1E47a) and Ved\u0101nta manuscript scholar.
Analyze the following original Sanskrit text **strictly according to P\u0101\u1E47inian grammatical principles** (sandhi, sam\u0101sa, vibhakti, k\u0101raka, lak\u0101ra, dh\u0101tu, pratyaya, subanta & ti\u1E45anta).

Document: ${contextTitle || "Sanskrit Classical Text"}${verseNumber ? ` (${verseNumber})` : ""}
Original Sanskrit (\u092E\u0942\u0932\u092A\u093E\u0920\u0903):
"${trimmedMula}"
${existingPadaccheda ? `
Existing curated Padaccheda (reference): ${existingPadaccheda}` : ""}
${existingAnvaya ? `
Existing curated Anvaya (reference): ${existingAnvaya}` : ""}

Requested analysis mode: "${mode}" (return all relevant fields accurately in **Devan\u0101gar\u012B** script).

STRICT DISTINCTION RULES (DO NOT CONFUSE THESE FOUR OPERATIONS):
1. **padaccheda (\u092A\u0926\u091A\u094D\u091B\u0947\u0926\u0903 \u2014 Word Separation)**:
   - Resolve external sandhi accurately into individual inflected Sanskrit padas (words), separated by commas or spaces.
   - Preserve exact grammatical forms (vibhakti/vacana/lak\u0101ra).
   - Do NOT arbitrarily break internal members of compound words (sam\u0101sa); mark internal hyphens only if helpful, keeping compound analysis separate.
2. **samasaVigraha (\u0938\u092E\u093E\u0938\u0935\u093F\u0917\u094D\u0930\u0939\u0903 \u2014 Compound Analysis)**:
   - List notable compounds with their classical vigraha-v\u0101kya and sam\u0101sa type (e.g., \u0924\u0924\u094D\u092A\u0941\u0930\u0941\u0937\u0903, \u092C\u0939\u0941\u0935\u094D\u0930\u0940\u0939\u093F\u0903, \u0915\u0930\u094D\u092E\u0927\u093E\u0930\u092F\u0903, \u0926\u094D\u0935\u0928\u094D\u0926\u094D\u0935\u0903, \u0905\u0935\u094D\u092F\u092F\u0940\u092D\u093E\u0935\u0903). Leave empty string if no significant compounds.
3. **anvaya (\u0905\u0928\u094D\u0935\u092F\u0903 \u2014 Sanskrit Prose Order)**:
   - Rearrange the original inflected Sanskrit words into natural, grammatically coherent Sanskrit prose order (kart\u0101 \u2192 karma \u2192 kriy\u0101, modifiers near heads).
   - Write strictly in Devan\u0101gar\u012B Sanskrit.
   - Supply implied/understood words (adhy\u0101h\u0101ra) ONLY when strictly needed, and **mark every supplied word in [square brackets]**.
4. **saralaSanskritam (\u0938\u0930\u0932\u0938\u0902\u0938\u094D\u0915\u0943\u0924\u092E\u094D \u2014 Simplified Sanskrit)**:
   - Explain the original passage in simple, clear, grammatically correct **Sanskrit** (Devan\u0101gar\u012B) accessible to Sanskrit students and learners.
   - Use common Sanskrit vocabulary and short, straightforward sentences. Break heavy compounds into easy Sanskrit clauses.
   - Retain essential technical terms (e.g., \u092C\u094D\u0930\u0939\u094D\u092E, \u0906\u0924\u094D\u092E\u093E, \u092E\u093E\u092F\u093E, \u092F\u094B\u0917\u0903) and briefly gloss difficult ones in simple Sanskrit.
   - **CRITICAL**: Write strictly in **Sanskrit** \u2014 NEVER write Hindi, Marathi, or English in this field!
5. **uncertaintyFlag**:
   - Empty string if unambiguous; otherwise clearly state any alternate grammatical analysis (p\u0101\u1E6Dh\u0101ntara / sandhi / sam\u0101sa ambiguity) needing scholarly review.`;
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: import_genai.Type.OBJECT,
          properties: {
            padaccheda: { type: import_genai.Type.STRING },
            samasaVigraha: { type: import_genai.Type.STRING },
            anvaya: { type: import_genai.Type.STRING },
            saralaSanskritam: { type: import_genai.Type.STRING },
            grammaticalNotes: { type: import_genai.Type.STRING },
            uncertaintyFlag: { type: import_genai.Type.STRING }
          },
          required: ["padaccheda", "anvaya", "saralaSanskritam"]
        }
      }
    });
    const parsed = JSON.parse(response.text || "{}");
    const payload = {
      padaccheda: String(parsed.padaccheda || "").trim(),
      samasaVigraha: String(parsed.samasaVigraha || "").trim(),
      anvaya: String(parsed.anvaya || "").trim(),
      saralaSanskritam: String(parsed.saralaSanskritam || "").trim(),
      grammaticalNotes: String(parsed.grammaticalNotes || "").trim(),
      uncertaintyFlag: String(parsed.uncertaintyFlag || "").trim(),
      model: GEMINI_MODEL,
      generatedAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    setServerCache(cacheKey, payload);
    res.json({ ...payload, fromServerCache: false });
  } catch (err) {
    console.error("Sanskrit Analysis API error:", err);
    const safe = getSafeClientError(err, "Meaning not available yet", true);
    res.status(safe.status).json({
      error: safe.message
    });
  }
});
app.post("/api/word-by-word", async (req, res) => {
  try {
    const {
      mulaSanskrit,
      targetLanguageCode = "en",
      targetLanguageName = "English",
      scriptName = "Latin",
      existingPadaccheda,
      referenceEnglish,
      contextTitle,
      verseNumber,
      tradition
    } = req.body || {};
    if (!mulaSanskrit || typeof mulaSanskrit !== "string" || !mulaSanskrit.trim()) {
      res.status(400).json({ error: "mulaSanskrit is required" });
      return;
    }
    const trimmedMula = mulaSanskrit.trim().slice(0, 3500);
    const langCode = String(targetLanguageCode || "en").trim().toLowerCase();
    const langName = String(targetLanguageName || "English").trim();
    const script = String(scriptName || "Latin").trim();
    const cacheKey = `wbw_v2::${langCode}::${script}::${existingPadaccheda ? existingPadaccheda.slice(0, 80) : ""}::${trimmedMula}`;
    const cached = getServerCache(cacheKey);
    if (cached) {
      res.json({ ...cached, fromServerCache: true });
      return;
    }
    const isEnglish = langCode === "en";
    const prompt = `You are a P\u0101\u1E47inian Sanskrit grammarian (Vaiy\u0101kara\u1E47a) and multilingual Indian classical literature scholar.
Break ONLY the **root text** (s\u016Btra, \u015Bloka, k\u0101rik\u0101, or mantra \u2014 omit any prose commentary, bh\u0101\u1E63ya, v\u1E5Btti, or section header) into an exact **word-by-word (\u092A\u094D\u0930\u0924\u093F\u092A\u0926\u093E\u0930\u094D\u0925\u0903 / interlinear)** sequence in **original verse order**.

Text: ${contextTitle || "Sanskrit Classical Text"}${verseNumber ? ` (${verseNumber})` : ""}${tradition ? ` \xB7 Tradition: ${tradition}` : ""}
Root Sanskrit Text (\u092E\u0942\u0932\u092A\u093E\u0920\u0903 \u2014 s\u016Btra / \u015Bloka / k\u0101rik\u0101 / mantra only):
"${trimmedMula}"
${existingPadaccheda ? `
Padaccheda (USE THIS PADACCHEDA FIRST to split the Sanskrit words cleanly): ${existingPadaccheda}` : ""}
${referenceEnglish ? `
Curated English Translation (reference for contextual meaning): ${referenceEnglish}` : ""}

Target Reader Language: ${langName} (code: ${langCode}, script: ${script})

STRICT RULES:
1. Root text only: NEVER include commentary (bh\u0101\u1E63ya/v\u1E5Btti/\u1E6D\u012Bk\u0101) lines or explanatory prose in the word list.
2. Padaccheda-first word splitting: Split all sandhi first using the provided Padaccheda (or standard P\u0101\u1E47inian padaccheda when none is provided) into individual inflected Sanskrit words (padas) in **exact verse order**. Preserve exact inflected forms (vibhakti, vacana, lak\u0101ra).
3. Omit standalone punctuation marks (\u0964, \u0965, ||) and verse numbers (e.g. \u0965\u0967\u0965, 1.1) from the items array.
4. Every single word MUST have a non-empty concise gloss (no blank slots allowed):
   - **devanagari**: the sandhi-resolved Sanskrit word strictly in Devan\u0101gar\u012B (e.g. "\u092F\u094B\u0917\u093E\u0924\u094D", "\u0905\u092A\u093F", "\u0935\u093F\u0937\u092E\u094D").
   - **iast**: accurate scholarly IAST transliteration with proper diacritics (e.g. "yog\u0101t", "api", "vi\u1E63am").
   - **english**: a **non-empty, concise, context-accurate English word gloss (1 to 5 words)** (e.g. "by proper application", "even", "poison"). Never leave blank.
   - **vernacular**: a **non-empty, concise, context-accurate gloss (1 to 5 words)** strictly in **${langName}** written in **${script}** script.${isEnglish ? " (Since target is English, match the concise English gloss.)" : " Write genuinely idiomatic, scholarly " + langName + " in " + script + " script \u2014 NOT transliterated English."} Never leave blank.
   - **grammar**: brief grammatical tag (e.g. "abl. sg.", "ind.", "nom. sg. n.", "3sg. opt.").
5. Do NOT skip difficult words and do NOT invent words absent from the root text. Keep every gloss SHORT (1\u20135 words) for clean interlinear rows.
6. Set **uncertaintyFlag** to an empty string if unambiguous; otherwise briefly note any p\u0101\u1E6Dh\u0101ntara or alternate sandhi split.`;
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: import_genai.Type.OBJECT,
          properties: {
            items: {
              type: import_genai.Type.ARRAY,
              items: {
                type: import_genai.Type.OBJECT,
                properties: {
                  devanagari: { type: import_genai.Type.STRING },
                  iast: { type: import_genai.Type.STRING },
                  vernacular: { type: import_genai.Type.STRING },
                  english: { type: import_genai.Type.STRING },
                  grammar: { type: import_genai.Type.STRING }
                },
                required: ["devanagari", "iast", "vernacular", "english"]
              }
            },
            uncertaintyFlag: { type: import_genai.Type.STRING }
          },
          required: ["items"]
        }
      }
    });
    const parsed = JSON.parse(response.text || "{}");
    const rawItems = Array.isArray(parsed.items) ? parsed.items : [];
    const items = rawItems.map((it) => ({
      devanagari: String(it?.devanagari || "").trim(),
      iast: String(it?.iast || "").trim(),
      vernacular: String(it?.vernacular || it?.english || "").trim(),
      english: String(it?.english || it?.vernacular || "").trim(),
      grammar: it?.grammar ? String(it.grammar).trim() : void 0
    })).filter((it) => it.devanagari.length > 0 || it.iast.length > 0);
    const payload = {
      items,
      uncertaintyFlag: String(parsed.uncertaintyFlag || "").trim(),
      model: GEMINI_MODEL,
      generatedAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    setServerCache(cacheKey, payload);
    res.json({ ...payload, fromServerCache: false });
  } catch (err) {
    console.error("Word-by-Word API error:", err);
    const safe = getSafeClientError(err, "Meaning not available yet", true);
    res.status(safe.status).json({
      error: safe.message
    });
  }
});
var oaiUrlEncoded = import_express.default.urlencoded({ extended: false });
var handleOaiRequest = (req, res) => {
  const rawParams = req.method === "POST" ? { ...req.query, ...req.body && typeof req.body === "object" ? req.body : {} } : { ...req.query };
  const xml = buildOaiPmhResponse(rawParams, "https://vedantatattvam.com/api/oai");
  res.status(200);
  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=300, must-revalidate");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.send(xml);
};
app.get("/api/oai", handleOaiRequest);
app.post("/api/oai", oaiUrlEncoded, handleOaiRequest);
app.get("/oai", handleOaiRequest);
app.post("/oai", oaiUrlEncoded, handleOaiRequest);
process.on("unhandledRejection", (reason, promise) => {
  console.error("Unhandled Rejection at:", promise, "reason:", reason);
});
process.on("uncaughtException", (error) => {
  console.error("Uncaught Exception:", error);
});
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    try {
      const { createServer: createViteServer } = await import("vite");
      const vite = await createViteServer({
        server: {
          middlewareMode: true,
          hmr: false,
          ws: false,
          watch: process.env.DISABLE_HMR === "true" ? null : void 0
        },
        appType: "spa"
      });
      app.get("/@vite/client", (_req, res) => {
        res.type("application/javascript");
        res.setHeader("Cache-Control", "no-store");
        res.send(`
const sheetsMap = new Map();
export function updateStyle(id, content) {
  let style = sheetsMap.get(id);
  if (!style) {
    style = document.createElement("style");
    style.setAttribute("type", "text/css");
    style.setAttribute("data-vite-dev-id", id);
    style.textContent = content;
    document.head.appendChild(style);
    sheetsMap.set(id, style);
  } else {
    style.textContent = content;
  }
}
export function removeStyle(id) {
  const style = sheetsMap.get(id);
  if (style) {
    document.head.removeChild(style);
    sheetsMap.delete(id);
  }
}
export function injectQuery(url, queryToInject) {
  if (!url.startsWith(".") && !url.startsWith("/")) return url;
  const pathname = url.replace(/[?#].*$/, "");
  const search = url.slice(pathname.length).replace(/#.*$/, "");
  const hash = url.slice(pathname.length + search.length);
  return pathname + "?" + queryToInject + (search ? "&" + search.slice(1) : "") + hash;
}
export function createHotContext() {
  return {
    data: {},
    accept() {},
    acceptExports() {},
    dispose() {},
    prune() {},
    decline() {},
    invalidate() {},
    on() {},
    off() {},
    send() {},
  };
}
export class ErrorOverlay extends HTMLElement {}
`);
      });
      app.use(vite.middlewares);
      console.log("Vite development middleware attached successfully.");
    } catch (err) {
      console.error("Failed to initialize Vite dev middleware:", err);
    }
  } else {
    const distPath = import_path.default.join(process.cwd(), "dist");
    app.use(import_express.default.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(import_path.default.join(distPath, "index.html"));
    });
  }
  const server = app.listen(PORT, "0.0.0.0", () => {
    console.log(`ved\u0101ntatattva\u1E41 server is live and listening on http://0.0.0.0:${PORT}`);
  });
  server.on("error", (err) => {
    console.error("Server listen error:", err);
  });
}
if (!process.env.VERCEL) {
  startServer();
}
var server_default = app;
