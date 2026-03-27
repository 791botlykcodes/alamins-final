'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Spinner } from '@/components/ui/spinner';
import { Share2, ArrowLeft, Copy, Download, Lock } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface Share {
  id: string;
  title: string;
  description: string;
  content: string;
  file_name?: string;
  language?: string;
  is_public: boolean;
  created_at: string;
}

export default function ShareDetailPage() {
  const params = useParams();
  const { toast } = useToast();
  const [share, setShare] = useState<Share | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchShare();
  }, [params.id]);

  const fetchShare = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/shares/${params.id}`);
      if (!response.ok) {
        if (response.status === 404) {
          setError('Share not found');
        } else {
          setError('Failed to load share');
        }
        return;
      }
      const data = await response.json();
      setShare(data);
    } catch (err) {
      setError('Failed to load share');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (share?.content) {
      navigator.clipboard.writeText(share.content);
      toast({
        title: 'Copied!',
        description: 'Content copied to clipboard',
      });
    }
  };

  const handleDownload = () => {
    if (share?.content) {
      const element = document.createElement('a');
      const file = new Blob([share.content], { type: 'text/plain' });
      element.href = URL.createObjectURL(file);
      element.download = share.file_name || `${share.id}.txt`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
      toast({
        title: 'Downloaded!',
        description: 'File downloaded successfully',
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <Spinner className="w-8 h-8 text-blue-600" />
      </div>
    );
  }

  if (error || !share) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
        <header className="border-b border-slate-200 bg-white">
          <div className="max-w-4xl mx-auto px-4 py-6">
            <Link href="/shares" className="flex items-center gap-2 text-blue-600 hover:text-blue-700">
              <ArrowLeft className="w-4 h-4" />
              Back
            </Link>
          </div>
        </header>
        <main className="max-w-4xl mx-auto px-4 py-12 text-center">
          <Card className="p-12 border-slate-200">
            <Share2 className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-600 text-lg">{error || 'Share not found'}</p>
            <Link href="/shares" className="mt-4 inline-block">
              <Button variant="outline">Browse all shares</Button>
            </Link>
          </Card>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <Link href="/shares" className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-4">
            <ArrowLeft className="w-4 h-4" />
            Back to Shares
          </Link>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 flex-1">
              <Share2 className="w-6 h-6 text-blue-600" />
              <div>
                <h1 className="text-2xl font-bold text-slate-900">{share.title}</h1>
                {share.description && (
                  <p className="text-slate-600">{share.description}</p>
                )}
              </div>
            </div>
            {!share.is_public && <Lock className="w-5 h-5 text-amber-600" />}
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-4 py-12">
        <Card className="border-slate-200 overflow-hidden">
          {/* Meta Info */}
          <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex items-center justify-between">
            <div className="text-sm text-slate-600">
              <p>Created {new Date(share.created_at).toLocaleDateString()}</p>
              {share.file_name && <p className="text-xs">File: {share.file_name}</p>}
              {share.language && <p className="text-xs">Language: {share.language}</p>}
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleCopy}
                className="gap-2"
              >
                <Copy className="w-4 h-4" />
                Copy
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleDownload}
                className="gap-2"
              >
                <Download className="w-4 h-4" />
                Download
              </Button>
            </div>
          </div>

          {/* Code Content */}
          <div className="p-6 bg-slate-900 overflow-x-auto">
            <pre className="text-slate-100 font-mono text-sm whitespace-pre-wrap break-words">
              {share.content}
            </pre>
          </div>
        </Card>

        {/* Share Link */}
        <Card className="mt-6 p-6 border-slate-200">
          <p className="text-sm text-slate-600 mb-3">Share this link:</p>
          <div className="flex gap-2">
            <input
              type="text"
              value={`${typeof window !== 'undefined' ? window.location.origin : ''}/shares/${share.id}`}
              readOnly
              className="flex-1 px-3 py-2 border border-slate-300 rounded-md bg-white font-mono text-sm"
            />
            <Button
              variant="outline"
              onClick={() => {
                const link = `${typeof window !== 'undefined' ? window.location.origin : ''}/shares/${share.id}`;
                navigator.clipboard.writeText(link);
                toast({
                  title: 'Link copied!',
                  description: 'Share link copied to clipboard',
                });
              }}
            >
              Copy Link
            </Button>
          </div>
        </Card>
      </main>
    </div>
  );
}
