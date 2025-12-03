'use client';

import { useState, useEffect, useRef } from 'react';

interface MaskedInputProps {
  mask: string; // e.g., "A-999-999-999" or "999-99-9999" or "99/99/9999"
  maskChar?: string | null; // Character to show for unfilled positions
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  className?: string;
  type?: string;
}

export default function MaskedInput({
  mask,
  maskChar = null,
  value,
  onChange,
  placeholder,
  className = '',
  type = 'text',
}: MaskedInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [displayValue, setDisplayValue] = useState('');

  // Parse mask pattern
  const parseMask = (maskPattern: string) => {
    return maskPattern.split('').map((char) => {
      if (char === '9') return { type: 'digit', char: null };
      if (char === 'A' || char === 'a') return { type: 'letter', char: null };
      return { type: 'literal', char };
    });
  };

  // Format value according to mask
  const formatValue = (inputValue: string, maskPattern: string): string => {
    const pattern = parseMask(maskPattern);
    let result = '';
    let inputIndex = 0;

    for (let i = 0; i < pattern.length && inputIndex < inputValue.length; i++) {
      const patternItem = pattern[i];

      if (patternItem.type === 'literal') {
        result += patternItem.char;
        // If the next input char matches the literal, skip it
        if (inputValue[inputIndex] === patternItem.char) {
          inputIndex++;
        }
      } else if (patternItem.type === 'digit') {
        const char = inputValue[inputIndex];
        if (/\d/.test(char)) {
          result += char;
          inputIndex++;
        } else {
          break; // Stop if non-digit encountered
        }
      } else if (patternItem.type === 'letter') {
        const char = inputValue[inputIndex];
        if (/[A-Za-z]/.test(char)) {
          result += char.toUpperCase();
          inputIndex++;
        } else {
          break; // Stop if non-letter encountered
        }
      }
    }

    // Fill remaining positions with maskChar if needed
    if (maskChar !== null) {
      for (let i = result.length; i < pattern.length; i++) {
        if (pattern[i].type === 'literal') {
          result += pattern[i].char;
        } else {
          result += maskChar;
        }
      }
    } else {
      // Add remaining literals
      for (let i = result.length; i < pattern.length; i++) {
        if (pattern[i].type === 'literal') {
          result += pattern[i].char;
        }
      }
    }

    return result;
  };

  // Extract raw value (remove literals and mask chars)
  const extractRawValue = (formattedValue: string, maskPattern: string): string => {
    const pattern = parseMask(maskPattern);
    let raw = '';
    let valueIndex = 0;

    for (let i = 0; i < pattern.length && valueIndex < formattedValue.length; i++) {
      const patternItem = pattern[i];
      const char = formattedValue[valueIndex];

      if (patternItem.type === 'literal') {
        if (char === patternItem.char) {
          valueIndex++;
        }
      } else if (patternItem.type === 'digit' || patternItem.type === 'letter') {
        if (char && char !== maskChar) {
          raw += char;
          valueIndex++;
        }
      }
    }

    return raw;
  };

  useEffect(() => {
    if (value) {
      const formatted = formatValue(value, mask);
      setDisplayValue(formatted);
    } else {
      setDisplayValue('');
    }
  }, [value, mask, maskChar]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    const rawValue = extractRawValue(inputValue, mask);
    const formatted = formatValue(rawValue, mask);

    setDisplayValue(formatted);

    // Create synthetic event with raw value
    const syntheticEvent = {
      ...e,
      target: {
        ...e.target,
        value: rawValue,
      },
    } as React.ChangeEvent<HTMLInputElement>;

    onChange(syntheticEvent);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // Allow backspace, delete, arrow keys, tab, etc.
    if (
      ['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab', 'Home', 'End'].includes(e.key)
    ) {
      return;
    }

    // Prevent non-matching characters
    const pattern = parseMask(mask);
    const cursorPos = inputRef.current?.selectionStart || 0;
    const currentChar = e.key;

    // Find what type of character is expected at cursor position
    let patternIndex = 0;
    let displayIndex = 0;

    while (displayIndex < cursorPos && patternIndex < pattern.length) {
      if (pattern[patternIndex].type === 'literal') {
        displayIndex++;
      } else {
        displayIndex++;
      }
      patternIndex++;
    }

    if (patternIndex < pattern.length) {
      const expected = pattern[patternIndex];
      if (expected.type === 'digit' && !/\d/.test(currentChar)) {
        e.preventDefault();
      } else if (expected.type === 'letter' && !/[A-Za-z]/.test(currentChar)) {
        e.preventDefault();
      } else if (expected.type === 'literal' && currentChar !== expected.char) {
        // Auto-insert literal if user types the next character
        if (patternIndex + 1 < pattern.length) {
          const nextExpected = pattern[patternIndex + 1];
          if (
            (nextExpected.type === 'digit' && /\d/.test(currentChar)) ||
            (nextExpected.type === 'letter' && /[A-Za-z]/.test(currentChar))
          ) {
            // User typed the character after the literal, insert literal first
            const input = inputRef.current;
            if (input) {
              const start = input.selectionStart || 0;
              const end = input.selectionEnd || 0;
              const newValue =
                displayValue.slice(0, start) + expected.char + displayValue.slice(end);
              setDisplayValue(newValue);
              setTimeout(() => {
                input.setSelectionRange(start + 1, start + 1);
              }, 0);
            }
          }
        }
      }
    }
  };

  return (
    <input
      ref={inputRef}
      type={type}
      className={className}
      placeholder={placeholder}
      value={displayValue}
      onChange={handleChange}
      onKeyDown={handleKeyDown}
    />
  );
}

