import { useState, useRef, useEffect } from 'react';
import { GripVertical, Trash2, Plus, ExternalLink, Link2, Tag } from 'lucide-react';
import { Tooltip } from '@/components/ui/Tooltip';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

interface PollEditTabProps {
    questions: any[];
    setQuestions: React.Dispatch<React.SetStateAction<any[]>>;
    labels: any[];
    permissions: any;
    filterQuery?: string;
    selectedLabels?: string[];
    pollDefaultOptions?: any[];
}

const AddQuestionButton = ({ onClick, className = '' }: { onClick: () => void, className?: string }) => (
    <Button
        type="button"
        variant="secondary"
        onClick={onClick}
        className={`w-full h-11 border border-dashed border-bg-400 bg-transparent text-text-700 hover:bg-bg-200 hover:text-text-900 hover:border-bg-500 ${className}`}
    >
        <Plus className="w-4 h-4" /> Dodaj nowe pytanie
    </Button>
);

export default function PollEditTab({
    questions, setQuestions, labels, permissions, filterQuery, selectedLabels = [], pollDefaultOptions = []
}: PollEditTabProps) {

    // Drag & Drop
    const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
    const [dragEnabledId, setDragEnabledId] = useState<string | null>(null);

    // Label assignment
    const [openLabelEditorId, setOpenLabelEditorId] = useState<string | null>(null);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && openLabelEditorId) {
                setOpenLabelEditorId(null);
            }
        };
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [openLabelEditorId]);

    // Robust auto-scroll during drag
    useEffect(() => {
        if (draggedIndex === null) return;

        let lastY = -1;
        let animationFrameId: number;

        const handleDragOver = (e: DragEvent) => {
            lastY = e.clientY;
        };

        const scrollLoop = () => {
            if (lastY > 0) {
                const topThreshold = 100;
                const bottomThreshold = 150;
                const speed = 75;

                if (lastY > window.innerHeight - bottomThreshold) {
                    window.scrollBy({ top: speed });
                } else if (lastY < topThreshold) {
                    window.scrollBy({ top: -speed });
                }
            }
            animationFrameId = requestAnimationFrame(scrollLoop);
        };

        document.addEventListener('dragover', handleDragOver);
        animationFrameId = requestAnimationFrame(scrollLoop);

        return () => {
            document.removeEventListener('dragover', handleDragOver);
            cancelAnimationFrame(animationFrameId);
        };
    }, [draggedIndex]);

    if (!permissions.canEditQuestions) {
        return (
            <div className="w-full text-center mt-12 text-text-500 bg-bg-200 p-8 rounded-md">
                <h2 className="text-xl font-bold mb-2">Brak uprawnień</h2>
                <p>Nie masz odpowiednich uprawnień do edycji pytań.</p>
            </div>
        );
    }

    const handleDragStart = (e: React.DragEvent, index: number) => {
        setDraggedIndex(index);
        if (e.target instanceof HTMLElement) {
            e.target.style.opacity = '0.5';
        }
    };

    const handleDragEnter = (e: React.DragEvent, index: number) => {
        e.preventDefault();
        if (draggedIndex === null || draggedIndex === index) return;

        const newQuestions = [...questions];
        const draggedQuestion = newQuestions[draggedIndex];
        newQuestions.splice(draggedIndex, 1);
        newQuestions.splice(index, 0, draggedQuestion);

        // Update sort orders
        newQuestions.forEach((q, idx) => {
            q.sort_order = idx;
        });

        setDraggedIndex(index);
        setQuestions(newQuestions);
    };

    const handleDragEnd = (e: React.DragEvent) => {
        setDraggedIndex(null);
        if (e.target instanceof HTMLElement) {
            e.target.style.opacity = '1';
        }
    };

    const handleQuestionChange = (id: string, field: string, value: any) => {
        setQuestions(prev => prev.map(q => q.id === id ? { ...q, [field]: value } : q));
    };

    const handleOptionChange = (qId: string, optId: string, value: string) => {
        setQuestions(prev => prev.map(q => {
            if (q.id === qId) {
                return {
                    ...q,
                    options: q.options.map((o: any) => o.id === optId ? { ...o, name: value } : o)
                };
            }
            return q;
        }));
    };

    const handleAddOption = (qId: string) => {
        setQuestions(prev => prev.map(q => {
            if (q.id === qId) {
                const newOption = { id: `temp-opt-${Date.now()}`, name: '' };
                return { ...q, options: [...(q.options || []), newOption] };
            }
            return q;
        }));
    };

    const handleRemoveOption = (qId: string, optId: string) => {
        setQuestions(prev => prev.map(q => {
            if (q.id === qId) {
                return { ...q, options: q.options.filter((o: any) => o.id !== optId) };
            }
            return q;
        }));
    };

    const handleAddQuestion = (atTop = false) => {
        let initialOptions = [
            { id: `temp-opt-${Date.now()}-1`, name: '' },
            { id: `temp-opt-${Date.now()}-2`, name: '' }
        ];

        if (pollDefaultOptions && pollDefaultOptions.length > 0) {
            initialOptions = pollDefaultOptions.map((opt, i) => ({
                id: `temp-opt-${Date.now()}-${i}`,
                name: opt.name
            }));
        }

        const newQuestion = {
            id: `new-${Date.now()}`,
            name: '',
            multiple_choice: false,
            options: initialOptions,
            labels: []
        };

        setQuestions(prev => {
            const newArr = atTop ? [newQuestion, ...prev] : [...prev, newQuestion];
            return newArr.map((q, idx) => ({ ...q, sort_order: idx }));
        });
    };

    const handleRemoveQuestion = (id: string) => {
        setQuestions(prev => {
            const filtered = prev.filter(q => q.id !== id);
            return filtered.map((q, idx) => ({ ...q, sort_order: idx }));
        });
    };

    const sortedQuestions = [...questions].sort((a, b) => a.sort_order - b.sort_order);

    const filteredQuestions = sortedQuestions.filter(q => {
        // Search query
        if (filterQuery) {
            const query = filterQuery.toLowerCase();
            if (!q.name.toLowerCase().includes(query)) {
                return false;
            }
        }

        // Label filter
        if (selectedLabels.length > 0) {
            const qLabels = (q.labels || []).map((l: any) => String(l.id));
            const hasMatchingLabel = selectedLabels.some(id => qLabels.includes(String(id)));
            if (!hasMatchingLabel) return false;
        }

        return true;
    });

    return (
        <div className="flex flex-col gap-6 w-full pb-32">
            {filteredQuestions.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-10 text-text-500 gap-2 text-center bg-bg-200 rounded-md">
                    <p className="font-bold">Brak pytań do wyświetlenia</p>
                    <p className="text-sm">Nie ma pytań spełniających Twoje kryteria wyszukiwania.</p>
                </div>
            ) : (
                <>
                    {filteredQuestions.length >= 1 && (
                        <AddQuestionButton onClick={() => handleAddQuestion(true)} className="mb-2" />
                    )}
                    {filteredQuestions.map((q, index) => {
                        return (
                            <div
                                key={q.id}
                                draggable={dragEnabledId === q.id}
                                onDragStart={(e) => handleDragStart(e, index)}
                                onDragEnter={(e) => handleDragEnter(e, index)}
                                onDragEnd={handleDragEnd}
                                onDragOver={(e) => e.preventDefault()}
                                className={`bg-bg-200 rounded-md p-4 md:p-5 w-full border flex flex-col gap-4 transition-all ${draggedIndex === index ? 'opacity-50 border-accent-500 scale-[0.98]' : 'border-transparent hover:border-bg-400'}`}
                            >
                                {/* Header Row */}
                                <div className="flex gap-3">
                                    <div
                                        className="cursor-grab text-bg-500 hover:text-text-500 mt-2.5"
                                        onMouseEnter={() => setDragEnabledId(q.id)}
                                        onMouseLeave={() => setDragEnabledId(null)}
                                    >
                                        <GripVertical className="w-5 h-5" />
                                    </div>

                                    <div className="flex-1 flex flex-col md:flex-row gap-3">
                                        <Input
                                            type="text"
                                            placeholder="Treść pytania"
                                            value={q.name}
                                            onChange={(e) => handleQuestionChange(q.id, 'name', e.target.value)}
                                            className="bg-bg-100 font-medium"
                                        />

                                        <div className="flex gap-2 items-center">
                                            <div className="relative flex-1 md:w-60">
                                                <Link2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-500 z-10 pointer-events-none" />
                                                <Input
                                                    type="text"
                                                    placeholder="Link (opcjonalnie)"
                                                    value={q.page_url || ''}
                                                    onChange={(e) => handleQuestionChange(q.id, 'page_url', e.target.value)}
                                                    className="bg-bg-100 pl-9"
                                                />
                                            </div>
                                            <Tooltip content={q.multiple_choice ? "Pytanie wielokrotnego wyboru (kliknij aby zmienić)" : "Pytanie jednokrotnego wyboru (kliknij aby zmienić)"}>
                                                <Button
                                                    type="button"
                                                    variant="ghost"
                                                    size="icon"
                                                    onClick={() => handleQuestionChange(q.id, 'multiple_choice', !q.multiple_choice)}
                                                    className="shrink-0 w-9 h-9 group"
                                                >
                                                    <div className={`relative flex items-center justify-center shrink-0 border-2 border-text-500 transition-all duration-300 ease-in-out group-hover:border-text-900 ${q.multiple_choice ? 'w-5 h-5 rounded-sm rotate-90' : 'w-5 h-5 rounded-full rotate-0'
                                                        }`}>
                                                        <div className={`transition-all duration-300 ease-in-out bg-text-500 group-hover:bg-text-900 ${q.multiple_choice ? 'w-2 h-2 rounded-[1px]' : 'w-2 h-2 rounded-full'
                                                            }`} />
                                                    </div>
                                                </Button>
                                            </Tooltip>
                                            <Button
                                                type="button"
                                                variant="danger"
                                                size="icon"
                                                onClick={() => handleRemoveQuestion(q.id)}
                                                className="shrink-0 w-9 h-9"
                                                title="Usuń pytanie"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </Button>
                                        </div>
                                    </div>
                                </div>

                                {/* Meta Row: Labels */}
                                <div className="flex flex-wrap items-center gap-3 pl-9 mt-1">
                                    {/* Selected Labels render */}
                                    {q.labels?.length > 0 && (
                                        <div className="flex gap-1.5 flex-wrap">
                                            {q.labels.map((lbl: any) => {
                                                if (!lbl) return null;
                                                return (
                                                    <Tooltip key={lbl.id} content={
                                                        <div className="flex flex-col gap-0.5">
                                                            <span className="font-bold">{lbl.name}</span>
                                                            {lbl.description && <span className="text-text-500 font-normal">{lbl.description}</span>}
                                                        </div>
                                                    }>
                                                        <div className="px-2.5 py-1 rounded-full border text-xs font-semibold flex items-center gap-1 cursor-help" style={{ borderColor: lbl.hex, color: lbl.hex, backgroundColor: `${lbl.hex}15` }}>
                                                            {lbl.name}
                                                        </div>
                                                    </Tooltip>
                                                )
                                            })}
                                        </div>
                                    )}

                                    <div className="relative">
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => setOpenLabelEditorId(openLabelEditorId === q.id ? null : q.id)}
                                            title="Zarządzaj etykietami"
                                        >
                                            <Tag className="w-3.5 h-3.5" />
                                            {q.labels?.length ? 'Zmień' : 'Dodaj etykietę'}
                                        </Button>

                                        {openLabelEditorId === q.id && (
                                            <>
                                                <div className="fixed inset-0 z-10" onClick={() => setOpenLabelEditorId(null)} />
                                                <div className="absolute left-0 top-9 z-20 w-48 bg-bg-100 border border-bg-300 rounded-md p-1.5 flex flex-col gap-1">
                                                    {labels.length === 0 ? (
                                                        <span className="text-xs text-text-500 p-2 text-center">Brak etykiet w ankiecie. Utwórz je w opcjach ankiety.</span>
                                                    ) : (
                                                        labels.map(l => {
                                                            const isSelected = q.labels?.some((lbl: any) => lbl.id == l.id);
                                                            return (
                                                                <Button
                                                                    key={l.id}
                                                                    type="button"
                                                                    variant={isSelected ? 'secondary' : 'ghost'}
                                                                    size="sm"
                                                                    onClick={() => {
                                                                        const newLabels = isSelected
                                                                            ? q.labels.filter((lbl: any) => lbl.id != l.id)
                                                                            : [...(q.labels || []), l];
                                                                        handleQuestionChange(q.id, 'labels', newLabels);
                                                                    }}
                                                                    className="w-full justify-start"
                                                                >
                                                                    <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: l.hex }} />
                                                                    <span className="truncate flex-1 text-left text-text-900">{l.name}</span>
                                                                    {isSelected && <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: l.hex }} />}
                                                                </Button>
                                                            )
                                                        })
                                                    )}
                                                </div>
                                            </>
                                        )}
                                    </div>
                                </div>

                                {/* Options */}
                                <div className="flex flex-col gap-2 pl-8 mt-1">
                                    {q.options?.map((opt: any) => (
                                        <div key={opt.id} className="flex gap-2 items-center">
                                            <Input
                                                type="text"
                                                value={opt.name}
                                                onChange={(e) => handleOptionChange(q.id, opt.id, e.target.value)}
                                                placeholder="Odpowiedź..."
                                                className="bg-bg-100"
                                            />
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="icon"
                                                onClick={() => handleRemoveOption(q.id, opt.id)}
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </Button>
                                        </div>
                                    ))}

                                    <Button
                                        type="button"
                                        variant="secondary"
                                        size="sm"
                                        onClick={() => handleAddOption(q.id)}
                                        className="w-full mt-2"
                                    >
                                        <Plus className="w-3.5 h-3.5" /> Utwórz odpowiedź
                                    </Button>
                                </div>

                            </div>
                        )
                    })}
                </>
            )}

            <AddQuestionButton onClick={() => handleAddQuestion(false)} className="mt-4" />
        </div>
    );
}
