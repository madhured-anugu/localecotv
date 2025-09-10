import { useState } from 'react'
import ProgressBar from './components/ProgressBar'
import CertificateOfTranslation from './components/CertificateOfTranslation'
import DiscrepancyDisplay from './components/DiscrepancyDisplay'

type ViewState = 'selection' | 'processing' | 'success' | 'discrepancy'

interface Study {
  id: string
  name: string
  protocol: string
  instrument: string
  languages: string[]
  outcome: 'success' | 'discrepancy' // Predetermined outcome for demo
  description?: string
  expectedParticipants?: number
  studyPhase?: string
}

// Studies data in JSON format - first leads to success, second leads to discrepancy
const mockStudies: Study[] = [
  {
    id: "1",
    name: "Pain Management Clinical Trial",
    protocol: "CT-2024-001",
    instrument: "Visual Analog Pain Scale",
    languages: ["English-US", "Spanish-ES", "French-FR", "German-DE"],
    outcome: "success",
    description: "A comprehensive study evaluating pain management effectiveness across multiple patient demographics.",
    expectedParticipants: 450,
    studyPhase: "Phase III"
  },
  {
    id: "2",
    name: "Depression Assessment Study",
    protocol: "DS-2024-002", 
    instrument: "Patient Health Questionnaire (PHQ-9)",
    languages: ["English-US", "Spanish-ES", "Portuguese-BR"],
    outcome: "discrepancy",
    description: "Longitudinal study assessing depression severity and treatment response using standardized questionnaires.",
    expectedParticipants: 280,
    studyPhase: "Phase II"
  }
]

function App() {
  const [currentView, setCurrentView] = useState<ViewState>('selection')
  const [selectedStudy, setSelectedStudy] = useState<Study | null>(null)
  const [selectedLanguage, setSelectedLanguage] = useState<string>('')
  const [currentStep, setCurrentStep] = useState(0)

  const steps = [
    'Select Study',
    'Choose Language',
    'Screenshot Capture',
    'Image Comparison',
    'OCR Validation',
    'Generate Result'
  ]

  const handleStudySelect = (study: Study) => {
    setSelectedStudy(study)
  }

  const handleLanguageSelect = (language: string) => {
    setSelectedLanguage(language)
  }

  const startVerification = () => {
    setCurrentView('processing')
    setCurrentStep(2)
    
    // Simulate processing steps
    const processSteps = [2, 3, 4, 5]
    let stepIndex = 0
    
    const interval = setInterval(() => {
      if (stepIndex < processSteps.length - 1) {
        stepIndex++
        setCurrentStep(processSteps[stepIndex])
      } else {
        clearInterval(interval)
        // Use predetermined outcome based on selected study
        const outcome = selectedStudy?.outcome || 'success'
        setTimeout(() => {
          setCurrentView(outcome === 'success' ? 'success' : 'discrepancy')
        }, 1000)
      }
    }, 1500)
  }

  const resetToSelection = () => {
    setCurrentView('selection')
    setSelectedStudy(null)
    setSelectedLanguage('')
    setCurrentStep(0)
  }

  const renderSelectionView = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Certificate of Translation (COT) Auto-Generation
          </h1>
          <p className="text-lg text-gray-600">
            Automated translation verification and certificate generation system
          </p>
        </div>

        <ProgressBar steps={steps} currentStep={currentStep} />

        {!selectedStudy ? (
          <div className="bg-white rounded-xl shadow-lg p-6 mt-8">
            <h2 className="text-2xl font-semibold mb-6">Select a Study</h2>
            <div className="grid gap-4">
              {mockStudies.map((study) => (
                <div
                  key={study.id}
                  className="p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 cursor-pointer transition-all"
                  onClick={() => handleStudySelect(study)}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">{study.name}</h3>
                      <p className="text-gray-600">Protocol: {study.protocol}</p>
                      <p className="text-gray-600">Instrument: {study.instrument}</p>
                      <div className="mt-2">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          study.outcome === 'success' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-red-100 text-red-800'
                        }`}>
                          Demo: {study.outcome === 'success' ? 'Will generate certificate' : 'Will show discrepancies'}
                        </span>
                      </div>
                    </div>
                    <div className="text-right ml-4">
                      <p className="text-sm text-gray-500">{study.languages.length} languages</p>
                      <p className="text-xs text-gray-400">{study.languages.join(', ')}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-lg p-6 mt-8">
            <div className="mb-6">
              <h2 className="text-2xl font-semibold mb-2">Selected Study</h2>
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-semibold">{selectedStudy.name}</h3>
                <p className="text-gray-600">Protocol: {selectedStudy.protocol}</p>
                <p className="text-gray-600">Instrument: {selectedStudy.instrument}</p>
              </div>
            </div>

            <h3 className="text-xl font-semibold mb-4">Select Language Pair</h3>
            <div className="grid grid-cols-2 gap-4 mb-6">
              {selectedStudy.languages
                .filter(lang => lang !== 'English-US')
                .map((language) => (
                  <div
                    key={language}
                    className={`p-4 border rounded-lg cursor-pointer transition-all ${
                      selectedLanguage === language
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-blue-300'
                    }`}
                    onClick={() => handleLanguageSelect(language)}
                  >
                    <div className="text-center">
                      <p className="font-medium">English-US → {language}</p>
                      <p className="text-sm text-gray-500">Source → Target</p>
                    </div>
                  </div>
                ))}
            </div>

            <div className="flex gap-4">
              <button
                onClick={resetToSelection}
                className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Back to Studies
              </button>
              <button
                onClick={startVerification}
                disabled={!selectedLanguage}
                className={`px-6 py-2 rounded-lg transition-colors ${
                  selectedLanguage
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                Start Verification
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )

  const renderProcessingView = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Processing Verification</h1>
          <p className="text-lg text-gray-600">
            Comparing {selectedStudy?.name} - English-US → {selectedLanguage}
          </p>
        </div>

        <ProgressBar steps={steps} currentStep={currentStep} />

        <div className="bg-white rounded-xl shadow-lg p-8 mt-8">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
            <h2 className="text-2xl font-semibold mb-2">
              {currentStep === 2 && "Capturing Screenshots..."}
              {currentStep === 3 && "Comparing Images..."}
              {currentStep === 4 && "Validating with OCR..."}
              {currentStep === 5 && "Generating Results..."}
            </h2>
            <p className="text-gray-600">
              {currentStep === 2 && "Taking screenshots from Global Library and Study environment"}
              {currentStep === 3 && "Performing pixel-level comparison between screenshots"}
              {currentStep === 4 && "Using OCR to verify textual content accuracy"}
              {currentStep === 5 && "Preparing final verification report"}
            </p>
          </div>
        </div>
      </div>
    </div>
  )

  const renderSuccessView = () => (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
            </svg>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Verification Successful!</h1>
          <p className="text-lg text-gray-600">
            100% match found. Certificate of Translation generated.
          </p>
        </div>

        <CertificateOfTranslation
          study={selectedStudy?.name || ''}
          protocol={selectedStudy?.protocol || ''}
          languagePair={`English-US → ${selectedLanguage}`}
          verificationId={`COT-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`}
          statement="This certifies that the study version is an exact replica of the approved Global Library version."
          timestamp={new Date().toLocaleString()}
          signature="Digitally signed and tamper-proof"
        />

        <div className="text-center mt-8">
          <button
            onClick={resetToSelection}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Verify Another Study
          </button>
        </div>
      </div>
    </div>
  )

  const renderDiscrepancyView = () => (
    <div>
      <div className="bg-red-50 border-l-4 border-red-400 p-4 mb-6">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-red-800">
              Discrepancies Found
            </h3>
            <div className="mt-2 text-sm text-red-700">
              <p>
                Translation verification failed. Manual review required.
                Certificate generation blocked until discrepancies are resolved.
              </p>
            </div>
            <div className="mt-4">
              <button
                onClick={resetToSelection}
                className="bg-red-100 px-4 py-2 rounded text-red-800 hover:bg-red-200 transition-colors text-sm font-medium"
              >
                Back to Study Selection
              </button>
            </div>
          </div>
        </div>
      </div>
      <DiscrepancyDisplay />
    </div>
  )

  return (
    <>
      {currentView === 'selection' && renderSelectionView()}
      {currentView === 'processing' && renderProcessingView()}
      {currentView === 'success' && renderSuccessView()}
      {currentView === 'discrepancy' && renderDiscrepancyView()}
    </>
  )
}

export default App
