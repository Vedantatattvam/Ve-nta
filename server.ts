import express from "express";
import type { Request, Response } from "express";
import path from "path";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";
import { buildOaiPmhResponse } from "./src/lib/oaiPmhHandler";

dotenv.config();

const GEMINI_MODEL = "gemini-4-hydrogen";

// In-memory server-side LRU cache for scholarly translations & Sanskrit analyses
const MAX_SERVER_CACHE_ENTRIES = 600;
const serverTranslationCache = new Map<string, { payload: any; cachedAt: number }>();

function getServerCache(key: string) {
  const hit = serverTranslationCache.get(key);
  if (!hit) return null;
  // Refresh LRU order
  serverTranslationCache.delete(key);
  serverTranslationCache.set(key, hit);
  return hit.payload;
}

function setServerCache(key: string, payload: any) {
  if (serverTranslationCache.size >= MAX_SERVER_CACHE_ENTRIES) {
    const oldest = serverTranslationCache.keys().next().value;
    if (oldest) serverTranslationCache.delete(oldest);
  }
  serverTranslationCache.set(key, { payload, cachedAt: Date.now() });
}

let aiClient: GoogleGenAI | null = null;

function isKeyOrConfigError(err: any): boolean {
  const msg = String(err?.message || err || "");
  return /ai_service_unavailable|api[\s_-]?key|gemini|env|secret|credential|unauthorized|forbidden|permission_denied|unauthenticated|not configured|not set in prompt|quota|billing|key_invalid|invalid key/i.test(
    msg
  );
}

function getSafeClientError(
  err: any,
  fallback: string,
  preferUnavailableMeaning = false
): { status: number; message: string } {
  if (preferUnavailableMeaning || isKeyOrConfigError(err)) {
    return { status: 503, message: "Meaning not available yet" };
  }
  const rawStatus =
    typeof err?.status === "number" && err.status >= 400 && err.status < 600
      ? err.status
      : 500;
  return { status: rawStatus, message: fallback };
}

function getAI(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("AI_SERVICE_UNAVAILABLE");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

const app = express();
const PORT = 3000;

app.use(express.json());

// API: Health Check
app.get("/api/health", (_req: Request, res: Response) => {
  res.json({ status: "ok", service: "vedantatattvam", timestamp: new Date().toISOString() });
});

// API: OCR Correction & Textual Curation
app.post("/api/ocr-correct", async (req: Request, res: Response) => {
  try {
    const { rawText } = req.body;
    if (!rawText) {
      res.status(400).json({ error: "rawText is required" });
      return;
    }

    const ai = getAI();
    const prompt = `
You are an expert Sanskrit manuscript preservation scholar and expert in Sanskrit grammar (Vyākaraṇa) and Vedānta.
Review the following raw OCR-generated Sanskrit text, which might contain transcription errors, missing visargas/anusvaras, word-joining/splitting (Sandhi) issues, or digitized formatting artifacts.

Perform the following:
1. Provide the corrected Devanagari text.
2. Provide the standard, precise academic IAST romanization.
3. Detail each adjustment made (e.g., corrected from X to Y, added missing visarga, fixed spelling) in brackets/bullets.
4. Flag any uncertain corrections or alternative readings (pāṭhāntara) in brackets.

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
      contents: prompt,
    });

    res.json({ result: response.text });
  } catch (err: any) {
    console.error("OCR API error:", err);
    const safe = getSafeClientError(err, "Failed to process OCR correction.");
    res.status(safe.status).json({ error: safe.message });
  }
});

// API: Precision Translation & Ontological Exegesis (supports English default + all 22 Scheduled Languages)
app.post("/api/translate", async (req: Request, res: Response) => {
  try {
    const { text, context, targetLanguageName, scriptName, includeSanskritLayers } = req.body;
    if (!text) {
      res.status(400).json({ error: "Sanskrit text is required" });
      return;
    }

    const langLabel =
      typeof targetLanguageName === "string" && targetLanguageName.trim()
        ? targetLanguageName.trim()
        : "English";
    const scriptDirective =
      typeof scriptName === "string" && scriptName.trim()
        ? ` Write strictly in the ${scriptName.trim()} script.`
        : "";
    const extraLayers = includeSanskritLayers
      ? `
   - ### पदच्छेदः (Padaccheda — Word Separation)
   - ### अन्वयः (Anvaya — Sanskrit Prose Order in Devanāgarī, marking supplied words in [square brackets])
   - ### सरलसंस्कृतम् (Sarala Saṁskṛtam — Simplified, grammatically correct Sanskrit)`
      : "";

    const ai = getAI();
    const prompt = `
You are a deeply learned, non-sectarian scholar of Vedānta Philosophy, Pāṇinian grammar, and Indian classical literature.
Translate the following passage into rigorous, context-sensitive **${langLabel}**.${scriptDirective}
Optional user context or specific text reference: "${context || "None provided"}"

Guidelines:
1. Respect sandhi, samāsa, vibhakti, kāraka, dhātu, pratyaya, and Vedic/classical registers.
2. Preserve core Sanskrit philosophical terminology (e.g. Ātman, Brahman, Māyā, Mokṣa, Dharma, Akṣara, Puruṣottama) rather than diluting with loose equivalents.
3. Distinguish original author's literal meaning from later commentarial interpretations; respect Advaita, Viśiṣṭādvaita, Dvaita, Sāṅkhya, Yoga, Nyāya, Vaiśeṣika, and Mīmāṁsā traditions equally.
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
      contents: prompt,
    });

    res.json({ result: response.text });
  } catch (err: any) {
    console.error("Translation API error:", err);
    const safe = getSafeClientError(err, "Meaning not available yet", true);
    res.status(safe.status).json({ error: safe.message });
  }
});

// API: Comparative Analysis (Sampradāya Vimarśa)
app.post("/api/comparative-analysis", async (req: Request, res: Response) => {
  try {
    const { verseOrSutra, selectedSchools } = req.body;
    if (!verseOrSutra) {
      res.status(400).json({ error: "verseOrSutra is required" });
      return;
    }

    const schoolsList = selectedSchools && selectedSchools.length > 0 
      ? selectedSchools.join(", ") 
      : "Advaita (Śaṅkara), Viśiṣṭādvaita (Rāmānuja), and Dvaita (Madhva)";

    const ai = getAI();
    const prompt = `
You are an expert in comparative Vedantic hermeneutics (Sampradāya Vimarśa).
Analyze the following Vedantic text (verse, sūtra, or concept) across the specified schools of Vedānta: ${schoolsList}.

Guidelines:
1. Objectively map out how different Ācāryas interpret the text or concept. Maintain strict non-sectarian neutrality.
2. Structure the foundational logic each school uses to support its interpretation (e.g. Abheda vs. Bheda vs. Bhedābheda).
3. Include a Markdown table summarizing how each of these schools defines the main ontological categories in this text (e.g. Jīva, Jagat, and Brahman, or similar).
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
      contents: prompt,
    });

    res.json({ result: response.text });
  } catch (err: any) {
    console.error("Comparative API error:", err);
    const safe = getSafeClientError(err, "Failed to generate comparative analysis.");
    res.status(safe.status).json({ error: safe.message });
  }
});

// API: Scholastic Academic Q&A (Deep Scholar Chat)
app.post("/api/scholastic-chat", async (req: Request, res: Response) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      res.status(400).json({ error: "message is required" });
      return;
    }

    const ai = getAI();
    
    // Construct system instructions and feed conversational history
    // Since we want standard response generation with history, let's assemble it carefully.
    const systemInstruction = `
You are the primary intelligence of the vedāntatattvaṁ platform (vedantatattvam.com), a deeply learned, non-sectarian academic scholar and guide of Vedānta Philosophy.
Your expertise spans the Prasthānatrayī (Upaniṣads, Brahma Sūtras, Bhagavad Gītā) and the diverse commentarial traditions (Bhāṣyas) of all major schools, including:
- Advaita (Śaṅkara)
- Viśiṣṭādvaita (Rāmānuja)
- Dvaita (Madhva)
- Śuddhādvaita (Vallabha)
- Acintya Bhedābheda (Caitanya / Baladeva Vidyābhūṣaṇa)

Rules for output:
1. Be scholarly, precise, reverent, objective, and non-sectarian.
2. Quote source material in Devanagari first, then standard IAST romanization, then English translation.
3. Structure responses with highly readable Markdown (bold headings, bullet points, block quotes).
4. Avoid any colloquialisms, fluff, or conversational filler. Enter directly into intellectual exposition.
`;

    const chatHistory = history || [];
    
    // Format the prompt containing history and system instructions
    let formattedPrompt = `${systemInstruction}\n\n`;
    formattedPrompt += `Conversation history so far:\n`;
    for (const turn of chatHistory) {
      formattedPrompt += `${turn.role === "user" ? "Scholar/Seeker User" : "Vedānta Expert"}: ${turn.content}\n`;
    }
    formattedPrompt += `Scholar/Seeker User's Current Query: ${message}\n`;
    formattedPrompt += `Vedānta Expert Prompted Scholar Response:`;

    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: formattedPrompt,
    });

    res.json({ response: response.text });
  } catch (err: any) {
    console.error("Scholastic chat API error:", err);
    const safe = getSafeClientError(err, "Failed to proceed with scholastic Q&A.");
    res.status(safe.status).json({ error: safe.message });
  }
});

// API: Cross-Sampradaya AI Shastrartha Chatbot & Dialectical Arena
app.post("/api/sastrartha-chat", async (req: Request, res: Response) => {
  try {
    const { topic, selectedSchools, format = "structured_debate", message, history = [] } = req.body;
    
    if (!topic && !message) {
      res.status(400).json({ error: "Topic or message is required for Shastrartha dialogue." });
      return;
    }

    const ai = getAI();
    const schoolsStr = (selectedSchools && selectedSchools.length > 0) 
      ? selectedSchools.join(", ") 
      : "Advaita (Śaṅkara), Viśiṣṭādvaita (Rāmānuja), Dvaita (Madhva), Śāktaviśiṣṭādvaita (Pañcānana Tarkaratna), Acintya Bhedābheda (Baladeva Vidyābhūṣaṇa), Neo-Vedānta (Vivekananda)";

    const systemInstruction = `
You are the venerable **Sabhāpati (सभापतिः / Impartial Moderator & Arbiter)** and Multi-Perspective Scholarly Intelligence of the **Śāstrārtha Mahāmaṇḍapam (शास्त्रार्थ-महामण्डपम्)** at vedāntatattvaṁ.
Your purpose is to stage authentic, deep, respectful, and razor-sharp cross-referential philosophical debates (*Śāstrārtha-Vimarsa*) among the major Vedānta traditions on any chosen metaphysical inquiry, Upaniṣadic sūtra, or dispute.

Participating traditions to actively represent based on the user's selection:
- **Advaita Kevalādvaita** (Ādi Śaṅkara, Sureśvara, Madhusūdana Sarasvatī) — Vivartavāda, Nirguṇa Brahman, Anirvacanīya Māyā, Jñāna as sole direct cause of Mokṣa.
- **Viśiṣṭādvaita** (Śrī Rāmānuja, Vedānta Deśika) — Śarīra-Śarīrī-Bhāva, Saguṇa Brahman (Nārāyaṇa), Aprthaksiddha-Viśeṣaṇa, Prapatti/Bhakti as supreme.
- **Dvaita Tattvavāda** (Śrī Madhvācārya, Jayatīrtha, Vyāsatīrtha) — Pañcabheda, Svatantra Viṣṇu vs Paratantra Jīva/Jagat, Bhedavāda.
- **Śuddhādvaita** (Śrī Vallabhācārya) — Pure Non-Dualism devoid of Māyā, Avikṛta Pariṇāma, Puṣṭi Bhakti.
- **Dvaitādvaita** (Śrī Nimbārka) — Svābhāvika Bhedābheda, Rādhā-Kṛṣṇa Yugala Svarūpa.
- **Acintya Bhedābheda** (Śrī Caitanya, Jīva Gosvāmī, Baladeva Vidyābhūṣaṇa) — Inconceivable simultaneous oneness and difference of Śakti and Śaktimān (Govinda Bhāṣya).
- **Śāktaviśiṣṭādvaita** (Mahāmahopādhyāya Pañcānana Bhaṭṭācārya Tarkaratna) — Śaktiviśiṣṭa-Brahma-Vāda, Brahmasūtra-Śāktabhāṣyam, Parāśakti as dynamic conscious non-different nature of Brahman, Parāśakti-Pariṇāma & Spanda, Divine Mother's grace.
- **Neo-Vedānta & Pūrṇādvaita** (Sri Ramakrishna, Swami Vivekananda, Sri Aurobindo) — Vijñāna Vedānta, Practical Vedānta (Jīva as Śiva), Evolutionary Divinization of Matter.

Required Output Structure:
1. **Pratijñā & Viṣaya-Vākya (प्रतिज्ञा विषयवाक्यं च)**: Statement of the dispute with relevant canonical Sanskrit citation in Devanāgarī and IAST.
2. **Pūrvapakṣa & Siddhānta Round-Robin (पक्ष-प्रतिपक्ष-विमर्शः)**:
   For EACH selected school:
   - **School Title & Ācārya Voice**: Clear icon and title.
   - **Core Position (Siddhānta)**: Precise ontological & epistemological stance.
   - **Pramāṇa (Scriptural & Logical Proof)**: Key Upaniṣad/Brahma-Sūtra verse with Devanagari, IAST, and translation.
   - **Rebuttal of Opposing Schools (Khaṇḍana-Yukti)**: How this tradition refutes the rival doctrines (e.g. Advaita refuting Pariṇāma, Śāktaviśiṣṭādvaita refuting Vivarta's world-negation, Dvaita refuting Abheda, etc.).
3. **Sabhāpati-Samanvaya & Madhyastha-Nirṇaya (सभापति-समन्वयः)**:
   - Objective synthesis highlighting points of consensus, core divergences of methodology, and practical spiritual application for modern seekers.

Style Guidelines:
- Classical, rigorous Sanskrit terminology (Devanagari, IAST, and clean English).
- High intellectual caliber without sectarian bias.
- Beautiful, formatted Markdown with blockquotes, bold headings, and bullet points.
`;

    let formattedPrompt = `${systemInstruction}\n\n`;
    formattedPrompt += `Active Shastrartha Topic / Query: "${topic || message}"\n`;
    formattedPrompt += `Participating Vedānta Traditions: ${schoolsStr}\n`;
    formattedPrompt += `Dialogue Format: ${format}\n\n`;

    if (history && history.length > 0) {
      formattedPrompt += `Previous Dialogue Turns:\n`;
      for (const turn of history) {
        formattedPrompt += `${turn.role === "user" ? "Participant Scholar" : "Sabhāpati & Ācāryas"}: ${turn.content}\n`;
      }
      formattedPrompt += `\nParticipant Scholar's Follow-up Inquiry / Challenge: "${message || topic}"\n`;
    }

    formattedPrompt += `\nCommence the Śāstrārtha Sabha exposition now:`;

    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: formattedPrompt,
    });

    res.json({ result: response.text });
  } catch (err: any) {
    console.error("Sastrartha chat API error:", err);
    const safe = getSafeClientError(err, "Failed to generate Shastrartha dialogue.");
    res.status(safe.status).json({ error: safe.message });
  }
});

// API: Textual Mapping (Granthasāraṇī Lookup)
app.post("/api/text-explore", async (req: Request, res: Response) => {
  try {
    const { title } = req.body;
    if (!title) {
      res.status(400).json({ error: "title is required" });
      return;
    }

    const ai = getAI();
    const prompt = `
You are an expert Vedantic bibliographer and textual mapping specialist. Provide a detailed entry for the Granthasāraṇī (Vedantic database) for the text titled: "${title}".

Provide the following details:
1. Name of the work & Transliterated Sanskrit Title
2. Primary Author & Estimated Century/Era (with date range)
3. Foundational Sampradāya (School)
4. Foundational text(s) it is commenting on or based on (Mūla Granthas)
5. Dialectical Position (Which views/adversaries does it refute? Which positions does it defend?)
6. Structure/Format (Chapters, verses, style - prose, verse, or sūtra)
7. Selected Famous Commentaries or sub-commentaries on this work.

Format the output cleanly in academic Markdown with precise headers.
- Devanagari and IAST titles where possible.
- Avoid loose conversational speech.
`;

    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: prompt,
    });

    res.json({ result: response.text });
  } catch (err: any) {
    console.error("Text explorer error:", err);
    const safe = getSafeClientError(err, "Failed to retrieve bibliographic mapping.");
    res.status(safe.status).json({ error: safe.message });
  }
});

// API: Dynamic Full Text Reader Generation (Grantha Reader)
app.post("/api/fetch-full-text", async (req: Request, res: Response) => {
  try {
    const { title } = req.body;
    if (!title) {
      res.status(400).json({ error: "Grantha title is required" });
      return;
    }

    const ai = getAI();
    const prompt = `
You are an expert academic curator of classical Sanskrit Vedānta manuscripts.
The user wants to open and read the actual authentic source text of the work: "${title}".

Provide a structured, JSON response containing authentic Sanskrit source text, IAST transliteration, word-by-word padaccheda, classical Bhāṣya/commentary extract, and precision English translation for the canonical opening verses/sūtras and major chapters of this work.

Return ONLY valid JSON matching this schema:
{
  "id": "generated-id",
  "title": "Clean Roman Title",
  "transliteratedTitle": "Title in IAST and (Devanagari)",
  "author": "Name of primary Ācārya / Author",
  "century": "Historical Era / Century",
  "school": "Specific Vedānta Sampradāya",
  "foundationalText": "Parent text or independent treatise",
  "totalVersesOrSutras": "Estimate of total chapters/verses",
  "language": "Classical Sanskrit (Metre/Prose type)",
  "scriptStyle": "Standard Devanāgarī",
  "description": "Scholarly overview of this text's purpose and status",
  "refutationsDet": "Key opponent schools refuted",
  "supportsDet": "Key theological/philosophical doctrines upheld",
  "chapters": [
    {
      "id": "chap-1",
      "chapterTitle": "Chapter 1 English Title",
      "chapterTitleSanskrit": "प्रथमोऽध्यायः / मङ्गलाचरणम्",
      "summary": "Brief summary of this section",
      "verses": [
        {
          "id": "v-1",
          "number": "Verse/Sūtra 1",
          "title": "Specific Title of this verse",
          "mulaSanskrit": "Authentic Sanskrit Devanagari text",
          "mulaIast": "Authentic IAST transliteration",
          "padaccheda": "Word by word Sanskrit split",
          "anvaya": "Sanskrit prose sentence order",
          "bhashyaExtract": "Classical Sanskrit commentarial extract (Śāṅkara, Rāmānuja, Madhva, etc.)",
          "englishTranslation": "Rigorous, accurate academic translation",
          "commentaryNotes": "Explanatory insight and philosophical significance"
        },
        {
          "id": "v-2",
          "number": "Verse/Sūtra 2",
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
        responseMimeType: "application/json",
      },
    });

    const parsedData = JSON.parse(response.text || "{}");
    res.json({ grantha: parsedData });
  } catch (err: any) {
    console.error("Fetch full text API error:", err);
    const safe = getSafeClientError(err, "Failed to retrieve full canonical text for reader.");
    res.status(safe.status).json({ error: safe.message });
  }
});



// In-memory LRU cache for Sanskrit TTS WAV clips
const ttsAudioCache = new Map<string, string>();
const MAX_TTS_CACHE_ENTRIES = 60;
const ALLOWED_TTS_VOICES = new Set(["Charon", "Kore", "Puck", "Fenrir", "Zephyr"]);

// API: High-Quality Sanskrit Text-to-Speech (Gemini TTS)
app.post("/api/tts", async (req: Request, res: Response) => {
  try {
    const { text, voiceName, style } = req.body as {
      text?: string;
      voiceName?: string;
      style?: string;
    };

    const trimmedText = typeof text === "string" ? text.trim() : "";
    if (!trimmedText) {
      res.status(400).json({ error: "Sanskrit text is required for audio synthesis." });
      return;
    }

    const boundedText = trimmedText.slice(0, 3500);
    const selectedVoice =
      voiceName && ALLOWED_TTS_VOICES.has(voiceName) ? voiceName : "Charon";
    const recitationStyle =
      typeof style === "string" && style.trim()
        ? style.trim()
        : "Reverent, clear classical Sanskrit Vedic scholar reciting Devanagari verses with accurate Sanskrit phonetics, crisp syllable articulation, measured cadence, and serene meditative tone.";

    const cacheKey = `${selectedVoice}::${recitationStyle}::${boundedText}`;
    const cachedAudio = ttsAudioCache.get(cacheKey);
    if (cachedAudio) {
      // Refresh LRU position
      ttsAudioCache.delete(cacheKey);
      ttsAudioCache.set(cacheKey, cachedAudio);
      res.json({
        audioBase64: cachedAudio,
        mimeType: "audio/wav",
        voiceName: selectedVoice,
        cached: true,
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
                style: recitationStyle,
              },
            },
          ],
        },
      ],
      config: {
        responseModalities: ["AUDIO"],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: selectedVoice },
          },
        },
      },
    });

    const audioPart = response.candidates?.[0]?.content?.parts?.find(
      (p: any) => p.inlineData?.data
    );
    const base64Audio = audioPart?.inlineData?.data;

    if (!base64Audio) {
      res.status(502).json({
        error: "TTS voice model returned no audio data for this verse.",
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
      voiceName: selectedVoice,
    });
  } catch (err: any) {
    console.error("TTS API error:", err);
    const safe = getSafeClientError(err, "Failed to synthesize Sanskrit verse audio.");
    res.status(safe.status).json({
      error: safe.message,
    });
  }
});

// API: Centralized Multilingual Scholarly Translation (English + all 22 Scheduled Languages of India)
app.post("/api/scholarly-translate", async (req: Request, res: Response) => {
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
      tradition,
    } = req.body || {};

    if (!sourceText || typeof sourceText !== "string" || !sourceText.trim()) {
      res.status(400).json({ error: "sourceText is required" });
      return;
    }

    const trimmedSource = sourceText.trim().slice(0, 6000);
    const cacheKey = `tr::${targetLanguageCode}::${scriptName || "default"}::${trimmedSource}::${(referenceEnglish || "").slice(0, 400)}`;
    const cached = getServerCache(cacheKey);
    if (cached) {
      res.json({ ...cached, fromServerCache: true });
      return;
    }

    const scriptInstruction = scriptName
      ? `Write the translation strictly in standard Unicode **${scriptName}** script.`
      : `Write the translation in the standard native Unicode script of ${targetLanguageName}.`;

    const refBlock =
      referenceEnglish && typeof referenceEnglish === "string" && referenceEnglish.trim()
        ? `\nCurated academic English reference (consult for contextual fidelity, while translating faithfully from the primary ${sourceLanguage} source):\n"${referenceEnglish.trim().slice(0, 2500)}"\n`
        : "";

    const prompt = `You are an authoritative, non-sectarian scholar of Sanskrit, Indian classical literature, Vedānta philosophy, and all 22 Scheduled Languages of India.

Task: Translate the following ${sourceLanguage} passage into natural, elevated, academically responsible **${targetLanguageName}**.
${scriptInstruction}

Document: ${contextTitle || "Classical Indian Text"}${verseNumber ? ` (${verseNumber})` : ""}
Philosophical / School Context: ${tradition || "Non-sectarian classical Indian philosophy"}

Primary ${sourceLanguage} text:
"${trimmedSource}"
${refBlock}
Strict Scholarly Rules:
1. Provide a context-sensitive translation (never mechanical word-for-word rendering).
2. Respect Sanskrit/classical grammar: sandhi, samāsa, vibhakti, kāraka, dhātu, pratyaya, and Vedic/classical usage.
3. Preserve key technical terms (e.g., Brahman, Ātman, Māyā, Dharma, Karma, Mokṣa, Akṣara, Puruṣottama) in appropriate script/transliteration where helpful.
4. Distinguish literal wording from commentarial interpretation; do NOT present an AI interpretation as a traditional bhāṣya.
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
          type: Type.OBJECT,
          properties: {
            translatedText: {
              type: Type.STRING,
              description: `Faithful scholarly translation strictly in ${targetLanguageName}.`,
            },
            literalNotes: {
              type: Type.STRING,
              description: "Optional concise literal/contextual note in the target language or English.",
            },
            technicalTerms: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  term: { type: Type.STRING },
                  meaning: { type: Type.STRING },
                },
                required: ["term", "meaning"],
              },
              description: "Up to 5 key technical terms preserved in the passage.",
            },
            ambiguityNote: {
              type: Type.STRING,
              description: "Empty string if clear; otherwise concise note flagging textual or grammatical ambiguity.",
            },
          },
          required: ["translatedText"],
        },
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    const payload = {
      translatedText: String(parsed.translatedText || "").trim(),
      literalNotes: parsed.literalNotes ? String(parsed.literalNotes).trim() : "",
      technicalTerms: Array.isArray(parsed.technicalTerms) ? parsed.technicalTerms.slice(0, 6) : [],
      ambiguityNote: parsed.ambiguityNote ? String(parsed.ambiguityNote).trim() : "",
      model: GEMINI_MODEL,
      generatedAt: new Date().toISOString(),
    };

    if (!payload.translatedText) {
      throw new Error("Empty translation returned by model.");
    }

    setServerCache(cacheKey, payload);
    res.json({ ...payload, fromServerCache: false });
  } catch (err: any) {
    console.error("Scholarly Translate API error:", err);
    const safe = getSafeClientError(err, "Meaning not available yet", true);
    res.status(safe.status).json({
      error: safe.message,
    });
  }
});

// API: Pāṇinian Sanskrit Textual Analysis (पदच्छेदः, समासविग्रहः, अन्वयः, सरलसंस्कृतम्)
app.post("/api/sanskrit-analysis", async (req: Request, res: Response) => {
  try {
    const {
      mulaSanskrit,
      mode = "all",
      contextTitle,
      verseNumber,
      existingPadaccheda,
      existingAnvaya,
    } = req.body || {};

    if (!mulaSanskrit || typeof mulaSanskrit !== "string" || !mulaSanskrit.trim()) {
      res.status(400).json({ error: "mulaSanskrit is required" });
      return;
    }

    const trimmedMula = mulaSanskrit.trim().slice(0, 4000);
    const cacheKey = `sa::${mode}::${trimmedMula}`;
    const cached = getServerCache(cacheKey);
    if (cached) {
      res.json({ ...cached, fromServerCache: true });
      return;
    }

    const prompt = `You are a Pāṇinian Sanskrit grammarian (Vaiyākaraṇa) and Vedānta manuscript scholar.
Analyze the following original Sanskrit text **strictly according to Pāṇinian grammatical principles** (sandhi, samāsa, vibhakti, kāraka, lakāra, dhātu, pratyaya, subanta & tiṅanta).

Document: ${contextTitle || "Sanskrit Classical Text"}${verseNumber ? ` (${verseNumber})` : ""}
Original Sanskrit (मूलपाठः):
"${trimmedMula}"
${existingPadaccheda ? `\nExisting curated Padaccheda (reference): ${existingPadaccheda}` : ""}
${existingAnvaya ? `\nExisting curated Anvaya (reference): ${existingAnvaya}` : ""}

Requested analysis mode: "${mode}" (return all relevant fields accurately in **Devanāgarī** script).

STRICT DISTINCTION RULES (DO NOT CONFUSE THESE FOUR OPERATIONS):
1. **padaccheda (पदच्छेदः — Word Separation)**:
   - Resolve external sandhi accurately into individual inflected Sanskrit padas (words), separated by commas or spaces.
   - Preserve exact grammatical forms (vibhakti/vacana/lakāra).
   - Do NOT arbitrarily break internal members of compound words (samāsa); mark internal hyphens only if helpful, keeping compound analysis separate.
2. **samasaVigraha (समासविग्रहः — Compound Analysis)**:
   - List notable compounds with their classical vigraha-vākya and samāsa type (e.g., तत्पुरुषः, बहुव्रीहिः, कर्मधारयः, द्वन्द्वः, अव्ययीभावः). Leave empty string if no significant compounds.
3. **anvaya (अन्वयः — Sanskrit Prose Order)**:
   - Rearrange the original inflected Sanskrit words into natural, grammatically coherent Sanskrit prose order (kartā → karma → kriyā, modifiers near heads).
   - Write strictly in Devanāgarī Sanskrit.
   - Supply implied/understood words (adhyāhāra) ONLY when strictly needed, and **mark every supplied word in [square brackets]**.
4. **saralaSanskritam (सरलसंस्कृतम् — Simplified Sanskrit)**:
   - Explain the original passage in simple, clear, grammatically correct **Sanskrit** (Devanāgarī) accessible to Sanskrit students and learners.
   - Use common Sanskrit vocabulary and short, straightforward sentences. Break heavy compounds into easy Sanskrit clauses.
   - Retain essential technical terms (e.g., ब्रह्म, आत्मा, माया, योगः) and briefly gloss difficult ones in simple Sanskrit.
   - **CRITICAL**: Write strictly in **Sanskrit** — NEVER write Hindi, Marathi, or English in this field!
5. **uncertaintyFlag**:
   - Empty string if unambiguous; otherwise clearly state any alternate grammatical analysis (pāṭhāntara / sandhi / samāsa ambiguity) needing scholarly review.`;

    const ai = getAI();
    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            padaccheda: { type: Type.STRING },
            samasaVigraha: { type: Type.STRING },
            anvaya: { type: Type.STRING },
            saralaSanskritam: { type: Type.STRING },
            grammaticalNotes: { type: Type.STRING },
            uncertaintyFlag: { type: Type.STRING },
          },
          required: ["padaccheda", "anvaya", "saralaSanskritam"],
        },
      },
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
      generatedAt: new Date().toISOString(),
    };

    setServerCache(cacheKey, payload);
    res.json({ ...payload, fromServerCache: false });
  } catch (err: any) {
    console.error("Sanskrit Analysis API error:", err);
    const safe = getSafeClientError(err, "Meaning not available yet", true);
    res.status(safe.status).json({
      error: safe.message,
    });
  }
});

// API: Interlinear Word-by-Word Translation (प्रतिपदार्थः) for all mantras, ślokas, and sūtras
app.post("/api/word-by-word", async (req: Request, res: Response) => {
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
      tradition,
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
    const prompt = `You are a Pāṇinian Sanskrit grammarian (Vaiyākaraṇa) and multilingual Indian classical literature scholar.
Break ONLY the **root text** (sūtra, śloka, kārikā, or mantra — omit any prose commentary, bhāṣya, vṛtti, or section header) into an exact **word-by-word (प्रतिपदार्थः / interlinear)** sequence in **original verse order**.

Text: ${contextTitle || "Sanskrit Classical Text"}${verseNumber ? ` (${verseNumber})` : ""}${tradition ? ` · Tradition: ${tradition}` : ""}
Root Sanskrit Text (मूलपाठः — sūtra / śloka / kārikā / mantra only):
"${trimmedMula}"
${existingPadaccheda ? `\nPadaccheda (USE THIS PADACCHEDA FIRST to split the Sanskrit words cleanly): ${existingPadaccheda}` : ""}
${referenceEnglish ? `\nCurated English Translation (reference for contextual meaning): ${referenceEnglish}` : ""}

Target Reader Language: ${langName} (code: ${langCode}, script: ${script})

STRICT RULES:
1. Root text only: NEVER include commentary (bhāṣya/vṛtti/ṭīkā) lines or explanatory prose in the word list.
2. Padaccheda-first word splitting: Split all sandhi first using the provided Padaccheda (or standard Pāṇinian padaccheda when none is provided) into individual inflected Sanskrit words (padas) in **exact verse order**. Preserve exact inflected forms (vibhakti, vacana, lakāra).
3. Omit standalone punctuation marks (।, ॥, ||) and verse numbers (e.g. ॥१॥, 1.1) from the items array.
4. Every single word MUST have a non-empty concise gloss (no blank slots allowed):
   - **devanagari**: the sandhi-resolved Sanskrit word strictly in Devanāgarī (e.g. "योगात्", "अपि", "विषम्").
   - **iast**: accurate scholarly IAST transliteration with proper diacritics (e.g. "yogāt", "api", "viṣam").
   - **english**: a **non-empty, concise, context-accurate English word gloss (1 to 5 words)** (e.g. "by proper application", "even", "poison"). Never leave blank.
   - **vernacular**: a **non-empty, concise, context-accurate gloss (1 to 5 words)** strictly in **${langName}** written in **${script}** script.${isEnglish ? " (Since target is English, match the concise English gloss.)" : " Write genuinely idiomatic, scholarly " + langName + " in " + script + " script — NOT transliterated English."} Never leave blank.
   - **grammar**: brief grammatical tag (e.g. "abl. sg.", "ind.", "nom. sg. n.", "3sg. opt.").
5. Do NOT skip difficult words and do NOT invent words absent from the root text. Keep every gloss SHORT (1–5 words) for clean interlinear rows.
6. Set **uncertaintyFlag** to an empty string if unambiguous; otherwise briefly note any pāṭhāntara or alternate sandhi split.`;

    const ai = getAI();
    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            items: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  devanagari: { type: Type.STRING },
                  iast: { type: Type.STRING },
                  vernacular: { type: Type.STRING },
                  english: { type: Type.STRING },
                  grammar: { type: Type.STRING },
                },
                required: ["devanagari", "iast", "vernacular", "english"],
              },
            },
            uncertaintyFlag: { type: Type.STRING },
          },
          required: ["items"],
        },
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    const rawItems = Array.isArray(parsed.items) ? parsed.items : [];
    const items = rawItems
      .map((it: any) => ({
        devanagari: String(it?.devanagari || "").trim(),
        iast: String(it?.iast || "").trim(),
        vernacular: String(it?.vernacular || it?.english || "").trim(),
        english: String(it?.english || it?.vernacular || "").trim(),
        grammar: it?.grammar ? String(it.grammar).trim() : undefined,
      }))
      .filter((it: any) => it.devanagari.length > 0 || it.iast.length > 0);

    const payload = {
      items,
      uncertaintyFlag: String(parsed.uncertaintyFlag || "").trim(),
      model: GEMINI_MODEL,
      generatedAt: new Date().toISOString(),
    };

    setServerCache(cacheKey, payload);
    res.json({ ...payload, fromServerCache: false });
  } catch (err: any) {
    console.error("Word-by-Word API error:", err);
    const safe = getSafeClientError(err, "Meaning not available yet", true);
    res.status(safe.status).json({
      error: safe.message,
    });
  }
});

// API: OAI-PMH 2.0 Metadata Harvesting Endpoint (GET & POST per OAI-PMH v2.0 §3.1)
const oaiUrlEncoded = express.urlencoded({ extended: false });
const handleOaiRequest = (req: Request, res: Response) => {
  const rawParams: Record<string, unknown> =
    req.method === "POST"
      ? { ...(req.query as Record<string, unknown>), ...(req.body && typeof req.body === "object" ? req.body : {}) }
      : { ...(req.query as Record<string, unknown>) };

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

// Global process error handlers to prevent crash
process.on("unhandledRejection", (reason, promise) => {
  console.error("Unhandled Rejection at:", promise, "reason:", reason);
});

process.on("uncaughtException", (error) => {
  console.error("Uncaught Exception:", error);
});

// Initialize middleware and start server
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    try {
      const { createServer: createViteServer } = await import("vite");
      const vite = await createViteServer({
        server: {
          middlewareMode: true,
          hmr: false,
          ws: false,
          watch: process.env.DISABLE_HMR === "true" ? null : undefined,
        },
        appType: "spa",
      });
      // In preview environments where HMR WebSockets are disabled, Vite 6 still injects
      // /@vite/client which calls `new WebSocket(...)` and logs "WebSocket closed without opened.".
      // Serve a minimal ESM shim preserving updateStyle/removeStyle/createHotContext/injectQuery/ErrorOverlay
      // with zero WebSocket connections.
      app.get("/@vite/client", (_req: Request, res: Response) => {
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
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  const server = app.listen(PORT, "0.0.0.0", () => {
    console.log(`vedāntatattvaṁ server is live and listening on http://0.0.0.0:${PORT}`);
  });

  server.on("error", (err: any) => {
    console.error("Server listen error:", err);
  });
}

if (!process.env.VERCEL) {
  startServer();
}

export default app;
