import React, { CSSProperties } from "react";

interface TextInputProps {
    value: string;
    onChange: (value: string) => void;
    style?: CSSProperties;
}

const TextInput: React.FC<TextInputProps> = ({ value, onChange, style }) => {
    return (
        <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            rows={6}
            placeholder="Escribe o pega un párrafo aquí..."
            style={{
                width: "100%",
                padding: "12px",
                borderRadius: "10px",
                border: "1px solid #ddd",
                fontSize: "16px",
                fontFamily: "Arial, sans-serif",
                lineHeight: "1.6",
                resize: "vertical",
                ...style,
            }}
        />
    );
};

export default TextInput;
