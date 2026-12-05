import { useState, useEffect, useRef } from 'react';
import { X, Tag, Plus, Edit2, Trash2, AlertCircle, Save } from 'lucide-react';
import { HexColorPicker } from 'react-colorful';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { ConfirmationPopup } from '../ui/ConfirmationPopup';
import { useToast } from '../ui/ToastProvider';

interface PollLabelsModalProps {
    pollId: string;
    labels: any[];
    isOpen: boolean;
    onClose: () => void;
    onSuccess: (updatedLabels: any[]) => void;
}

export default function PollLabelsModal({ pollId, labels, isOpen, onClose, onSuccess }: PollLabelsModalProps) {
    const { addToast } = useToast();
    const [localLabels, setLocalLabels] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editForm, setEditForm] = useState({ name: '', description: '', hex: '#6366f1' });
    const [showColorPicker, setShowColorPicker] = useState(false);
    
    const [labelToDelete, setLabelToDelete] = useState<string | null>(null);

    useEffect(() => {
        if (isOpen) {
            setLocalLabels([...labels]);
            setError('');
            setEditingId(null);
            resetForm();
        }
    }, [isOpen, labels]);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && isOpen) {
                onClose();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    const resetForm = () => {
        setEditForm({ name: '', description: '', hex: '#6366f1' });
        setEditingId(null);
        setShowColorPicker(false);
    };

    const startEditing = (label: any) => {
        setEditingId(label.id);
        setEditForm({
            name: label.name,
            description: label.description || '',
            hex: label.hex
        });
    };

    const handleDeleteRequest = (id: string) => {
        setLabelToDelete(id);
    };

    const confirmDelete = async () => {
        if (!labelToDelete) return;
        const id = labelToDelete;
        
        const newLabels = localLabels.filter(l => l.id !== id);
        setLocalLabels(newLabels);
        onSuccess(newLabels);
        setLabelToDelete(null);
        addToast({ message: "Etykieta została pomyślnie usunięta", type: "success" });

        try {
            const res = await fetch('/api/poll_label_delete', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id })
            });
            if (!res.ok) throw new Error("Błąd podczas usuwania etykiety");
        } catch (err: any) {
            addToast({ message: err.message || "Błąd podczas usuwania etykiety", type: "error" });
        }
    };

    const handleSave = async () => {
        if (!editForm.name.trim()) {
            addToast({ message: "Nazwa etykiety nie może być pusta.", type: "error" });
            return;
        }

        try {
            if (editingId === 'NEW') {
                addToast({ message: "Nowa etykieta została utworzona", type: "success" });
                // We cannot optimistically update UI for creation because we need the real ID
                const res = await fetch('/api/poll_label_create', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        poll: pollId,
                        name: editForm.name,
                        description: editForm.description,
                        hex: editForm.hex
                    })
                });
                const data = await res.json();
                if (!res.ok) throw new Error(data.error || 'Błąd tworzenia etykiety');
                
                const newLabels = [...localLabels, data.label];
                setLocalLabels(newLabels);
                onSuccess(newLabels);
            } else {
                const newLabels = localLabels.map(l => l.id === editingId ? { ...l, ...editForm } : l);
                setLocalLabels(newLabels);
                onSuccess(newLabels);
                addToast({ message: "Zmiany w etykiecie zostały zapisane", type: "success" });

                const res = await fetch('/api/poll_label_update', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        id: editingId,
                        name: editForm.name,
                        description: editForm.description,
                        hex: editForm.hex
                    })
                });
                const data = await res.json();
                if (!res.ok) throw new Error(data.error || 'Błąd aktualizacji etykiety');
            }
            resetForm();
        } catch (err: any) {
            addToast({ message: err.message || "Wystąpił nieznany błąd", type: "error" });
        }
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            maxWidth="max-w-2xl"
            title={
                <div className="flex items-center gap-2">
                    <Tag className="w-5 h-5 text-text-500" />
                    <span>Menedżer Etykiet</span>
                </div>
            }
            footer={
                <div className="flex justify-end w-full">
                    <Button variant="outline" onClick={onClose}>Zamknij</Button>
                </div>
            }
        >
            <div className="flex flex-col gap-5">
                {error && (
                    <div className="p-3 rounded-md bg-danger-500/10 border border-danger-500 text-danger-500 text-sm flex items-center gap-2 shrink-0">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{error}</span>
                    </div>
                )}

                {/* EXISTING LABELS LIST */}
                <div className="flex flex-col gap-3">
                    <div className="flex justify-between items-center">
                        <h3 className="font-semibold text-text-900">Etykiety w tej ankiecie</h3>
                        <Button 
                            variant="secondary"
                            size="sm"
                            onClick={() => {
                                setEditingId('NEW');
                                setEditForm({ name: '', description: '', hex: '#6366f1' });
                            }}
                            disabled={editingId === 'NEW'}
                        >
                            <Plus className="w-3.5 h-3.5" /> Nowa etykieta
                        </Button>
                    </div>

                    {localLabels.length === 0 && !editingId && (
                        <div className="text-center p-8 bg-bg-200 border border-dashed border-bg-400 rounded-md text-text-500 text-sm">
                            Brak zdefiniowanych etykiet. Kliknij przycisk powyżej, aby utworzyć pierwszą.
                        </div>
                    )}

                    <div className="flex flex-col gap-2">
                        {localLabels.map(label => (
                            <div key={label.id} className={`flex flex-col md:flex-row md:items-center justify-between gap-4 p-3 rounded-md border transition-colors ${editingId === label.id ? 'bg-bg-200 border-accent-500' : 'bg-bg-100 border-bg-300 hover:border-bg-400'}`}>
                                
                                {editingId === label.id ? (
                                    /* EDITOR */
                                    <div className="flex flex-col gap-3 w-full">
                                        <h4 className="font-semibold text-sm text-text-900 mb-1">Edycja etykiety</h4>
                                        <div className="flex gap-3 items-center">
                                            <div className="flex flex-col gap-1 shrink-0 relative">
                                                <label className="text-xs font-semibold text-text-500">Kolor</label>
                                                <button 
                                                    type="button" 
                                                    onClick={() => setShowColorPicker(!showColorPicker)} 
                                                    className="w-[42px] h-[42px] rounded cursor-pointer border border-bg-400 focus:outline-none shrink-0" 
                                                    style={{ backgroundColor: editForm.hex }}
                                                />
                                                {showColorPicker && (
                                                    <div className="absolute z-10 top-16 left-0">
                                                        <div className="fixed inset-0" onClick={() => setShowColorPicker(false)} />
                                                        <div className="relative bg-bg-100 p-2 rounded-md border border-bg-300">
                                                            <HexColorPicker color={editForm.hex} onChange={(c) => setEditForm({...editForm, hex: c})} />
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                            <div className="flex-1">
                                                <Input label="Nazwa" type="text" value={editForm.name} onChange={e => setEditForm({...editForm, name: e.target.value})} placeholder="Np. Frontend" />
                                            </div>
                                        </div>
                                        <Input label="Opis (opcjonalnie)" type="text" value={editForm.description} onChange={e => setEditForm({...editForm, description: e.target.value})} placeholder="Krótki opis do czego służy etykieta..." />
                                        <div className="flex gap-2 justify-end mt-2">
                                            <Button variant="outline" size="sm" onClick={resetForm}>Anuluj</Button>
                                            <Button variant="primary" size="sm" onClick={handleSave} isLoading={loading}><Save className="w-3.5 h-3.5"/> Zapisz</Button>
                                        </div>
                                    </div>
                                ) : (
                                    <>
                                        {/* LABEL PREVIEW */}
                                        <div className="flex flex-col gap-1 flex-1 min-w-0">
                                            <div className="flex items-center gap-2">
                                                <div className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: label.hex }} />
                                                <span className="font-medium text-text-900 truncate">{label.name}</span>
                                            </div>
                                            {label.description && (
                                                <p className="text-xs text-text-500 truncate pl-5">{label.description}</p>
                                            )}
                                        </div>

                                        {/* ACTIONS */}
                                        <div className="flex gap-1 shrink-0 pl-5 md:pl-0">
                                            <Button type="button" variant="ghost" size="icon" onClick={() => startEditing(label)}>
                                                <Edit2 className="w-4 h-4" />
                                            </Button>
                                            <Button type="button" variant="ghost" size="icon" onClick={() => handleDeleteRequest(label.id)}>
                                                <Trash2 className="w-4 h-4" />
                                            </Button>
                                        </div>
                                    </>
                                )}
                            </div>
                        ))}

                        {/* NEW LABEL EDITOR */}
                        {editingId === 'NEW' && (
                            <div className="flex flex-col gap-3 p-4 rounded-md border border-accent-500 bg-bg-200 mt-2">
                                <h4 className="font-semibold text-sm text-text-900 mb-1">Tworzenie nowej etykiety</h4>
                                <div className="flex gap-3 items-center">
                                    <div className="flex flex-col gap-1 shrink-0 relative">
                                        <label className="text-xs font-semibold text-text-500">Kolor</label>
                                        <button 
                                            type="button" 
                                            onClick={() => setShowColorPicker(!showColorPicker)} 
                                            className="w-[42px] h-[42px] rounded cursor-pointer border border-bg-400 focus:outline-none shrink-0" 
                                            style={{ backgroundColor: editForm.hex }}
                                        />
                                        {showColorPicker && (
                                            <div className="absolute z-10 top-16 left-0">
                                                <div className="fixed inset-0" onClick={() => setShowColorPicker(false)} />
                                                <div className="relative bg-bg-100 p-2 rounded-md border border-bg-300">
                                                    <HexColorPicker color={editForm.hex} onChange={(c) => setEditForm({...editForm, hex: c})} />
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex-1">
                                        <Input label="Nazwa" type="text" value={editForm.name} onChange={e => setEditForm({...editForm, name: e.target.value})} placeholder="Np. Frontend" />
                                    </div>
                                </div>
                                <Input label="Opis (opcjonalnie)" type="text" value={editForm.description} onChange={e => setEditForm({...editForm, description: e.target.value})} placeholder="Krótki opis do czego służy etykieta..." />
                                <div className="flex gap-2 justify-end mt-2">
                                    <Button variant="outline" size="sm" onClick={resetForm}>Anuluj</Button>
                                    <Button variant="primary" size="sm" onClick={handleSave} isLoading={loading}><Plus className="w-3.5 h-3.5"/> Utwórz etykietę</Button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            
            <ConfirmationPopup
                isOpen={!!labelToDelete}
                title="Usuń etykietę"
                message="Czy na pewno chcesz usunąć tę etykietę? Zostanie ona usunięta ze wszystkich pytań. Ta akcja jest nieodwracalna."
                confirmText="Usuń"
                confirmVariant="danger"
                onConfirm={confirmDelete}
                onClose={() => setLabelToDelete(null)}
            />
        </Modal>
    );
}
