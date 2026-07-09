import React from "react";

type FieldProps = {
  orientation?: "horizontal" | "vertical";
  children: React.ReactNode;
  className?: string;
};

export function Field({ orientation = "vertical", children, className = "" }: FieldProps) {
  const base = "inline-field";
  const orientClass = orientation === "horizontal" ? "field-horizontal" : "field-vertical";

  return (
    <div className={`${base} ${orientClass} ${className}`}>
      {children}
    </div>
  );
}

export default Field;
