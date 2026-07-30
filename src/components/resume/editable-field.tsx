
"use client";

import type { ReactNode } from 'react';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Pencil, Save, XCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface EditableFieldProps {
  initialValue: string;
  onSave: (newValue: string) => void;
  fieldType?: 'input' | 'textarea';
  children?: (currentValue: string, triggerEdit: () => void) => ReactNode;
  displayAs?: 'p' | 'h1' | 'h2' | 'h3' | 'span' | 'div' | 'li';
  className?: string;
  displayClassName?: string;
  editButtonClassName?: string;
  editIcon?: ReactNode;
  label?: string;
  inputClassName?: string;
  textareaClassName?: string;
  containerClassName?: string;
  showEditButtonAlways?: boolean; // New prop
}

export function EditableField({
  initialValue,
  onSave,
  fieldType = 'input',
  children,
  displayAs = 'span',
  className,
  displayClassName,
  editButtonClassName,
  editIcon,
  label,
  inputClassName,
  textareaClassName,
  containerClassName,
  showEditButtonAlways = false,
}: EditableFieldProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [currentValue, setCurrentValue] = useState(initialValue);
  const [editBuffer, setEditBuffer] = useState(initialValue);

  useEffect(() => {
    setCurrentValue(initialValue);
    // Only reset editBuffer if not currently editing, to avoid losing user input if initialValue changes due to parent re-render
    if (!isEditing) {
      setEditBuffer(initialValue);
    }
  }, [initialValue, isEditing]);


  const handleSave = () => {
    setCurrentValue(editBuffer);
    onSave(editBuffer);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditBuffer(currentValue); // Revert buffer to last saved value
    setIsEditing(false);
  };

  const triggerEdit = () => {
    setEditBuffer(currentValue); // Ensure buffer starts with current saved value
    setIsEditing(true);
  };

  if (isEditing) {
    return (
      <div className={cn("space-y-2 my-1 p-2 border rounded-md bg-background shadow-sm w-full", className)}>
        {label && <label htmlFor={label.replace(/\s+/g, '-').toLowerCase()} className="text-xs font-medium text-muted-foreground block mb-1">{label}</label>}
        {fieldType === 'textarea' ? (
          <Textarea
            id={label ? label.replace(/\s+/g, '-').toLowerCase() : undefined}
            value={editBuffer}
            onChange={(e) => setEditBuffer(e.target.value)}
            rows={fieldType === 'textarea' && currentValue.split('\n').length > 2 ? currentValue.split('\n').length + 1 : 3}
            className={cn("w-full text-sm", textareaClassName)}
            autoFocus
          />
        ) : (
          <Input
            id={label ? label.replace(/\s+/g, '-').toLowerCase() : undefined}
            type="text"
            value={editBuffer}
            onChange={(e) => setEditBuffer(e.target.value)}
            className={cn("w-full text-sm", inputClassName)}
            autoFocus
            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSave();} if (e.key === 'Escape') handleCancel(); }}
          />
        )}
        <div className="flex space-x-2 justify-end pt-1">
          <Button variant="ghost" size="sm" onClick={handleCancel} aria-label="Cancel edit">
            <XCircle className="h-4 w-4 mr-1" /> Cancel
          </Button>
          <Button variant="secondary" size="sm" onClick={handleSave} aria-label="Save changes">
            <Save className="h-4 w-4 mr-1" /> Save
          </Button>
        </div>
      </div>
    );
  }

  const DisplayTag = displayAs;
  const finalDisplayClassName = cn(
    displayClassName,
    // Add a min-height if DisplayTag is not a block element and value is empty, to ensure button is clickable
    (displayAs === 'span' && !currentValue?.trim()) && 'inline-block min-h-[1em] min-w-[2em]' 
  );
  
  const finalContainerClassName = cn(
    "group relative", 
    (DisplayTag !== 'div' && DisplayTag !== 'li') && 'flex items-center', // Apply flex only if not a block like div or li by default
    (DisplayTag === 'li') && 'ml-0', // Reset margin for li if needed
    containerClassName, 
    className
  );


  if (children) {
    return <div className={finalContainerClassName}>{children(currentValue, triggerEdit)}</div>;
  }


  return (
    <div className={finalContainerClassName}>
      <DisplayTag className={finalDisplayClassName}>{currentValue || "\u00A0"}</DisplayTag>
      <Button
        variant="ghost"
        size="icon"
        onClick={triggerEdit}
        className={cn(
          "opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity absolute p-1 h-auto md:h-6 md:w-6",
          showEditButtonAlways && "opacity-100",
          // Adjust positioning: top-0 is good, right might need to be outside or accommodate padding
          "-top-0.5 -right-0.5", // Example: slightly offset
          editButtonClassName 
        )}
        aria-label={`Edit ${label || 'content'}`}
      >
        {editIcon || <Pencil className="h-3 w-3 md:h-4 md:w-4" />}
      </Button>
    </div>
  );
}
