
import { useMemo, useState } from 'react';
import CreatorCard from '@/components/CreatorCard';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import SeoHead from '@/components/SeoHead';
import { useRouter } from '@/compat/navigation';
import { usePublicCreators, usePublicLive } from '@/hooks/usePublic';
import { Loader2 } from 'lucide-react';

export default function AllCreatorsView() {
  const [search, setSearch] = useState('');
  const { push } = useRouter();
  const { data: creatorsRes, isLoading } = usePublicCreators(50);
  const { data: liveRes } = usePublicLive();

  const liveCreatorIds = useMemo(() => {
    const ids = new Set();
    (liveRes?.sessions || []).forEach((s) => {
      const id = s.creatorId?._id || s.creatorId;
      if (id) ids.add(String(id));
    });
    return ids;
  }, [liveRes]);

  const creators = creatorsRes?.creators || [];
  const filteredCreators = creators.filter((creator) => {
    const name = (creator.stageName || creator.name || '').toLowerCase();
    return name.includes(search.toLowerCase());
  });

  return (
   <>
   <SeoHead
     title="All Creators"
     description="Browse every creator on Bryson Tyler — exclusive videos, live streams and members-only content."
   />
   <Navbar/>
    <section className="pt-32 pb-20 px-6 ">
      <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-12 gap-8">
        <div className="space-y-1">
          <div className="text-yellow-400 text-[10px] font-black uppercase tracking-[0.25em]">
            Discover Your Favorite
          </div>
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-white">
            All Creators
          </h2>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <div className="relative flex-1 md:w-72 group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <svg className="w-4 h-4 text-zinc-500 group-focus-within:text-yellow-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Search creators..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-zinc-900/50 border border-white/10 rounded-2xl pl-11 pr-6 py-4 text-sm text-white placeholder-zinc-600 outline-none transition-all duration-300 focus:bg-zinc-900 focus:border-yellow-500/50"
            />
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-24">
          <Loader2 className="animate-spin text-yellow-400" size={32} />
        </div>
      ) : filteredCreators.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredCreators.map((creator) => {
            const slug =
              creator.stageName || creator.name || creator._id;
            return (
              <CreatorCard
                key={creator._id}
                {...creator}
                isLive={liveCreatorIds.has(String(creator._id))}
                onClick={() => push(`/profile/${encodeURIComponent(slug)}`)}
                onSubscribe={() => push(`/profile/${encodeURIComponent(slug)}`)}
              />
            );
          })}
        </div>
      ) : (
        <div className="py-24 text-center">
          <h3 className="text-2xl font-black text-white">
            {search ? 'No creators found' : 'No creators yet'}
          </h3>

          <p className="mt-3 text-zinc-500">
            {search
              ? 'Try searching for another creator.'
              : 'Check back soon — we\'re onboarding new creators.'}
          </p>

          {search && (
            <button
              onClick={() => setSearch("")}
              className="mt-8 px-8 py-4 rounded-2xl bg-yellow-400 text-black font-black"
            >
              Show All Creators
            </button>
          )}
        </div>
      )}
    </section>
    <Footer/>
   </>
  );
}
