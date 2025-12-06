import React from 'react';

// Configuration for couples with direct GitHub URLs and rotation angles
const couples = [
  {
    name: "Judy & Nick",
    imageUrl: "https://github.com/user-attachments/assets/c56dd8f9-074f-4812-9d9a-2711269a139e",
    quote: "It’s called a hustle, sweetheart.",
    offset: "object-top",
    rotation: "-rotate-3"
  },
  {
    name: "Rapunzel & Eugene",
    imageUrl: "https://github.com/user-attachments/assets/dd663df7-0ab5-406d-b008-58a5477dc137",
    quote: "All at once everything looks different.",
    offset: "object-center",
    rotation: "rotate-2"
  },
  {
    name: "Mulan & Shang",
    imageUrl: "https://github.com/user-attachments/assets/e3c6fcf0-8d2f-490a-a513-9d6600178de6",
    quote: "The flower that blooms in adversity.",
    offset: "object-top",
    rotation: "-rotate-2"
  },
  {
    name: "Gru & Lucy",
    imageUrl: "https://github.com/user-attachments/assets/e262968d-7da0-4d3d-8c90-1c52b0e6d2dc",
    quote: "To the moon and back.",
    offset: "object-center",
    rotation: "rotate-3"
  }
];

// Minion images from GitHub
const minionImages = [
  "https://github.com/user-attachments/assets/692a4908-a2ef-4382-8704-991af2c1fc56",
  "https://github.com/user-attachments/assets/fe187a49-9fe9-4cce-82d4-76f0411cb674",
  "https://github.com/user-attachments/assets/20458074-d1dd-4232-b9bb-f69f969534eb",
  "https://github.com/user-attachments/assets/eae6feb0-59f7-4141-804a-f5e84bc8ff23",
  "https://github.com/user-attachments/assets/a965b24e-97e4-4b59-b31d-00d268a79fa8"
];

const CharacterGallery: React.FC = () => {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 mt-10 md:mt-16 mb-8 md:mb-10">
      <h3 className="text-center font-royal text-xl md:text-2xl text-yellow-800 mb-6 md:mb-12 tracking-wider">
        Celebrating Love with Our Favorites
      </h3>
      
      {/* Couples Grid: grid-cols-2 for mobile */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8 justify-items-center">
        {couples.map((couple, index) => (
          <CharacterCard key={index} couple={couple} />
        ))}
      </div>

      {/* Minions Section */}
      <div className="mt-12 md:mt-24 text-center relative">
        <h4 className="font-royal text-lg md:text-xl text-yellow-700 mb-6 md:mb-12 uppercase tracking-widest">
          Special Guests
        </h4>
        <div className="flex flex-wrap justify-center gap-3 md:gap-8 px-2 max-w-5xl mx-auto">
           {minionImages.map((src, i) => (
             <MinionCircle 
               key={i} 
               index={i} 
               src={src} 
             />
           ))}
        </div>
        <p className="mt-8 font-cursive text-xl md:text-3xl text-yellow-600 animate-bounce">Bello! Tulaliloo ti amo!</p>
      </div>
    </div>
  );
};

// Sub-component for individual couple card
const CharacterCard: React.FC<{ couple: typeof couples[0] }> = ({ couple }) => {
  return (
    <div className={`flex flex-col items-center w-full max-w-[180px] md:max-w-[280px]`}>
      <div 
        className={`photo-frame rounded-sm bg-white p-2 md:p-3 shadow-lg transform transition-transform hover:scale-110 relative group w-full aspect-[3/4] ${couple.rotation}`}
      >
        {/* Image Container */}
        <div className="overflow-hidden rounded-sm border border-gray-100 bg-gray-50 w-full h-full relative">
            <img 
              src={couple.imageUrl} 
              alt={couple.name}
              className={`w-full h-full object-cover transition-opacity duration-500 hover:opacity-100 ${couple.offset}`}
            />
            {/* Subtle overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-yellow-900/10 to-transparent pointer-events-none"></div>
        </div>
        
        {/* Tape effect */}
        <div className="absolute -top-2 md:-top-3 left-1/2 -translate-x-1/2 w-12 md:w-20 h-4 md:h-6 bg-white/40 backdrop-blur-sm border border-white/50 shadow-sm rotate-1"></div>
      </div>
      
      {/* Reduced text size for mobile 2-col layout */}
      <h4 className="mt-3 md:mt-5 font-cursive text-xl md:text-3xl text-orange-600 text-center leading-none">
        {couple.name}
      </h4>
      <p className="mt-1 md:mt-2 text-center font-body text-[10px] md:text-xs text-gray-500 w-full px-1 italic opacity-80 line-clamp-2 md:line-clamp-none">
        "{couple.quote}"
      </p>
    </div>
  );
};

// Sub-component for Minions
const MinionCircle: React.FC<{ index: number, src: string }> = ({ index, src }) => {
  return (
    <div className="animate-float" style={{ animationDelay: `${index * 0.5}s` }}>
      <div className="rounded-full border-2 md:border-4 border-white shadow-lg w-16 h-16 md:w-28 md:h-28 overflow-hidden bg-yellow-200 transform hover:scale-110 transition-transform duration-300">
        <img 
          src={src} 
          alt="Minion" 
          className="w-full h-full object-cover object-center"
        />
      </div>
    </div>
  );
};

export default CharacterGallery;