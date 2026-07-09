import React from "react";

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & { className?: string };

export function Input(props: InputProps) {
  const { className = "", ...rest } = props;
  return <input className={className} {...rest} />;
}

export default Input;
