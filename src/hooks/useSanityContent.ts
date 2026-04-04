import { useQuery } from '@tanstack/react-query';
import { sanityClient } from '@/integrations/sanity/client';
import { supabase } from '@/integrations/supabase/client';

/**
 * Map from site section keys to Sanity document types.
 */
const SECTION_TO_SANITY_TYPE: Record<string, string> = {
  hero: 'heroSection',
  faqs: 'faqSection',
  prizes: 'prizeSection',
  testimonials: 'testimonialSection',
  challenge_breakdown: 'challengeBreakdown',
  how_it_works: 'howItWorks',
  benefits: 'benefitsSection',
  activities: 'activitiesSection',
  dday: 'ddaySection',
  community: 'communitySection',
  manifesto: 'manifestoSection',
  download_app: 'downloadApp',
  general: 'generalSettings',
};

/**
 * Fetches content from Sanity first, falls back to the site_content DB table,
 * then falls back to the provided defaults.
 */
export function useSanityContent<T extends Record<string, any>>(
  sectionKey: string,
  defaults: T
): { content: T; isLoading: boolean } {
  const sanityType = SECTION_TO_SANITY_TYPE[sectionKey];

  const { data, isLoading } = useQuery({
    queryKey: ['sanity-content', sectionKey],
    queryFn: async () => {
      // 1. Try Sanity
      if (sanityType) {
        try {
          const doc = await sanityClient.fetch(
            `*[_type == $type][0]`,
            { type: sanityType }
          );
          if (doc) {
            // Strip Sanity internal fields
            const { _id, _type, _rev, _createdAt, _updatedAt, ...rest } = doc;
            return rest as Partial<T>;
          }
        } catch (e) {
          console.warn(`Sanity fetch failed for ${sectionKey}, falling back to DB`, e);
        }
      }

      // 2. Fall back to DB
      try {
        const { data: dbRow, error } = await supabase
          .from('site_content' as any)
          .select('content')
          .eq('section_key', sectionKey)
          .maybeSingle();
        if (!error && dbRow) {
          return (dbRow as any).content as Partial<T>;
        }
      } catch (e) {
        console.warn(`DB fetch failed for ${sectionKey}`, e);
      }

      return null;
    },
    staleTime: 5 * 60 * 1000,
  });

  const content = data ? { ...defaults, ...data } : defaults;
  return { content, isLoading };
}
