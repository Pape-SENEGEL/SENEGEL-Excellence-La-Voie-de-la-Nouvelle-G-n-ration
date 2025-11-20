import { useState, useCallback, useEffect } from 'react';
import { UserActivity, ActivityType, BadgeId } from '../types';

const POINTS_MAP: { [key in ActivityType]: number } = {
  ANALYZE_DISTORTION: 10,
  RATE_LEADER: 5,
  COMPLETE_MODULE: 15,
  SIMULATOR_RESPONSE: 8,
  FORUM_POST: 3,
  COMPLETE_DUTY: 2,
  SUBMIT_TESTIMONIAL: 5,
  COMPLETE_QUIZ: 10,
};

const USER_ACTIVITIES_KEY = 'senegelExcellenceActivities';
const USER_SCORE_KEY = 'senegelExcellenceScore';
const USER_BADGES_KEY = 'senegelExcellenceBadges';
const USER_STREAK_COUNT_KEY = 'senegelExcellenceStreakCount';
const USER_LAST_ACTIVITY_KEY = 'senegelExcellenceLastActivity';

const isSameDay = (date1: Date, date2: Date) => {
    return date1.getFullYear() === date2.getFullYear() &&
           date1.getMonth() === date2.getMonth() &&
           date1.getDate() === date2.getDate();
};

const isYesterday = (date1: Date, date2: Date) => {
    const yesterday = new Date(date2);
    yesterday.setDate(yesterday.getDate() - 1);
    return isSameDay(date1, yesterday);
};

export const useUserActivity = () => {
  const [activities, setActivities] = useState<UserActivity[]>([]);
  const [civicScore, setCivicScore] = useState(0);
  const [earnedBadges, setEarnedBadges] = useState<Set<BadgeId>>(new Set());
  const [streakCount, setStreakCount] = useState(0);

  useEffect(() => {
    // Load all user activity data from localStorage on initial load
    try {
        const storedActivities = localStorage.getItem(USER_ACTIVITIES_KEY);
        if (storedActivities) {
            setActivities(JSON.parse(storedActivities).map((a: any) => ({ ...a, timestamp: new Date(a.timestamp) })));
        }

        const storedScore = localStorage.getItem(USER_SCORE_KEY);
        if (storedScore) {
            setCivicScore(parseInt(storedScore, 10));
        }

        const storedBadges = localStorage.getItem(USER_BADGES_KEY);
        if (storedBadges) {
            setEarnedBadges(new Set(JSON.parse(storedBadges)));
        }

        // Streak calculation
        const now = new Date();
        const storedTimestamp = localStorage.getItem(USER_LAST_ACTIVITY_KEY);
        const storedStreak = parseInt(localStorage.getItem(USER_STREAK_COUNT_KEY) || '0', 10);
        
        if (storedTimestamp) {
            const lastDate = new Date(storedTimestamp);
            if (!isSameDay(lastDate, now) && !isYesterday(lastDate, now)) {
                setStreakCount(0); // Streak broken
                localStorage.setItem(USER_STREAK_COUNT_KEY, '0');
            } else {
                setStreakCount(storedStreak);
            }
        } else {
            setStreakCount(0);
        }
    } catch (e) {
        console.error("Failed to load user activity data from localStorage", e);
    }
  }, []);

  const checkAndAwardBadges = useCallback((updatedActivities: UserActivity[], currentBadges: Set<BadgeId>) => {
    const newBadges = new Set(currentBadges);
    
    const activityCount = (type: ActivityType) => updatedActivities.filter(a => a.type === type).length;

    if (activityCount('ANALYZE_DISTORTION') >= 1 && !newBadges.has('TRUTH_SEEKER')) newBadges.add('TRUTH_SEEKER');
    if (activityCount('RATE_LEADER') >= 3 && !newBadges.has('DILIGENT_CITIZEN')) newBadges.add('DILIGENT_CITIZEN');
    if (activityCount('COMPLETE_MODULE') >= 2 && !newBadges.has('KNOWLEDGE_CULTIVATOR')) newBadges.add('KNOWLEDGE_CULTIVATOR');
    if (activityCount('SIMULATOR_RESPONSE') >= 1 && activityCount('FORUM_POST') >= 1 && !newBadges.has('CIVIC_SPEAKER')) newBadges.add('CIVIC_SPEAKER');
    if (activityCount('COMPLETE_QUIZ') >= 3 && !newBadges.has('QUIZ_MASTER')) newBadges.add('QUIZ_MASTER');


    if (newBadges.size > currentBadges.size) {
        localStorage.setItem(USER_BADGES_KEY, JSON.stringify(Array.from(newBadges)));
    }

    return newBadges;
  }, []);

  const logActivity = useCallback((type: ActivityType, description: string) => {
    const newActivity: UserActivity = {
      id: Date.now(),
      type,
      description,
      timestamp: new Date(),
      points: POINTS_MAP[type],
    };

    const updatedActivities = [newActivity, ...activities];
    setActivities(updatedActivities);
    localStorage.setItem(USER_ACTIVITIES_KEY, JSON.stringify(updatedActivities));

    const updatedScore = civicScore + newActivity.points;
    setCivicScore(updatedScore);
    localStorage.setItem(USER_SCORE_KEY, updatedScore.toString());

    setEarnedBadges(prev => checkAndAwardBadges(updatedActivities, prev));

    // Handle streak
    const now = new Date();
    let currentStreak = streakCount;
    const lastTimestampStr = localStorage.getItem(USER_LAST_ACTIVITY_KEY);
    
    if (lastTimestampStr) {
        const lastDate = new Date(lastTimestampStr);
        if (!isSameDay(lastDate, now)) {
            if (isYesterday(lastDate, now)) {
                currentStreak += 1; // It's a consecutive day
            } else {
                currentStreak = 1; // Streak was broken, start a new one
            }
        }
    } else {
        currentStreak = 1; // First activity ever
    }
    
    setStreakCount(currentStreak);
    localStorage.setItem(USER_STREAK_COUNT_KEY, currentStreak.toString());
    localStorage.setItem(USER_LAST_ACTIVITY_KEY, now.toISOString());

  }, [activities, civicScore, streakCount, checkAndAwardBadges]);

  return { activities, civicScore, earnedBadges, streakCount, logActivity };
};