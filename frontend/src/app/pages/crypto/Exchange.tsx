// Import Dependencies
import {
  Label,
  Menu,
  MenuButton,
  MenuItem,
  MenuItems,
  Radio,
  Transition,
} from "@headlessui/react";
import { EllipsisHorizontalIcon } from "@heroicons/react/20/solid";
import clsx from "clsx";
import { Fragment, useState } from "react";
import { RadioGroup } from "@headlessui/react";
import { HiDownload, HiUpload } from "react-icons/hi";
import { ArrowsUpDownIcon } from "@heroicons/react/24/outline";

// Local Imports
import { Button, Card, Input, Select } from "@/components/ui";
import { useWallet } from '@solana/wallet-adapter-react';
import axios from 'axios';

// ----------------------------------------------------------------------

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:3000/api';

interface TokenOption {
  symbol: string;
  mint: string;
}

const POPULAR_TOKENS: TokenOption[] = [
  { symbol: "SOL", mint: "So11111111111111111111111111111111111111112" },
  { symbol: "USDC", mint: "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v" },
  { symbol: "JUP", mint: "JUPyiwrYJFskUPiHa7hkeR8PT1f5o8kK4zQ8k8k8k8k" }, // replace with real
  // Add more...
];

export function Exchange() {
  const { publicKey, signTransaction } = useWallet();
  const [mode, setMode] = useState<"send" | "receive">("send");
  const [fromToken, setFromToken] = useState<TokenOption>(POPULAR_TOKENS[0]);
  const [toToken, setToToken] = useState<TokenOption>(POPULAR_TOKENS[1]);
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleSwap = async () => {
    if (!publicKey) {
      alert("Please connect your wallet");
      return;
    }
    if (!amount) return;

    setLoading(true);
    try {
      const response = await axios.post(`${API_BASE}/strategies/swap`, {
        wallet: publicKey.toString(),
        inputMint: fromToken.mint,
        outputMint: toToken.mint,
        amount: parseFloat(amount) * 1_000_000_000, // adjust decimals
        slippageBps: 50,
      });

      setResult(response.data);

      // TODO: Sign and execute transaction on frontend using @solana/web3.js
      alert("Quote received! Ready to sign transaction.");
      console.log("Swap Order:", response.data);

    } catch (error: any) {
      console.error(error);
      alert(error.response?.data?.message || "Swap failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="px-4 pb-5 sm:px-5">
      <div className="flex min-w-0 items-center justify-between py-3">
        <h2 className="dark:text-dark-100 truncate font-medium tracking-wide text-gray-800">
          Jupiter Exchange
        </h2>
        <ActionMenu />
      </div>

      {/* Mode Toggle */}
      <div className="bg-gray-150 dark:bg-dark-800 dark:text-dark-200 rounded-lg text-gray-600">
        <RadioGroup
          value={mode}
          onChange={setMode}
          as="div"
          className="flex px-1.5 py-1"
        >
          <Radio value="send" className={({ checked }) => clsx(/* same as before */)}>
            <HiUpload className="size-4.5" />
            <Label>Send / Swap</Label>
          </Radio>
          <Radio value="receive" className={({ checked }) => clsx(/* same */)}>
            <HiDownload className="size-4.5" />
            <Label>Receive</Label>
          </Radio>
        </RadioGroup>
      </div>

      <div className="relative mt-4">
        {/* You Send */}
        <div className="pt-4">
          <p className="text-xs-plus mb-1">You send</p>
          <div className="bg-gray-150 dark:bg-dark-800 flex items-center gap-2 rounded-2xl p-1.5">
            <Select
              value={fromToken.symbol}
              onChange={(e) => {
                const selected = POPULAR_TOKENS.find(t => t.symbol === e.target.value);
                if (selected) setFromToken(selected);
              }}
              classNames={{ root: "w-full" }}
            >
              {POPULAR_TOKENS.map(t => (
                <option key={t.mint} value={t.symbol}>{t.symbol}</option>
              ))}
            </Select>
            <Input
              unstyled
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              classNames={{ input: "bg-transparent px-2 text-end" }}
              placeholder="0.00"
              type="number"
            />
          </div>
        </div>

        {/* Swap Icon */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
          <Button
            isIcon
            color="primary"
            className="mask is-hexagon size-9 shadow-lg"
            onClick={() => {
              const temp = fromToken;
              setFromToken(toToken);
              setToToken(temp);
            }}
          >
            <ArrowsUpDownIcon className="size-5" />
          </Button>
        </div>

        {/* You Receive */}
        <div className="pt-4">
          <p className="text-xs-plus mb-1">You receive</p>
          <div className="bg-gray-150 dark:bg-dark-800 flex items-center gap-2 rounded-2xl p-1.5">
            <Select
              value={toToken.symbol}
              onChange={(e) => {
                const selected = POPULAR_TOKENS.find(t => t.symbol === e.target.value);
                if (selected) setToToken(selected);
              }}
              classNames={{ root: "w-full" }}
            >
              {POPULAR_TOKENS.map(t => (
                <option key={t.mint} value={t.symbol}>{t.symbol}</option>
              ))}
            </Select>
            <Input
              unstyled
              classNames={{ input: "bg-transparent px-2 text-end" }}
              placeholder="0.00"
              type="text"
              disabled
            />
          </div>
        </div>
      </div>

      <Button
        color="primary"
        className="mt-6 h-11 w-full text-base font-semibold"
        onClick={handleSwap}
        disabled={loading || !publicKey}
      >
        {loading ? "Getting Best Price..." : `Swap via Jupiter`}
      </Button>

      {result && (
        <div className="mt-4 text-xs text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30 p-3 rounded-xl">
          Quote received! Check console for details.
        </div>
      )}
    </Card>
  );
}

function ActionMenu() {
  return (
    <Menu
      as="div"
      className="relative inline-block text-left ltr:-mr-1.5 rtl:-ml-1.5"
    >
      <MenuButton
        as={Button}
        variant="flat"
        isIcon
        className="size-8 rounded-full"
      >
        <EllipsisHorizontalIcon className="size-5" />
      </MenuButton>
      <Transition
        as={Fragment}
        enter="transition ease-out"
        enterFrom="opacity-0 translate-y-2"
        enterTo="opacity-100 translate-y-0"
        leave="transition ease-in"
        leaveFrom="opacity-100 translate-y-0"
        leaveTo="opacity-0 translate-y-2"
      >
        <MenuItems className="dark:border-dark-500 dark:bg-dark-700 absolute z-100 mt-1.5 min-w-[10rem] rounded-lg border border-gray-300 bg-white py-1 shadow-lg shadow-gray-200/50 outline-hidden focus-visible:outline-hidden ltr:right-0 rtl:left-0 dark:shadow-none">
          <MenuItem>
            {({ focus }) => (
              <button
                className={clsx(
                  "flex h-9 w-full items-center px-3 tracking-wide outline-hidden transition-colors",
                  focus &&
                    "dark:bg-dark-600 dark:text-dark-100 bg-gray-100 text-gray-800",
                )}
              >
                <span>Action</span>
              </button>
            )}
          </MenuItem>
          <MenuItem>
            {({ focus }) => (
              <button
                className={clsx(
                  "flex h-9 w-full items-center px-3 tracking-wide outline-hidden transition-colors",
                  focus &&
                    "dark:bg-dark-600 dark:text-dark-100 bg-gray-100 text-gray-800",
                )}
              >
                <span>Another action</span>
              </button>
            )}
          </MenuItem>
          <MenuItem>
            {({ focus }) => (
              <button
                className={clsx(
                  "flex h-9 w-full items-center px-3 tracking-wide outline-hidden transition-colors",
                  focus &&
                    "dark:bg-dark-600 dark:text-dark-100 bg-gray-100 text-gray-800",
                )}
              >
                <span>Other action</span>
              </button>
            )}
          </MenuItem>

          <hr className="border-gray-150 dark:border-dark-500 mx-3 my-1.5 h-px" />

          <MenuItem>
            {({ focus }) => (
              <button
                className={clsx(
                  "flex h-9 w-full items-center px-3 tracking-wide outline-hidden transition-colors",
                  focus &&
                    "dark:bg-dark-600 dark:text-dark-100 bg-gray-100 text-gray-800",
                )}
              >
                <span>Separated action</span>
              </button>
            )}
          </MenuItem>
        </MenuItems>
      </Transition>
    </Menu>
  );
}
