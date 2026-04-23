import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { TrendingUp, Droplets, Wallet, ArrowUpDown, Activity, Zap, Lock } from 'lucide-react'

function App() {
  const [pools, setPools] = useState([
    { id: 1, tokenA: 'ETH', tokenB: 'USDT', price: 2500, change: 2.5, liquidity: 5000000, volume: 12000000 },
    { id: 2, name: 'BTC/USDT', price: 42000, change: -1.2, liquidity: 8000000, volume: 25000000 },
    { id: 3, name: 'SOL/USDT', price: 95, change: 5.8, liquidity: 2000000, volume: 8000000 },
    { id: 4, name: 'AVAX/USDT', price: 35, change: 3.2, liquidity: 1500000, volume: 5000000 },
  ])
  const [swapAmount, setSwapAmount] = useState('')
  const [selectedPool, setSelectedPool] = useState(pools[0])

  useEffect(() => {
    const interval = setInterval(() => {
      setPools(prev => prev.map(pool => ({
        ...pool,
        price: pool.price * (1 + (Math.random() - 0.5) * 0.01),
        change: pool.change + (Math.random() - 0.5) * 0.5
      })))
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const handleSwap = () => {
    if (swapAmount) {
      alert(`Swapped ${swapAmount} ${selectedPool.tokenA} for ${(swapAmount * selectedPool.price).toFixed(2)} ${selectedPool.tokenB}`)
      setSwapAmount('')
    }
  }

  const formatNumber = (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M'
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K'
    return num.toFixed(2)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900/20 to-slate-900 p-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto"
      >
        <header className="text-center mb-12">
          <motion.h1
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="text-5xl font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4"
          >
            CrypTrade
          </motion.h1>
          <p className="text-gray-400 text-lg">Decentralized Exchange with Liquidity Pools</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="lg:col-span-1 space-y-6"
          >
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <ArrowUpDown className="w-5 h-5 text-indigo-400" />
                Swap
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">From</label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={swapAmount}
                      onChange={(e) => setSwapAmount(e.target.value)}
                      placeholder="0.0"
                      className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:border-indigo-400 transition-all"
                    />
                    <select
                      value={selectedPool.id}
                      onChange={(e) => setSelectedPool(pools.find(p => p.id === parseInt(e.target.value)))}
                      className="px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:outline-none"
                    >
                      {pools.map(pool => (
                        <option key={pool.id} value={pool.id}>{pool.tokenA || pool.name.split('/')[0]}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-sm text-gray-400 mb-2 block">To</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={swapAmount ? (swapAmount * selectedPool.price).toFixed(2) : ''}
                      readOnly
                      placeholder="0.0"
                      className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-xl opacity-70"
                    />
                    <select className="px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:outline-none">
                      <option>{selectedPool.tokenB || selectedPool.name.split('/')[1]}</option>
                    </select>
                  </div>
                </div>

                <div className="p-3 bg-indigo-500/10 rounded-xl border border-indigo-500/20">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-400">Rate</span>
                    <span className="text-indigo-400">1 {selectedPool.tokenA || selectedPool.name.split('/')[0]} = {selectedPool.price.toFixed(2)} {selectedPool.tokenB || selectedPool.name.split('/')[1]}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Price Impact</span>
                    <span className="text-indigo-400"><0.1%</span>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleSwap}
                  disabled={!swapAmount}
                  className="w-full py-3 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl font-semibold hover:from-indigo-600 hover:to-purple-600 transition-all disabled:opacity-50"
                >
                  Swap
                </motion.button>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Wallet className="w-5 h-5 text-indigo-400" />
                Your Wallet
              </h2>
              
              <div className="space-y-3">
                <div className="p-3 bg-white/5 rounded-xl">
                  <div className="flex justify-between mb-1">
                    <span className="text-sm">ETH Balance</span>
                    <span className="text-indigo-400">2.5 ETH</span>
                  </div>
                  <div className="text-xs text-gray-400">$6,250.00</div>
                </div>
                <div className="p-3 bg-white/5 rounded-xl">
                  <div className="flex justify-between mb-1">
                    <span className="text-sm">USDT Balance</span>
                    <span className="text-indigo-400">10,000 USDT</span>
                  </div>
                  <div className="text-xs text-gray-400">$10,000.00</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="lg:col-span-2"
          >
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <Droplets className="w-5 h-5 text-indigo-400" />
                Liquidity Pools
              </h2>

              <div className="space-y-4">
                {pools.map((pool) => (
                  <motion.div
                    key={pool.id}
                    whileHover={{ scale: 1.01 }}
                    className="p-4 bg-white/5 rounded-xl border border-white/10"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <Zap className="w-5 h-5 text-indigo-400" />
                        <span className="font-semibold">{pool.name}</span>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${pool.change >= 0 ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                        {pool.change >= 0 ? '+' : ''}{pool.change.toFixed(2)}%
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <div className="text-sm text-gray-400 mb-1">Price</div>
                        <div className="font-semibold">${pool.price.toFixed(2)}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-400 mb-1">Liquidity</div>
                        <div className="font-semibold text-indigo-400">${formatNumber(pool.liquidity)}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-400 mb-1">24h Volume</div>
                        <div className="font-semibold text-purple-400">${formatNumber(pool.volume)}</div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4"
        >
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-indigo-400">{pools.length}</div>
            <div className="text-gray-400 text-sm">Active Pools</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-purple-400">${formatNumber(pools.reduce((acc, p) => acc + p.liquidity, 0))}</div>
            <div className="text-gray-400 text-sm">Total Liquidity</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white-10">
            <div className="text-2xl font-bold text-pink-400">DEX</div>
            <div className="text-gray-400 text-sm">Decentralized</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white-10">
            <div className="text-2xl font-bold text-blue-400">0.3%</div>
            <div className="text-gray-400 text-sm">Swap Fee</div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default App
