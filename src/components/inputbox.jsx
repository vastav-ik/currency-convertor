import React, { useId } from "react";

function InputBox(
  label,
  amount,
  onAmountChange,
  currency = [],
  selectedCurrency = "USD",
  onCurrencyChange,
  amountDisabled = false,
  currencyDisabled = false,
  className = ""
) {
  const id = useId();
  return (
    <div className={`bg-amber-100 p-3 rounded-lgtext-sm flex ${className}`}>
      <div className="w-1-2">
        <label
          htmlFor={id}
          className="block mb-2 text-sm font-medium text-gray-900"
        >
          {label}
        </label>
        <input
          id={id}
          type="number"
          className="outline-none w-full bg-transparentpy-1.5"
          placeholder="Amount"
          disabled={amountDisabled}
          value={amount}
          onChange={(e) =>
            onAmountChange && onAmountChange(Number(e.target.value))
          }
        />
      </div>
      <div className="w-1/2 flex flex-wrap justify-end text-right">
        <p className="text-black/40 mb-2 w-full">Currency Type</p>
        <select
          className="rounded-lg px-1 py-1 bg-gray-100 cursor-pointer outline-none text-sm text-black/80"
          disabled={currencyDisabled}
          value={selectedCurrency}
          onChange={(e) => {
            onCurrencyChange && onCurrencyChange(e.target.value);
          }}
        >
          {currency.map((cur) => (
            <option key={cur} value={cur}>
              {cur}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
export default InputBox;
