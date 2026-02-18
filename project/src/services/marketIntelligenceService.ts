import industryData from "../data/industry_intelligence.json";

const categoryMap: Record<string, string> = {
    food: "Restaurant",
    restaurant: "Restaurant",
    cafe: "Cafe",
    coffee: "Cafe",
    tech: "Electronics",
    saas: "Computers",
    ai: "Computers",
    fitness: "Wearables"
  };
export async function getMarketIntelligence(category: string) {
      
      const normalized = category.toLowerCase();

      const mappedCategory =
        categoryMap[normalized] || category;
    
      return industryData[mappedCategory] || null;
}
