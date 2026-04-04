import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdmin } from '@/hooks/useAdmin';
import { useSiteContentUpdate } from '@/hooks/useSiteContent';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from '@/hooks/use-toast';
import { Plus, Trash2, Save, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

// Section definitions with default content
const SECTION_DEFS: Record<string, { label: string; fields: FieldDef[] }> = {
  hero: {
    label: 'Hero Section',
    fields: [
      { key: 'badge_text', label: 'Badge Text', type: 'text' },
      { key: 'subtitle', label: 'Subtitle', type: 'textarea' },
      { key: 'countdown_date', label: 'Countdown Date (ISO)', type: 'text' },
      { key: 'registered_count', label: 'Registered Count', type: 'text' },
      { key: 'day_count', label: 'Day Count', type: 'text' },
      { key: 'cta_primary', label: 'Primary CTA Label', type: 'text' },
      { key: 'hero_image_url', label: 'Hero Image URL', type: 'text' },
    ],
  },
  faqs: {
    label: 'FAQs',
    fields: [{ key: 'items', label: 'FAQ Items', type: 'array', arrayFields: ['question', 'answer'] }],
  },
  prizes: {
    label: 'Prizes',
    fields: [{ key: 'items', label: 'Prize Items', type: 'array', arrayFields: ['place', 'amount', 'label'] }],
  },
  testimonials: {
    label: 'Testimonials',
    fields: [{ key: 'items', label: 'Testimonials', type: 'array', arrayFields: ['quote', 'author', 'role', 'location'] }],
  },
  challenge_breakdown: {
    label: 'Challenge Breakdown',
    fields: [
      { key: 'header_title', label: 'Header Title', type: 'text' },
      { key: 'header_description', label: 'Header Description', type: 'textarea' },
      { key: 'start_date', label: 'Start Date Label', type: 'text' },
      { key: 'end_date', label: 'End Date Label', type: 'text' },
    ],
  },
  how_it_works: {
    label: 'How It Works',
    fields: [{ key: 'steps', label: 'Steps', type: 'array', arrayFields: ['number', 'title', 'description'] }],
  },
  benefits: {
    label: 'Benefits / Rewards',
    fields: [
      { key: 'perks', label: 'Perks (one per line)', type: 'lines' },
      { key: 'requirements', label: 'Requirements (one per line)', type: 'lines' },
    ],
  },
  activities: {
    label: 'Activities',
    fields: [{ key: 'items', label: 'Activities', type: 'array', arrayFields: ['name', 'metric', 'tagline'] }],
  },
  dday: {
    label: 'D-Day Event',
    fields: [
      { key: 'header_title', label: 'Header Title', type: 'text' },
      { key: 'header_description', label: 'Header Description', type: 'textarea' },
      { key: 'schedule', label: 'Schedule', type: 'array', arrayFields: ['time', 'event'] },
    ],
  },
  community: {
    label: 'Community',
    fields: [
      { key: 'header_title', label: 'Header Title', type: 'text' },
      { key: 'header_subtitle', label: 'Header Subtitle', type: 'textarea' },
      { key: 'quote', label: 'Bottom Quote', type: 'text' },
    ],
  },
  manifesto: {
    label: 'Manifesto',
    fields: [
      { key: 'video_url', label: 'Video URL', type: 'text' },
      { key: 'title', label: 'Title', type: 'text' },
      { key: 'description', label: 'Description', type: 'textarea' },
    ],
  },
  download_app: {
    label: 'Download App',
    fields: [
      { key: 'ios_link', label: 'iOS App Store Link', type: 'text' },
      { key: 'android_link', label: 'Android Play Store Link', type: 'text' },
      { key: 'challenge_code', label: 'Challenge Code', type: 'text' },
      { key: 'challenge_link', label: 'Challenge Direct Link', type: 'text' },
    ],
  },
  general: {
    label: 'General / Site-wide',
    fields: [
      { key: 'challenge_start_date', label: 'Challenge Start Date', type: 'text' },
      { key: 'challenge_end_date', label: 'Challenge End Date', type: 'text' },
      { key: 'main_event_date', label: 'Main Event Date', type: 'text' },
      { key: 'main_event_registration_url', label: 'Main Event Registration URL', type: 'text' },
    ],
  },
};

interface FieldDef {
  key: string;
  label: string;
  type: 'text' | 'textarea' | 'array' | 'lines';
  arrayFields?: string[];
}

const AdminContent = () => {
  const { isAdmin, loading: adminLoading } = useAdmin();
  const navigate = useNavigate();
  const updateMutation = useSiteContentUpdate();

  useEffect(() => {
    if (!adminLoading && !isAdmin) navigate('/');
  }, [isAdmin, adminLoading, navigate]);

  // Load ALL site content at once
  const { data: allContent, isLoading } = useQuery({
    queryKey: ['site-content-all'],
    queryFn: async () => {
      const { data } = await supabase.from('site_content' as any).select('section_key, content');
      const map: Record<string, any> = {};
      if (data) {
        (data as any[]).forEach((row: any) => { map[row.section_key] = row.content; });
      }
      return map;
    },
    enabled: isAdmin,
  });

  const queryClient = useQueryClient();

  if (adminLoading || isLoading) {
    return <div className="min-h-screen flex items-center justify-center bg-background"><p className="text-muted-foreground">Loading...</p></div>;
  }
  if (!isAdmin) return null;

  const sectionKeys = Object.keys(SECTION_DEFS);

  return (
    <div className="min-h-screen bg-background pt-24 pb-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-6">
          <Link to="/admin" className="text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground">Content Manager</h1>
            <p className="text-muted-foreground text-sm">Edit website content without touching code.</p>
          </div>
        </div>

        <Tabs defaultValue={sectionKeys[0]} className="w-full">
          <TabsList className="flex flex-wrap h-auto gap-1 bg-muted/50 p-1 rounded-lg mb-6">
            {sectionKeys.map((key) => (
              <TabsTrigger key={key} value={key} className="text-xs px-3 py-1.5 data-[state=active]:bg-background">
                {SECTION_DEFS[key].label}
              </TabsTrigger>
            ))}
          </TabsList>

          {sectionKeys.map((sectionKey) => (
            <TabsContent key={sectionKey} value={sectionKey}>
              <SectionEditor
                sectionKey={sectionKey}
                def={SECTION_DEFS[sectionKey]}
                initialContent={allContent?.[sectionKey] || {}}
                onSave={async (content) => {
                  await updateMutation.mutateAsync({ sectionKey, content });
                  queryClient.invalidateQueries({ queryKey: ['site-content-all'] });
                  toast({ title: 'Saved!', description: `${SECTION_DEFS[sectionKey].label} updated.` });
                }}
                isSaving={updateMutation.isPending}
              />
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  );
};

// Per-section editor
function SectionEditor({
  sectionKey,
  def,
  initialContent,
  onSave,
  isSaving,
}: {
  sectionKey: string;
  def: { label: string; fields: FieldDef[] };
  initialContent: Record<string, any>;
  onSave: (content: Record<string, any>) => Promise<void>;
  isSaving: boolean;
}) {
  const [formData, setFormData] = useState<Record<string, any>>(initialContent);

  useEffect(() => {
    setFormData(initialContent);
  }, [initialContent]);

  const updateField = (key: string, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>{def.label}</CardTitle>
        <Button onClick={() => onSave(formData)} disabled={isSaving} size="sm">
          <Save className="h-4 w-4 mr-1" />
          {isSaving ? 'Saving...' : 'Save Changes'}
        </Button>
      </CardHeader>
      <CardContent className="space-y-6">
        {def.fields.map((field) => (
          <div key={field.key}>
            {field.type === 'text' && (
              <div className="space-y-2">
                <Label>{field.label}</Label>
                <Input
                  value={formData[field.key] || ''}
                  onChange={(e) => updateField(field.key, e.target.value)}
                  placeholder={`Enter ${field.label.toLowerCase()}`}
                />
              </div>
            )}
            {field.type === 'textarea' && (
              <div className="space-y-2">
                <Label>{field.label}</Label>
                <Textarea
                  value={formData[field.key] || ''}
                  onChange={(e) => updateField(field.key, e.target.value)}
                  placeholder={`Enter ${field.label.toLowerCase()}`}
                  rows={3}
                />
              </div>
            )}
            {field.type === 'lines' && (
              <div className="space-y-2">
                <Label>{field.label}</Label>
                <Textarea
                  value={(formData[field.key] as string[] || []).join('\n')}
                  onChange={(e) => updateField(field.key, e.target.value.split('\n').filter(Boolean))}
                  placeholder="One item per line"
                  rows={6}
                />
              </div>
            )}
            {field.type === 'array' && field.arrayFields && (
              <ArrayEditor
                label={field.label}
                fields={field.arrayFields}
                items={formData[field.key] || []}
                onChange={(items) => updateField(field.key, items)}
              />
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

// Array editor for FAQs, testimonials, etc.
function ArrayEditor({
  label,
  fields,
  items,
  onChange,
}: {
  label: string;
  fields: string[];
  items: Record<string, string>[];
  onChange: (items: Record<string, string>[]) => void;
}) {
  const addItem = () => {
    const empty: Record<string, string> = {};
    fields.forEach((f) => (empty[f] = ''));
    onChange([...items, empty]);
  };

  const removeItem = (index: number) => {
    onChange(items.filter((_, i) => i !== index));
  };

  const updateItem = (index: number, field: string, value: string) => {
    const updated = items.map((item, i) =>
      i === index ? { ...item, [field]: value } : item
    );
    onChange(updated);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <Label>{label} ({items.length})</Label>
        <Button variant="outline" size="sm" onClick={addItem}>
          <Plus className="h-3 w-3 mr-1" /> Add
        </Button>
      </div>
      {items.map((item, index) => (
        <div key={index} className="border border-border rounded-lg p-4 space-y-3 relative">
          <Button
            variant="ghost"
            size="sm"
            className="absolute top-2 right-2 text-destructive hover:text-destructive"
            onClick={() => removeItem(index)}
          >
            <Trash2 className="h-3 w-3" />
          </Button>
          <span className="text-xs text-muted-foreground font-mono">#{index + 1}</span>
          {fields.map((field) => (
            <div key={field} className="space-y-1">
              <Label className="text-xs capitalize">{field.replace(/_/g, ' ')}</Label>
              {field === 'answer' || field === 'quote' || field === 'description' ? (
                <Textarea
                  value={item[field] || ''}
                  onChange={(e) => updateItem(index, field, e.target.value)}
                  rows={2}
                />
              ) : (
                <Input
                  value={item[field] || ''}
                  onChange={(e) => updateItem(index, field, e.target.value)}
                />
              )}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default AdminContent;
