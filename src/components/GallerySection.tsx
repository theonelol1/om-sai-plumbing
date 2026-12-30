import galleryBathroom from '../assets/gallery-bathroom.jpg'
import galleryPipeline from '../assets/gallery-pipeline.jpg'
import galleryBasin from '../assets/gallery-basin.jpg'
import galleryKitchenSink from '../assets/gallery-kitchen-sink.jpg'
import galleryWaterTank from '../assets/gallery-water-tank.jpg'
import gallerySanitaryware from '../assets/gallery-sanitaryware.jpg'

const GALLERY_ITEMS = [
  {
    title: 'Bathroom plumbing installation',
    category: 'Bathroom Fittings',
    src: galleryBathroom,
    alt: 'Representative image of concealed diverter plate, spout, and overhead rain shower plumbing installation',
  },
  {
    title: 'Concealed pipeline installation',
    category: 'CPVC Pipeline Work',
    src: galleryPipeline,
    alt: 'Representative image of concealed cream CPVC hot and cold water pipelines with brass fittings',
  },
  {
    title: 'Wash basin installation',
    category: 'Sanitaryware',
    src: galleryBasin,
    alt: 'Representative image of a white ceramic countertop wash basin with chrome pillar cock tap',
  },
  {
    title: 'Kitchen sink fitting',
    category: 'Kitchen Plumbing',
    src: galleryKitchenSink,
    alt: 'Representative image of a stainless steel kitchen sink with chrome gooseneck faucet',
  },
  {
    title: 'Water tank pipeline connection',
    category: 'Tank & Valves',
    src: galleryWaterTank,
    alt: 'Representative image of an overhead residential water storage tank with UPVC and CPVC pipes',
  },
  {
    title: 'Shower and sanitaryware fitting',
    category: 'WC & Fixtures',
    src: gallerySanitaryware,
    alt: 'Representative image of a wall-hung Western toilet WC with concealed dual-flush plate',
  },
]

export default function GallerySection() {
  return (
    <section
      id="gallery"
      className="py-16 sm:py-20 bg-white border-b border-[#D5E0EA]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#1677C8]">
              Work Examples
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#102B46]">
              Plumbing Work &amp; Installation Gallery
            </h2>
          </div>
          <p className="text-xs text-[#506070] max-w-xs md:text-right">
            Representative industry images shown until project site photographs
            are added.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {GALLERY_ITEMS.map((item) => (
            <figure
              key={item.title}
              className="group overflow-hidden rounded-sm border border-[#D5E0EA] bg-[#F8FAFC] flex flex-col"
            >
              <div className="overflow-hidden bg-[#EDF3F8]">
                <img
                  src={item.src}
                  alt={item.alt}
                  width={800}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto aspect-[4/3] object-cover block transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="px-4 py-3.5 bg-white border-t border-[#D5E0EA] flex items-center justify-between gap-3">
                <span className="text-sm font-bold text-[#102B46] capitalize">
                  {item.title}
                </span>
                <span className="text-xs font-semibold text-[#1677C8] shrink-0">
                  {item.category}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
