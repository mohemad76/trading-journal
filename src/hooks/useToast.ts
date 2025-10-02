import { useState, useCallback, useRef } from 'react';

export interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
  duration?: number;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export const useToast = () => {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const timeoutRefs = useRef<Map<string, number>>(new Map());

  const addToast = useCallback((toast: Omit<Toast, 'id'>) => {
    const id = `toast_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const newToast: Toast = { ...toast, id };
    
    setToasts(prev => [...prev, newToast]);

    // Auto-remove toast after duration
    const duration = toast.duration || 3000;
    const timeoutId = window.setTimeout(() => {
      removeToast(id);
    }, duration);
    
    timeoutRefs.current.set(id, timeoutId);

    return id;
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
    
    // Clear timeout if exists
    const timeoutId = timeoutRefs.current.get(id);
    if (timeoutId) {
      clearTimeout(timeoutId);
      timeoutRefs.current.delete(id);
    }
  }, []);

  const clearAllToasts = useCallback(() => {
    setToasts([]);
    timeoutRefs.current.forEach(timeoutId => clearTimeout(timeoutId));
    timeoutRefs.current.clear();
  }, []);

  // Convenience methods for different toast types
  const showSuccess = useCallback((message: string, options?: Partial<Toast>) => {
    return addToast({ ...options, message, type: 'success' });
  }, [addToast]);

  const showError = useCallback((message: string, options?: Partial<Toast>) => {
    return addToast({ ...options, message, type: 'error' });
  }, [addToast]);

  const showInfo = useCallback((message: string, options?: Partial<Toast>) => {
    return addToast({ ...options, message, type: 'info' });
  }, [addToast]);

  const showWarning = useCallback((message: string, options?: Partial<Toast>) => {
    return addToast({ ...options, message, type: 'warning' });
  }, [addToast]);

  return {
    toasts,
    addToast,
    removeToast,
    clearAllToasts,
    showSuccess,
    showError,
    showInfo,
    showWarning
  };
};

// Hook for managing undo functionality
export const useUndoableAction = <T>() => {
  const [undoStack, setUndoStack] = useState<Array<{
    id: string;
    data: T;
    action: () => void;
    description: string;
  }>>([]);

  const executeWithUndo = useCallback((
    data: T,
    action: () => void,
    undoAction: () => void,
    description: string
  ) => {
    const id = `undo_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    // Execute the action
    action();
    
    // Add to undo stack
    setUndoStack(prev => [
      {
        id,
        data,
        action: undoAction,
        description
      },
      ...prev.slice(0, 9) // Keep last 10 actions
    ]);

    return id;
  }, []);

  const executeUndo = useCallback((id: string) => {
    const undoItem = undoStack.find(item => item.id === id);
    if (undoItem) {
      undoItem.action();
      setUndoStack(prev => prev.filter(item => item.id !== id));
    }
  }, [undoStack]);

  const clearUndoStack = useCallback(() => {
    setUndoStack([]);
  }, []);

  return {
    undoStack,
    executeWithUndo,
    executeUndo,
    clearUndoStack
  };
};