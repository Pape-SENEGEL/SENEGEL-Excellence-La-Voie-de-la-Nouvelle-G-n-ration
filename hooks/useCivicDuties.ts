import { useState, useEffect, useContext, useCallback } from 'react';
import { civicDuties } from '../data/civicDuties';
import { UserContext } from '../contexts/UserContext';
import { CivicDuty } from '../types';

// A robust way to get the ISO week number for a given date
const getWeekNumber = (d: Date): number => {
    // Copy date so don't modify original
    d = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
    // Set to nearest Thursday: current date + 4 - current day number
    // Make Sunday's day number 7
    d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7));
    // Get first day of year
    const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
    // Calculate full weeks to nearest Thursday
    const weekNo = Math.ceil((((d.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
    // Return week number
    return weekNo;
};

const getPeriodKey = (period: 'daily' | 'weekly' | 'monthly', date: Date): string => {
  const year = date.getUTCFullYear();
  if (period === 'daily') {
    const month = date.getUTCMonth();
    const day = date.getUTCDate();
    return `duties-${year}-${month}-${day}`;
  }
  if (period === 'weekly') {
    const week = getWeekNumber(date);
    return `duties-${year}-w${week}`;
  }
  // monthly
  const month = date.getUTCMonth();
  return `duties-${year}-${month}`;
};

export const useCivicDuties = () => {
  const { logActivity } = useContext(UserContext);
  const [completedDuties, setCompletedDuties] = useState<Set<string>>(new Set());

  useEffect(() => {
    // Load completed duties from localStorage for the current periods
    const now = new Date();
    const keys = [
        getPeriodKey('daily', now),
        getPeriodKey('weekly', now),
        getPeriodKey('monthly', now),
    ];

    const loadedCompleted = new Set<string>();

    keys.forEach(key => {
        try {
            const storedData = localStorage.getItem(key);
            if (storedData) {
                const completedIds: string[] = JSON.parse(storedData);
                if (Array.isArray(completedIds)) {
                    completedIds.forEach(id => loadedCompleted.add(id));
                }
            }
        } catch (e) {
            console.error(`Failed to parse completed duties from localStorage for key ${key}`, e);
            localStorage.removeItem(key); // Clear corrupted data
        }
    });
    
    setCompletedDuties(loadedCompleted);
  }, []);

  const completeDuty = useCallback((duty: CivicDuty) => {
    if (completedDuties.has(duty.id)) return; // Already completed

    logActivity('COMPLETE_DUTY', `Completed duty: ${duty.title.en}`);
    
    const now = new Date();
    const periodKey = getPeriodKey(duty.period, now);
    
    let currentPeriodCompleted: string[] = [];
    try {
        const stored = localStorage.getItem(periodKey);
        if (stored) {
            const parsed = JSON.parse(stored);
            if (Array.isArray(parsed)) {
                currentPeriodCompleted = parsed;
            }
        }
    } catch (e) {
        console.error(`Failed to parse existing duties for key ${periodKey}`, e);
    }

    const updatedPeriodCompleted = [...currentPeriodCompleted, duty.id];
    localStorage.setItem(periodKey, JSON.stringify(updatedPeriodCompleted));

    setCompletedDuties(prev => new Set(prev).add(duty.id));

  }, [completedDuties, logActivity]);

  return { duties: civicDuties, completedDuties, completeDuty };
};