import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  DollarSign, 
  ArrowUpDown, 
  TrendingUp, 
  Globe,
  RefreshCw,
  Calculator,
  Loader2
} from 'lucide-react';
import { toast } from 'sonner';

interface ExchangeRate {
  currency: string;
  rate: number;
  flag: string;
  name: string;
}

interface ConversionHistory {
  id: string;
  from: string;
  to: string;
  amount: number;
  result: number;
  rate: number;
  timestamp: Date;
}

export default function CurrencyConverter() {
  const [amount, setAmount] = useState('100');
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('EUR');
  const [result, setResult] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [history, setHistory] = useState<ConversionHistory[]>([]);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

  // Mock exchange rates (in real app, this would come from an API)
  const exchangeRates: ExchangeRate[] = [
    { currency: 'USD', rate: 1.0, flag: '🇺🇸', name: 'US Dollar' },
    { currency: 'EUR', rate: 0.85, flag: '🇪🇺', name: 'Euro' },
    { currency: 'GBP', rate: 0.73, flag: '🇬🇧', name: 'British Pound' },
    { currency: 'JPY', rate: 110.0, flag: '🇯🇵', name: 'Japanese Yen' },
    { currency: 'CAD', rate: 1.25, flag: '🇨🇦', name: 'Canadian Dollar' },
    { currency: 'AUD', rate: 1.35, flag: '🇦🇺', name: 'Australian Dollar' },
    { currency: 'CHF', rate: 0.92, flag: '🇨🇭', name: 'Swiss Franc' },
    { currency: 'CNY', rate: 6.45, flag: '🇨🇳', name: 'Chinese Yuan' },
    { currency: 'INR', rate: 74.5, flag: '🇮🇳', name: 'Indian Rupee' },
    { currency: 'KRW', rate: 1180.0, flag: '🇰🇷', name: 'South Korean Won' },
    { currency: 'MXN', rate: 20.1, flag: '🇲🇽', name: 'Mexican Peso' },
    { currency: 'BRL', rate: 5.2, flag: '🇧🇷', name: 'Brazilian Real' }
  ];

  const convertCurrency = async () => {
    if (!amount || parseFloat(amount) <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }

    setIsLoading(true);
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      const fromRate = exchangeRates.find(rate => rate.currency === fromCurrency)?.rate || 1;
      const toRate = exchangeRates.find(rate => rate.currency === toCurrency)?.rate || 1;
      
      // Convert to USD first, then to target currency
      const usdAmount = parseFloat(amount) / fromRate;
      const convertedAmount = usdAmount * toRate;
      
      setResult(convertedAmount.toFixed(2));
      
      // Add to history
      const newConversion: ConversionHistory = {
        id: Date.now().toString(),
        from: fromCurrency,
        to: toCurrency,
        amount: parseFloat(amount),
        result: convertedAmount,
        rate: toRate / fromRate,
        timestamp: new Date()
      };
      
      setHistory(prev => [newConversion, ...prev.slice(0, 4)]); // Keep last 5 conversions
      toast.success('Currency converted successfully!');
      
    } catch (error) {
      toast.error('Failed to convert currency');
    } finally {
      setIsLoading(false);
    }
  };

  const swapCurrencies = () => {
    const temp = fromCurrency;
    setFromCurrency(toCurrency);
    setToCurrency(temp);
    if (result) {
      setAmount(result);
      setResult('');
    }
  };

  const refreshRates = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setLastUpdated(new Date());
    setIsLoading(false);
    toast.success('Exchange rates updated!');
  };

  const popularPairs = [
    { from: 'USD', to: 'EUR' },
    { from: 'USD', to: 'GBP' },
    { from: 'EUR', to: 'GBP' },
    { from: 'USD', to: 'JPY' },
    { from: 'USD', to: 'CAD' },
    { from: 'EUR', to: 'CHF' }
  ];

  const quickConvert = (from: string, to: string) => {
    setFromCurrency(from);
    setToCurrency(to);
    setAmount('100');
    setResult('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-blue-50 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Currency Converter</h1>
          <p className="text-gray-600">Convert currencies for your travel planning</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Converter */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Calculator className="w-5 h-5" />
                    Currency Converter
                  </CardTitle>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" onClick={refreshRates} disabled={isLoading}>
                      <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
                    </Button>
                    <Badge variant="secondary" className="text-xs">
                      Updated: {lastUpdated.toLocaleTimeString()}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Amount Input */}
                <div>
                  <Label htmlFor="amount">Amount</Label>
                  <Input
                    id="amount"
                    type="number"
                    placeholder="Enter amount"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="text-lg"
                  />
                </div>

                {/* Currency Selection */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                  <div>
                    <Label htmlFor="fromCurrency">From</Label>
                    <select
                      id="fromCurrency"
                      className="w-full p-3 border rounded-md text-lg"
                      value={fromCurrency}
                      onChange={(e) => setFromCurrency(e.target.value)}
                    >
                      {exchangeRates.map((rate) => (
                        <option key={rate.currency} value={rate.currency}>
                          {rate.flag} {rate.currency} - {rate.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex justify-center">
                    <Button variant="outline" size="sm" onClick={swapCurrencies}>
                      <ArrowUpDown className="w-4 h-4" />
                    </Button>
                  </div>

                  <div>
                    <Label htmlFor="toCurrency">To</Label>
                    <select
                      id="toCurrency"
                      className="w-full p-3 border rounded-md text-lg"
                      value={toCurrency}
                      onChange={(e) => setToCurrency(e.target.value)}
                    >
                      {exchangeRates.map((rate) => (
                        <option key={rate.currency} value={rate.currency}>
                          {rate.flag} {rate.currency} - {rate.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Convert Button */}
                <Button onClick={convertCurrency} className="w-full text-lg py-6" disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Converting...
                    </>
                  ) : (
                    <>
                      <DollarSign className="w-5 h-5 mr-2" />
                      Convert Currency
                    </>
                  )}
                </Button>

                {/* Result */}
                {result && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                    <div className="text-center">
                      <p className="text-sm text-gray-600 mb-2">Converted Amount</p>
                      <p className="text-3xl font-bold text-green-600">
                        {exchangeRates.find(r => r.currency === toCurrency)?.flag} {result} {toCurrency}
                      </p>
                      <p className="text-sm text-gray-500 mt-2">
                        1 {fromCurrency} = {(parseFloat(result) / parseFloat(amount)).toFixed(4)} {toCurrency}
                      </p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Popular Pairs */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Popular Currency Pairs
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {popularPairs.map((pair, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      className="h-auto p-3"
                      onClick={() => quickConvert(pair.from, pair.to)}
                    >
                      <div className="text-center">
                        <div className="flex items-center justify-center gap-1 mb-1">
                          <span>{exchangeRates.find(r => r.currency === pair.from)?.flag}</span>
                          <ArrowUpDown className="w-3 h-3" />
                          <span>{exchangeRates.find(r => r.currency === pair.to)?.flag}</span>
                        </div>
                        <p className="text-sm font-medium">{pair.from}/{pair.to}</p>
                      </div>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Exchange Rates */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="w-5 h-5" />
                  Live Rates (vs USD)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {exchangeRates.slice(1, 7).map((rate) => (
                    <div key={rate.currency} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{rate.flag}</span>
                        <span className="font-medium">{rate.currency}</span>
                      </div>
                      <span className="text-sm text-gray-600">{rate.rate.toFixed(4)}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Conversion History */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Conversions</CardTitle>
              </CardHeader>
              <CardContent>
                {history.length === 0 ? (
                  <div className="text-center py-6 text-gray-500">
                    <Calculator className="w-8 h-8 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">No conversions yet</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {history.map((conversion) => (
                      <div key={conversion.id} className="border rounded-lg p-3">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium">
                            {conversion.amount} {conversion.from} → {conversion.result.toFixed(2)} {conversion.to}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <span>Rate: {conversion.rate.toFixed(4)}</span>
                          <span>{conversion.timestamp.toLocaleTimeString()}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}