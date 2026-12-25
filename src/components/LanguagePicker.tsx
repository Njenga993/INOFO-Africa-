import { useEffect, useState, type ChangeEvent } from "react";

// Page translation by GTranslate's free widget (free for non-profit sites, no account or key).
// Its script loads only when a visitor picks another language, so English pages stay fast.
const SCRIPT = "https://cdn.gtranslate.net/widgets/latest/dropdown.js";
const STORAGE_KEY = "__GT_TRANSLATE_LANGS"; // written by GTranslate

const LANGUAGES = [
  { code: "en", name: "English" },
  { code: "fr", name: "Français" },
  { code: "pt", name: "Português" },
  { code: "sw", name: "Kiswahili" },
  { code: "ar", name: "العربية" },
  { code: "am", name: "አማርኛ" },
  { code: "om", name: "Afaan Oromoo" },
  { code: "rw", name: "Ikinyarwanda" },
  { code: "lg", name: "Luganda" },
  { code: "ny", name: "Chichewa" },
  { code: "ha", name: "Hausa" },
  { code: "wo", name: "Wolof" },
  { code: "xh", name: "isiXhosa" },
  { code: "zu", name: "isiZulu" },
];

declare global {
  interface Window {
    gtranslateSettings?: object;
    doGTranslate?: (pair: string) => void;
  }
}

let loading: Promise<void> | null = null;

const loadTranslator = () => {
  loading ??= new Promise<void>((resolve, reject) => {
    window.gtranslateSettings = {
      default_language: "en",
      languages: LANGUAGES.map((l) => l.code),
      wrapper_selector: ".gtranslate-unused", // We draw our own picker.
    };
    const script = document.createElement("script");
    script.src = SCRIPT;
    script.onload = () => resolve();
    script.onerror = () => {
      script.remove();
      loading = null;
      reject(new Error("Translation script did not load"));
    };
    document.head.appendChild(script);
  });
  return loading;
};

const savedLanguage = () => {
  try {
    const code = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}").tgtLang;
    return LANGUAGES.some((l) => l.code === code) ? (code as string) : "en";
  } catch {
    return "en";
  }
};

const LanguagePicker = () => {
  const [language, setLanguage] = useState(savedLanguage);
  const [failed, setFailed] = useState(false);

  const translateTo = async (code: string) => {
    setLanguage(code);
    setFailed(false);
    if (code === "en" && !window.doGTranslate) return;
    try {
      await loadTranslator();
      window.doGTranslate?.(`en|${code}`);
    } catch {
      setLanguage("en");
      setFailed(true);
    }
  };

  // Returning visitors: GTranslate applies the saved language by itself once loaded.
  useEffect(() => {
    if (savedLanguage() !== "en") {
      loadTranslator().catch(() => {
        setLanguage("en");
        setFailed(true);
      });
    }
  }, []);

  return (
    <div className="ia-lang notranslate" translate="no">
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <g fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c-5 5.5-5 12.5 0 18M12 3c5 5.5 5 12.5 0 18" />
        </g>
      </svg>
      <select
        aria-label="Language"
        value={language}
        onChange={(e: ChangeEvent<HTMLSelectElement>) => translateTo(e.target.value)}
      >
        {LANGUAGES.map((l) => (
          <option key={l.code} value={l.code} lang={l.code}>
            {l.name}
          </option>
        ))}
      </select>
      {failed && (
        <p role="status">Translation could not load. Check your connection and choose again.</p>
      )}
    </div>
  );
};

export default LanguagePicker;
