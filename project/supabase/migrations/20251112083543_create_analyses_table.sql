/*
  # Create analyses table for storing venture analysis results

  1. New Tables
    - `analyses`
      - `id` (uuid, primary key) - Unique identifier for each analysis
      - `business_name` (text) - Name of the business
      - `category` (text) - Business category
      - `business_concept` (text) - Detailed business description
      - `target_audience` (text) - Target market description
      - `competitors` (text, nullable) - Competitor names
      - `venture_score` (integer) - Overall venture score (0-100)
      - `sentiment_data` (jsonb) - Market sentiment breakdown
      - `opportunities` (jsonb) - Array of opportunities
      - `risks` (jsonb) - Array of risks
      - `swot` (jsonb) - SWOT analysis data
      - `competitive_landscape` (jsonb) - Competitive positioning data
      - `recommendations` (jsonb) - Array of recommendations
      - `created_at` (timestamptz) - Timestamp of analysis creation

  2. Security
    - Enable RLS on `analyses` table
    - Public read access for demonstration purposes
    - Anyone can insert analyses
*/

CREATE TABLE IF NOT EXISTS analyses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  business_name text NOT NULL,
  category text NOT NULL,
  business_concept text NOT NULL,
  target_audience text NOT NULL,
  competitors text,
  venture_score integer NOT NULL CHECK (venture_score >= 0 AND venture_score <= 100),
  sentiment_data jsonb NOT NULL DEFAULT '{}'::jsonb,
  opportunities jsonb NOT NULL DEFAULT '[]'::jsonb,
  risks jsonb NOT NULL DEFAULT '[]'::jsonb,
  swot jsonb NOT NULL DEFAULT '{}'::jsonb,
  competitive_landscape jsonb NOT NULL DEFAULT '[]'::jsonb,
  recommendations jsonb NOT NULL DEFAULT '[]'::jsonb,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE analyses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert analyses"
  ON analyses
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anyone can read analyses"
  ON analyses
  FOR SELECT
  TO anon
  USING (true);
