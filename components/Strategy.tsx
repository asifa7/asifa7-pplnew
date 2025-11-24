
import React, { useState, useMemo, useRef, useEffect } from 'react';
// FIX: Corrected import path for types
import type { WorkoutTemplate, DayOfWeek, Session } from '../types';
import Icon from './common/Icon';
import Modal from './common/Modal';
import CalendarView from './CalendarView';
import StrategyBuilder from './StrategyBuilder'; // Import the new wizard
import { EXPLORE_PLANS, ExplorePlan } from '../constants/explorePlans';
import { allExercisesMap } from '../constants/allExercises';


interface StrategyProps {
  currentTemplates: WorkoutTemplate[];
  onSaveTemplates: (newTemplates: WorkoutTemplate[]) => void;
  sessions: Session[];
  onStartWorkoutRequest: (date: string) => void;
  onEditSession: (sessionId: string) => void;
}

const DAYS_OF_WEEK: DayOfWeek[] = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const Strategy: React.FC<StrategyProps> = ({ currentTemplates, onSaveTemplates, sessions, onStartWorkoutRequest, onEditSession }) => {
    const [viewMode, setViewMode] = useState<'planner' | 'calendar'>('planner');
    const [isResetConfirmOpen, setResetConfirmOpen] = useState(false);
    const [planDetail, setPlanDetail] = useState<ExplorePlan | null>(null);
    const [confirmAdoption, setConfirmAdoption] = useState<WorkoutTemplate[] | null>(null);
    
    const [activeIndex, setActiveIndex] = useState(0);
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    
    // Determine if the user has an active plan (more than 0 templates)
    const hasActivePlan = useMemo(() => currentTemplates.length > 0, [currentTemplates]);

    useEffect(() => {
        if (planDetail) {
            setActiveIndex(0);
            if (scrollContainerRef.current) {
                scrollContainerRef.current.scrollLeft = 0;
            }
        }
    }, [planDetail]);

    const handleScroll = () => {
        if (scrollContainerRef.current) {
            const scrollLeft = scrollContainerRef.current.scrollLeft;
            const cardWidth = scrollContainerRef.current.clientWidth;
            if (cardWidth > 0) {
                const newIndex = Math.round(scrollLeft / cardWidth);
                if (newIndex !== activeIndex) {
                    setActiveIndex(newIndex);
                }
            }
        }
    };

    const handleResetPlanConfirm = () => {
        onSaveTemplates([]);
        setResetConfirmOpen(false);
    };

    const handleAdoptPlanConfirm = () => {
        if (confirmAdoption) {
            onSaveTemplates(confirmAdoption);
        }
        setConfirmAdoption(null);
    };

    const renderPlannerView = () => (
        <>
            <div className="space-y-4">
                {DAYS_OF_WEEK.map(day => {
                    const template = currentTemplates.find(t => t.dayOfWeek === day);
                    return (
                        <div key={day} className="bg-neutral-100 dark:bg-neutral-900 p-4 rounded-lg flex justify-between items-center">
                            <div>
                                <p className="font-bold text-lg">{day}</p>
                                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                                    {template && template.title ? template.title : 'Rest Day'}
                                </p>
                            </div>
                            <button
                                disabled // Editing is disabled as per new flow, focus is on the builder
                                className="font-semibold text-neutral-500 dark:text-neutral-600 py-2 px-4 rounded-lg flex items-center gap-2 cursor-not-allowed"
                            >
                                <Icon name="edit" /> Edit
                            </button>
                        </div>
                    );
                })}
            </div>
            <div className="mt-8 text-center">
                 <button onClick={() => setResetConfirmOpen(true)} className="bg-red-500/10 text-red-500 hover:bg-red-500/20 font-bold py-3 px-6 rounded-lg transition-colors">
                    Reset Plan & Start Over
                </button>
            </div>
        </>
    );
    
    // If there's no active plan, show the new Strategy Builder wizard
    if (!hasActivePlan) {
         return <StrategyBuilder onSavePlan={onSaveTemplates} />;
    }

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-3xl font-bold">Strategy</h2>
                    <p className="text-neutral-500">Your current plan and workout history.</p>
                </div>
                 <div className="flex bg-neutral-200 dark:bg-neutral-800 p-1 rounded-lg">
                    <button onClick={() => setViewMode('planner')} className={`px-3 py-1.5 rounded-md text-sm font-semibold transition-colors ${viewMode === 'planner' ? 'bg-neutral-800 text-white dark:bg-neutral-100 dark:text-black' : ''}`}>Plan</button>
                    <button onClick={() => setViewMode('calendar')} className={`px-3 py-1.5 rounded-md text-sm font-semibold transition-colors ${viewMode === 'calendar' ? 'bg-neutral-800 text-white dark:bg-neutral-100 dark:text-black' : ''}`}>Calendar</button>
                </div>
            </div>

            {viewMode === 'planner' ? renderPlannerView() : (
                 <CalendarView 
                    sessions={sessions}
                    onStartWorkoutRequest={onStartWorkoutRequest}
                    onEditSession={onEditSession}
                    workoutTemplates={currentTemplates}
                />
            )}

            <div className="mt-12 pt-8 border-t border-border">
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h2 className="text-3xl font-bold">Explore</h2>
                        <p className="text-neutral-500">Discover new workout plans to try.</p>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {EXPLORE_PLANS.map(plan => (
                        <div key={plan.id} className="bg-neutral-100 dark:bg-neutral-900 rounded-lg shadow-md overflow-hidden group">
                            <div className="relative">
                                <img src={plan.image} alt={plan.title} className="w-full h-48 object-cover" />
                                <div className="absolute inset-0 bg-black/40"></div>
                                <div className="absolute bottom-4 left-4">
                                    <h3 className="text-white text-2xl font-bold">{plan.title}</h3>
                                    <p className="text-neutral-300 text-sm font-semibold">{plan.author}</p>
                                </div>
                            </div>
                            <div className="p-4">
                                <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-4 h-10 overflow-hidden">{plan.description}</p>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {plan.tags.map(tag => <span key={tag} className="text-xs font-semibold bg-neutral-200 dark:bg-neutral-800 px-2 py-1 rounded-full">{tag}</span>)}
                                </div>
                                <button onClick={() => setPlanDetail(plan)} className="w-full bg-neutral-800 text-neutral-100 hover:bg-neutral-700 dark:bg-neutral-200 dark:text-neutral-900 dark:hover:bg-neutral-300 font-bold py-3 px-4 rounded-lg transition-colors">
                                    View Details
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            
            <Modal isOpen={isResetConfirmOpen} onClose={() => setResetConfirmOpen(false)} title="Confirm Reset Plan">
                <div className="text-center">
                    <p className="text-neutral-600 dark:text-neutral-400 mb-6">
                        Are you sure you want to delete your current workout plan? This action cannot be undone.
                    </p>
                    <div className="flex justify-center gap-4">
                        <button onClick={() => setResetConfirmOpen(false)} className="bg-neutral-200 hover:bg-neutral-300 text-neutral-800 dark:bg-neutral-800 dark:hover:bg-neutral-700 dark:text-neutral-200 font-bold py-3 px-6 rounded-lg">
                            Cancel
                        </button>
                        <button onClick={handleResetPlanConfirm} className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-lg">
                            Yes, Reset
                        </button>
                    </div>
                </div>
            </Modal>
            
            <Modal isOpen={!!planDetail} onClose={() => setPlanDetail(null)} title={planDetail?.title || ''} size="md">
                <div className="max-h-[70vh] flex flex-col">
                    <p className="text-neutral-600 dark:text-neutral-400 text-sm mb-4">{planDetail?.description}</p>
                    
                    <div 
                        ref={scrollContainerRef}
                        onScroll={handleScroll}
                        className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth"
                        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                    >
                        {planDetail?.templates.map(template => (
                            <div key={template.id} className="w-full flex-shrink-0 snap-center p-1" style={{minHeight: '40vh'}}>
                                <div className="bg-neutral-200 dark:bg-neutral-800/50 p-4 rounded-lg h-full overflow-y-auto" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                                    <h3 className="text-xl font-bold text-center mb-4 uppercase tracking-wider">{template.title}</h3>
                                    <div className="space-y-3">
                                        {template.exercises.map(ex => (
                                            <div key={ex.exerciseId} className="flex items-center gap-4 p-2">
                                                <div className="w-16 h-16 bg-white dark:bg-neutral-700 rounded-md flex items-center justify-center flex-shrink-0 border border-neutral-200 dark:border-neutral-600 relative">
                                                    <Icon name="dumbbell" className="w-8 h-8 text-neutral-400 dark:text-neutral-500" />
                                                    <div className="absolute bottom-0.5 right-0.5 w-4 h-4 bg-neutral-300 dark:bg-neutral-600 rounded-full flex items-center justify-center text-xs font-bold text-neutral-500 dark:text-neutral-400 border-2 border-white dark:border-neutral-700">?</div>
                                                </div>
                                                <div className="overflow-hidden">
                                                    <p className="font-semibold text-base leading-tight truncate">{allExercisesMap.get(ex.exerciseId)?.name || 'Unknown'}</p>
                                                    <p className="text-sm text-neutral-500">{ex.defaultSets} Set &middot; {ex.defaultReps}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="flex justify-center items-center gap-2 mt-4">
                        {planDetail?.templates.map((_, index) => (
                            <div 
                                key={index} 
                                className={`w-2 h-2 rounded-full transition-all duration-300 ${activeIndex === index ? 'bg-primary scale-125' : 'bg-bg-subtle'}`}
                            />
                        ))}
                    </div>

                    <div className="mt-auto pt-4 border-t border-neutral-300 dark:border-neutral-700 flex justify-end gap-3">
                        <button onClick={() => setPlanDetail(null)} className="bg-neutral-200 hover:bg-neutral-300 text-neutral-800 dark:bg-neutral-800 dark:hover:bg-neutral-700 dark:text-neutral-200 font-bold py-2 px-4 rounded-lg">
                            Close
                        </button>
                        <button onClick={() => { setConfirmAdoption(planDetail?.templates || null); setPlanDetail(null); }} className="bg-primary hover:opacity-90 text-primary-content font-bold py-2 px-4 rounded-lg">
                            Adopt This Plan
                        </button>
                    </div>
                </div>
            </Modal>

            <Modal isOpen={!!confirmAdoption} onClose={() => setConfirmAdoption(null)} title="Confirm New Plan">
                <div className="text-center">
                    <p className="text-neutral-600 dark:text-neutral-400 mb-6">
                        Adopting this plan will replace your current workout schedule. Are you sure you want to proceed?
                    </p>
                    <div className="flex justify-center gap-4">
                        <button onClick={() => setConfirmAdoption(null)} className="bg-neutral-200 hover:bg-neutral-300 text-neutral-800 dark:bg-neutral-800 dark:hover:bg-neutral-700 dark:text-neutral-200 font-bold py-3 px-6 rounded-lg">
                            Cancel
                        </button>
                        <button onClick={handleAdoptPlanConfirm} className="bg-primary hover:opacity-90 text-primary-content font-bold py-3 px-6 rounded-lg">
                            Yes, Adopt Plan
                        </button>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default Strategy;
