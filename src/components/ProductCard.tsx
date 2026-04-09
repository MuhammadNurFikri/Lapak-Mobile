import { motion } from 'motion/react';
import { MessageCircle, Star } from 'lucide-react';
import { Product } from '../types';
import { WHATSAPP_NUMBER } from '../constants';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const handleOrder = (packageName: string) => {
    const text = encodeURIComponent(`Saya ingin order ${product.name} - ${packageName}`);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank');
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="glass rounded-[2.5rem] overflow-hidden group hover:border-primary/50 transition-all flex flex-col h-full border border-white/5"
    >
      <div className="p-5 pb-0">
        <div className="relative aspect-square overflow-hidden rounded-[2.2rem] shadow-2xl group-hover:shadow-primary/30 transition-all duration-500 border border-white/10">
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            referrerPolicy="no-referrer"
          />
          {product.isBestSeller && (
            <div className="absolute top-4 left-4 bg-gradient-to-r from-accent to-secondary text-white text-[9px] font-black uppercase tracking-[0.15em] px-3 py-1.5 rounded-full flex items-center gap-1.5 neon-glow z-10 shadow-lg">
              <Star className="w-3 h-3 fill-current" />
              Best Seller
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center p-6">
            <div className="bg-primary text-dark text-[10px] font-bold px-4 py-2 rounded-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
              PILIH PAKET
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-center text-lg font-display font-bold mb-6 group-hover:text-primary transition-colors line-clamp-1">{product.name}</h3>
        
        <div className="space-y-2 mb-6 flex-grow">
          {product.packages.map((pkg, i) => (
            <button
              key={i}
              onClick={() => handleOrder(pkg.name)}
              className="w-full flex justify-between items-center p-3.5 rounded-2xl bg-white/5 hover:bg-primary/10 border border-white/5 hover:border-primary/30 transition-all text-left group/btn"
            >
              <span className="text-xs font-bold text-gray-400 group-hover/btn:text-white transition-colors">{pkg.name}</span>
              <span className="text-xs font-black text-primary">{pkg.price}</span>
            </button>
          ))}
        </div>

        <button 
          onClick={() => handleOrder(product.packages[0].name)}
          className="w-full py-4 bg-gradient-to-r from-primary/10 to-secondary/10 hover:from-primary hover:to-secondary text-primary hover:text-dark font-black text-xs uppercase tracking-widest rounded-2xl flex items-center justify-center gap-2 transition-all border border-primary/20 hover:border-transparent shadow-lg hover:shadow-primary/20"
        >
          <MessageCircle className="w-4 h-4" />
          Order Sekarang
        </button>
      </div>
    </motion.div>
  );
}
