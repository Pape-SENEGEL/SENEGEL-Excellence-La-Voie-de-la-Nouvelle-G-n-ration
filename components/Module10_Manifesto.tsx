import React, { useState } from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { Language, PillarOfAction, ManifestoListItem, ConvictionArticle } from '../types';
import {
    essenceAndMission,
    foundationsOfWisdom,
    eightPillarsOfAction,
    prohibitions,
    rewards,
} from '../data/manifesto';

interface Module10Props {
  t: (key: string) => string;
  currentLanguage: Language;
}

const Icon: React.FC<{ name: string, className?: string }> = ({ name, className }) => {
    const icons: { [key: string]: React.ReactNode } = {
        'eye-slash': <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a9.97 9.97 0 01-1.563 3.029m0 0l-2.147 2.147M12 12a3 3 0 01-3-3" />,
        'user-check': <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />,
        'chat-bubble-slash': <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 9.375c.353-.353.535-.81.535-1.275s-.182-.922-.535-1.275-.81-.535-1.275-.535-.922.182-1.275.535S5 7.29 5 7.765c0 .465.182.922.535 1.275m3.09 0c.353.353.535.81.535 1.275s-.182.922-.535 1.275-.81.535-1.275.535-.922-.182-1.275-.535S5 10.71 5 10.245c0-.465.182-.922.535-1.275m3.09 0a13.5 13.5 0 017.465 7.465m-16.5 0a13.5 13.5 0 017.465-7.465m8.4 0a13.5 13.5 0 01-7.465 7.465m0 0l-8.4-8.4" />,
        'lock-closed': <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />,
        'scale-slash': <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6a7.5 7.5 0 100 9m-1.5-9a7.5 7.5 0 11-9 5.25M9 9.75L3 3m0 0l1.5 1.5M3 3l-1.5 1.5m18 12l-1.5-1.5M21 21l-1.5-1.5" />,
        'shield-exclamation': <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />,
        'peace': <path d="M12.03 2.02c-8.84 4.15-8.84 11.65 0 15.8.18.08.36.17.55.25V9.17a2.5 2.5 0 0 1 1.66-2.34l3.5-1.25a2.5 2.5 0 0 1 2.34 1.66l1.25 3.5a2.5 2.5 0 0 1-1.66 2.34l-1.25 3.5a2.5 2.5 0 0 1-2.34-1.66l-3.5-1.25" />,
        'chart-bar': <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />,
        'brain': <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.898 20.562L16.25 21.75l-.648-1.188a2.25 2.25 0 00-1.635-1.634L12.75 18l1.188-.648a2.25 2.25 0 001.634-1.635L16.25 14.25l.648 1.188a2.25 2.25 0 001.635 1.634L19.75 18l-1.188.648a2.25 2.25 0 00-1.634 1.635z" />,
        'building-library': <path d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75z" />,
    };

    return (
        <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            {icons[name]}
        </svg>
    );
};


const AccordionItem: React.FC<{
    item: ConvictionArticle;
    isOpen: boolean;
    onClick: () => void;
    currentLanguage: Language;
}> = ({ item, isOpen, onClick, currentLanguage }) => {
    return (
        <div className="border-b border-gray-200 last:border-b-0">
            <button
                className="flex justify-between items-center w-full p-5 text-left font-serif"
                onClick={onClick}
                aria-expanded={isOpen}
            >
                <span className={`text-lg md:text-xl transition-colors ${isOpen ? 'text-primary font-semibold' : 'text-text-main'}`}>{item.title[currentLanguage]}</span>
                <svg className={`w-5 h-5 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-primary' : 'text-gray-500'}`} fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd"></path>
                </svg>
            </button>
            <div className={`grid transition-all duration-500 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                <div className="overflow-hidden">
                    <div className="p-5 pt-0">
                        <p className="mb-3 text-sm italic text-gray-500 font-serif">{item.principle[currentLanguage]}</p>
                        <p className="text-text-light leading-relaxed whitespace-pre-wrap">{item.belief[currentLanguage]}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

const PrincipleCard: React.FC<{ item: ManifestoListItem; currentLanguage: Language; t: (key: string) => string; }> = ({ item, currentLanguage, t }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    return (
        <div className="bg-white rounded-xl shadow-lg border border-gray-200/80 p-6 flex flex-col items-start transition-all duration-300">
            <div className="flex items-start gap-4">
                <div className="flex-shrink-0 bg-primary/10 text-primary p-3 rounded-full">
                    <Icon name={item.icon} className="w-6 h-6" />
                </div>
                <div className="flex-1">
                    <h4 className="text-xl font-bold font-serif text-primary">{item.title[currentLanguage]}</h4>
                    <p className="mt-2 text-md text-text-light">{item.summary[currentLanguage]}</p>
                </div>
            </div>
            <div className={`grid w-full transition-all duration-500 ease-in-out ${isExpanded ? 'grid-rows-[1fr] opacity-100 pt-4 mt-4 border-t' : 'grid-rows-[0fr] opacity-0'}`}>
                <div className="overflow-hidden">
                    <p className="text-text-light leading-relaxed whitespace-pre-wrap">{item.implication[currentLanguage]}</p>
                </div>
            </div>
            <button onClick={() => setIsExpanded(!isExpanded)} className="mt-4 text-sm font-semibold text-primary hover:text-green-800 transition-colors flex items-center gap-1">
                {isExpanded ? t('manifesto.readLess') : t('manifesto.readMore')}
                <svg xmlns="http://www.w3.org/2000/svg" className={`w-4 h-4 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
            </button>
        </div>
    );
};

export const Module10_Manifesto: React.FC<Module10Props> = ({ t, currentLanguage }) => {
    const [openFoundationId, setOpenFoundationId] = useState<number | null>(1);
    const [selectedPillar, setSelectedPillar] = useState<PillarOfAction>(eightPillarsOfAction[0]);
    const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

    const handleDownloadPdf = () => {
        setIsGeneratingPdf(true);
        const manifestoElement = document.getElementById('manifesto-content');
        if (!manifestoElement) {
            setIsGeneratingPdf(false);
            return;
        }

        html2canvas(manifestoElement, {
            scale: 2,
            useCORS: true,
            logging: false,
            backgroundColor: '#F9F9F7' // Match body background
        }).then(canvas => {
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF('p', 'mm', 'a4');
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = pdf.internal.pageSize.getHeight();
            const canvasWidth = canvas.width;
            const canvasHeight = canvas.height;
            const ratio = canvasWidth / pdfWidth;
            const imgHeight = canvasHeight / ratio;
            let heightLeft = imgHeight;
            let position = 0;

            pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight);
            heightLeft -= pdfHeight;

            while (heightLeft > 0) {
                position = heightLeft - imgHeight;
                pdf.addPage();
                pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight);
                heightLeft -= pdfHeight;
            }

            pdf.save('manifesto-senegel-excellence.pdf');
            setIsGeneratingPdf(false);
        }).catch(err => {
            console.error("Error generating PDF:", err);
            setIsGeneratingPdf(false);
        });
    };

    return (
        <div className="animate-fade-in max-w-5xl mx-auto">
            <div id="manifesto-content" className="p-4 md:p-8 bg-background">
                {/* Header */}
                <header className="text-center">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-primary font-serif leading-tight">
                        {t('manifesto.title')}
                    </h1>
                    <div className="w-24 h-1 bg-senegal-yellow mx-auto mt-4 mb-6"></div>
                </header>

                <div className="text-center my-12">
                    <button
                        onClick={handleDownloadPdf}
                        disabled={isGeneratingPdf}
                        className="bg-primary text-white font-bold py-3 px-8 rounded-lg hover:bg-green-800 transition-colors shadow-lg disabled:bg-gray-400 flex items-center justify-center mx-auto"
                    >
                        {isGeneratingPdf ? (
                            <>
                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                {t('manifesto.generating')}
                            </>
                        ) : (
                            t('manifesto.downloadPdf')
                        )}
                    </button>
                </div>
                
                <div className="space-y-16">
                    {/* Essence & Mission */}
                    <section className="grid md:grid-cols-2 gap-8 text-center md:text-left items-center">
                        <div>
                            <h2 className="text-3xl font-bold font-serif text-primary mb-3">{t('manifesto.ourEssence')}</h2>
                            <p className="text-lg text-text-light leading-relaxed">{essenceAndMission.essence[currentLanguage]}</p>
                        </div>
                        <div>
                            <h2 className="text-3xl font-bold font-serif text-primary mb-3">{t('manifesto.ourMission')}</h2>
                            <p className="text-lg text-text-light leading-relaxed">{essenceAndMission.mission[currentLanguage]}</p>
                        </div>
                    </section>
                    
                    {/* Foundations of Wisdom */}
                    <section>
                        <h2 className="text-3xl font-bold font-serif text-primary text-center mb-8">{t('manifesto.foundations')}</h2>
                        <div className="bg-white rounded-xl shadow-lg border border-gray-200/80 overflow-hidden">
                            {foundationsOfWisdom.map(article => (
                                <AccordionItem 
                                    key={article.id}
                                    item={article}
                                    isOpen={openFoundationId === article.id}
                                    onClick={() => setOpenFoundationId(openFoundationId === article.id ? null : article.id)}
                                    currentLanguage={currentLanguage}
                                />
                            ))}
                        </div>
                    </section>
                    
                    {/* Pillars of Action */}
                    <section>
                        <h2 className="text-3xl font-bold font-serif text-primary text-center mb-8">{t('manifesto.pillars')}</h2>
                        <div className="grid md:grid-cols-3 gap-6">
                            <div className="md:col-span-1 grid grid-cols-2 md:grid-cols-1 gap-2">
                                {eightPillarsOfAction.map(pillar => (
                                    <button key={pillar.id} onClick={() => setSelectedPillar(pillar)}
                                        className={`p-4 rounded-lg text-left transition-all duration-200 border-l-4 ${selectedPillar.id === pillar.id ? 'bg-primary/10 border-primary shadow' : 'bg-white border-transparent hover:bg-gray-50'}`}
                                    >
                                        <p className="font-bold text-primary">{pillar.title[currentLanguage]}</p>
                                        <p className="text-xs text-text-light">{pillar.value[currentLanguage]}</p>
                                    </button>
                                ))}
                            </div>
                            <div className="md:col-span-2 bg-white rounded-xl shadow-lg border border-gray-200/80 p-6 min-h-[20rem]">
                                <div className="animate-fade-in">
                                <h3 className="text-xl font-bold font-serif text-primary">{selectedPillar.title[currentLanguage]}</h3>
                                <p className="text-sm font-semibold text-secondary my-2">{selectedPillar.value[currentLanguage]}</p>
                                <p className="text-text-light leading-relaxed whitespace-pre-wrap">{selectedPillar.duty[currentLanguage]}</p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Prohibitions */}
                    <section>
                        <h2 className="text-3xl font-bold font-serif text-primary text-center mb-8">{t('manifesto.prohibitions')}</h2>
                        <div className="grid md:grid-cols-2 gap-8">
                            {prohibitions.map(item => <PrincipleCard key={item.id} item={item} currentLanguage={currentLanguage} t={t}/>)}
                        </div>
                    </section>

                    {/* Rewards */}
                    <section>
                        <h2 className="text-3xl font-bold font-serif text-primary text-center mb-8">{t('manifesto.rewards')}</h2>
                        <div className="grid md:grid-cols-2 gap-8">
                            {rewards.map(item => <PrincipleCard key={item.id} item={item} currentLanguage={currentLanguage} t={t}/>)}
                        </div>
                    </section>
                    
                    <footer className="text-center pt-8 border-t">
                        <p className="text-lg font-bold text-primary">{t('appName')}</p>
                        <p className="text-sm text-text-light">{t('tagline')}</p>
                    </footer>
                </div>
            </div>
        </div>
    );
};