"use client";

import * as React from "react";
import {
  Combobox,
  ComboboxInput,
  ComboboxContent,
  ComboboxList,
  ComboboxItem,
} from "@/components/ui/combobox";

interface LanguageSelectorProps {
  onLanguageChange: (language: string) => void;
}

const languages = [
  { value: "hindi", label: "Hindi" },
  { value: "english", label: "English" },
  { value: "assamese", label: "Assamese" },
  { value: "bengali", label: "Bengali" },
];

export function LanguageSelector({ onLanguageChange }: LanguageSelectorProps) {
  const [selectedLanguage, setSelectedLanguage] = React.useState(languages[0]);
  const [isOpen, setIsOpen] = React.useState(false);

  const handleSelect = (value: string) => {
    const language = languages.find((lang) => lang.value === value);
    if (language) {
      setSelectedLanguage(language);
      onLanguageChange(language.label);
      setIsOpen(false);
    }
  };

  return (
    <div className="w-full max-w-xs">
      <Combobox open={isOpen} onOpenChange={setIsOpen}>
        <ComboboxInput
          placeholder="Select language..."
          value={selectedLanguage.label}
          onChange={() => {}}
          readOnly
          showTrigger={true}
          showClear={false}
        />
        <ComboboxContent>
          <ComboboxList>
            {languages.map((language) => (
              <ComboboxItem
                key={language.value}
                value={language.value}
                onClick={() => handleSelect(language.value)}
              >
                {language.label}
              </ComboboxItem>
            ))}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  );
}
