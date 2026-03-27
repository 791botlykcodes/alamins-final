'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Share2, ArrowLeft, Search, Globe, Lock } from 'lucide-react';
import { Spinner } from '@/components/ui/spinner';

interface Share {
  id: string;
  title: string;
  description: string;
  is_public: boolean;
  created_at: string;
  user_id?: string;
}

export default function SharesPage() {
  const [shares, setShares] = useState<Share[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchShares();
  }, []);

  const fetchShares = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/shares?isPublic=true');
      if (!response.ok) throw new Error('Failed to fetch shares');
      const data = await response.json();
      setShares(data);
    } catch (error) {
      console.error('Error fetching shares:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredShares = shares.filter(
    (share) =>
      share.title.toLowerCase().includes(search.toLowerCase()) ||
      share.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <Link href="/" className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-4">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <div className="flex items-center gap-3">
            <Share2 className="w-8 h-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-slate-900">Browse Shares</h1>
          </div>
        </div>
      </header>

      {/* Search and Content */}
      <main className="max-w-4xl mx-auto px-4 py-12">
        <div className="mb-8">
          <div className="relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
            <Input
              type="text"
              placeholder="Search shares..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <Spinner className="w-8 h-8 text-blue-600" />
          </div>
        ) : filteredShares.length === 0 ? (
          <Card className="p-12 text-center border-slate-200">
            <Share2 className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-600">
              {search ? 'No shares found matching your search' : 'No public shares yet'}
            </p>
            <Link href="/share" className="mt-4 inline-block">
              <Button className="bg-blue-600 hover:bg-blue-700">Create the first one!</Button>
            </Link>
          </Card>
        ) : (
          <div className="grid gap-4">
            {filteredShares.map((share) => (
              <Link key={share.id} href={`/shares/${share.id}`}>
                <Card className="p-6 border-slate-200 hover:border-blue-400 hover:shadow-md transition-all cursor-pointer">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-lg font-semibold text-slate-900">{share.title}</h3>
                        {share.is_public ? (
                          <Globe className="w-4 h-4 text-green-600" />
                        ) : (
                          <Lock className="w-4 h-4 text-amber-600" />
                        )}
                      </div>
                      {share.description && (
                        <p className="text-slate-600 text-sm mb-3">{share.description}</p>
                      )}
                      <p className="text-xs text-slate-500">
                        {new Date(share.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
