
'use client';

import type { Dispatch, SetStateAction } from 'react';
import { useCallback } from 'react';
import type { ResumeEntry, ResumeEducation, ResumeContact, ResumeData } from '@/lib/resume-data';
import { ResumeHeaderDisplay } from '@/components/resume/resume-header-display';
import { ResumeSection } from '@/components/resume/resume-section';
import { ScrollText, Briefcase, GraduationCap, Sparkles, Archive, Pencil, PlusCircle, Trash2 } from 'lucide-react';
import { EditableField } from '@/components/resume/editable-field';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface ResumeDisplayProps {
  currentData: ResumeData;
  onResumeDataChange: Dispatch<SetStateAction<ResumeData>>;
  areAllSectionsOpen: boolean; // New prop
}

const renderEntryDetails = (
  entry: ResumeEntry,
  sectionType: 'experience' | 'projects',
  entryIndex: number,
  onDetailChange: (
    section: 'experience' | 'projects',
    entryIdx: number,
    field: keyof ResumeEntry,
    value: string
  ) => void
) => {
  const detailsToRender: { label: string; field: keyof ResumeEntry; value: string[] | undefined }[] = [
    { label: 'Tools', field: 'tools', value: entry.tools },
    { label: 'Languages', field: 'programmingLanguages', value: entry.programmingLanguages },
    { label: 'Methodologies', field: 'methodologies', value: entry.methodologies },
  ];

  return (
    <>
      {detailsToRender.map(detailItem =>
        detailItem.value && detailItem.value.length > 0 ? (
          <div key={detailItem.field} className="mt-1">
            <EditableField
              initialValue={detailItem.value.join(', ')}
              onSave={(newValue) => onDetailChange(sectionType, entryIndex, detailItem.field, newValue)}
              fieldType="textarea"
              label={`Edit ${detailItem.label} (comma-separated)`}
              displayAs="p"
              displayClassName="text-sm text-muted-foreground"
              containerClassName="w-full"
              textareaClassName="min-h-[40px] text-xs"
              editButtonClassName="h-5 w-5 p-0.5"
            >
              {(currentValue) => (
                <p className="text-sm text-muted-foreground">
                  <span className="font-semibold">{detailItem.label}:</span> {currentValue}
                </p>
              )}
            </EditableField>
          </div>
        ) : (
          <div key={`${detailItem.field}-add`} className="mt-1 group relative">
             <span className="text-sm text-muted-foreground font-semibold">{detailItem.label}:</span>
             <Button
                variant="ghost"
                size="icon"
                onClick={() => onDetailChange(sectionType, entryIndex, detailItem.field, '')} 
                className="ml-1 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity h-5 w-5 p-0.5 inline-flex items-center justify-center"
                aria-label={`Add ${detailItem.label}`}
             >
                <PlusCircle className="h-3 w-3" />
             </Button>
          </div>
        )
      )}
    </>
  );
};


export function ResumeDisplay({ currentData, onResumeDataChange, areAllSectionsOpen }: ResumeDisplayProps) {

  const handleNameSave = useCallback((newName: string) => {
    onResumeDataChange(prev => ({ ...prev, name: newName }));
  }, [onResumeDataChange]);

  const handleJobTitleSave = useCallback((newJobTitle: string) => {
    onResumeDataChange(prev => ({ ...prev, jobTitle: newJobTitle }));
  }, [onResumeDataChange]);
  
  const handleContactChange = useCallback(<K extends keyof ResumeContact>(field: K, value: ResumeContact[K]) => {
    onResumeDataChange(prev => ({
      ...prev,
      contact: {
        ...prev.contact,
        [field]: value,
      },
    }));
  }, [onResumeDataChange]);

  const handleSummarySave = useCallback((newSummary: string) => {
    onResumeDataChange(prev => ({ ...prev, summary: newSummary }));
  }, [onResumeDataChange]);

  const handleSkillsSave = useCallback((newSkillsString: string) => {
    const newSkillsArray = newSkillsString.split(',').map(s => s.trim()).filter(s => s);
    onResumeDataChange(prev => ({ ...prev, skills: newSkillsArray }));
  }, [onResumeDataChange]);

  const handleGenericEntryChange = useCallback(<T extends ResumeEntry | ResumeEducation>(
    section: 'experience' | 'projects' | 'education',
    entryIndex: number,
    field: keyof T,
    newValue: string
  ) => {
    onResumeDataChange(prev => {
      const sectionData = [...(prev[section] as T[])];
      const updatedItem = { ...sectionData[entryIndex] };
      
      if ((field === 'tools' || field === 'programmingLanguages' || field === 'methodologies') && 'tools' in updatedItem) {
         (updatedItem as ResumeEntry)[field as keyof ResumeEntry] = newValue.split(',').map(s => s.trim()).filter(s => s);
      } else {
        (updatedItem as any)[field] = newValue;
      }
      
      sectionData[entryIndex] = updatedItem;
      return { ...prev, [section]: sectionData };
    });
  }, [onResumeDataChange]);

  const handleDescriptionItemChange = useCallback((
    section: 'experience' | 'projects' | 'education',
    entryIndex: number,
    descIndex: number,
    newValue: string
  ) => {
    onResumeDataChange(prev => {
      const sectionData = [...(prev[section] as Array<ResumeEntry | ResumeEducation>)];
      const entryToUpdate = { ...sectionData[entryIndex] };

      if ('description' in entryToUpdate && Array.isArray(entryToUpdate.description)) {
        const newDescription = [...entryToUpdate.description];
        newDescription[descIndex] = newValue;
        entryToUpdate.description = newDescription;
      } else if ('details' in entryToUpdate && Array.isArray(entryToUpdate.details)) {
        const newDetails = [...entryToUpdate.details];
        newDetails[descIndex] = newValue;
        entryToUpdate.details = newDetails;
      }
      
      sectionData[entryIndex] = entryToUpdate;
      return { ...prev, [section]: sectionData };
    });
  }, [onResumeDataChange]);
  
  const addDescriptionItem = useCallback((section: 'experience' | 'projects' | 'education', entryIndex: number) => {
    onResumeDataChange(prev => {
      const sectionData = [...(prev[section] as Array<ResumeEntry | ResumeEducation>)];
      const entryToUpdate = { ...sectionData[entryIndex] };

      if ('description' in entryToUpdate && Array.isArray(entryToUpdate.description)) {
        entryToUpdate.description = [...entryToUpdate.description, 'New item'];
      } else if ('details' in entryToUpdate && Array.isArray(entryToUpdate.details)) {
         entryToUpdate.details = [...entryToUpdate.details, 'New detail'];
      }
      sectionData[entryIndex] = entryToUpdate;
      return { ...prev, [section]: sectionData };
    });
  }, [onResumeDataChange]);

  const removeDescriptionItem = useCallback((section: 'experience' | 'projects' | 'education', entryIndex: number, descIndex: number) => {
     onResumeDataChange(prev => {
      const sectionData = [...(prev[section] as Array<ResumeEntry | ResumeEducation>)];
      const entryToUpdate = { ...sectionData[entryIndex] };

      if ('description' in entryToUpdate && Array.isArray(entryToUpdate.description)) {
        entryToUpdate.description = entryToUpdate.description.filter((_, i) => i !== descIndex);
      } else if ('details' in entryToUpdate && Array.isArray(entryToUpdate.details)) {
        entryToUpdate.details = entryToUpdate.details.filter((_, i) => i !== descIndex);
      }
      
      sectionData[entryIndex] = entryToUpdate;
      return { ...prev, [section]: sectionData };
    });
  }, [onResumeDataChange]);


  return (
    <div className="space-y-8 py-8">
      <ResumeHeaderDisplay 
        initialData={{ 
          name: currentData.name,
          jobTitle: currentData.jobTitle,
          contact: currentData.contact,
        }} 
        onNameSave={handleNameSave}
        onJobTitleSave={handleJobTitleSave}
        onContactChange={handleContactChange}
      />

      <ResumeSection title="Summary" icon={<ScrollText className="h-6 w-6" />} animationDelay="0.2s" defaultOpen={areAllSectionsOpen}>
        <EditableField 
          initialValue={currentData.summary} 
          onSave={handleSummarySave} 
          fieldType="textarea" 
          displayAs="p" 
          displayClassName="text-foreground/90 leading-relaxed whitespace-pre-line"
          label="Edit Summary"
          textareaClassName="min-h-[100px]"
          containerClassName="w-full"
        />
      </ResumeSection>

      {['experience', 'projects'].map(sectionType => {
        const data = sectionType === 'experience' ? currentData.experience : currentData.projects;
        if (sectionType === 'projects' && (!data || data.length === 0)) return null;
        
        const title = sectionType === 'experience' ? "Experience" : "Personal Projects";
        const icon = sectionType === 'experience' ? <Briefcase className="h-6 w-6" /> : <Archive className="h-6 w-6" />;
        const delay = sectionType === 'experience' ? "0.3s" : "0.35s";

        return (
          <ResumeSection key={sectionType} title={title} icon={icon} animationDelay={delay} defaultOpen={areAllSectionsOpen}>
            <div className="space-y-6">
              {(data as ResumeEntry[]).map((entry, index) => (
                <div key={index} className="border-l-4 border-primary/50 pl-4 py-2 bg-card rounded">
                  <EditableField
                    initialValue={entry.title}
                    onSave={(newValue) => handleGenericEntryChange(sectionType as 'experience' | 'projects', index, 'title', newValue)}
                    displayAs="h3"
                    displayClassName="font-semibold text-lg text-foreground"
                    label={`Edit ${sectionType} Title`}
                    editButtonClassName="h-5 w-5 p-0.5"
                  />
                  <EditableField
                    initialValue={entry.organization}
                    onSave={(newValue) => handleGenericEntryChange(sectionType as 'experience' | 'projects', index, 'organization', newValue)}
                    displayAs="p"
                    displayClassName="text-md text-primary"
                    label={`Edit ${sectionType} Organization`}
                    editButtonClassName="h-5 w-5 p-0.5"
                  />
                  {entry.location && (
                    <EditableField
                        initialValue={entry.location}
                        onSave={(newValue) => handleGenericEntryChange(sectionType as 'experience' | 'projects', index, 'location', newValue)}
                        displayAs="p"
                        displayClassName="text-md text-primary inline-block"
                        label={`Edit ${sectionType} Location`}
                        editButtonClassName="h-5 w-5 p-0.5"
                    >
                        {(currentValue) => <p className="text-md text-primary">({currentValue})</p>}
                    </EditableField>
                  )}
                  <EditableField
                    initialValue={entry.dates}
                    onSave={(newValue) => handleGenericEntryChange(sectionType as 'experience' | 'projects', index, 'dates', newValue)}
                    displayAs="p"
                    displayClassName="text-sm text-muted-foreground mb-2"
                    label={`Edit ${sectionType} Dates`}
                    editButtonClassName="h-5 w-5 p-0.5"
                  />
                  <ul className="list-disc list-outside ml-5 space-y-1 text-foreground/80">
                    {entry.description.map((desc, i) => (
                      <li key={i} className="group/desc-item relative">
                        <EditableField
                          initialValue={desc}
                          onSave={(newValue) => handleDescriptionItemChange(sectionType as 'experience' | 'projects', index, i, newValue)}
                          displayAs="span" 
                          fieldType="textarea"
                          label="Edit description point"
                          textareaClassName="text-xs w-full min-h-[50px]"
                          containerClassName="w-[calc(100%-20px)]" 
                          editButtonClassName="h-4 w-4 p-0 -top-1 -right-1"
                        />
                         <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeDescriptionItem(sectionType as 'experience' | 'projects', index, i)}
                            className="ml-2 opacity-0 group-hover/desc-item:opacity-100 focus:opacity-100 transition-opacity absolute top-0 right-0 h-5 w-5 p-0.5"
                            aria-label="Remove description point"
                          >
                            <Trash2 className="h-3 w-3 text-destructive" />
                          </Button>
                      </li>
                    ))}
                     <li>
                        <Button variant="ghost" size="sm" onClick={() => addDescriptionItem(sectionType as 'experience' | 'projects', index)} className="text-primary hover:text-primary/80 mt-1">
                            <PlusCircle className="h-4 w-4 mr-1" /> Add Description
                        </Button>
                    </li>
                  </ul>
                  {renderEntryDetails(entry, sectionType as 'experience' | 'projects', index, handleGenericEntryChange)}
                </div>
              ))}
            </div>
          </ResumeSection>
        );
      })}


      <ResumeSection title="Education & Certifications" icon={<GraduationCap className="h-6 w-6" />} animationDelay="0.4s" defaultOpen={areAllSectionsOpen}>
        <div className="space-y-4">
          {currentData.education.map((edu, index) => (
            <div key={index} className="border-l-4 border-primary/50 pl-4 py-2 bg-card rounded">
              <EditableField
                initialValue={edu.degree}
                onSave={(newValue) => handleGenericEntryChange('education', index, 'degree', newValue)}
                displayAs="h3"
                displayClassName="font-semibold text-lg text-foreground"
                label="Edit Degree/Certification Title"
                editButtonClassName="h-5 w-5 p-0.5"
              />
              <EditableField
                initialValue={edu.institution}
                onSave={(newValue) => handleGenericEntryChange('education', index, 'institution', newValue)}
                displayAs="p"
                displayClassName="text-md text-primary"
                label="Edit Institution"
                editButtonClassName="h-5 w-5 p-0.5"
              />
              <EditableField
                initialValue={edu.dates}
                onSave={(newValue) => handleGenericEntryChange('education', index, 'dates', newValue)}
                displayAs="p"
                displayClassName="text-sm text-muted-foreground mb-1"
                label="Edit Dates"
                editButtonClassName="h-5 w-5 p-0.5"
              />
              {edu.details && (
                <ul className="list-disc list-outside ml-5 space-y-0.5 text-sm text-foreground/80">
                  {edu.details.map((detail, i) => (
                     <li key={i} className="group/desc-item relative">
                        <EditableField
                          initialValue={detail}
                          onSave={(newValue) => handleDescriptionItemChange('education', index, i, newValue)}
                          displayAs="span"
                          fieldType="textarea"
                          label="Edit detail point"
                          textareaClassName="text-xs w-full min-h-[40px]"
                          containerClassName="w-[calc(100%-20px)]"
                          editButtonClassName="h-4 w-4 p-0 -top-1 -right-1"
                        />
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeDescriptionItem('education', index, i)}
                            className="ml-2 opacity-0 group-hover/desc-item:opacity-100 focus:opacity-100 transition-opacity absolute top-0 right-0 h-5 w-5 p-0.5"
                            aria-label="Remove detail point"
                          >
                            <Trash2 className="h-3 w-3 text-destructive" />
                        </Button>
                    </li>
                  ))}
                  <li>
                    <Button variant="ghost" size="sm" onClick={() => addDescriptionItem('education', index)} className="text-primary hover:text-primary/80 mt-1">
                        <PlusCircle className="h-4 w-4 mr-1" /> Add Detail
                    </Button>
                  </li>
                </ul>
              )}
            </div>
          ))}
        </div>
      </ResumeSection>

      <ResumeSection title="Skills" icon={<Sparkles className="h-6 w-6" />} animationDelay="0.5s" defaultOpen={areAllSectionsOpen}>
        <EditableField 
          initialValue={currentData.skills.join(', ')} 
          onSave={handleSkillsSave} 
          fieldType="textarea"
          label="Edit Skills (comma-separated)"
          textareaClassName="min-h-[80px]"
          className="w-full"
          editButtonClassName="h-6 w-6 p-1 -top-2 -right-2"
        >
          {(currentSkillsValue, triggerEdit) => (
            <>
              <div className="flex flex-wrap gap-2">
                {currentSkillsValue.split(',').map(s => s.trim()).filter(s => s).map((skill, index) => (
                  <Badge key={index} variant="secondary" className="text-sm px-3 py-1 bg-accent/20 text-accent-foreground hover:bg-accent/30 transition-colors">
                    {skill}
                  </Badge>
                ))}
              </div>
            </>
          )}
        </EditableField>
      </ResumeSection>
    </div>
  );
}
