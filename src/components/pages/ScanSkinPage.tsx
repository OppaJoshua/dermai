import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Camera,
  Upload,
  Image,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  Phone,
  ThumbsUp,
  ThumbsDown,
  ChevronDown,
  ChevronUp,
  Sun,
  ZoomIn,
  Sparkles,
  MapPin,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const steps = [
  { label: "Answer Questions", number: 1 },
  { label: "Upload Photo", number: 2 },
  { label: "View Result", number: 3 },
];

const bodyLocations = ["Face", "Neck/Chest", "Back", "Arms/Legs", "Feet", "Scalp", "Groin/Armpits"];
const itchLevels = ["Very Itchy", "Slightly Itchy", "Not Itchy"];
const durations = ["Less than 1 week", "1-4 weeks", "1+ month"];
const householdOptions = ["Yes", "No", "Not Sure"];

export default function ScanSkinPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [answers, setAnswers] = useState({
    bodyLocation: "",
    itchLevel: "",
    duration: "",
    household: "",
  });
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [expandedSection, setExpandedSection] = useState(false);

  const canProceedStep1 =
    answers.bodyLocation && answers.itchLevel && answers.duration && answers.household;

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      setShowResult(true);
      setCurrentStep(3);
    }, 2500);
  };

  const handleFileUpload = () => {
    // Simulate upload
    setUploadedImage("https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&q=80");
  };

  return (
    <div className="min-h-screen bg-magenta-50 pt-8 pb-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Page Title */}
        <div className="text-center mb-10">
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-magenta-900 mb-2">
            Scan Your Skin
          </h1>
          <p className="text-magenta-700/60 text-sm">
            Get an AI-powered preliminary assessment of your skin condition
          </p>
        </div>

        {/* Step Indicator */}
        <div className="flex items-center justify-center gap-0 mb-10">
          {steps.map((step, i) => (
            <div key={step.number} className="flex items-center">
              <div className="flex flex-col items-center">
                <div
                  className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300",
                    currentStep >= step.number
                      ? "bg-magenta-500 text-white shadow-lg shadow-magenta-500/30"
                      : "bg-magenta-100 text-magenta-400"
                  )}
                >
                  {currentStep > step.number ? (
                    <CheckCircle2 className="w-5 h-5" />
                  ) : (
                    step.number
                  )}
                </div>
                <span
                  className={cn(
                    "text-xs mt-2 font-medium",
                    currentStep >= step.number
                      ? "text-magenta-500"
                      : "text-magenta-300"
                  )}
                >
                  {step.label}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div
                  className={cn(
                    "w-16 sm:w-24 h-0.5 mx-2 transition-colors",
                    currentStep > step.number ? "bg-magenta-500" : "bg-magenta-200"
                  )}
                />
              )}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {/* Step 1: Questionnaire */}
          {currentStep === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-white rounded-[20px] shadow-[0_4px_24px_rgba(160,25,90,0.08)] p-6 sm:p-8"
            >
              <h2 className="text-xl font-display font-bold text-magenta-900 mb-6">
                Pre-Analysis Questionnaire
              </h2>

              {/* Q1 */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-magenta-900 mb-3">
                  Where on your body is the concern?
                </label>
                <div className="flex flex-wrap gap-2">
                  {bodyLocations.map((loc) => (
                    <button
                      key={loc}
                      onClick={() => setAnswers((a) => ({ ...a, bodyLocation: loc }))}
                      className={cn(
                        "px-4 py-2 rounded-full text-sm font-medium transition-all active:scale-[0.96]",
                        answers.bodyLocation === loc
                          ? "bg-magenta-500 text-white shadow-md shadow-magenta-500/20"
                          : "bg-magenta-50 text-magenta-700 hover:bg-magenta-100"
                      )}
                    >
                      {loc}
                    </button>
                  ))}
                </div>
              </div>

              {/* Q2 */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-magenta-900 mb-3">
                  Is it itchy?
                </label>
                <div className="flex flex-wrap gap-2">
                  {itchLevels.map((level) => (
                    <button
                      key={level}
                      onClick={() => setAnswers((a) => ({ ...a, itchLevel: level }))}
                      className={cn(
                        "px-4 py-2 rounded-full text-sm font-medium transition-all active:scale-[0.96]",
                        answers.itchLevel === level
                          ? "bg-magenta-500 text-white shadow-md shadow-magenta-500/20"
                          : "bg-magenta-50 text-magenta-700 hover:bg-magenta-100"
                      )}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              {/* Q3 */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-magenta-900 mb-3">
                  How long have you had it?
                </label>
                <div className="flex flex-wrap gap-2">
                  {durations.map((dur) => (
                    <button
                      key={dur}
                      onClick={() => setAnswers((a) => ({ ...a, duration: dur }))}
                      className={cn(
                        "px-4 py-2 rounded-full text-sm font-medium transition-all active:scale-[0.96]",
                        answers.duration === dur
                          ? "bg-magenta-500 text-white shadow-md shadow-magenta-500/20"
                          : "bg-magenta-50 text-magenta-700 hover:bg-magenta-100"
                      )}
                    >
                      {dur}
                    </button>
                  ))}
                </div>
              </div>

              {/* Q4 */}
              <div className="mb-8">
                <label className="block text-sm font-semibold text-magenta-900 mb-3">
                  Does anyone at home have it?
                </label>
                <div className="flex flex-wrap gap-2">
                  {householdOptions.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => setAnswers((a) => ({ ...a, household: opt }))}
                      className={cn(
                        "px-4 py-2 rounded-full text-sm font-medium transition-all active:scale-[0.96]",
                        answers.household === opt
                          ? "bg-magenta-500 text-white shadow-md shadow-magenta-500/20"
                          : "bg-magenta-50 text-magenta-700 hover:bg-magenta-100"
                      )}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <button
                disabled={!canProceedStep1}
                onClick={() => setCurrentStep(2)}
                className={cn(
                  "w-full py-3.5 rounded-full font-semibold text-sm transition-all active:scale-[0.96]",
                  canProceedStep1
                    ? "bg-magenta-500 text-white hover:bg-magenta-600 shadow-lg shadow-magenta-500/20"
                    : "bg-magenta-100 text-magenta-300 cursor-not-allowed"
                )}
              >
                Next: Upload Photo
              </button>
            </motion.div>
          )}

          {/* Step 2: Upload */}
          {currentStep === 2 && !isAnalyzing && !showResult && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-white rounded-[20px] shadow-[0_4px_24px_rgba(160,25,90,0.08)] p-6 sm:p-8"
            >
              <button
                onClick={() => setCurrentStep(1)}
                className="flex items-center gap-1 text-sm text-magenta-500 mb-4 hover:text-magenta-600"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>

              <h2 className="text-xl font-display font-bold text-magenta-900 mb-6">
                Upload a Photo
              </h2>

              {/* Upload Zone */}
              {!uploadedImage ? (
                <div
                  onClick={handleFileUpload}
                  className="border-2 border-dashed border-magenta-200 rounded-2xl p-12 text-center cursor-pointer hover:border-magenta-400 hover:bg-magenta-50/50 transition-colors mb-6"
                >
                  <Camera className="w-12 h-12 text-magenta-300 mx-auto mb-4" />
                  <p className="text-magenta-900 font-semibold mb-1">
                    Tap to upload a photo
                  </p>
                  <p className="text-magenta-400 text-sm">
                    JPG, PNG, or HEIC up to 10MB
                  </p>
                </div>
              ) : (
                <div className="relative rounded-2xl overflow-hidden mb-6">
                  <img
                    src={uploadedImage}
                    alt="Uploaded skin photo"
                    className="w-full h-64 object-cover"
                  />
                  <button
                    onClick={() => setUploadedImage(null)}
                    className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full p-2 text-magenta-500 hover:bg-white"
                  >
                    ✕
                  </button>
                </div>
              )}

              <div className="flex gap-3 mb-6">
                <button
                  onClick={handleFileUpload}
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-magenta-200 text-magenta-700 text-sm font-medium hover:bg-magenta-50 transition-colors"
                >
                  <Image className="w-4 h-4" />
                  Upload from Gallery
                </button>
                <button
                  onClick={handleFileUpload}
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-magenta-200 text-magenta-700 text-sm font-medium hover:bg-magenta-50 transition-colors"
                >
                  <Camera className="w-4 h-4" />
                  Take a Photo
                </button>
              </div>

              {/* Guidelines */}
              <div className="bg-magenta-50 rounded-xl p-4 mb-6">
                <p className="text-sm font-semibold text-magenta-900 mb-2">
                  📸 Photo Guidelines
                </p>
                <ul className="space-y-1.5">
                  {[
                    { icon: Sun, text: "Good lighting — use natural light" },
                    { icon: ZoomIn, text: "Close-up of the affected area" },
                    { icon: Sparkles, text: "No filters or editing" },
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-magenta-700">
                      <item.icon className="w-3.5 h-3.5 text-magenta-400 flex-shrink-0" />
                      {item.text}
                    </li>
                  ))}
                </ul>
              </div>

              <button
                disabled={!uploadedImage}
                onClick={handleAnalyze}
                className={cn(
                  "w-full py-3.5 rounded-full font-semibold text-sm transition-all active:scale-[0.96]",
                  uploadedImage
                    ? "bg-magenta-500 text-white hover:bg-magenta-600 shadow-lg shadow-magenta-500/20"
                    : "bg-magenta-100 text-magenta-300 cursor-not-allowed"
                )}
              >
                Analyze Skin Condition
              </button>
            </motion.div>
          )}

          {/* Analyzing State */}
          {isAnalyzing && (
            <motion.div
              key="analyzing"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="bg-white rounded-[20px] shadow-[0_4px_24px_rgba(160,25,90,0.08)] p-12 text-center"
            >
              <div className="w-16 h-16 rounded-full bg-magenta-100 flex items-center justify-center mx-auto mb-6 animate-pulse">
                <Sparkles className="w-8 h-8 text-magenta-500" />
              </div>
              <h2 className="text-xl font-display font-bold text-magenta-900 mb-2">
                Analyzing your photo...
              </h2>
              <p className="text-magenta-400 text-sm">
                Our AI is examining your skin condition
              </p>
              <div className="w-48 h-2 bg-magenta-100 rounded-full mx-auto mt-6 overflow-hidden">
                <motion.div
                  className="h-full bg-magenta-500 rounded-full"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 2.5, ease: "easeInOut" }}
                />
              </div>
            </motion.div>
          )}

          {/* Step 3: Result */}
          {currentStep === 3 && showResult && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              {/* Main Result Card */}
              <div className="bg-white rounded-[20px] shadow-[0_4px_24px_rgba(160,25,90,0.08)] p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full bg-magenta-100 text-magenta-600 text-xs font-semibold">
                    Fungal Infection
                  </span>
                  <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-semibold">
                    Mild
                  </span>
                </div>

                <h2 className="text-2xl font-display font-bold text-magenta-900 mb-1">
                  Possible Tinea Versicolor
                </h2>
                <p className="text-magenta-400 text-sm mb-6">
                  An-an (Filipino name)
                </p>

                {/* Confidence Score */}
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-magenta-700">
                      Confidence Score
                    </span>
                    <span className="text-lg font-mono-accent font-bold text-magenta-500">
                      87%
                    </span>
                  </div>
                  <div className="w-full h-3 bg-magenta-100 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-magenta-400 to-magenta-500 rounded-full"
                      initial={{ width: "0%" }}
                      animate={{ width: "87%" }}
                      transition={{ duration: 1, delay: 0.3 }}
                    />
                  </div>
                </div>

                {/* Reference Images */}
                <div className="mb-6">
                  <p className="text-sm font-semibold text-magenta-900 mb-3">Reference Images</p>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { label: "Mild", color: "bg-green-500" },
                      { label: "Moderate", color: "bg-amber-500" },
                      { label: "Severe", color: "bg-red-500" },
                    ].map((item, i) => (
                      <div key={i} className="relative rounded-xl overflow-hidden">
                        <img
                          src={`https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=200&q=60`}
                          alt={item.label}
                          className="w-full h-24 object-cover"
                        />
                        <span
                          className={`absolute bottom-1.5 left-1.5 ${item.color} text-white text-[10px] font-bold px-2 py-0.5 rounded-full`}
                        >
                          {item.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* What is it? */}
                <div className="border border-magenta-100 rounded-xl mb-4">
                  <button
                    onClick={() => setExpandedSection(!expandedSection)}
                    className="w-full flex items-center justify-between p-4 text-left"
                  >
                    <span className="font-semibold text-magenta-900 text-sm">
                      What is Tinea Versicolor?
                    </span>
                    {expandedSection ? (
                      <ChevronUp className="w-4 h-4 text-magenta-400" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-magenta-400" />
                    )}
                  </button>
                  <AnimatePresence>
                    {expandedSection && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pb-4 text-sm text-magenta-700 leading-relaxed">
                          Tinea Versicolor (An-an) is a common fungal skin infection caused by Malassezia yeast.
                          It creates small, discolored patches on your skin. It's especially common in warm, humid climates
                          like Cebu. The condition is not contagious and is easily treatable with antifungal medications.
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Care Tips */}
                <div className="mb-4">
                  <h3 className="font-semibold text-magenta-900 text-sm mb-3">
                    Basic Care Tips
                  </h3>
                  <ul className="space-y-2">
                    {[
                      "Use antifungal soap or shampoo (e.g., ketoconazole)",
                      "Keep skin dry and clean",
                      "Avoid excessive sweating when possible",
                      "Wear loose, breathable clothing",
                      "Apply over-the-counter antifungal cream",
                    ].map((tip, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-magenta-700">
                        <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Disclaimer */}
                <div className="bg-rose-soft/50 rounded-xl p-4 mb-6 flex gap-3">
                  <AlertTriangle className="w-5 h-5 text-magenta-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-magenta-900 mb-1">
                      Medical Disclaimer
                    </p>
                    <p className="text-xs text-magenta-700 leading-relaxed">
                      This is NOT a medical diagnosis. DERMAI provides preliminary AI assessments
                      for educational purposes only. Please consult a licensed dermatologist for
                      proper evaluation and treatment.
                    </p>
                  </div>
                </div>

                {/* Feedback */}
                <div className="flex items-center justify-between bg-magenta-50 rounded-xl p-4">
                  <span className="text-sm font-medium text-magenta-900">
                    Was this analysis accurate?
                  </span>
                  <div className="flex gap-2">
                    <button className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-green-600 text-sm font-medium hover:bg-green-50 transition-colors border border-green-200">
                      <ThumbsUp className="w-4 h-4" /> Yes
                    </button>
                    <button className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-red-500 text-sm font-medium hover:bg-red-50 transition-colors border border-red-200">
                      <ThumbsDown className="w-4 h-4" /> No
                    </button>
                  </div>
                </div>
              </div>

              {/* Recommended Clinics */}
              <div className="bg-white rounded-[20px] shadow-[0_4px_24px_rgba(160,25,90,0.08)] p-6 sm:p-8">
                <h3 className="text-lg font-display font-bold text-magenta-900 mb-4">
                  Recommended Clinics Near You
                </h3>
                <div className="space-y-3">
                  {[
                    { name: "Cebu Skin Institute", addr: "Mango Ave, Cebu City", verified: true },
                    { name: "SkinMD Dermatology", addr: "AS Fortuna, Mandaue City", verified: true },
                  ].map((clinic, i) => (
                    <div key={i} className="flex items-center justify-between p-4 rounded-xl border border-magenta-100 hover:border-magenta-200 transition-colors">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-magenta-900 text-sm">{clinic.name}</span>
                          {clinic.verified && (
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-green-100 text-green-700 font-semibold">
                              ✓ Verified
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-magenta-400 mt-1 flex items-center gap-1">
                          <MapPin className="w-3 h-3" /> {clinic.addr}
                        </p>
                      </div>
                      <Link
                        to="/clinics"
                        className="px-4 py-2 rounded-full bg-magenta-500 text-white text-xs font-semibold hover:bg-magenta-600 transition-colors"
                      >
                        View
                      </Link>
                    </div>
                  ))}
                </div>
                <Link
                  to="/clinics"
                  className="flex items-center justify-center gap-1 mt-4 text-sm text-magenta-500 font-semibold hover:text-magenta-600"
                >
                  View all clinics <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setCurrentStep(1);
                    setShowResult(false);
                    setUploadedImage(null);
                    setAnswers({ bodyLocation: "", itchLevel: "", duration: "", household: "" });
                  }}
                  className="flex-1 py-3.5 rounded-full font-semibold text-sm border-2 border-magenta-500 text-magenta-500 hover:bg-magenta-50 transition-colors active:scale-[0.96]"
                >
                  Scan Again
                </button>
                <Link
                  to="/clinics"
                  className="flex-1 py-3.5 rounded-full font-semibold text-sm bg-magenta-500 text-white text-center hover:bg-magenta-600 transition-colors shadow-lg shadow-magenta-500/20 active:scale-[0.96]"
                >
                  Find a Clinic
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Out-of-Scope Alert (hidden by default, shown by state) */}
        {false && (
          <div className="bg-amber-50 border-2 border-amber-200 rounded-[20px] p-6 text-center">
            <AlertTriangle className="w-10 h-10 text-amber-500 mx-auto mb-3" />
            <h3 className="text-lg font-display font-bold text-magenta-900 mb-2">
              Beyond Current Scope
            </h3>
            <p className="text-sm text-magenta-700 mb-4">
              This condition may be beyond our current analysis capabilities. Please visit a dermatologist near you for professional evaluation.
            </p>
            <Link
              to="/clinics"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-amber-500 text-white font-semibold text-sm hover:bg-amber-600 transition-colors"
            >
              Find Clinic Now <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}

        {/* DOH Referral Alert (hidden by default) */}
        {false && (
          <div className="bg-red-50 border-2 border-red-200 rounded-[20px] p-6 text-center">
            <AlertCircle className="w-10 h-10 text-red-500 mx-auto mb-3" />
            <h3 className="text-lg font-display font-bold text-red-900 mb-2">
              Immediate Attention Needed
            </h3>
            <p className="text-sm text-red-700 mb-4">
              We detected signs that may need immediate government health attention.
            </p>
            <div className="flex items-center justify-center gap-2 mb-4">
              <Phone className="w-4 h-4 text-red-500" />
              <span className="text-lg font-mono-accent font-bold text-red-600">
                DOH Hotline: 1555
              </span>
            </div>
            <p className="text-xs text-red-500 mb-4">
              Treatment is FREE under DOH program
            </p>
            <div className="flex gap-3 justify-center">
              <button className="px-6 py-3 rounded-full bg-red-500 text-white font-semibold text-sm">
                Find CHO
              </button>
              <Link
                to="/clinics"
                className="px-6 py-3 rounded-full border-2 border-red-400 text-red-600 font-semibold text-sm"
              >
                Find Clinic
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
