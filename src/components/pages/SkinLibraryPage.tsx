import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export const skinConditions = [
  {
    id: "tinea-versicolor",
    name: "Tinea Versicolor",
    filipinoName: "An-an",
    category: "Fungal",
    description: "A common fungal infection that causes small, discolored patches on the skin.",
    image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=300&q=70",
    symptoms: [
      "Patches of skin that are lighter or darker than usual",
      "Mild itching, especially when sweating",
      "Patches that don't tan evenly",
      "Scaly or dry patches",
    ],
    whoAffected: "Common in teens and young adults, especially in tropical climates like Cebu. More common during humid weather.",
    careTips: [
      "Use antifungal soap or shampoo (ketoconazole)",
      "Keep skin dry and clean",
      "Avoid excessive sweating when possible",
      "Wear loose, breathable clothing",
      "Apply OTC antifungal cream",
    ],
    whenToSeeDoctor: "If patches spread, don't improve with OTC treatment, or become painful.",
  },
  {
    id: "acne-vulgaris",
    name: "Acne Vulgaris",
    filipinoName: "Tigyawat",
    category: "Acne",
    description: "A skin condition that occurs when hair follicles plug with oil and dead skin cells.",
    image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=300&q=70",
    symptoms: [
      "Whiteheads (closed clogged pores)",
      "Blackheads (open clogged pores)",
      "Small red bumps (papules)",
      "Pimples with pus at tips",
    ],
    whoAffected: "Most common in teenagers but can affect all ages. Hormonal changes are a primary trigger.",
    careTips: [
      "Wash affected area gently twice daily",
      "Use non-comedogenic products",
      "Avoid picking or squeezing",
      "Apply benzoyl peroxide or salicylic acid",
    ],
    whenToSeeDoctor: "If acne is severe, causing scars, or not responding to OTC treatments.",
  },
  {
    id: "eczema",
    name: "Atopic Dermatitis",
    filipinoName: "Eksema",
    category: "Inflammatory",
    description: "A condition that makes the skin red, itchy, and inflamed. Common in children but can occur at any age.",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&q=70",
    symptoms: [
      "Dry, cracked, scaly skin",
      "Intense itching, especially at night",
      "Red to brownish-gray patches",
      "Thickened skin from scratching",
    ],
    whoAffected: "Often begins in childhood. People with family history of allergies or asthma are more prone.",
    careTips: [
      "Moisturize regularly with fragrance-free lotion",
      "Avoid harsh soaps and detergents",
      "Wear soft, breathable fabrics",
      "Manage stress levels",
    ],
    whenToSeeDoctor: "If itching is severe enough to affect sleep, or if skin appears infected.",
  },
  {
    id: "melasma",
    name: "Melasma",
    filipinoName: "Pekas",
    category: "Pigmentation",
    description: "Brown or blue-gray patches on the face, often triggered by sun exposure and hormonal changes.",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964ac31?w=300&q=70",
    symptoms: [
      "Dark, irregular patches usually on cheeks, forehead, or nose",
      "Patches darken with sun exposure",
      "Symmetrical patches on both sides of face",
      "No pain or itching",
    ],
    whoAffected: "More common in women, especially during pregnancy or while taking birth control pills. Common in darker skin tones.",
    careTips: [
      "Use broad-spectrum SPF 30+ sunscreen daily",
      "Wear hats and seek shade",
      "Avoid harsh skin treatments",
      "Use gentle brightening products with vitamin C",
    ],
    whenToSeeDoctor: "If patches are spreading rapidly or causing emotional distress.",
  },
  {
    id: "scabies",
    name: "Scabies",
    filipinoName: "Galis-aso",
    category: "Parasitic",
    description: "A skin condition caused by tiny mites that burrow into the skin, causing intense itching.",
    image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=300&q=70",
    symptoms: [
      "Intense itching, especially at night",
      "Thin, irregular burrow lines on skin",
      "Tiny blisters or bumps",
      "Sores from scratching",
    ],
    whoAffected: "Can affect anyone. Spreads through close physical contact. Common in crowded living conditions.",
    careTips: [
      "Consult a doctor for prescription treatment",
      "Wash all clothing and bedding in hot water",
      "Treat all household members simultaneously",
      "Avoid close physical contact until treated",
    ],
    whenToSeeDoctor: "As soon as symptoms are noticed — scabies requires prescription medication.",
  },
  {
    id: "impetigo",
    name: "Impetigo",
    filipinoName: "Impetigo",
    category: "Bacterial",
    description: "A highly contagious bacterial skin infection forming crusty sores, common in children.",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&q=70",
    symptoms: [
      "Red sores that quickly rupture",
      "Honey-colored crusty patches",
      "Itchy blisters",
      "Painless fluid-filled blisters",
    ],
    whoAffected: "Most common in children ages 2-6. Can spread through direct contact or shared items.",
    careTips: [
      "Keep affected area clean",
      "Don't scratch or touch sores",
      "Wash hands frequently",
      "Use separate towels and linens",
    ],
    whenToSeeDoctor: "Immediately — impetigo usually requires antibiotic treatment.",
  },
];

const categories = ["All", "Fungal", "Acne", "Inflammatory", "Pigmentation", "Parasitic", "Bacterial"];

const categoryColors: Record<string, string> = {
  Fungal: "bg-purple-100 text-purple-700",
  Acne: "bg-rose-100 text-rose-700",
  Inflammatory: "bg-orange-100 text-orange-700",
  Pigmentation: "bg-amber-100 text-amber-700",
  Parasitic: "bg-red-100 text-red-700",
  Bacterial: "bg-blue-100 text-blue-700",
};

export default function SkinLibraryPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filtered = skinConditions.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.filipinoName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || c.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-magenta-50 pt-8 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-magenta-900 mb-2">
            Skin Condition Library
          </h1>
          <p className="text-magenta-700/60 text-sm max-w-md mx-auto">
            Learn about common skin conditions in the Philippines
          </p>
        </div>

        {/* Search & Filters */}
        <div className="bg-white rounded-[20px] shadow-[0_4px_24px_rgba(160,25,90,0.08)] p-4 sm:p-6 mb-8">
          <div className="flex items-center gap-2 bg-magenta-50 rounded-full px-4 py-2.5 mb-4">
            <Search className="w-4 h-4 text-magenta-400 flex-shrink-0" />
            <input
              type="text"
              placeholder="Search conditions..."
              className="flex-1 bg-transparent outline-none text-sm text-magenta-900 placeholder:text-magenta-300"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "px-4 py-1.5 rounded-full text-xs font-semibold transition-all active:scale-[0.96]",
                  selectedCategory === cat
                    ? "bg-magenta-500 text-white"
                    : "bg-magenta-50 text-magenta-600 hover:bg-magenta-100"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((condition, i) => (
            <motion.div
              key={condition.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Link
                to={`/library/${condition.id}`}
                className="group block bg-white rounded-[20px] shadow-[0_4px_24px_rgba(160,25,90,0.06)] hover:shadow-[0_8px_40px_rgba(160,25,90,0.12)] transition-all duration-300 overflow-hidden"
              >
                <div className="h-44 overflow-hidden">
                  <img
                    src={condition.image}
                    alt={condition.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <span
                      className={cn(
                        "px-2.5 py-0.5 rounded-full text-[10px] font-bold",
                        categoryColors[condition.category] || "bg-gray-100 text-gray-600"
                      )}
                    >
                      {condition.category}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-magenta-900 text-base mb-0.5">
                    {condition.name}
                  </h3>
                  <p className="text-xs text-magenta-400 mb-2">{condition.filipinoName}</p>
                  <p className="text-sm text-magenta-700/60 leading-relaxed mb-3 line-clamp-2">
                    {condition.description}
                  </p>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-magenta-500 group-hover:text-magenta-600">
                    Learn More <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <Search className="w-10 h-10 text-magenta-200 mx-auto mb-3" />
            <p className="text-magenta-400 text-sm">No conditions found matching your search</p>
          </div>
        )}
      </div>
    </div>
  );
}
