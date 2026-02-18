import { pipeline } from '@xenova/transformers';

let extractor;

// Load model ONLY once
async function getExtractor() {

    if (!extractor) {

        extractor = await pipeline(
            'feature-extraction',
            'Xenova/all-MiniLM-L6-v2'
        );
    }

    return extractor;
}

// cosine similarity
function cosineSimilarity(a, b) {

    let dot = 0;
    let normA = 0;
    let normB = 0;

    for (let i = 0; i < a.length; i++) {
        dot += a[i] * b[i];
        normA += a[i] * a[i];
        normB += b[i] * b[i];
    }

    return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

export async function findBestCategory(userCategory, availableCategories) {

    const extractor = await getExtractor();

    // embed user input
    const userEmbedding = await extractor(userCategory, {
        pooling: 'mean',
        normalize: true
    });

    let bestMatch = null;
    let highestScore = -1;

    for (const category of availableCategories) {

        const catEmbedding = await extractor(category, {
            pooling: 'mean',
            normalize: true
        });

        const score = cosineSimilarity(
            userEmbedding.data,
            catEmbedding.data
        );

        if (score > highestScore) {
            highestScore = score;
            bestMatch = category;
        }
    }

    // minimum confidence required
    const THRESHOLD = 0.55;

    if (highestScore < THRESHOLD) {

        console.log("Low confidence match:", highestScore);

        return null; // triggers fallback
    }

    console.log("Similarity score:", highestScore);

    return bestMatch;
}
