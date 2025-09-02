import React from "react";

interface WordSearchProps {
    value: string;
    onChange: (value: string) => void;
    onSearch: () => void;
}

const WordSearch: React.FC<WordSearchProps> = ({ value, onChange, onSearch }) => {
    return (
        <div style={{ display: "flex", gap: "10px" }}>
            <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="Palabra a buscar..."
                style={{
                    flex: 1,
                    padding: "10px",
                    borderRadius: "8px",
                    border: "1px solid #ccc",
                    fontSize: "16px",
                }}
            />
            <button
                onClick={onSearch}
                style={{
                    padding: "10px 15px",
                    borderRadius: "8px",
                    border: "none",
                    backgroundColor: "#4a90e2",
                    color: "white",
                    fontSize: "16px",
                    cursor: "pointer",
                }}
            >
                Buscar
            </button>
        </div>
    );
};

export default WordSearch;
