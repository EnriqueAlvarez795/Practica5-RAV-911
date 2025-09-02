import React, { useState, useRef } from "react";
import WordSearch from "./components/WordSearch";
import Result from "./components/Result";

const App: React.FC = () => {
    const [paragraph, setParagraph] = useState("");
    const [searchWord, setSearchWord] = useState("");
    const [highlightedHTML, setHighlightedHTML] = useState("");
    const [count, setCount] = useState(0);

    const editorRef = useRef<HTMLDivElement>(null);

    const normalize = (str: string) =>
        str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

    const handleSearch = () => {
        if (!searchWord) return;
        const normalizedWord = normalize(searchWord);
        const tokens = paragraph.split(/(\s+)/);

        let newHighlightedHTML = "";
        let matchCount = 0;

        tokens.forEach((token) => {
            const cleanToken = token.replace(/^[.,;:!?()"]+|[.,;:!?()"]+$/g, "");
            if (normalize(cleanToken) === normalizedWord) {
                newHighlightedHTML += `<mark class="fade-highlight">${token}</mark>`;
                matchCount++;
            } else {
                newHighlightedHTML += token;
            }
        });

        setHighlightedHTML(newHighlightedHTML);
        setCount(matchCount);

        if (editorRef.current) editorRef.current.innerHTML = newHighlightedHTML;
    };

    const handleInput = () => {
        if (editorRef.current) setParagraph(editorRef.current.innerText);
    };

    return (
        <div
            style={{
                minHeight: "100vh",
                padding: "20px",
                background: "linear-gradient(135deg, #d3d3d3, #a9a9a9)", // fondo degradado plomo
                display: "flex",
                justifyContent: "center",
                alignItems: "center", // centra verticalmente
            }}
        >
            <div
                style={{
                    fontFamily: "Arial, sans-serif",
                    maxWidth: "700px",
                    width: "100%",
                    padding: "20px",
                    borderRadius: "12px",
                    boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
                    backgroundColor: "#ffffff",
                    color: "#000",
                }}
            >
                <h1 style={{ textAlign: "center", marginBottom: "30px" }}>
                    Buscador de Palabras 🔎
                </h1>

                <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                    <WordSearch
                        value={searchWord}
                        onChange={setSearchWord}
                        onSearch={handleSearch}
                    />

                    <div
                        ref={editorRef}
                        contentEditable
                        suppressContentEditableWarning
                        onInput={handleInput}
                        style={{
                            width: "100%",
                            minHeight: "120px",
                            border: "1px solid #ccc",
                            borderRadius: "10px",
                            padding: "12px",
                            fontSize: "16px",
                            lineHeight: "1.6",
                            outline: "none",
                            whiteSpace: "pre-wrap",
                            wordWrap: "break-word",
                        }}
                    />
                </div>

                <Result searchWord={searchWord} count={count} />

                <style>
                    {`
            .fade-highlight {
              background-color: #ffe066;
              font-weight: 600;
              border-radius: 3px;
              animation: fadeInHighlight 0.5s ease forwards;
            }

            @keyframes fadeInHighlight {
              0% { background-color: transparent; }
              100% { background-color: #ffe066; }
            }
          `}
                </style>
            </div>
        </div>
    );
};

export default App;
