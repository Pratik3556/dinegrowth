import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';

export interface InterestOption {
  value: string;
  description: string;
}

const INTEREST_OPTIONS: InterestOption[] = [
  {
    value: 'Not sure yet',
    description: 'Help us recommend the right starting point',
  },
  {
    value: 'Digital setup',
    description: 'Website, menu and local visibility',
  },
  {
    value: 'Growth partnership',
    description: 'Campaigns, tracking and guest retention',
  },
  {
    value: 'Automation setup',
    description: 'CRM, booking reminders and WhatsApp',
  },
];

interface InterestSelectProps {
  value: string;
  onChange: (value: string) => void;
}

export function InterestSelect({ value, onChange }: InterestSelectProps) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(() =>
    Math.max(
      0,
      INTEREST_OPTIONS.findIndex((option) => option.value === value),
    ),
  );
  const containerRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const listboxId = useId();
  const labelId = useId();

  useEffect(() => {
    const idx = INTEREST_OPTIONS.findIndex((option) => option.value === value);
    if (idx !== -1) {
      setActiveIndex(idx);
    }
  }, [value]);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        containerRef.current &&
        event.target instanceof Node &&
        !containerRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [open]);

  const selectOption = (optionValue: string) => {
    onChange(optionValue);
    setOpen(false);
    triggerRef.current?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    switch (event.key) {
      case 'ArrowDown': {
        event.preventDefault();
        if (!open) {
          setOpen(true);
        } else {
          setActiveIndex((prev) => (prev + 1) % INTEREST_OPTIONS.length);
        }
        break;
      }
      case 'ArrowUp': {
        event.preventDefault();
        if (!open) {
          setOpen(true);
        } else {
          setActiveIndex(
            (prev) =>
              (prev - 1 + INTEREST_OPTIONS.length) % INTEREST_OPTIONS.length,
          );
        }
        break;
      }
      case 'Home': {
        if (open) {
          event.preventDefault();
          setActiveIndex(0);
        }
        break;
      }
      case 'End': {
        if (open) {
          event.preventDefault();
          setActiveIndex(INTEREST_OPTIONS.length - 1);
        }
        break;
      }
      case 'Enter':
      case ' ': {
        if (open) {
          event.preventDefault();
          selectOption(INTEREST_OPTIONS[activeIndex].value);
        }
        break;
      }
      case 'Escape': {
        if (open) {
          event.preventDefault();
          setOpen(false);
        }
        break;
      }
    }
  };

  const isPlaceholder = value === 'Not sure yet';

  return (
    <div
      className={`field select-field${open ? ' is-open' : ''}`}
      ref={containerRef}
    >
      <label id={labelId} htmlFor="interest">
        I&apos;m interested in
      </label>
      <input type="hidden" name="interest" value={value} />

      <div className="select-wrap">
        <button
          ref={triggerRef}
          id="interest"
          type="button"
          className={`select-trigger${open ? ' open' : ''}`}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-labelledby={`${labelId} interest`}
          aria-controls={listboxId}
          onClick={() => setOpen((prev) => !prev)}
          onKeyDown={handleKeyDown}
        >
          <span className={isPlaceholder ? 'select-value muted' : 'select-value'}>
            {value}
          </span>
          <svg
            aria-hidden="true"
            className="select-chevron"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="m6 9 6 6 6-6"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {open && (
          <ul
            id={listboxId}
            role="listbox"
            aria-labelledby={labelId}
            className="select-menu"
          >
            {INTEREST_OPTIONS.map((option, index) => {
              const selected = option.value === value;
              const highlighted = index === activeIndex;
              return (
                <li
                  key={option.value}
                  role="option"
                  aria-selected={selected}
                  className={`select-option${selected ? ' selected' : ''}${
                    highlighted ? ' active' : ''
                  }`}
                  onMouseEnter={() => setActiveIndex(index)}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    selectOption(option.value);
                  }}
                >
                  <span className="select-option-text">
                    <span className="select-option-title">{option.value}</span>
                    <span className="select-option-desc">
                      {option.description}
                    </span>
                  </span>
                  {selected && (
                    <svg
                      aria-hidden="true"
                      className="select-check"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <path
                        d="m5 12.5 4.5 4.5L19 7.5"
                        stroke="currentColor"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
