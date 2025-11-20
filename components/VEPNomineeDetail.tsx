import React, { useState, useEffect, useContext } from 'react';
import { Language, VEPNominee, Testimonial } from '../types';
import { UserContext } from '../contexts/UserContext';
import { Card } from './common/Card';

interface VEPNomineeDetailProps {
  nominee: VEPNominee;
  onBack: () => void;
  t: (key: string) => any;
  currentLanguage: Language;
}

export const VEPNomineeDetail: React.FC<VEPNomineeDetailProps> = ({ nominee, onBack, t, currentLanguage }) => {
  const { user, isGuest, logActivity } = useContext(UserContext);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [newTestimonial, setNewTestimonial] = useState('');
  
  const storageKey = `vep_testimonials_${nominee.id}`;

  useEffect(() => {
    try {
        const stored = localStorage.getItem(storageKey);
        if (stored) {
            setTestimonials(JSON.parse(stored));
        }
    } catch (e) {
        console.error("Failed to load testimonials from localStorage", e);
    }
  }, [storageKey]);

  const handleAddTestimonial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTestimonial.trim() || isGuest) return;

    const testimonial: Testimonial = {
        id: Date.now(),
        author: user?.username || 'Anonymous',
        text: newTestimonial,
        timestamp: new Date().toISOString(),
    };
    
    const updatedTestimonials = [testimonial, ...testimonials];
    setTestimonials(updatedTestimonials);
    localStorage.setItem(storageKey, JSON.stringify(updatedTestimonials));
    setNewTestimonial('');
    logActivity('SUBMIT_TESTIMONIAL', `Submitted a testimonial for ${nominee.name}.`);
    alert(t('vep.testimonialSuccess'))
  };

  return (
    <div className="animate-fade-in">
      <button onClick={onBack} className="mb-6 bg-white hover:bg-gray-100 text-text-light font-semibold py-2 px-4 border border-gray-300 rounded-lg shadow-sm transition-colors">
        &larr; {t('vep.title')}
      </button>
      
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="p-6 md:p-8">
            <div className="text-center">
                 <img src={nominee.avatarUrl} alt={nominee.name} className="w-32 h-32 rounded-full mx-auto border-8 border-senegal-yellow shadow-lg" />
                 <h2 className="text-3xl font-bold text-primary mt-4">{nominee.name}</h2>
                 <p className="text-sm font-semibold bg-yellow-100 text-yellow-800 inline-block px-3 py-1 rounded-full my-3">{nominee.category[currentLanguage]}</p>
            </div>
            
            <div className="mt-6 border-t pt-6">
                 <h3 className="text-xl font-bold text-primary mb-3">{t('vep.winnerStory')} {nominee.name}</h3>
                 <p className="text-text-light leading-relaxed text-lg">{nominee.story[currentLanguage]}</p>
            </div>
            
            {nominee.status === 'Nominee' && (
                <div className="mt-6 border-t pt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center bg-gray-50 p-4 rounded-lg">
                        <p className="text-4xl font-bold text-primary">{nominee.userScore}</p>
                        <p className="text-sm font-semibold text-text-light">{t('vep.userScore')}</p>
                    </div>
                     <div className="text-center bg-gray-50 p-4 rounded-lg">
                        <p className="text-4xl font-bold text-gray-600">{nominee.ratingCount}</p>
                        <p className="text-sm font-semibold text-text-light">{t('vep.ratings')}</p>
                    </div>
                     <div className="flex items-center justify-center">
                        <button onClick={() => alert('Rating action placeholder')} className="w-full h-full bg-primary text-white font-bold py-3 px-4 rounded-md hover:bg-green-800 transition-colors">
                            {t('vep.rateAction')}
                        </button>
                    </div>
                </div>
            )}
            
            <div className="mt-6 border-t pt-6">
                <h3 className="text-xl font-bold text-primary mb-3">{t('vep.testimonials')}</h3>
                {!isGuest && (
                    <Card title={t('vep.addTestimonial')}>
                        <form onSubmit={handleAddTestimonial} className="space-y-3">
                            <div>
                                <label htmlFor="testimonial-text" className="sr-only">{t('vep.yourTestimonial')}</label>
                                <textarea 
                                    id="testimonial-text"
                                    rows={3} 
                                    value={newTestimonial}
                                    onChange={e => setNewTestimonial(e.target.value)}
                                    placeholder={t('vep.yourTestimonial')}
                                    className="w-full p-2 border border-gray-300 rounded-md"
                                    required
                                />
                            </div>
                            <button type="submit" className="w-full bg-secondary text-primary font-bold py-2 px-4 rounded-md hover:opacity-90 transition-opacity">
                                {t('vep.submitTestimonial')}
                            </button>
                        </form>
                    </Card>
                )}
                <div className="space-y-4 mt-6">
                    {testimonials.length > 0 ? (
                        testimonials.map(testimonial => (
                             <blockquote key={testimonial.id} className="p-4 bg-gray-50 rounded-lg border-l-4 border-gray-300">
                                <p className="italic text-text-light">"{testimonial.text}"</p>
                                <footer className="text-right text-sm font-semibold text-text-main mt-2">- {testimonial.author}</footer>
                            </blockquote>
                        ))
                    ) : (
                         <p className="text-center text-text-light italic p-4">{t('vep.noTestimonials')}</p>
                    )}
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};