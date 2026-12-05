
import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";

const FILTER_OPTIONS = [
  { label: "All Destinations", value: "all" },
  { label: "Domestic", value: "domestic" },
  { label: "International", value: "international" },
];

const DestinationFilter = ({
  destinations = [],
  onFilterChange,
  onSearchChange,
}) => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredDestinations = useMemo(() => {
    return destinations.filter((destination) => {
      const category = (
        destination.category || destination.type || ""
      ).toLowerCase();

      const matchesCategory =
        activeFilter === "all" ||
        category === activeFilter;

      const searchValue = searchTerm.trim().toLowerCase();

      const matchesSearch =
        !searchValue ||
        destination.name?.toLowerCase().includes(searchValue) ||
        destination.country?.toLowerCase().includes(searchValue) ||
        destination.location?.toLowerCase().includes(searchValue);

      return matchesCategory && matchesSearch;
    });
  }, [destinations, activeFilter, searchTerm]);

  const handleFilterChange = (value) => {
    setActiveFilter(value);
    onFilterChange?.(value);
  };

  const handleSearchChange = (value) => {
    setSearchTerm(value);
    onSearchChange?.(value);
  };

  const clearSearch = () => {
    handleSearchChange("");
  };

  return (
    <>
      <style>{`
        .destination-filter {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 22px;
          width: 100%;
          margin-bottom: 36px;
        }

        .destination-filter__tabs {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 10px;
        }

        .destination-filter__tab {
          padding: 12px 22px;
          border: 1px solid var(--border-color);
          border-radius: 30px;
          background: transparent;
          color: var(--text-muted);
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .destination-filter__tab:hover {
          border-color: var(--gold);
          color: var(--navy);
        }

        .destination-filter__tab.active {
          border-color: var(--navy);
          background: var(--navy);
          color: var(--white);
        }

        .destination-filter__search {
          display: flex;
          align-items: center;
          gap: 10px;
          width: 260px;
          min-height: 46px;
          padding: 0 15px;
          border: 1px solid var(--border-color);
          border-radius: 30px;
          background: var(--white);
          color: var(--text-muted);
          transition: border-color 0.3s ease;
        }

        .destination-filter__search:focus-within {
          border-color: var(--gold);
        }

        .destination-filter__search input {
          width: 100%;
          min-width: 0;
          border: none;
          outline: none;
          background: transparent;
          color: var(--text-dark);
          font-size: 13px;
        }

        .destination-filter__search input::placeholder {
          color: var(--text-muted);
        }

        .destination-filter__clear {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 4px;
          border: none;
          background: transparent;
          color: var(--text-muted);
          cursor: pointer;
        }

        .destination-filter__clear:hover {
          color: var(--navy);
        }

        @media (max-width: 768px) {
          .destination-filter {
            flex-direction: column;
            align-items: stretch;
            gap: 16px;
            margin-bottom: 28px;
          }

          .destination-filter__tabs {
            justify-content: center;
          }

          .destination-filter__search {
            width: 100%;
          }
        }

        @media (max-width: 480px) {
          .destination-filter__tabs {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 7px;
          }

          .destination-filter__tab {
            padding: 11px 7px;
            font-size: 11px;
            white-space: nowrap;
          }
        }
      `}</style>

      <div className="destination-filter">
        <div
          className="destination-filter__tabs"
          role="group"
          aria-label="Filter destinations"
        >
          {FILTER_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              className={`destination-filter__tab ${
                activeFilter === option.value ? "active" : ""
              }`}
              onClick={() => handleFilterChange(option.value)}
              aria-pressed={activeFilter === option.value}
            >
              {option.label}
            </button>
          ))}
        </div>

        <div className="destination-filter__search">
          <Search size={17} aria-hidden="true" />

          <input
            type="search"
            placeholder="Search destinations..."
            value={searchTerm}
            onChange={(event) =>
              handleSearchChange(event.target.value)
            }
            aria-label="Search destinations"
          />

          {searchTerm && (
            <button
              type="button"
              className="destination-filter__clear"
              onClick={clearSearch}
              aria-label="Clear search"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>
    </>
  );
};

export default DestinationFilter;
