/**
 * File: src/screens/DocumentAnalyserScreen.tsx
 * Responsibility: Document upload & multimodal Gemini analysis screen (PDF, JPG, JPEG, PNG
 * up to 10 MB) plus My Documents library with structured breakdown distinguishing explicitly
 * stated facts from AI interpretation and absent information, plus follow-up Q&A.
 * Feature: Document Analyser & My Documents.
 * Dependencies: lucide-react, src/context/AppContext.tsx, src/services/apiClient.ts, src/config/appConfig.ts.
 */

import React, { useRef, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  FileSearch,
  FileText,
  FolderOpen,
  HelpCircle,
  Loader2,
  Mic,
  MicOff,
  Printer,
  Send,
  ShieldAlert,
  Sparkles,
  Trash2,
  UploadCloud,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { APP_CONFIG } from '../config/appConfig.ts';
import { useApp } from '../context/AppContext.tsx';
import { useSpeechTools } from '../hooks/useSpeechTools.ts';
import { apiClient } from '../services/apiClient.ts';
import type { SavedDocumentRecord } from '../types/index.ts';

interface DocumentAnalyserScreenProps {
  mode: 'analyser' | 'library';
}

interface FollowUpTurn {
  question: string;
  answer: string;
}

export const DocumentAnalyserScreen: React.FC<DocumentAnalyserScreenProps> = ({ mode }) => {
  const {
    language,
    t,
    documents,
    saveAnalysedDocument,
    removeDocument,
    selectedDocumentId,
    setSelectedDocumentId,
    navigateTo,
  } = useApp();

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [analysing, setAnalysing] = useState(false);

  const [activeDoc, setActiveDoc] = useState<SavedDocumentRecord | null>(
    () => documents.find((d) => d.id === selectedDocumentId) || documents[0] || null
  );

  const [followUpInput, setFollowUpInput] = useState('');
  const [followUpLoading, setFollowUpLoading] = useState(false);
  const [followUpError, setFollowUpError] = useState<string | null>(null);
  const [followUps, setFollowUps] = useState<FollowUpTurn[]>([]);
  const [copiedReport, setCopiedReport] = useState(false);

  const {
    canRecognize,
    canSpeak,
    isListening,
    speakingId,
    startListening,
    stopListening,
    toggleSpeak,
  } = useSpeechTools(language);

  const displayedDoc =
    activeDoc && documents.some((d) => d.id === activeDoc.id)
      ? activeDoc
      : documents.find((d) => d.id === selectedDocumentId) || activeDoc || null;

  const validateSelectedFile = (file: File): string | null => {
    const rawType = (file.type || '').toLowerCase().trim();
    const lowerName = file.name.toLowerCase();
    let normalizedType = rawType;
    if (rawType === 'image/jpg' || rawType === 'image/pjpeg') {
      normalizedType = 'image/jpeg';
    } else if (rawType === 'application/x-pdf') {
      normalizedType = 'application/pdf';
    } else if (!rawType || rawType === 'application/octet-stream') {
      if (lowerName.endsWith('.pdf')) normalizedType = 'application/pdf';
      else if (lowerName.endsWith('.jpg') || lowerName.endsWith('.jpeg')) normalizedType = 'image/jpeg';
      else if (lowerName.endsWith('.png')) normalizedType = 'image/png';
    }

    const allowed: readonly string[] = APP_CONFIG.upload.allowedMimeTypes;
    if (!allowed.includes(normalizedType)) {
      return 'Unsupported file type. Please choose a PDF, JPG, JPEG, or PNG file.';
    }
    if (file.size <= 0) {
      return 'Selected file is empty.';
    }
    if (file.size > APP_CONFIG.upload.maxFileSizeBytes) {
      return `File exceeds the ${APP_CONFIG.upload.maxFileSizeMb} MB limit.`;
    }
    return null;
  };

  const handleFilePick = (file: File | undefined) => {
    setValidationError(null);
    if (!file) return;
    const err = validateSelectedFile(file);
    if (err) {
      setSelectedFile(null);
      setValidationError(err);
      return;
    }
    setSelectedFile(file);
  };

  const handleAnalyse = async () => {
    if (!selectedFile) return;
    setValidationError(null);
    setAnalysing(true);
    setFollowUps([]);

    try {
      const { analysis } = await apiClient.analyzeDocument(selectedFile, language);
      let saved: SavedDocumentRecord;
      try {
        saved = await saveAnalysedDocument(analysis, selectedFile);
      } catch (persistErr) {
        console.warn('Unable to persist analysed document to Firestore:', persistErr);
        saved = {
          id: `session_doc_${Date.now()}`,
          userId: 'session',
          fileName: analysis.fileName,
          mimeType: analysis.mimeType,
          fileSizeBytes: analysis.fileSizeBytes,
          language: analysis.language,
          documentType: analysis.documentType,
          summary: analysis.summary,
          importantInformation: analysis.explicitlyStated.importantInformation,
          datesAndDeadlines: analysis.explicitlyStated.datesAndDeadlines,
          eligibilityRequirements: analysis.explicitlyStated.eligibilityRequirements,
          requiredDocuments: analysis.explicitlyStated.requiredDocuments,
          instructions: analysis.explicitlyStated.instructions,
          actionableNextSteps: analysis.aiInterpretation.actionableNextSteps,
          notFoundInDocument: analysis.notFoundInDocument,
          plainLanguageExplanation: analysis.aiInterpretation.plainLanguageExplanation,
          authenticityNotice: analysis.authenticityNotice,
          createdAt: new Date().toISOString(),
        };
      }
      setActiveDoc(saved);
      setSelectedDocumentId(saved.id);
      setSelectedFile(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
    } catch (err) {
      setValidationError(err instanceof Error ? err.message : 'Unable to analyse document.');
    } finally {
      setAnalysing(false);
    }
  };

  const handleAskFollowUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!displayedDoc || !followUpInput.trim() || followUpLoading) return;

    const q = followUpInput.trim();
    setFollowUpInput('');
    setFollowUpError(null);
    setFollowUpLoading(true);

    try {
      const res = await apiClient.askDocumentFollowUp({
        question: q,
        language,
        documentContext: {
          fileName: displayedDoc.fileName,
          documentType: displayedDoc.documentType,
          summary: displayedDoc.summary,
          importantInformation: displayedDoc.importantInformation,
          datesAndDeadlines: displayedDoc.datesAndDeadlines,
          eligibilityRequirements: displayedDoc.eligibilityRequirements,
          requiredDocuments: displayedDoc.requiredDocuments,
          instructions: displayedDoc.instructions,
          notFoundInDocument: displayedDoc.notFoundInDocument,
        },
      });
      setFollowUps((prev) => [...prev, { question: q, answer: res.answer }]);
    } catch (err) {
      setFollowUpError(err instanceof Error ? err.message : 'Unable to answer follow-up question.');
    } finally {
      setFollowUpLoading(false);
    }
  };

  const formatBytes = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const handleCopyReport = async (docRecord: SavedDocumentRecord) => {
    const sections = [
      `${docRecord.documentType}: ${docRecord.fileName}`,
      '',
      `${t.documents.summaryTitle}:`,
      docRecord.summary,
      docRecord.datesAndDeadlines.length > 0
        ? `\n${t.documents.datesAndDeadlines}:\n- ${docRecord.datesAndDeadlines.join('\n- ')}`
        : '',
      docRecord.importantInformation.length > 0
        ? `\n${t.documents.importantInfo}:\n- ${docRecord.importantInformation.join('\n- ')}`
        : '',
      docRecord.actionableNextSteps.length > 0
        ? `\n${t.documents.nextSteps}:\n${docRecord.actionableNextSteps.map((s, i) => `${i + 1}. ${s}`).join('\n')}`
        : '',
      '',
      `${t.documents.authenticityLabel}: ${docRecord.authenticityNotice}`,
    ]
      .filter((line) => line !== '')
      .join('\n');

    try {
      await navigator.clipboard.writeText(sections);
      setCopiedReport(true);
      window.setTimeout(() => setCopiedReport(false), 2500);
    } catch {
      // Ignore clipboard failures in restricted environments
    }
  };

  return (
    <div className="flex flex-col gap-6 pb-8">
      {/* Screen Header */}
      <section className="bg-surface-container-lowest rounded-3xl p-6 sm:p-8 shadow-sm border border-outline-variant/25 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-col gap-1 max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-semibold text-primary uppercase tracking-wider">
            {mode === 'analyser' ? <FileSearch className="w-4 h-4" /> : <FolderOpen className="w-4 h-4" />}
            <span>{mode === 'analyser' ? t.nav.documentAnalyser : t.nav.myDocuments}</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-on-surface">
            {mode === 'analyser' ? t.documents.analyserTitle : t.documents.myDocsTitle}
          </h1>
          <p className="text-sm sm:text-base text-on-surface-variant">
            {mode === 'analyser' ? t.documents.analyserSubtitle : t.documents.myDocsSubtitle}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => navigateTo(mode === 'analyser' ? 'my-documents' : 'document-analyser')}
            className="px-4 py-2.5 rounded-xl bg-surface-container-low hover:bg-surface-container text-sm font-semibold text-on-surface transition-colors cursor-pointer"
          >
            {mode === 'analyser'
              ? `${t.nav.myDocuments} (${documents.length})`
              : t.documents.uploadFirstDoc}
          </button>
        </div>
      </section>

      {/* Upload Dropzone (shown in analyser mode, or when library is empty) */}
      {(mode === 'analyser' || documents.length === 0) && (
        <section className="bg-surface-container-lowest rounded-3xl p-6 sm:p-8 shadow-sm border border-outline-variant/25 flex flex-col gap-4">
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              handleFilePick(e.dataTransfer.files?.[0]);
            }}
            className="rounded-2xl border-2 border-dashed border-outline-variant/70 hover:border-primary bg-surface-container-low/60 p-8 text-center flex flex-col items-center gap-3 transition-colors"
          >
            <div className="w-12 h-12 rounded-2xl bg-primary-fixed/60 text-primary flex items-center justify-center">
              <UploadCloud className="w-6 h-6" />
            </div>
            <div className="flex flex-col gap-1">
              <p className="text-base font-semibold text-on-surface">{t.documents.dropzoneTitle}</p>
              <p className="text-xs sm:text-sm text-on-surface-variant">{t.documents.dropzoneSubtitle}</p>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
              onChange={(e) => handleFilePick(e.target.files?.[0])}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="mt-1 px-5 py-2.5 rounded-xl bg-surface-container-lowest border border-outline-variant text-sm font-semibold text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
            >
              {t.documents.selectFileBtn}
            </button>
          </div>

          {selectedFile && (
            <div className="p-4 rounded-2xl bg-surface-container-low flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <FileText className="w-5 h-5 text-primary shrink-0" />
                <div className="flex flex-col min-w-0">
                  <span className="text-sm font-semibold text-on-surface truncate">
                    {selectedFile.name}
                  </span>
                  <span className="text-xs text-on-surface-variant tabular-nums">
                    {selectedFile.type} • {formatBytes(selectedFile.size)}
                  </span>
                </div>
              </div>
              <button
                type="button"
                disabled={analysing}
                onClick={() => void handleAnalyse()}
                className="px-5 py-2.5 rounded-xl bg-primary text-on-primary hover:bg-primary-container text-sm font-semibold inline-flex items-center justify-center gap-2 disabled:opacity-60 transition-colors cursor-pointer shrink-0"
              >
                {analysing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{t.documents.analysingBtn}</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>{t.documents.analyseBtn}</span>
                  </>
                )}
              </button>
            </div>
          )}

          {validationError && (
            <div className="p-3.5 rounded-xl bg-error-container/70 text-on-error-container text-xs sm:text-sm flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-error" />
              <span>{validationError}</span>
            </div>
          )}
        </section>
      )}

      {/* Main Split: Document History List + Structured Analysis Report */}
      {documents.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* History List */}
          <aside className="lg:col-span-4 bg-surface-container-lowest rounded-3xl p-5 shadow-sm border border-outline-variant/25 flex flex-col gap-3">
            <h2 className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider px-1">
              {t.nav.myDocuments} ({documents.length})
            </h2>
            <div className="flex flex-col gap-2">
              {documents.map((docItem) => {
                const isSelected = displayedDoc?.id === docItem.id;
                return (
                  <div
                    key={docItem.id}
                    className={`p-3.5 rounded-2xl border transition-colors flex flex-col gap-2 ${
                      isSelected
                        ? 'bg-primary-fixed/25 border-primary'
                        : 'bg-surface-container-low/70 border-outline-variant/25 hover:bg-surface-container'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setActiveDoc(docItem);
                        setSelectedDocumentId(docItem.id);
                        setFollowUps([]);
                      }}
                      className="text-left flex flex-col gap-1 cursor-pointer"
                    >
                      <span className="text-sm font-semibold text-on-surface line-clamp-1">
                        {docItem.fileName}
                      </span>
                      <span className="text-xs text-primary font-medium">{docItem.documentType}</span>
                      <span className="text-[11px] text-on-surface-variant tabular-nums">
                        {formatBytes(docItem.fileSizeBytes)} • {new Date(docItem.createdAt).toLocaleDateString()}
                      </span>
                    </button>
                    <div className="flex items-center justify-end gap-2 pt-1 border-t border-outline-variant/20">
                      <button
                        type="button"
                        onClick={() => {
                          if (activeDoc?.id === docItem.id) setActiveDoc(null);
                          void removeDocument(docItem);
                        }}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-error hover:underline cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>{t.documents.deleteDoc}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </aside>

          {/* Structured Analysis Detail Panel */}
          <div className="lg:col-span-8 flex flex-col gap-5">
            {displayedDoc ? (
              <>
                <article className="bg-surface-container-lowest rounded-3xl p-6 sm:p-8 shadow-sm border border-outline-variant/25 flex flex-col gap-6">
                  {/* Doc Meta Header */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-outline-variant/20">
                    <div className="flex flex-col gap-1 min-w-0">
                      <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                        {displayedDoc.documentType}
                      </span>
                      <h2 className="font-display text-xl sm:text-2xl font-bold text-on-surface break-words">
                        {displayedDoc.fileName}
                      </h2>
                      <span className="text-xs text-on-surface-variant tabular-nums">
                        {formatBytes(displayedDoc.fileSizeBytes)} · {displayedDoc.mimeType}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 shrink-0 no-print">
                      <button
                        type="button"
                        onClick={() => void handleCopyReport(displayedDoc)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-surface-container-low hover:bg-surface-container text-xs font-semibold text-on-surface transition-colors cursor-pointer"
                      >
                        {copiedReport ? (
                          <Check className="w-3.5 h-3.5 text-primary" />
                        ) : (
                          <Copy className="w-3.5 h-3.5 text-primary" />
                        )}
                        <span>{copiedReport ? t.enhancements.copied : t.enhancements.copyChecklist}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => window.print()}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-surface-container-low hover:bg-surface-container text-xs font-semibold text-on-surface transition-colors cursor-pointer"
                      >
                        <Printer className="w-3.5 h-3.5 text-primary" />
                        <span>{t.eligibility.printPdfBtn}</span>
                      </button>
                    </div>
                  </div>

                  {/* Authenticity Disclaimer Banner */}
                  <div className="p-3.5 rounded-2xl bg-tertiary-fixed/30 border border-tertiary/20 text-xs sm:text-sm text-on-tertiary-fixed-variant flex items-start gap-2.5">
                    <ShieldAlert className="w-4 h-4 text-tertiary shrink-0 mt-0.5" />
                    <div>
                      <strong>{t.documents.authenticityLabel}: </strong>
                      <span>{displayedDoc.authenticityNotice}</span>
                    </div>
                  </div>

                  {/* Summary */}
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-base font-semibold text-on-surface">
                        {t.documents.summaryTitle}
                      </h3>
                      {canSpeak && displayedDoc.summary && (
                        <button
                          type="button"
                          onClick={() =>
                            toggleSpeak(
                              `doc_summary_${displayedDoc.id}`,
                              displayedDoc.summary,
                              displayedDoc.language || language
                            )
                          }
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface-container-low hover:bg-surface-container text-xs font-semibold text-primary transition-colors cursor-pointer no-print"
                        >
                          {speakingId === `doc_summary_${displayedDoc.id}` ? (
                            <>
                              <VolumeX className="w-3.5 h-3.5" />
                              <span>{t.enhancements.stopListening}</span>
                            </>
                          ) : (
                            <>
                              <Volume2 className="w-3.5 h-3.5" />
                              <span>{t.enhancements.listen}</span>
                            </>
                          )}
                        </button>
                      )}
                    </div>
                    <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                      {displayedDoc.summary}
                    </p>
                  </div>

                  {/* Section A: Explicitly Stated in Document */}
                  <div className="p-5 rounded-2xl bg-surface-container-low flex flex-col gap-4 border border-outline-variant/30">
                    <div className="flex items-center gap-2 text-sm font-bold text-on-surface">
                      <CheckCircle2 className="w-4 h-4 text-primary" />
                      <span>{t.documents.explicitlyStatedTitle}</span>
                    </div>

                    {displayedDoc.importantInformation.length > 0 && (
                      <div className="flex flex-col gap-1.5">
                        <h4 className="text-xs font-semibold text-primary uppercase tracking-wider">
                          {t.documents.importantInfo}
                        </h4>
                        <ul className="list-disc pl-5 text-sm text-on-surface space-y-1">
                          {displayedDoc.importantInformation.map((item, idx) => (
                            <li key={idx}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {displayedDoc.datesAndDeadlines.length > 0 && (
                      <div className="flex flex-col gap-1.5">
                        <h4 className="text-xs font-semibold text-tertiary uppercase tracking-wider flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{t.documents.datesAndDeadlines}</span>
                        </h4>
                        <ul className="list-disc pl-5 text-sm text-on-surface space-y-1">
                          {displayedDoc.datesAndDeadlines.map((item, idx) => (
                            <li key={idx}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {displayedDoc.eligibilityRequirements.length > 0 && (
                      <div className="flex flex-col gap-1.5">
                        <h4 className="text-xs font-semibold text-primary uppercase tracking-wider">
                          {t.documents.eligibilityReqs}
                        </h4>
                        <ul className="list-disc pl-5 text-sm text-on-surface space-y-1">
                          {displayedDoc.eligibilityRequirements.map((item, idx) => (
                            <li key={idx}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {displayedDoc.requiredDocuments.length > 0 && (
                      <div className="flex flex-col gap-1.5">
                        <h4 className="text-xs font-semibold text-primary uppercase tracking-wider">
                          {t.documents.requiredDocs}
                        </h4>
                        <ul className="list-disc pl-5 text-sm text-on-surface space-y-1">
                          {displayedDoc.requiredDocuments.map((item, idx) => (
                            <li key={idx}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {displayedDoc.instructions.length > 0 && (
                      <div className="flex flex-col gap-1.5">
                        <h4 className="text-xs font-semibold text-primary uppercase tracking-wider">
                          {t.documents.instructions}
                        </h4>
                        <ul className="list-disc pl-5 text-sm text-on-surface space-y-1">
                          {displayedDoc.instructions.map((item, idx) => (
                            <li key={idx}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* Section B: AI Plain-Language Interpretation & Next Steps */}
                  <div className="p-5 rounded-2xl bhashasetu-ai-surface flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-sm font-bold">
                        <Sparkles className="w-4 h-4 text-primary" />
                        <span>{t.documents.aiGuidanceTitle}</span>
                      </div>
                      {canSpeak && displayedDoc.plainLanguageExplanation && (
                        <button
                          type="button"
                          onClick={() =>
                            toggleSpeak(
                              `doc_explain_${displayedDoc.id}`,
                              [
                                displayedDoc.plainLanguageExplanation,
                                ...displayedDoc.actionableNextSteps,
                              ].join('. '),
                              displayedDoc.language || language
                            )
                          }
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface-container-lowest/80 hover:bg-surface-container-lowest text-xs font-semibold text-primary transition-colors cursor-pointer"
                        >
                          {speakingId === `doc_explain_${displayedDoc.id}` ? (
                            <>
                              <VolumeX className="w-3.5 h-3.5" />
                              <span>{t.enhancements.stopListening}</span>
                            </>
                          ) : (
                            <>
                              <Volume2 className="w-3.5 h-3.5" />
                              <span>{t.enhancements.listen}</span>
                            </>
                          )}
                        </button>
                      )}
                    </div>

                    {displayedDoc.plainLanguageExplanation && (
                      <p className="text-sm leading-relaxed">
                        {displayedDoc.plainLanguageExplanation}
                      </p>
                    )}

                    {displayedDoc.actionableNextSteps.length > 0 && (
                      <div className="flex flex-col gap-1.5 pt-1">
                        <h4 className="text-xs font-semibold text-primary uppercase tracking-wider">
                          {t.documents.nextSteps}
                        </h4>
                        <ol className="list-decimal pl-5 text-sm space-y-1">
                          {displayedDoc.actionableNextSteps.map((step, idx) => (
                            <li key={idx}>{step}</li>
                          ))}
                        </ol>
                      </div>
                    )}
                  </div>

                  {/* Section C: Explicitly Not Found in Document */}
                  {displayedDoc.notFoundInDocument.length > 0 && (
                    <div className="p-4 rounded-2xl bg-surface-container-low/70 border border-outline-variant/30 flex flex-col gap-1.5">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-on-surface-variant uppercase tracking-wider">
                        <AlertTriangle className="w-3.5 h-3.5 text-tertiary" />
                        <span>{t.documents.notFoundTitle}</span>
                      </div>
                      <ul className="list-disc pl-5 text-xs sm:text-sm text-on-surface-variant space-y-0.5">
                        {displayedDoc.notFoundInDocument.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </article>

                {/* Follow-Up Q&A Box */}
                <section className="bg-surface-container-lowest rounded-3xl p-6 shadow-sm border border-outline-variant/25 flex flex-col gap-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-on-surface">
                    <HelpCircle className="w-4 h-4 text-primary" />
                    <span>{t.documents.followUpTitle}</span>
                  </div>

                  {followUps.length > 0 && (
                    <div className="flex flex-col gap-3">
                      {followUps.map((turn, idx) => (
                        <div key={idx} className="flex flex-col gap-1.5">
                          <div className="self-end bhashasetu-user-surface text-sm px-4 py-2.5 rounded-2xl max-w-[85%]">
                            {turn.question}
                          </div>
                          <div className="self-start bhashasetu-ai-surface text-sm px-4 py-3 rounded-2xl max-w-[90%] whitespace-pre-wrap leading-relaxed">
                            <div>{turn.answer}</div>
                            {canSpeak && (
                              <div className="mt-1.5 pt-1.5 border-t border-outline-variant/25 flex justify-end">
                                <button
                                  type="button"
                                  onClick={() => toggleSpeak(`doc_fu_${idx}`, turn.answer)}
                                  className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline cursor-pointer"
                                >
                                  {speakingId === `doc_fu_${idx}` ? (
                                    <>
                                      <VolumeX className="w-3.5 h-3.5" />
                                      <span>{t.enhancements.stopListening}</span>
                                    </>
                                  ) : (
                                    <>
                                      <Volume2 className="w-3.5 h-3.5" />
                                      <span>{t.enhancements.listen}</span>
                                    </>
                                  )}
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {followUpError && (
                    <div className="p-3 rounded-xl bg-error-container/70 text-on-error-container text-xs">
                      {followUpError}
                    </div>
                  )}

                  <form
                    onSubmit={(e) => {
                      stopListening();
                      void handleAskFollowUp(e);
                    }}
                    className="flex items-center gap-2"
                  >
                    <input
                      type="text"
                      value={followUpInput}
                      onChange={(e) => setFollowUpInput(e.target.value)}
                      maxLength={1500}
                      disabled={followUpLoading}
                      placeholder={t.documents.followUpPlaceholder}
                      className="flex-1 h-11 px-4 rounded-xl bg-surface-container-low border border-outline-variant/50 text-sm text-on-surface focus:outline-none focus:bg-surface-container-lowest focus:border-primary"
                    />
                    {canRecognize && (
                      <button
                        type="button"
                        disabled={followUpLoading}
                        onClick={() => startListening((transcript) => setFollowUpInput(transcript))}
                        title={isListening ? t.enhancements.stopListening : t.enhancements.voiceStart}
                        aria-label={isListening ? t.enhancements.stopListening : t.enhancements.voiceStart}
                        className={`h-11 px-3 rounded-xl inline-flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
                          isListening
                            ? 'bg-error text-on-error'
                            : 'bg-surface-container-low hover:bg-surface-container text-on-surface border border-outline-variant/40'
                        }`}
                      >
                        {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                      </button>
                    )}
                    <button
                      type="submit"
                      disabled={followUpLoading || !followUpInput.trim()}
                      className="h-11 px-4 rounded-xl bg-primary text-on-primary hover:bg-primary-container text-sm font-semibold inline-flex items-center gap-1.5 disabled:opacity-50 transition-colors cursor-pointer shrink-0"
                    >
                      {followUpLoading ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Send className="w-4 h-4" />
                      )}
                      <span>{t.documents.askFollowUpBtn}</span>
                    </button>
                  </form>
                </section>
              </>
            ) : (
              <div className="bg-surface-container-lowest rounded-3xl p-10 text-center border border-outline-variant/25 text-sm text-on-surface-variant">
                Select a document on the left to inspect its structured analysis.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
