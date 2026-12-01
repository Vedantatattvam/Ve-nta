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
import_dotenv.default.config();
var GEMINI_MODEL = "gemini-2.5-flash";
var aiClient = null;
function getAI() {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is required but not set in prompt or environment secrets.");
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
    res.status(500).json({ error: err.message || "Failed to process OCR correction." });
  }
});
app.post("/api/translate", async (req, res) => {
  try {
    const { text, context } = req.body;
    if (!text) {
      res.status(400).json({ error: "Sanskrit text is required" });
      return;
    }
    const ai = getAI();
    const prompt = `
You are a deeply learned, non-sectarian scholar of Ved\u0101nta Philosophy.
Translate the following complex Vedantic Sanskrit text (Upani\u1E63adic verse, s\u016Btra, or commentarial Bh\u0101\u1E63ya) into rigorous academic English.
Optional user context or specific text reference: "${context || "None provided"}"

Guidelines:
1. Use scholarly English with strict metaphysical precision.
2. Do not dilute core metaphysical concepts with loose Western religious equivalents (e.g. avoid using "Soul" for \u0100tman, "God" for Brahman, or "Hell" for Na\u015Bvara worlds, unless strictly defining them in an ontological context).
3. Identify and generate an "Ontological Vocabulary Glossary" of key Sanskrit technical terms used in the text. Provide their standard IAST transliteration, followed by a brief precise definition (e.g., Brahman, J\u012Bva, Jagat, M\u0101y\u0101, Mok\u1E63a, etc.).
4. Format the output with:
   - ### Devanagari & IAST Transliteration
   - ### Precision Academic English Translation
   - ### Ontological Vocabulary Glossary
   - ### Exegetical Commentary (academic philosophy summary)

Here is the Sanskrit text to translate:
"${text}"
`;
    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: prompt
    });
    res.json({ result: response.text });
  } catch (err) {
    console.error("Translation API error:", err);
    res.status(500).json({ error: err.message || "Failed to finalize the translation." });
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
    res.status(500).json({ error: err.message || "Failed to generate comparative analysis." });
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
    res.status(500).json({ error: err.message || "Failed to proceed with scholastic Q&A." });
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
    res.status(500).json({ error: err.message || "Failed to generate Shastrartha dialogue." });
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
    res.status(500).json({ error: err.message || "Failed to retrieve bibliographic mapping." });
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
    res.status(500).json({ error: err.message || "Failed to retrieve full canonical text for reader." });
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
    const statusCode = typeof err?.status === "number" && err.status >= 400 && err.status < 600 ? err.status : 500;
    res.status(statusCode).json({
      error: err?.message || "Failed to synthesize Sanskrit verse audio."
    });
  }
});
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
        server: { middlewareMode: true },
        appType: "spa"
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
