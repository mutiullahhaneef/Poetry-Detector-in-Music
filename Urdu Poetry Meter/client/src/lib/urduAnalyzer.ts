// Urdu Poetry Analysis Utilities

// Common bahr patterns in Urdu poetry
const BAHR_PATTERNS: Record<string, { pattern: string; arkan: string }> = {
  "Bahr-e-Hazaj": {
    pattern: "مفاعیلن مفاعیلن مفاعیلن",
    arkan: "- ◡ - - | - ◡ - - | - ◡ - -"
  },
  "Bahr-e-Ramal": {
    pattern: "فاعلاتن فاعلاتن فاعلاتن",
    arkan: "- - ◡ - | - - ◡ - | - - ◡ -"
  },
  "Bahr-e-Rajaz": {
    pattern: "مستفعلن مستفعلن مستفعلن",
    arkan: "- - - ◡ | - - - ◡ | - - - ◡"
  },
  "Bahr-e-Mutaqarib": {
    pattern: "فعولن فعولن فعولن فعولن",
    arkan: "◡ - - | ◡ - - | ◡ - - | ◡ - -"
  },
  "Bahr-e-Mutadarak": {
    pattern: "فاعلن فاعلن فاعلن فاعلن",
    arkan: "- ◡ - | - ◡ - | - ◡ - | - ◡ -"
  },
  "Bahr-e-Kamil": {
    pattern: "متفاعلن متفاعلن متفاعلن",
    arkan: "◡ ◡ - ◡ - | ◡ ◡ - ◡ - | ◡ ◡ - ◡ -"
  },
  "Bahr-e-Wafir": {
    pattern: "مفاعلتن مفاعلتن مفاعلتن",
    arkan: "◡ - ◡ ◡ - | ◡ - ◡ ◡ - | ◡ - ◡ ◡ -"
  },
  "Bahr-e-Sari": {
    pattern: "مستفعلن مستفعلن مفعولات",
    arkan: "- - - ◡ | - - - ◡ | - - ◡ -"
  },
};

// Rhyme suggestions database (grouped by ending sound)
const RHYME_DATABASE: Record<string, string[]> = {
  "آ": ["آیا", "پایا", "گایا", "لایا", "سمایا", "بتایا", "دکھایا", "سنایا", "منایا", "جلایا"],
  "ا": ["دل", "گل", "ملا", "چلا", "کہا", "سنا", "لگا", "کھڑا", "پڑا", "ملا"],
  "ے": ["تھے", "گئے", "ہوئے", "آئے", "کیے", "لیے", "دیے", "پیے", "سیے", "بھیے"],
  "ی": ["کوئی", "ہوئی", "گئی", "آئی", "چھائی", "لائی", "پائی", "سائی", "گائی", "بتائی"],
  "ں": ["ہیں", "میں", "کہیں", "یہیں", "وہیں", "جہاں", "کہاں", "یہاں", "وہاں", "نہیں"],
  "ر": ["دیار", "بہار", "انتظار", "قرار", "پیار", "یار", "ہار", "دار", "سوار", "کار"],
  "م": ["غم", "دم", "شام", "نام", "کام", "جام", "پیغام", "کلام", "سلام", "ارام"],
  "ن": ["جان", "بیان", "آسمان", "زمان", "مکان", "دوران", "امکان", "عنوان", "نشان", "ارمان"],
};

export interface MeterPattern {
  line: string;
  pattern: string[];
}

export interface AnalysisResult {
  patterns: MeterPattern[];
  bahrName: string | null;
  bahrPattern: string | null;
  radif: string | null;
  radifOccurrences: number;
  radifLines: string[];
  qafiyaWords: string[];
  rhymeSuggestions: string[];
}

// Simple syllable counter for Urdu (approximate)
function countSyllables(text: string): number {
  // Remove spaces and count vowel patterns
  const cleaned = text.replace(/\s+/g, "");
  // Urdu long vowels and common patterns
  const vowelPatterns = /[اآؤئےیو]/g;
  const matches = cleaned.match(vowelPatterns);
  return matches ? Math.max(matches.length, 1) : Math.ceil(cleaned.length / 3);
}

// Generate approximate meter pattern
function generateMeterPattern(line: string): string[] {
  const syllables = countSyllables(line);
  const pattern: string[] = [];
  
  // Create alternating pattern based on syllable count
  for (let i = 0; i < syllables; i++) {
    // Simple alternating pattern for demo - real analysis would be more complex
    pattern.push(i % 3 === 0 ? "-" : "◡");
  }
  
  return pattern;
}

interface PatternWithSyllables {
  line: string;
  pattern: string[];
  syllables: number;
}

// Detect bahr based on pattern similarity
function detectBahr(patterns: PatternWithSyllables[]): { name: string; pattern: string } | null {
  if (patterns.length === 0) return null;
  
  // Simple heuristic: use syllable count to guess bahr
  const avgSyllables = patterns.reduce((sum, p) => sum + p.syllables, 0) / patterns.length;
  
  if (avgSyllables >= 12) {
    return { name: "Bahr-e-Hazaj", pattern: BAHR_PATTERNS["Bahr-e-Hazaj"].pattern };
  } else if (avgSyllables >= 10) {
    return { name: "Bahr-e-Ramal", pattern: BAHR_PATTERNS["Bahr-e-Ramal"].pattern };
  } else if (avgSyllables >= 8) {
    return { name: "Bahr-e-Mutaqarib", pattern: BAHR_PATTERNS["Bahr-e-Mutaqarib"].pattern };
  } else if (avgSyllables >= 6) {
    return { name: "Bahr-e-Mutadarak", pattern: BAHR_PATTERNS["Bahr-e-Mutadarak"].pattern };
  }
  
  return { name: "Bahr-e-Rajaz", pattern: BAHR_PATTERNS["Bahr-e-Rajaz"].pattern };
}

// Extract last word from a line
function getLastWord(line: string): string {
  const words = line.trim().split(/\s+/);
  return words[words.length - 1] || "";
}

// Get ending character(s) for rhyme matching
function getEndingSound(word: string): string {
  if (!word) return "";
  const lastTwo = word.slice(-2);
  const lastOne = word.slice(-1);
  
  // Check for common endings
  if (["آ", "ا", "ے", "ی", "ں", "ر", "م", "ن"].includes(lastOne)) {
    return lastOne;
  }
  return lastTwo;
}

// Detect radif (repeated ending phrase)
function detectRadif(lines: string[]): { radif: string | null; occurrences: number; matchingLines: string[] } {
  if (lines.length < 2) return { radif: null, occurrences: 0, matchingLines: [] };
  
  const lastWords = lines.map(getLastWord);
  const wordCounts: Record<string, { count: number; lines: string[] }> = {};
  
  lastWords.forEach((word, index) => {
    if (word) {
      if (!wordCounts[word]) {
        wordCounts[word] = { count: 0, lines: [] };
      }
      wordCounts[word].count++;
      wordCounts[word].lines.push(lines[index]);
    }
  });
  
  // Find most common ending word (radif)
  let maxCount = 0;
  let radif: string | null = null;
  let matchingLines: string[] = [];
  
  for (const [word, data] of Object.entries(wordCounts)) {
    if (data.count > maxCount && data.count >= 2) {
      maxCount = data.count;
      radif = word;
      matchingLines = data.lines;
    }
  }
  
  return { radif, occurrences: maxCount, matchingLines };
}

// Detect qafiya (rhyming pattern)
function detectQafiya(lines: string[]): { qafiya: string | null; scheme: string[]; words: string[] } {
  if (lines.length === 0) return { qafiya: null, scheme: [], words: [] };
  
  const lastWords = lines.map(getLastWord);
  const endings = lastWords.map(getEndingSound);
  
  // Find most common ending sound
  const endingCounts: Record<string, number> = {};
  endings.forEach(ending => {
    if (ending) {
      endingCounts[ending] = (endingCounts[ending] || 0) + 1;
    }
  });
  
  let qafiya: string | null = null;
  let maxCount = 0;
  
  for (const [ending, count] of Object.entries(endingCounts)) {
    if (count > maxCount) {
      maxCount = count;
      qafiya = ending;
    }
  }
  
  // Generate rhyme scheme
  const endingToLetter: Record<string, string> = {};
  let currentLetter = "A";
  const scheme = endings.map(ending => {
    if (!ending) return "X";
    if (!endingToLetter[ending]) {
      endingToLetter[ending] = currentLetter;
      currentLetter = String.fromCharCode(currentLetter.charCodeAt(0) + 1);
    }
    return endingToLetter[ending];
  });
  
  // Get unique rhyming words with the main qafiya
  const qafiyaWords = lastWords.filter(word => 
    word && getEndingSound(word) === qafiya
  ).filter((word, index, arr) => arr.indexOf(word) === index);
  
  return { qafiya, scheme, words: qafiyaWords };
}

// Get rhyme suggestions
function getRhymeSuggestions(qafiya: string | null): string[] {
  if (!qafiya) return [];
  
  // Find matching suggestions from database
  for (const [ending, words] of Object.entries(RHYME_DATABASE)) {
    if (ending === qafiya || ending.includes(qafiya) || qafiya.includes(ending)) {
      return words;
    }
  }
  
  // Return default suggestions if no match
  return RHYME_DATABASE["آ"] || [];
}

// Main analysis function
export function analyzePoetry(text: string): AnalysisResult {
  const lines = text.split("\n").filter(line => line.trim() !== "");
  
  // Generate meter patterns for each line
  const patterns: MeterPattern[] = lines.map(line => ({
    line: line.trim(),
    pattern: generateMeterPattern(line),
  }));
  
  // Detect bahr
  const bahr = patterns.length > 0 ? detectBahr(patterns.map(p => ({ ...p, syllables: countSyllables(p.line) }))) : null;
  
  // Detect radif
  const radifResult = detectRadif(lines);
  
  // Detect qafiya
  const qafiyaResult = detectQafiya(lines);
  
  // Get rhyme suggestions based on qafiya words
  const suggestions = getRhymeSuggestions(qafiyaResult.qafiya);
  
  return {
    patterns,
    bahrName: bahr?.name || null,
    bahrPattern: bahr?.pattern || null,
    radif: radifResult.radif,
    radifOccurrences: radifResult.occurrences,
    radifLines: radifResult.matchingLines,
    qafiyaWords: qafiyaResult.words,
    rhymeSuggestions: suggestions,
  };
}
