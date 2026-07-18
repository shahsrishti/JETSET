import knowledgeData from "@/data/knowledge.json";

export interface KnowledgeArticle {
  id: string;
  title: string;
  summary: string;
  category: string;
  tags: string[];
  content: string;
  responseTime: string;
  confidence: number;
}

export interface SearchResult {
  article: KnowledgeArticle;
  score: number;
  matchType: "title" | "tag" | "content" | "category";
}

const knowledge: KnowledgeArticle[] = knowledgeData as KnowledgeArticle[];

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\w\s]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 2);
}

function calculateScore(query: string, article: KnowledgeArticle): SearchResult {
  const queryTokens = tokenize(query);
  const titleTokens = tokenize(article.title);
  const contentTokens = tokenize(article.content);
  const tagTokens = article.tags.flatMap((t) => tokenize(t));
  const categoryTokens = tokenize(article.category);

  let score = 0;
  let matchType: SearchResult["matchType"] = "content";

  for (const qt of queryTokens) {
    if (titleTokens.some((tt) => tt === qt || tt.startsWith(qt) || qt.startsWith(tt))) {
      score += 3;
      matchType = "title";
    }
    if (tagTokens.some((tg) => tg === qt || tg.includes(qt) || qt.includes(tg))) {
      score += 2.5;
      if (matchType !== "title") matchType = "tag";
    }
    if (categoryTokens.some((ct) => ct === qt || ct.includes(qt))) {
      score += 2;
      if (matchType === "content") matchType = "category";
    }
    if (contentTokens.some((ct) => ct === qt || ct.startsWith(qt) || qt.startsWith(ct))) {
      score += 1;
    }
  }

  const normalizedScore = Math.min(score / (queryTokens.length * 3), 1);

  return {
    article,
    score: normalizedScore,
    matchType,
  };
}

export function searchKnowledge(query: string, threshold = 0.25): SearchResult[] {
  if (!query.trim()) return [];

  const results = knowledge
    .map((article) => calculateScore(query, article))
    .filter((result) => result.score >= threshold)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);

  return results;
}

export function getAllArticles(): KnowledgeArticle[] {
  return knowledge;
}

export function getArticlesByCategory(category: string): KnowledgeArticle[] {
  return knowledge.filter(
    (a) => a.category.toLowerCase() === category.toLowerCase()
  );
}

export function getCategories(): string[] {
  const categories = new Set(knowledge.map((a) => a.category));
  return Array.from(categories).sort();
}

export function getArticleById(id: string): KnowledgeArticle | undefined {
  return knowledge.find((a) => a.id === id);
}
