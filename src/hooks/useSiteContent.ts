import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';

export function useSiteContent<T extends Record<string, any>>(
  sectionKey: string,
  defaults: T
): { content: T; isLoading: boolean } {
  const { data, isLoading } = useQuery({
    queryKey: ['site-content', sectionKey],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('site_content' as any)
        .select('content')
        .eq('section_key', sectionKey)
        .maybeSingle();
      if (error || !data) return null;
      return (data as any).content as Partial<T>;
    },
    staleTime: 5 * 60 * 1000,
  });

  const content = data ? { ...defaults, ...data } : defaults;
  return { content, isLoading };
}

export function useSiteContentUpdate() {
  const queryClient = useQueryClient();
  const { user } = useAuth();

  return useMutation({
    mutationFn: async ({ sectionKey, content }: { sectionKey: string; content: any }) => {
      // Upsert by section_key
      const { error } = await supabase
        .from('site_content' as any)
        .upsert(
          { section_key: sectionKey, content, updated_by: user?.id } as any,
          { onConflict: 'section_key' }
        );
      if (error) throw error;
    },
    onSuccess: (_, { sectionKey }) => {
      queryClient.invalidateQueries({ queryKey: ['site-content', sectionKey] });
    },
  });
}
