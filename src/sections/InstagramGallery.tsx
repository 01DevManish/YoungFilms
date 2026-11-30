import React from 'react';
import { Instagram, Heart, MessageCircle, ArrowUpRight } from 'lucide-react';
import { INSTAGRAM_POSTS, STUDIO_CONFIG } from '../data/config';

export const InstagramGallery: React.FC = () => {
  return (
    <section id="instagram" className="py-16 sm:py-24 lg:py-32 bg-[#08080a] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 mb-3">
              <Instagram className="w-4 h-4 text-[#dfb76c]" />
              <span className="text-xs uppercase tracking-[0.25em] text-[#dfb76c] font-semibold">
                Daily Visual Diaries
              </span>
            </div>
            <h2 className="font-cormorant text-4xl sm:text-5xl lg:text-6xl font-semibold text-white tracking-tight">
              Follow Our Stories
            </h2>
            <p className="text-sm text-zinc-400 font-light mt-2">
              Behind the lens, sneak peeks, and fresh frames delivered daily from real weddings.
            </p>
          </div>

          <div>
            <a
              href={STUDIO_CONFIG.social.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-zinc-900 border border-zinc-700 hover:border-[#dfb76c] hover:text-[#dfb76c] transition-all group"
            >
              <Instagram className="w-4 h-4 text-[#dfb76c]" />
              <span>Follow {STUDIO_CONFIG.social.instagramHandle}</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </div>

        {/* Instagram 6-Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {INSTAGRAM_POSTS.map((post) => (
            <a
              key={post.id}
              href={post.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square rounded-xl overflow-hidden bg-zinc-900 border border-zinc-800/80 hover:border-[#dfb76c]/60 transition-all duration-300 block shadow-md"
            >
              <img
                src={post.imageUrl}
                alt="Youngs Films Instagram Story"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-black/75 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-3">
                <div className="flex items-center justify-between text-zinc-300 text-[10px]">
                  <Instagram className="w-3.5 h-3.5 text-[#dfb76c]" />
                  <span className="font-mono text-[#dfb76c]">{STUDIO_CONFIG.social.instagramHandle}</span>
                </div>

                <div className="flex items-center justify-center gap-3 text-white text-xs font-semibold">
                  <span className="flex items-center gap-1">
                    <Heart className="w-3.5 h-3.5 fill-red-500 text-red-500" />
                    {post.likes}
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageCircle className="w-3.5 h-3.5 text-zinc-300" />
                    {post.comments}
                  </span>
                </div>

                <p className="text-[10px] text-zinc-300 line-clamp-2 leading-tight">
                  {post.caption}
                </p>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
};
