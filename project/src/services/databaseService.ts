import { supabase } from '../lib/supabase';
import { AnalysisResult } from '../types';

export async function saveAnalysis(result: AnalysisResult): Promise<string> {
  const { data, error } = await supabase
    .from('analyses')
    .insert({
      business_name: result.formData.businessName,
      category: result.formData.category,
      business_concept: result.formData.businessConcept,
      target_audience: result.formData.targetAudience,
      competitors: result.formData.competitors,
      venture_score: result.ventureScore,
      sentiment_data: result.sentiment,
      opportunities: result.opportunities,
      risks: result.risks,
      swot: result.swot,
      competitive_landscape: result.competitiveLandscape,
      recommendations: result.recommendations
    })
    .select('id')
    .single();

  if (error) {
    console.error('Error saving analysis:', error);
    throw new Error('Failed to save analysis');
  }

  return data.id;
}

export async function getAnalysis(id: string): Promise<AnalysisResult | null> {
  const { data, error } = await supabase
    .from('analyses')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error) {
    console.error('Error fetching analysis:', error);
    return null;
  }

  if (!data) {
    return null;
  }

  return {
    id: data.id,
    ventureScore: data.venture_score,
    sentiment: data.sentiment_data,
    opportunities: data.opportunities,
    risks: data.risks,
    swot: data.swot,
    competitiveLandscape: data.competitive_landscape,
    recommendations: data.recommendations,
    formData: {
      businessName: data.business_name,
      category: data.category,
      businessConcept: data.business_concept,
      targetAudience: data.target_audience,
      competitors: data.competitors || ''
    },
    createdAt: data.created_at
  };
}

export async function getAllAnalyses(): Promise<AnalysisResult[]> {
  const { data, error } = await supabase
    .from('analyses')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(10);

  if (error) {
    console.error('Error fetching analyses:', error);
    return [];
  }

  return data.map(item => ({
    id: item.id,
    ventureScore: item.venture_score,
    sentiment: item.sentiment_data,
    opportunities: item.opportunities,
    risks: item.risks,
    swot: item.swot,
    competitiveLandscape: item.competitive_landscape,
    recommendations: item.recommendations,
    formData: {
      businessName: item.business_name,
      category: item.category,
      businessConcept: item.business_concept,
      targetAudience: item.target_audience,
      competitors: item.competitors || ''
    },
    createdAt: item.created_at
  }));
}
