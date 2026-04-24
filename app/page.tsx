'use client'

import { useState, useRef, useEffect } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'

export default function FuelApp() {
  const [showVerification, setShowVerification] = useState(true)
  const [step, setStep] = useState(1)
  const [selectedLiter, setSelectedLiter] = useState(3)

  const [loading, setLoading] = useState(false)
  const [displayLiter, setDisplayLiter] = useState(0)
  const [toast, setToast] = useState('')
  const [inputLiter, setInputLiter] = useState('')
  const [showCancelModal, setShowCancelModal] = useState(false) // 🔥 NEW

  const initialQuota = 7
  const remainingQuota = Math.max(0, initialQuota - selectedLiter)

  const clickSound = useRef<HTMLAudioElement | null>(null)
  const successSound = useRef<HTMLAudioElement | null>(null)

  const playClick = () => {
    try {
      if (!clickSound.current) {
        clickSound.current = new Audio('/click.mp3')
      }
      clickSound.current.currentTime = 0
      clickSound.current.play()
    } catch {}
  }

  const playSuccess = () => {
    try {
      if (!successSound.current) {
        successSound.current = new Audio('/success.mp3')
      }
      successSound.current.currentTime = 0
      successSound.current.play()
    } catch {}
  }

  const literOptions = [1, 2, 3]

  const handleInput = (val: string) => {
    if (val === '') {
      setInputLiter('')
      return
    }

    const num = parseFloat(val)

    if (!isNaN(num) && num <= initialQuota && num >= 0) {
      setInputLiter(val)
      setSelectedLiter(num)
    } else {
      setToast('Melebihi kuota!')
      setTimeout(() => setToast(''), 2000)
    }
  }

  useEffect(() => {
    let i = 0
    const interval = setInterval(() => {
      i += 0.1
      if (i >= selectedLiter) {
        i = selectedLiter
        clearInterval(interval)
      }
      setDisplayLiter(parseFloat(i.toFixed(1)))
    }, 20)

    return () => clearInterval(interval)
  }, [selectedLiter])

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-slate-900 to-black flex items-center justify-center p-6 text-white">

      {showVerification ? (
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-[30px] shadow-2xl overflow-hidden max-w-sm w-full"
        >

          <div className="bg-gradient-to-r from-blue-600 to-cyan-500 text-center py-5">
            <div className="flex justify-center gap-4 mb-3">
              {['/esdm.png','/pertamina.png','/ker.png'].map((src,i)=>(
                <div key={i} className="bg-white p-2 rounded-xl w-16 h-14 flex items-center justify-center">
                  <Image src={src} alt="logo" width={40} height={40} />
                </div>
              ))}
            </div>

            <h1 className="font-bold text-lg">
              PORTAL SUBSIDI ENERGI
            </h1>
          </div>

          <div className="p-5 space-y-4">

            <div className="bg-green-500 rounded-2xl p-4 text-center font-bold shadow-lg">
              ✔ VALID & TERVERIFIKASI
            </div>

            <div className="bg-white/10 p-4 rounded-2xl border border-white/20 space-y-2">
              <h3 className="text-cyan-300 font-semibold text-sm">
                IDENTITAS PEMEGANG
              </h3>
              <p>Nama: Wawan Andi Saputra</p>
              <p>NIK: 901503********51381</p>
              <p>No KER: 1248-23046786557</p>
            </div>

            <div className="bg-white/10 p-4 rounded-2xl border border-white/20 space-y-2">
              <h3 className="text-cyan-300 font-semibold text-sm">
                DATA KENDARAAN
              </h3>
              <p>Motor: Mio M3</p>
              <p>Plat: DW 1234 AA</p>
              <p>Kapasitas: 125 cc</p>
            </div>

            <div className="text-center">
              <p className="text-gray-300">Sisa Kuota</p>
              <div className="text-5xl font-bold text-yellow-400">
                {initialQuota}
              </div>

              <div className="w-full bg-white/20 h-3 rounded-full overflow-hidden mt-2">
                <div className="h-full bg-green-400 w-full rounded-full" />
              </div>
            </div>

            <div className="space-y-3">
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  playClick()
                  setShowVerification(false)
                }}
                className="w-full bg-green-500 hover:bg-green-600 py-4 rounded-2xl font-bold"
              >
                LANJUTKAN
              </motion.button>

              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  playClick()
                  setShowCancelModal(true)
                }}
                className="w-full bg-red-500 hover:bg-red-600 py-3 rounded-2xl"
              >
                TOLAK / BATAL
              </motion.button>
            </div>

          </div>
        </motion.div>

      ) : (
        <AnimatePresence mode="wait">

          {step === 1 ? (
            <motion.div
              key="step1"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              className="bg-white/10 backdrop-blur-xl p-8 rounded-3xl w-full max-w-md mx-auto text-center shadow-2xl"
            >

              <h2 className="text-2xl mb-4 font-bold">
                Pilih Jumlah Liter
              </h2>

              <div className="text-7xl font-extrabold text-yellow-400 mb-4">
                {displayLiter}
              </div>

              <input
                type="number"
                placeholder="Input liter (max 7)"
                value={inputLiter}
                onChange={(e) => handleInput(e.target.value)}
                className="w-full mb-6 px-4 py-3 rounded-xl bg-black/40 border border-white/20 text-center text-lg outline-none"
              />

              <div className="w-full bg-white/20 h-3 rounded-full overflow-hidden mb-6">
                <div
                  className="h-full bg-green-400 transition-all duration-500"
                  style={{ width: `${(remainingQuota / initialQuota) * 100}%` }}
                />
              </div>

              <div className="grid grid-cols-4 gap-4 mb-6">
                {literOptions.map((l) => (
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    key={l}
                    onClick={() => {
                      playClick()
                      setSelectedLiter(l)
                      setInputLiter(String(l))
                    }}
                    className={`py-4 rounded-xl text-lg font-semibold ${
                      selectedLiter === l
                        ? 'bg-yellow-400 text-black scale-105'
                        : 'bg-white/20'
                    }`}
                  >
                    {l}L
                  </motion.button>
                ))}

                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => {
                    playClick()
                    setSelectedLiter(initialQuota)
                    setInputLiter(String(initialQuota))
                  }}
                  className="bg-white/20 rounded-xl font-semibold"
                >
                  FULL
                </motion.button>
              </div>

              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  playClick()
                  setLoading(true)

                  setTimeout(() => {
                    setLoading(false)
                    setStep(2)
                    playSuccess()
                  }, 1500)
                }}
                className="w-full bg-green-500 hover:bg-green-600 py-4 rounded-2xl font-bold text-lg"
              >
                {loading ? 'MEMPROSES...' : 'KONFIRMASI'}
              </motion.button>

            </motion.div>

          ) : (
            <motion.div
              key="step2"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white/10 backdrop-blur-xl p-10 rounded-3xl text-center"
            >

              <div className="text-7xl mb-6">✅</div>

              <h2 className="text-4xl font-extrabold text-green-400 mb-4">
                TRANSAKSI BERHASIL
              </h2>

              <p className="text-xl">Jumlah: {selectedLiter} Liter</p>
              <p className="text-xl mb-6">
                Sisa Kuota: {remainingQuota} Liter
              </p>

              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  playClick()
                  setShowVerification(true)
                  setStep(1)
                }}
                className="bg-blue-500 px-8 py-4 rounded-xl text-lg font-bold"
              >
                ULANGI
              </motion.button>

            </motion.div>
          )}

        </AnimatePresence>
      )}

      {/* 🔥 MODAL BATAL */}
      <AnimatePresence>
        {showCancelModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.7 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.7 }}
              className="bg-white text-black rounded-2xl p-6 w-[300px] text-center shadow-2xl"
            >
              <div className="text-4xl mb-3">❌</div>

              <h2 className="font-bold text-lg mb-2">
                Transaksi Dibatalkan
              </h2>

              <p className="text-sm mb-4">
                Anda membatalkan proses pengisian BBM
              </p>

              <button
                onClick={() => {
                  playClick()
                  setShowCancelModal(false)
                  setShowVerification(true)
                  setStep(1)
                }}
                className="bg-red-500 text-white px-6 py-2 rounded-xl font-bold"
              >
                OK
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {toast && (
        <div className="fixed bottom-6 right-6 bg-black/80 px-6 py-3 rounded-xl shadow-xl">
          {toast}
        </div>
      )}

    </div>
  )
}