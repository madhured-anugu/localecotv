import React from "react";

/**
 * Props for CertificateOfTranslation component
 */
export interface CertificateOfTranslationProps {
  study: string;
  protocol: string;
  languagePair: string;
  verificationId: string;
  statement: string;
  timestamp: string;
  signature: string;
}

/**
 * CertificateOfTranslation React component styled with Tailwind CSS
 */
const CertificateOfTranslation: React.FC<CertificateOfTranslationProps> = ({
  study,
  protocol,
  languagePair,
  verificationId,
  statement,
  timestamp,
  signature,
}) => {
  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="bg-white border border-gray-200 rounded-xl shadow p-6 my-6">
        <h2 className="text-2xl font-bold mb-4">Certificate of Translation</h2>
        <div className="border border-dashed border-gray-300 rounded-xl p-6 bg-white">
          <h3 className="text-xl font-semibold text-center mb-2">Certificate of Translation (COT)</h3>
          <p className="mb-1"><b>Study:</b> {study} &nbsp; <b>Protocol:</b> {protocol}</p>
          <p className="mb-1"><b>Language Pair:</b> {languagePair}</p>
          <p className="mb-1"><b>Verification ID:</b> {verificationId}</p>
          <p className="mb-1"><b>Statement:</b> {statement}</p>
          <p className="mb-1"><b>Timestamp:</b> {timestamp}</p>
          <p className="mb-1"><b>Signature:</b> {signature}</p>
        </div>
        <div className="flex gap-3 mt-6">
          <button className="btn bg-blue-600 text-white px-4 py-2 rounded-lg" onClick={() => window.print()}>
            Print / Save as PDF
          </button>
         
        </div>
      </div>
    </div>
  );
};

export default CertificateOfTranslation;
