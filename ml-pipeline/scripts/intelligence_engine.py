import pandas as pd
import json
# Load datasets
amazon = pd.read_csv("../datasets/amazon.csv")
yelp = pd.read_csv("../datasets/yelp.csv")

# Combine reviews
reviews = pd.concat([
    amazon[['category', 'rating', 'review']],
    yelp[['category', 'rating', 'review']]
], ignore_index=True)

# Clean data
reviews.dropna(subset=['review'], inplace=True)

############################################
# SENTIMENT SCORE FROM RATINGS
############################################

def sentiment_label(rating):
    if rating >= 4:
        return "positive"
    elif rating == 3:
        return "neutral"
    else:
        return "negative"

reviews['sentiment'] = reviews['rating'].apply(sentiment_label)

############################################
# BUILD INDUSTRY INTELLIGENCE
############################################

industry_data = {}

for category in reviews['category'].unique():

    df = reviews[reviews['category'] == category]

    total = len(df)

    positive = len(df[df['sentiment'] == 'positive'])
    negative = len(df[df['sentiment'] == 'negative'])

    sentiment_score = int((positive / total) * 100)

    demand_score = min(100, int(total / 50))

    risk_score = int((negative / total) * 100)

    competition_score = min(100, int(total / 40))

    industry_data[category] = {
        "sentimentScore": sentiment_score,
        "demandScore": demand_score,
        "riskScore": risk_score,
        "competitionScore": competition_score
    }


############################################
# SAVE OUTPUT
############################################

with open("../outputs/industry_intelligence.json", "w") as f:
    json.dump(industry_data, f, indent=4)

print("✅ Intelligence file generated!")
