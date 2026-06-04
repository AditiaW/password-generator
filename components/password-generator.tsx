"use client";

import { useState } from "react";
import { Copy, RefreshCw, Check } from "lucide-react";

interface PasswordOptions {
  length: number;
  includeUppercase: boolean;
  includeLowercase: boolean;
  includeNumbers: boolean;
  includeSymbols: boolean;
}

export function PasswordGenerator() {
  const [password, setPassword] = useState("");
  const [copied, setCopied] = useState(false);
  const [options, setOptions] = useState<PasswordOptions>({
    length: 16,
    includeUppercase: true,
    includeLowercase: true,
    includeNumbers: true,
    includeSymbols: true,
  });

  const generatePassword = () => {
    const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lowercase = "abcdefghijklmnopqrstuvwxyz";
    const numbers = "0123456789";
    const symbols = "!@#$%^&*()_+-=[]{}|;:,.<>?";

    let chars = "";
    if (options.includeUppercase) chars += uppercase;
    if (options.includeLowercase) chars += lowercase;
    if (options.includeNumbers) chars += numbers;
    if (options.includeSymbols) chars += symbols;

    if (chars === "") {
      setPassword("Please select at least one option");
      return;
    }

    let newPassword = "";
    for (let i = 0; i < options.length; i++) {
      newPassword += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setPassword(newPassword);
  };

  const copyToClipboard = async () => {
    if (password && !password.includes("Please select")) {
      await navigator.clipboard.writeText(password);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleCheckboxChange = (key: keyof Omit<PasswordOptions, "length">) => {
    setOptions((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4">
      {/* Password Display */}
      <div className="mb-8">
        <div className="bg-card border border-border rounded-lg p-4 sm:p-6 shadow-lg">
          <div className="flex items-center justify-between gap-2 mb-4 flex-wrap">
            <p className="text-sm font-medium text-muted-foreground">
              Generated Password
            </p>
            <span className="text-xs bg-primary/10 text-primary px-3 py-1 rounded whitespace-nowrap">
              Length: {options.length}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <input
              type="text"
              value={password}
              readOnly
              className="flex-1 min-w-0 bg-secondary text-foreground px-4 py-3 rounded-lg font-mono text-sm sm:text-base border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all overflow-x-auto"
              placeholder="Click Generate to create a password"
              style={{ whiteSpace: "nowrap" }}
            />
            <button
              onClick={copyToClipboard}
              disabled={!password || password.includes("Please select")}
              className="flex items-center justify-center gap-2 px-4 py-3 bg-primary text-primary-foreground hover:bg-primary/90 disabled:bg-muted disabled:cursor-not-allowed rounded-lg transition-colors sm:w-auto w-full"
              aria-label="Copy password"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="sm:hidden text-sm">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="sm:hidden text-sm">Copy</span>
                </>
              )}
            </button>
          </div>

          {/* Optional: Feedback message untuk copy */}
          {copied && (
            <p className="text-xs text-green-500 mt-2 text-center sm:text-left">
              ✓ Password copied to clipboard!
            </p>
          )}
        </div>
      </div>

      {/* Options Panel */}
      <div className="bg-card border border-border rounded-lg p-6 shadow-lg mb-6">
        <h3 className="text-lg font-semibold text-foreground mb-6">
          Customize Your Password
        </h3>

        {/* Length Slider */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-3">
            <label className="text-sm font-medium text-foreground">
              Password Length
            </label>
            <span className="text-2xl font-bold text-primary">
              {options.length}
            </span>
          </div>
          <input
            type="range"
            min="4"
            max="128"
            value={options.length}
            onChange={(e) =>
              setOptions((prev) => ({
                ...prev,
                length: parseInt(e.target.value),
              }))
            }
            className="w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer accent-primary"
          />
          <div className="flex justify-between text-xs text-muted-foreground mt-2">
            <span>4</span>
            <span>128</span>
          </div>
        </div>

        {/* Character Options */}
        <div className="space-y-4">
          <h4 className="text-sm font-medium text-foreground mb-4">
            Character Types
          </h4>

          <label className="flex items-center gap-3 p-3 rounded-lg border border-border hover:bg-secondary/30 cursor-pointer transition-colors">
            <input
              type="checkbox"
              checked={options.includeUppercase}
              onChange={() => handleCheckboxChange("includeUppercase")}
              className="w-5 h-5 rounded cursor-pointer accent-primary"
            />
            <div>
              <p className="text-sm font-medium text-foreground">
                Uppercase Letters
              </p>
              <p className="text-xs text-muted-foreground">A-Z</p>
            </div>
          </label>

          <label className="flex items-center gap-3 p-3 rounded-lg border border-border hover:bg-secondary/30 cursor-pointer transition-colors">
            <input
              type="checkbox"
              checked={options.includeLowercase}
              onChange={() => handleCheckboxChange("includeLowercase")}
              className="w-5 h-5 rounded cursor-pointer accent-primary"
            />
            <div>
              <p className="text-sm font-medium text-foreground">
                Lowercase Letters
              </p>
              <p className="text-xs text-muted-foreground">a-z</p>
            </div>
          </label>

          <label className="flex items-center gap-3 p-3 rounded-lg border border-border hover:bg-secondary/30 cursor-pointer transition-colors">
            <input
              type="checkbox"
              checked={options.includeNumbers}
              onChange={() => handleCheckboxChange("includeNumbers")}
              className="w-5 h-5 rounded cursor-pointer accent-primary"
            />
            <div>
              <p className="text-sm font-medium text-foreground">Numbers</p>
              <p className="text-xs text-muted-foreground">0-9</p>
            </div>
          </label>

          <label className="flex items-center gap-3 p-3 rounded-lg border border-border hover:bg-secondary/30 cursor-pointer transition-colors">
            <input
              type="checkbox"
              checked={options.includeSymbols}
              onChange={() => handleCheckboxChange("includeSymbols")}
              className="w-5 h-5 rounded cursor-pointer accent-primary"
            />
            <div>
              <p className="text-sm font-medium text-foreground">Symbols</p>
              <p className="text-xs text-muted-foreground">!@#$%^&*...</p>
            </div>
          </label>
        </div>
      </div>

      {/* Generate Button */}
      <button
        onClick={generatePassword}
        className="w-full bg-primary text-primary-foreground hover:bg-primary/90 active:scale-95 py-4 px-6 rounded-lg font-semibold text-lg flex items-center justify-center gap-2 transition-all duration-200 shadow-lg hover:shadow-xl"
      >
        <RefreshCw className="w-5 h-5" />
        Generate Password
      </button>
    </div>
  );
}
