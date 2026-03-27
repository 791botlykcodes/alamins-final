'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Upload, Share2, Lock } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 py-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Share2 className="w-8 h-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-slate-900">Silk Road</h1>
          </div>
          <nav className="flex gap-4">
            <Link href="/share">
              <Button variant="outline">Create Share</Button>
            </Link>
            <Link href="/shares">
              <Button variant="outline">Browse</Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-slate-900 mb-4">
            Share Code & Files Instantly
          </h2>
          <p className="text-xl text-slate-600 mb-8">
            A simple platform for programmers to share text, code snippets, and project files
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/share">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                <Upload className="w-5 h-5 mr-2" />
                Create New Share
              </Button>
            </Link>
            <Link href="/shares">
              <Button size="lg" variant="outline">
                Browse Shares
              </Button>
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          <Card className="p-6 border-slate-200">
            <Share2 className="w-12 h-12 text-blue-600 mb-4" />
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Easy Sharing</h3>
            <p className="text-slate-600">
              Share code and files with a simple link. No signup required.
            </p>
          </Card>

          <Card className="p-6 border-slate-200">
            <Upload className="w-12 h-12 text-blue-600 mb-4" />
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Any File Type</h3>
            <p className="text-slate-600">
              Upload text snippets, source code, or any file type you need to share.
            </p>
          </Card>

          <Card className="p-6 border-slate-200">
            <Lock className="w-12 h-12 text-blue-600 mb-4" />
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Control Privacy</h3>
            <p className="text-slate-600">
              Make shares public or private with optional password protection.
            </p>
          </Card>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white mt-20">
        <div className="max-w-6xl mx-auto px-4 py-8 text-center text-slate-600">
          <p>Silk Road &mdash; Share your code and files with the world</p>
        </div>
      </footer>
    </div>
  );
}
