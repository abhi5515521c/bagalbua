import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Flame, Shield, Award } from 'lucide-react';

interface EditionTierProps {
  title: string;
  price: number;
  subtitle: string;
  badgeText: string;
  image: string;
  features: string[];
  isPopular?: boolean;
  targetTier: string;
}

export const EditionCard: React.FC<EditionTierProps> = ({
  title,
  price,
  subtitle,
  badgeText,
  image,
  features,
  isPopular = false,
  targetTier
}) => {
  return (
    <div
      className={`relative bg-[#141414] rounded-xl border transition-all duration-300 transform hover:-translate-y-1.5 flex flex-col justify-between overflow-hidden ${
        isPopular
          ? 'border-[#b91c1c] shadow-accent-glow hover:shadow-accent-glow-lg'
          : 'border-[#2a2a2a] hover:border-[#b91c1c]/50 hover:shadow-accent-glow'
      }`}
    >
      {/* Featured Top Ribbon */}
      {isPopular && (
        <div className="bg-[#b91c1c] text-white text-[10px] font-mono font-bold uppercase tracking-widest text-center py-1 flex items-center justify-center gap-1.5">
          <Flame className="w-3.5 h-3.5 fill-white" /> MOST POPULAR DROP TIER
        </div>
      )}

      {/* Card Header & Photo */}
      <div className="p-6">
        <div className="relative aspect-video w-full mb-6 rounded-lg overflow-hidden border border-[#2a2a2a]">
          <img src={image} alt={title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent opacity-80" />
          <span className="absolute bottom-2 left-2 px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider bg-[#0a0a0a]/90 text-white border border-[#2a2a2a] rounded">
            {badgeText}
          </span>
        </div>

        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-heading text-3xl tracking-wider text-white uppercase">{title}</h3>
            <p className="text-xs text-[#a3a3a3] font-sans mt-0.5">{subtitle}</p>
          </div>
          {title === 'LIMITED' ? (
            <Award className="w-6 h-6 text-[#b91c1c]" />
          ) : (
            <Shield className="w-6 h-6 text-[#a3a3a3]" />
          )}
        </div>

        {/* Pricing */}
        <div className="my-6 pb-6 border-b border-[#2a2a2a]">
          <div className="flex items-baseline gap-1">
            <span className="text-xs font-mono text-[#a3a3a3]">FROM</span>
            <span className="font-heading text-4xl text-white tracking-wider">₹{price.toLocaleString('en-IN')}</span>
            <span className="text-xs text-[#a3a3a3] font-mono">INR</span>
          </div>
        </div>

        {/* Feature List */}
        <ul className="space-y-3">
          {features.map((feature, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-xs text-[#f2f2f2]">
              <CheckCircle2 className="w-4 h-4 text-[#b91c1c] shrink-0 mt-0.5" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* CTA Button */}
      <div className="p-6 pt-0">
        <Link
          to={`/collections?tier=${targetTier}`}
          className={`w-full block text-center py-3.5 text-xs font-mono font-bold uppercase tracking-widest rounded transition-all ${
            isPopular
              ? 'bg-[#b91c1c] text-white hover:bg-red-700 shadow-md'
              : 'bg-[#0a0a0a] text-white border border-[#2a2a2a] hover:border-[#b91c1c] hover:text-[#b91c1c]'
          }`}
        >
          Buy {title} Tier
        </Link>
      </div>

    </div>
  );
};
