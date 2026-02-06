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

interface LanguageOption {
  value: string;
  label: string;
}

const languages: LanguageOption[] = [
  { value: "english", label: "English" },
  { value: "hindi", label: "Hindi" },
  { value: "assamese", label: "Assamese" },
  { value: "bengali", label: "Bengali" },
];

export function LanguageSelector({ onLanguageChange }: LanguageSelectorProps) {
  const [selectedLanguage, setSelectedLanguage] =
    React.useState<LanguageOption>(languages[0]);
  const [isOpen, setIsOpen] = React.useState<boolean>(false);

  const handleSelect = React.useCallback(
    (value: string) => {
      const language = languages.find((lang) => lang.value === value);
      if (language) {
        setSelectedLanguage(language);
        onLanguageChange(language.label);
        setIsOpen(false);
      }
    },
    [onLanguageChange],
  );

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
          aria-label="Select language for blood report analysis"
          className="px-4 py-2 mt-2 border border-dashed border-neutral-300  text-sm text-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none"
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
