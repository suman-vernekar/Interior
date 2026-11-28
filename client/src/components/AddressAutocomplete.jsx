import { useEffect, useRef, useState } from 'react';
import { MapPin } from 'lucide-react';
import { apiRequest } from '../api.js';

export default function AddressAutocomplete({
  id,
  value,
  onChange,
  placeholder = 'Enter property address or city',
  required = false,
}) {
  const [suggestions, setSuggestions] = useState([]);
  const [open, setOpen] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  function handleInputChange(nextVal) {
    onChange(nextVal);
    if (timerRef.current) clearTimeout(timerRef.current);

    if (nextVal.trim().length < 3) {
      setSuggestions([]);
      setOpen(false);
      return;
    }

    timerRef.current = setTimeout(async () => {
      try {
        const data = await apiRequest('/api/places/autocomplete', {
          method: 'POST',
          body: { input: nextVal },
        });
        const list = data.suggestions || [];
        setSuggestions(list);
        setOpen(list.length > 0);
      } catch {
        setSuggestions([]);
      }
    }, 300);
  }

  return (
    <div style={{ position: 'relative' }}>
      <input
        id={id}
        className="form-control"
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => handleInputChange(e.target.value)}
        onFocus={() => {
          if (suggestions.length > 0) setOpen(true);
        }}
        onBlur={() => setTimeout(() => setOpen(false), 160)}
        autoComplete="off"
        required={required}
      />
      {open && suggestions.length > 0 && (
        <ul
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            zIndex: 40,
            listStyle: 'none',
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: '10px',
            marginTop: '4px',
            boxShadow: 'var(--shadow)',
            maxHeight: '220px',
            overflowY: 'auto',
          }}
        >
          {suggestions.map((item) => (
            <li key={item.placeId || item.text}>
              <button
                type="button"
                onMouseDown={(e) => {
                  e.preventDefault();
                  onChange(item.text);
                  setOpen(false);
                }}
                style={{
                  width: '100%',
                  textAlign: 'left',
                  padding: '0.6rem 0.85rem',
                  background: 'transparent',
                  border: 'none',
                  borderBottom: '1px solid var(--border)',
                  fontSize: '0.88rem',
                  color: 'var(--ink)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                }}
              >
                <MapPin size={14} color="var(--forest)" style={{ flexShrink: 0 }} />
                <span>{item.text}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
