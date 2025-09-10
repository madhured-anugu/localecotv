interface SurveyData {
  title: string;
  question: string;
  options: string[];
}

interface PhoneFrameProps {
  data: SurveyData;
  highlightDiscrepancy?: boolean;
}

const DiscrepancyDisplay = () => {
  // Sample data - Global Library in English, Study in Spanish
  const globalLibraryData: SurveyData = {
    title: "Global Library",
    question: "How would you rate the trial treatment?",
    options: [
      "Very ineffective",
      "Ineffective", 
      "Neither effective nor ineffective",
      "Effective",
      "Very effective"
    ]
  };

  const studyData: SurveyData = {
    title: "Study", 
    question: "¿Cómo calificaría el tratamiento del ensayo?",
    options: [
      "Muy ineficaz",
      "Ineficaz",
      "Ni eficaz ni ineficaz", 
      "Eficaz",
      // This option has a discrepancy - should be "Muy eficaz" but shows as different
      "Extremadamente eficaz"
    ]
  };

  const PhoneFrame = ({ data, highlightDiscrepancy = false }: PhoneFrameProps) => (
    <div className="w-64 h-96 bg-black rounded-3xl p-2 shadow-2xl">
      <div className="w-full h-full bg-white rounded-2xl overflow-hidden">
        {/* Status Bar */}
        <div className="flex justify-between items-center px-4 py-2 text-sm font-medium">
          <span>4:1</span>
          <div className="flex items-center space-x-1">
            <div className="flex space-x-1">
              <div className="w-1 h-1 bg-black rounded-full"></div>
              <div className="w-1 h-1 bg-black rounded-full"></div>
              <div className="w-1 h-1 bg-black rounded-full"></div>
              <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
            </div>
            <svg className="w-6 h-4" viewBox="0 0 24 16">
              <rect x="2" y="3" width="20" height="10" rx="2" fill="none" stroke="black" strokeWidth="1"/>
              <rect x="22" y="6" width="2" height="4" rx="1" fill="black"/>
            </svg>
          </div>
        </div>

        {/* Content */}
        <div className="px-4 py-4 space-y-4">
          <div className="text-lg font-medium mb-4">
            {data.question}
          </div>
          
          <div className="space-y-3">
            {data.options.map((option: string, index: number) => (
              <label key={index} className="flex items-center space-x-3">
                <input 
                  type="radio" 
                  name={`survey-${data.title.toLowerCase().replace(' ', '-')}`}
                  className="w-4 h-4 text-blue-600"
                />
                <span className={`text-sm ${
                  highlightDiscrepancy && index === 4 
                    ? 'bg-red-200 px-1 rounded border-2 border-red-400' 
                    : ''
                }`}>
                  {option}
                </span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-pink-100 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-4">
            <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"></path>
            </svg>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Translation Discrepancy Found</h1>
          <p className="text-lg text-gray-600">
            Verification failed - Manual review required before certificate generation
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <div className="flex justify-between items-start mb-6">
            <h2 className="text-xl font-semibold text-gray-800">Global Library (English)</h2>
            <h2 className="text-xl font-semibold text-gray-800">Study Environment (Spanish)</h2>
          </div>
          
          <div className="flex justify-center space-x-12">
            <div className="text-center">
              <PhoneFrame data={globalLibraryData} />
              <p className="mt-4 text-sm text-gray-600 font-medium">Original Version</p>
            </div>
            
            <div className="text-center">
              <PhoneFrame data={studyData} highlightDiscrepancy={true} />
              <p className="mt-4 text-sm text-gray-600 font-medium">Study Version</p>
            </div>
          </div>
        </div>

        {/* Discrepancy Details */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold mb-4 text-red-700">Discrepancy Details</h3>
          <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Expected (Global Library):</h4>
                <p className="text-gray-700">"Very effective"</p>
                <p className="text-sm text-gray-500">Expected Spanish: "Muy eficaz"</p>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Found (Study Environment):</h4>
                <p className="text-red-700 font-medium">"Extremadamente eficaz"</p>
                <p className="text-sm text-red-600">Translation does not match approved version</p>
              </div>
            </div>
          </div>
          
          <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <h4 className="font-medium text-yellow-800 mb-2">⚠️ Action Required</h4>
            <p className="text-yellow-700 text-sm">
              Certificate generation is blocked until this discrepancy is resolved. 
              Please review the translation and ensure it matches the approved Global Library version.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiscrepancyDisplay;
