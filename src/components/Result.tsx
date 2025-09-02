import React from "react";

interface ResultProps {
    searchWord: string;
    count: number;
}

const Result: React.FC<ResultProps> = ({ searchWord, count }) => {
    if (!searchWord) return null;

    return (
        <p style={{ marginTop: "15px", fontSize: "16px", textAlign: "center" }}>
            La palabra "<strong>{searchWord}</strong>" se encontró <strong>{count}</strong>{" "}
            {count === 1 ? "vez" : "veces"}.
        </p>
    );
};

export default Result;
