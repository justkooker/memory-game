import { useEffect, useMemo, useState } from 'react'
import { clsx } from 'clsx'
import { useTranslation } from 'react-i18next'

import { useAuth } from '@/context/AuthContext'
import { fetchUserRecords } from '@/api/userApi'
import type { RecordItem } from '@/types/types'
import { formatLogDate } from '@/utils/records'

import TransitionGuard from '@/components/TransitionGuard'
import Button from '@/components/Button'

type SortField = 'time' | 'steps' | 'mistakes'

const RecordsPage = () => {
  const { user, loading } = useAuth()
  const { t } = useTranslation()
  const [records, setRecords] = useState<RecordItem[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string>('')
  const [sortBy, setSortBy] = useState<SortField>('time')

  useEffect(() => {
    if (!user) return
    let isMounted = true

    const loadRecords = async () => {
      setIsLoading(true)
      setError('')

      try {
        const userRecords = await fetchUserRecords(user.uid)

        if (isMounted) {
          setRecords(userRecords)
        }
      } catch (err) {
        if (isMounted) {
          setError(t('records-fetch-error'))
        }
      } finally {
        if (isMounted) {
          setIsLoading(false)
        }
      }
    }

    loadRecords()

    return () => {
      isMounted = false
    }
  }, [user])

  if (loading) {
    return (
      <section className="relative w-full min-h-screen bg-[#02040a] flex items-center justify-center font-sans select-none">
        <div className="text-cyan-400 text-xs font-bold uppercase tracking-[0.25em] animate-pulse">
          {t('records-auth-msg')}...
        </div>
      </section>
    )
  }

  if (!user) {
    return (
      <section className="relative w-full min-h-screen bg-[#02040a] flex items-center justify-center p-4 font-sans select-none">
        <div className="w-full max-w-[320px] rounded-2xl bg-slate-950/60 border border-rose-500/20 backdrop-blur-md p-6 text-center shadow-[0_0_30px_rgba(244,63,94,0.05)]">
          <div className="text-[10px] font-bold uppercase tracking-widest text-rose-400 border border-rose-500/30 rounded-full px-3 py-0.5 inline-block mb-4">
            {t('records-access-denied-subtitle')}
          </div>
          <h1 className="text-xl font-black text-white uppercase tracking-wider">
            {t('records-access-denied-title')}
          </h1>
          <p className="mt-3 text-xs text-slate-400 leading-relaxed">
            {t('records-access-denied-msg')}
          </p>
        </div>
      </section>
    )
  }

  const sortedRecords = useMemo(() => {
    if (!records || records.length === 0) return []

    return [...records].sort((a, b) => {
      if (sortBy === 'time') return a.time - b.time
      if (sortBy === 'steps') return a.steps - b.steps
      if (sortBy === 'mistakes') return a.mistakes - b.mistakes
      return 0
    })
  }, [records, sortBy])

  return (
    <>
      <TransitionGuard keepOverlay={isLoading} />
      <section className="relative w-full h-full bg-[#02040a] py-2.5 sm:py-12 px-4 flex flex-col items-center font-sans select-none overflow-x-hidden">
        <div className="absolute top-[-100px] left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[150px] pointer-events-none" />

        <div className="w-full max-w-[500px] z-10 flex flex-col gap-6">
          <div className="flex flex-col items-center text-center gap-1.5 mb-1">
            <div className="text-[9px] font-bold uppercase tracking-[0.3em] text-cyan-400/80 px-3 py-0.5 bg-slate-950 border border-cyan-500/20 rounded-full shadow-sm">
              {t('records-subtitle')}
            </div>
            <h1 className="text-2xl font-black text-white uppercase tracking-widest drop-shadow-[0_0_8px_rgba(255,255,255,0.1)]">
              {t('records-title')}
            </h1>
          </div>

          {!isLoading && records.length > 0 && (
            <div className="w-full grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-slate-950/80 border border-slate-900 shadow-inner">
              <Button
                onClick={() => setSortBy('time')}
                variant="third"
                className={clsx(
                  'relative py-2 px-3 rounded-lg text-[10px] font-bold uppercase',
                  sortBy === 'time'
                    ? 'bg-cyan-950/40 border border-cyan-500/30 text-cyan-400 drop-shadow-[0_0_4px_rgba(6,182,212,0.4)]'
                    : 'hover:text-slate-300 hover:bg-slate-900/40'
                )}
              >
                <span
                  className={clsx(
                    'w-1 h-1 rounded-full transition-all duration-300',
                    sortBy === 'time'
                      ? 'bg-cyan-400 animate-pulse'
                      : 'bg-slate-700'
                  )}
                />
                {t('records-time')}
              </Button>
              <Button
                onClick={() => setSortBy('steps')}
                variant="third"
                className={clsx(
                  'relative py-2 px-3 rounded-lg text-[10px] font-bold uppercase',
                  sortBy === 'steps'
                    ? 'bg-cyan-950/40 border border-cyan-500/30 text-cyan-400 drop-shadow-[0_0_4px_rgba(6,182,212,0.4)]'
                    : 'hover:text-slate-300 hover:bg-slate-900/40'
                )}
              >
                <span
                  className={clsx(
                    'w-1 h-1 rounded-full transition-all duration-300',
                    sortBy === 'steps'
                      ? 'bg-cyan-400 animate-pulse'
                      : 'bg-slate-700'
                  )}
                />
                {t('records-steps')}
              </Button>
              <Button
                onClick={() => setSortBy('mistakes')}
                variant="third"
                className={clsx(
                  'relative py-2 px-3 rounded-lg text-[10px] font-bold uppercase',
                  sortBy === 'mistakes'
                    ? 'bg-cyan-950/40 border border-cyan-500/30 text-cyan-400 drop-shadow-[0_0_4px_rgba(6,182,212,0.4)]'
                    : 'hover:text-slate-300 hover:bg-slate-900/40'
                )}
              >
                <span
                  className={clsx(
                    'w-1 h-1 rounded-full transition-all duration-300',
                    sortBy === 'mistakes'
                      ? 'bg-cyan-400 animate-pulse'
                      : 'bg-slate-700'
                  )}
                />
                {t('records-mistakes')}
              </Button>
            </div>
          )}

          {isLoading && (
            <div className="w-full py-12 text-center text-xs font-bold uppercase tracking-[0.2em] text-cyan-400/60 animate-pulse">
              {t('records-loading')}...
            </div>
          )}

          {error && (
            <div className="w-full p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 text-center text-xs font-medium text-rose-400 shadow-[inset_0_0_10px_rgba(244,63,94,0.05)]">
              {error}
            </div>
          )}

          {!isLoading && !error && records.length === 0 && (
            <div className="w-full p-8 rounded-2xl bg-slate-950/40 border border-slate-800 text-center shadow-inner">
              <p className="text-xs text-slate-400 leading-relaxed mb-4">
                {t('rrecords-empty-journal')}
              </p>
              <div className="text-[10px] font-bold uppercase tracking-wider text-cyan-500/60 animate-pulse">
                {t('records-waiting-first-data')}
              </div>
            </div>
          )}

          {!isLoading && sortedRecords.length > 0 && (
            <div className="flex flex-col gap-3.5 max-h-[68vh] overflow-y-auto pr-1.5 [&::-webkit-scrollbar]:w-[5px] [&::-webkit-scrollbar-track]:bg-slate-950/20 [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-thumb]:bg-cyan-500/20 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-cyan-400/60">
              {sortedRecords.map((record, index) => {
                const isLatest = record.id === records[0]?.id || index === 0

                return (
                  <div
                    key={record.id || index}
                    className={clsx(
                      'relative w-full rounded-xl p-4 flex flex-col gap-3 transition-all duration-300 bg-slate-950/50 border backdrop-blur-sm',
                      isLatest
                        ? 'border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.05)] bg-slate-950/80'
                        : 'border-slate-800/80 hover:border-slate-700'
                    )}
                  >
                    <div className="flex justify-between items-center text-[10px] font-bold tracking-wider">
                      <span
                        className={
                          isLatest ? 'text-cyan-400' : 'text-slate-500'
                        }
                      >
                        LOG #{index + 1}{' '}
                      </span>
                      <span className="text-slate-400">
                        {formatLogDate(record.createdAt)}
                      </span>
                    </div>

                    <div className="grid grid-cols-4 gap-2 text-center">
                      <div
                        className={clsx(
                          'p-2 rounded-lg flex flex-col justify-center transition-all duration-300 border',
                          sortBy === 'time'
                            ? 'bg-cyan-950/20 border-cyan-500/20'
                            : 'bg-slate-900/40 border-cyan-500/5'
                        )}
                      >
                        <div className="text-[8px] font-bold uppercase text-slate-500 tracking-wider mb-0.5">
                          {t('records-time')}
                        </div>
                        <div
                          className={clsx(
                            'text-sm font-black transition-colors',
                            sortBy === 'time'
                              ? 'text-cyan-400 drop-shadow-[0_0_4px_rgba(6,182,212,0.5)]'
                              : 'text-cyan-500/70'
                          )}
                        >
                          {record.time}с
                        </div>
                      </div>

                      <div
                        className={clsx(
                          'p-2 rounded-lg flex flex-col justify-center transition-all duration-300 border',
                          sortBy === 'steps'
                            ? 'bg-slate-900 border-slate-600'
                            : 'bg-slate-900/40 border-slate-800/60'
                        )}
                      >
                        <div className="text-[8px] font-bold uppercase text-slate-500 tracking-wider mb-0.5">
                          {t('records-steps')}
                        </div>
                        <div
                          className={clsx(
                            'text-sm font-black transition-colors',
                            sortBy === 'steps'
                              ? 'text-white drop-shadow-[0_0_4px_rgba(255,255,255,0.5)]'
                              : 'text-white/60'
                          )}
                        >
                          {record.steps}
                        </div>
                      </div>

                      <div
                        className={clsx(
                          'p-2 rounded-lg flex flex-col justify-center transition-all duration-300 border',
                          sortBy === 'mistakes'
                            ? 'bg-rose-950/20 border-rose-500/20'
                            : 'bg-slate-900/40 border-rose-500/5'
                        )}
                      >
                        <div className="text-[8px] font-bold uppercase text-slate-500 tracking-wider mb-0.5">
                          {t('records-mistakes')}
                        </div>
                        <div
                          className={clsx(
                            'text-sm font-black transition-colors',
                            sortBy === 'mistakes'
                              ? 'text-rose-400 drop-shadow-[0_0_4px_rgba(244,63,94,0.5)]'
                              : 'text-rose-500/60'
                          )}
                        >
                          {record.mistakes}
                        </div>
                      </div>

                      <div className="bg-slate-900/40 border border-emerald-500/5 p-2 rounded-lg flex flex-col justify-center">
                        <div className="text-[8px] font-bold uppercase text-slate-500 tracking-wider mb-0.5">
                          {t('records-matrix')}
                        </div>
                        <div className="text-sm font-black text-emerald-400">
                          {record.pairsQuantity * 2} {t('game-cells')}
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </section>
    </>
  )
}

export default RecordsPage
