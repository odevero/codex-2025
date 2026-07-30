
"use client";

import { useState, useEffect } from 'react';
import type { ResumeData as ResumeDataType, ResumeContact } from '@/lib/resume-data';
import { Mail, Phone, Linkedin, Github, Globe, Pencil } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useTheme } from '@/context/theme-context';
import { EditableField } from './editable-field';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface ResumeHeaderDisplayProps {
  initialData: Pick<ResumeDataType, 'name' | 'jobTitle' | 'contact'>;
  onNameSave: (newName: string) => void;
  onJobTitleSave: (newJobTitle: string) => void;
  onContactChange: <K extends keyof ResumeContact>(field: K, value: ResumeContact[K]) => void;
}

const SoundcloudIcon = () => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 200 125" 
    fill="currentColor" 
    className="h-4 w-4 mr-1.5"
    aria-hidden="true"
  >
    <path d="M60.7,96.5c-13.7,0-24.9-11.1-24.9-24.9c0-11.3,7.6-20.8,18-24c-0.4-1.3-0.6-2.7-0.6-4.1c0-13.7,11.1-24.9,24.9-24.9   c7.6,0,14.3,3.3,18.9,8.7c3.9-1.1,8.1-1.7,12.4-1.7c18.4,0,33.4,15,33.4,33.4c0,0.8-0.1,1.6-0.1,2.4c10.1,2.7,17.6,12.2,17.6,23.6   c0,13.7-11.1,24.9-24.9,24.9H60.7z M17.4,98.2v-3.8H0v3.8H17.4z M26.1,98.2v-10H21v10H26.1z M34.7,98.2v-16.3H29.6v16.3H34.7z    M43.4,98.2V75.6H38.3v22.6H43.4z M52.1,98.2v-12.5H47v12.5H52.1z"/>
  </svg>
);


export function ResumeHeaderDisplay({ 
  initialData, 
  onNameSave, 
  onJobTitleSave,
  onContactChange 
}: ResumeHeaderDisplayProps) {
  const { isArtistModeActive } = useTheme();
  const soundCloudProfileUrl = "https://soundcloud.com/orso-de-vero";
  const soundCloudTracksUrl = `${soundCloudProfileUrl}/tracks`;

  const [name, setName] = useState(initialData.name);
  const [jobTitle, setJobTitle] = useState(initialData.jobTitle);
  const [contact, setContact] = useState(initialData.contact);

  useEffect(() => {
    setName(initialData.name);
  }, [initialData.name]);
  
  useEffect(() => {
    setJobTitle(initialData.jobTitle);
  }, [initialData.jobTitle]);

  useEffect(() => {
    setContact(initialData.contact);
  }, [initialData.contact]);
  
  return (
    <Card className={cn("mb-8 shadow-lg animate-slide-in-up relative z-[25]")} style={{animationDelay: '0.1s'}}>
      <CardHeader className="bg-primary/5 rounded-t-lg p-6">
        <EditableField
          initialValue={name}
          onSave={onNameSave}
          fieldType="input"
          label="Edit Name"
          displayAs="div"
          containerClassName="w-full"
          displayClassName="font-headline text-3xl md:text-4xl text-primary text-center resume-header-title"
          editButtonClassName="-top-1 -right-2 md:-right-3 md:-top-0"
        />
         <EditableField
          initialValue={jobTitle}
          onSave={onJobTitleSave}
          fieldType="input"
          label="Edit Job Title"
          displayAs="div"
          className="mt-1"
          containerClassName="w-full"
          displayClassName="text-center text-xl text-foreground/80 font-body resume-header-subtitle"
          editButtonClassName="-top-1 -right-2 md:-right-3 md:-top-0"
        />
      </CardHeader>
      <CardContent className="p-6">
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-foreground/90">
          {contact.email && (
             <div className="flex items-center group">
                <Mail className="h-4 w-4 mr-1.5 shrink-0" />
                <EditableField
                    initialValue={contact.email}
                    onSave={(newValue) => onContactChange('email', newValue)}
                    label="Edit Email"
                    displayClassName="hover:text-primary transition-colors break-all"
                    inputClassName="w-auto min-w-[200px]"
                    editButtonClassName="h-5 w-5 p-0.5"
                />
            </div>
          )}
          {contact.phone && (
            <div className="flex items-center group">
              <Phone className="h-4 w-4 mr-1.5 shrink-0" /> 
              <EditableField
                initialValue={contact.phone}
                onSave={(newValue) => onContactChange('phone', newValue)}
                label="Edit Phone"
                displayClassName="hover:text-primary transition-colors"
                editButtonClassName="h-5 w-5 p-0.5"
              />
            </div>
          )}
          {contact.blog && (
            <div className="flex items-center group">
              <Globe className="h-4 w-4 mr-1.5 shrink-0" />
              <EditableField
                initialValue={contact.blog}
                onSave={(newValue) => onContactChange('blog', newValue)}
                label="Edit Blog URL"
                displayClassName="hover:text-primary transition-colors"
                inputClassName="w-auto min-w-[150px]"
                editButtonClassName="h-5 w-5 p-0.5"
              >
                {(currentValue) => (
                  <a href={currentValue.startsWith('http') ? currentValue : `https://${currentValue}`} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                    The Tech Lighthouse Blog
                  </a>
                )}
              </EditableField>
            </div>
          )}

          {isArtistModeActive ? (
            <a href={soundCloudTracksUrl} target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-primary transition-colors">
              <SoundcloudIcon /> {soundCloudProfileUrl}
            </a>
          ) : (
            contact.linkedin && (
              <div className="flex items-center group">
                <Linkedin className="h-4 w-4 mr-1.5 shrink-0" />
                <EditableField
                    initialValue={contact.linkedin.replace(/^(https?:\/\/)?(www\.)?linkedin\.com\/in\//, '')}
                    onSave={(newValue) => onContactChange('linkedin', `linkedin.com/in/${newValue}`)}
                    label="Edit LinkedIn profile (e.g., username)"
                    displayClassName="hover:text-primary transition-colors"
                    inputClassName="w-auto min-w-[150px]"
                    editButtonClassName="h-5 w-5 p-0.5"
                >
                  {(currentValue) => (
                     <a href={`https://${contact.linkedin}`} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                        {currentValue}
                     </a>
                  )}
                </EditableField>
              </div>
            )
          )}

          {contact.github && (
            <div className="flex items-center group">
                <Github className="h-4 w-4 mr-1.5 shrink-0" />
                <EditableField
                    initialValue={contact.github.replace(/^(https?:\/\/)?(www\.)?github\.com\//, '')}
                    onSave={(newValue) => onContactChange('github', `github.com/${newValue}`)}
                    label="Edit GitHub profile (e.g., username)"
                    displayClassName="hover:text-primary transition-colors"
                    inputClassName="w-auto min-w-[100px]"
                    editButtonClassName="h-5 w-5 p-0.5"
                >
                  {(currentValue) => (
                     <a href={`https://${contact.github}`} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                        {currentValue}
                     </a>
                  )}
                </EditableField>
            </div>
          )}
          {contact.portfolio && (
            <div className="flex items-center group">
                <Globe className="h-4 w-4 mr-1.5 shrink-0" />
                 <EditableField
                    initialValue={contact.portfolio}
                    onSave={(newValue) => onContactChange('portfolio', newValue)}
                    label="Edit Portfolio URL"
                    displayClassName="hover:text-primary transition-colors"
                    inputClassName="w-auto min-w-[150px]"
                    editButtonClassName="h-5 w-5 p-0.5"
                >
                    {(currentValue) => (
                        <a href={currentValue.startsWith('http') ? currentValue : `https://${currentValue}`} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                            Portfolio
                        </a>
                    )}
                </EditableField>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
