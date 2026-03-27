import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const { data, error } = await supabase
      .from('shares')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        return Response.json({ error: 'Share not found' }, { status: 404 });
      }
      throw error;
    }

    if (data && !data.is_public) {
      return Response.json({ error: 'Share not found' }, { status: 404 });
    }

    return Response.json(data);
  } catch (error) {
    console.error('Error fetching share:', error);
    return Response.json({ error: 'Failed to fetch share' }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const { error } = await supabase.from('shares').delete().eq('id', id);

    if (error) throw error;

    return Response.json({ success: true });
  } catch (error) {
    console.error('Error deleting share:', error);
    return Response.json({ error: 'Failed to delete share' }, { status: 500 });
  }
}
