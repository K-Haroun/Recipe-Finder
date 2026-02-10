function CategoryShowcase({ title, img, onClick }) {
  return (
    <div 
      className="relative sm:w-48 sm:h-48 rounded-md cursor-pointer hover:opacity-90 transition-opacity"
      onClick={onClick}
    >
      <img className="overflow-hidden rounded-md" src={`/images/${img}.png`} alt={title} />
      <p className="absolute bottom-3 sm:bottom-1/3 left-1/2 -translate-x-1/2 text-lg font-bold text-white bg-gradient-to-r from-black/10 via-black to-black/10 px-5 mb-2 text-nowrap">
        {title}
      </p>
    </div>
  );
}

export default CategoryShowcase;