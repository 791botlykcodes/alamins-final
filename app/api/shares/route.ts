import { createClient } from '@supabase/supabase-js';
import { nanoid } from 'nanoid';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const isPublic = searchParams.get('isPublic') === 'true';

    let query = supabase.from('shares').select('*').order('created_at', { ascending: false });

    if (isPublic) {
      query = query.eq('is_public', true);
    }

    const { data, error } = await query.limit(50);

    if (error) throw error;

    return Response.json(data || []);
  } catch (error) {
    console.error('Error fetching shares:', error);
    return Response.json({ error: 'Failed to fetch shares' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, description, content, isPublic } = body;

    if (!title || !content) {
      return Response.json({ error: 'Title and content are required' }, { status: 400 });
    }

    const id = nanoid(12);

    const { data, error } = await supabase.from('shares').insert([
      {
        id,
        title,
        description,
        content,
        is_public: isPublic,
        user_id: null,
      },
    ]);

    if (error) throw error;

    return Response.json({ id }, { status: 201 });
  } catch (error) {
    console.error('Error creating share:', error);
    return Response.json({ error: 'Failed to create share' }, { status: 500 });
  }
}
