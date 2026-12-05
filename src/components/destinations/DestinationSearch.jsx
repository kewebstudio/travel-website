
import { useState } from "react";
import { Search, X } from "lucide-react";

const DestinationSearch = ({
  value,
  onChange,
  placeholder = "Where would you like to go?",
  resultCount,
  showResultCount = false,
  className = "",
}) => {
  const [internalValue, setInternalValue] = useState("");

  const isControlled = value !== undefined;
  const searchValue = isControlled ? value : internalValue;

  const handleChange = (event) => {
    const newValue = event.target.value;

    if (!isControlled) {
      setInternalValue(newValue);
    }

    onChange?.(newValue);
  };

  const clearSearch = () => {
    if (!isControlled) {
      setInternalValue("");
    }

    onChange?.("");
  };

  return (
    <>
      <style>{`
        .destination-search {
          width: 100%;
        }

        .destination-search__field {
          display: flex;
          align-items: center;
          gap: 12px;
          width: 100%;
          min-height: 54px;
          padding: 0 18px;
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          background: var(--white);
          color: var(--text-muted);
          transition: border-color 0.3s ease, box-shadow 0.3s ease;
        }

        .destination-search__field:focus-within {
          border-color: var(--gold);
          box-shadow: 0 0 0 3px rgba(201, 164, 92, 0.12);
        }

        .destination-search__icon {
          flex-shrink: 0;
          color: var(--gold);
        }

        .destination-search__input {
          flex: 1;
          width: 100%;
          min-width: 0;
          padding: 14px 0;
          border: none;
          outline: none;
          background: transparent;
          color: var(--text-dark);
          font-size: 14px;
        }

        .destination-search__input::placeholder {
          color: #9299A1;
        }

        .destination-search__clear {
          display: flex;
          flex-shrink: 0;
          align-items: center;
          justify-content: center;
          width: 30px;
          height: 30px;
          padding: 0;
          border: none;
          border-radius: 50%;
          background: var(--ivory);
          color: var(--text-muted);
          cursor: pointer;
          transition: background 0.2s ease, color 0.2s ease;
        }

        .destination-search__clear:hover {
          background: var(--navy);
          color: var(--white);
        }

        .destination-search__count {
          margin-top: 10px;
          color: var(--text-muted);
          font-size: 12px;
        }

        @media (max-width: 480px) {
          .destination-search__field {
            min-height: 49px;
            padding-inline: 14px;
            gap: 9px;
          }

          .destination-search__input {
            font-size: 13px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .destination-search__field,
          .destination-search__clear {
            transition: none;
          }
        }
      `}</style>

      <div className={`destination-search ${className}`}>
        <div className="destination-search__field">
          <Search
            size={19}
            className="destination-search__icon"
            aria-hidden="true"
          />

          <input
            type="search"
            className="destination-search__input"
            placeholder={placeholder}
            value={searchValue}
            onChange={handleChange}
            aria-label="Search travel destinations"
          />

          {searchValue && (
            <button
              type="button"
              className="destination-search__clear"
              onClick={clearSearch}
              aria-label="Clear search"
            >
              <X size={17} />
            </button>
          )}
        </div>

        {showResultCount && resultCount !== undefined && (
          <p className="destination-search__count" aria-live="polite">
            {resultCount} {resultCount === 1 ? "destination" : "destinations"} found
          </p>
        )}
      </div>
    </>
  );
};

export default DestinationSearch;
