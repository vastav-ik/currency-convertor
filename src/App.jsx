import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import useCurrencyInfo from "./hooks/useCurrencyInfo.js";
import { InputBox } from "./components/index.js";

function App() {
  const [amount, setAmount] = useState(0);
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("inr");
  const [convertedAmount, setConvertedAmount] = useState(0);

  const currencyInfo = useCurrencyInfo(from);
  const options = Object.keys(currencyInfo);

  const swap = () => {
    setFrom(to);
    setTo(from);
    setConvertedAmount(amount);
    setAmount(convertedAmount);
  };

  const convert = () => {
    setConvertedAmount(amount * currencyInfo[to]);
  };

  return (
    <div
      className="   w-full text-white h-screen flex flex-wrap bg-cover bg-no-repeat justify-center items-center"
      style={{
        backgroundImage: `url("https://images.pexels.com/photos/159888/pexels-photo-159888.jpeg")`,
      }}
    >
      <div className="w-full">
        <div className="w-full max-w-md mx-auto border border-gray-60 rounded-lg p-5 backdrop-blur-sm bg-white/30">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              convert();
            }}
          >
            <div className="w-full mb-1">
              <InputBox
                label="from"
                amount={amount}
                onAmountChange={(amount) => setAmount(amount)}
                currency={options}
                selectedCurrency={from}
                onCurrencyChange={(currency) => setFrom(currency)}
              ></InputBox>
            </div>
            <div className="relative w-full h-0.5">
              <button
                type="button"
                onClick={swap}
                className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white rounded-full p-1 border border-gray-300 hover:bg-gray-100"
              >
                swap
              </button>
            </div>
            <div className="w-full mb-1">
              <InputBox
                label="to"
                amount={convertedAmount}
                amountdisabled={true}
                onAmountChange={(amount) => setAmount(amount)}
                currency={options}
                selectedCurrency={to}
                onCurrencyChange={(currency) => setTo(currency)}
              ></InputBox>
            </div>
            <button
              type="submit"
              className="w-full mt-2 py-2 px-4 border border-gray-300 hover:bg-gray-100 rounded-lg"
            >
              Convert {amount} {from.toUpperCase()} to {to.toUpperCase()}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;
