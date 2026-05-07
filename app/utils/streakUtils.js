const STREAK_KEYS = {
  CURRENT_STREAK: 'current_streak',
  LAST_VISIT: 'last_visit',
  STREAK_HISTORY: 'streak_history'
};

const memoryStorage = {
  [STREAK_KEYS.CURRENT_STREAK]: '1',
  [STREAK_KEYS.LAST_VISIT]: null,
  [STREAK_KEYS.STREAK_HISTORY]: '[]'
};

const simpleStorage = {
  async getItem(key) {
    try {
      return memoryStorage[key] || null;
    } catch (error) {
      return null;
    }
  },
  
  async setItem(key, value) {
    try {
      memoryStorage[key] = value;
    } catch (error) {
      console.error('Storage error:', error);
    }
  }
};

export const streakUtils = {
  async getStreakData() {
    try {
      const currentStreak = await simpleStorage.getItem(STREAK_KEYS.CURRENT_STREAK);
      const lastVisit = await simpleStorage.getItem(STREAK_KEYS.LAST_VISIT);
      
      return {
        currentStreak: currentStreak ? parseInt(currentStreak) : 1,
        lastVisit: lastVisit ? new Date(lastVisit) : null
      };
    } catch (error) {
      console.error('Error getting streak data:', error);
      return { currentStreak: 1, lastVisit: null };
    }
  },

  async shouldShowPopup() {
    try {
      const { lastVisit } = await this.getStreakData();
      
      if (!lastVisit) return true;
      
      const now = new Date();
      const hoursSinceLastVisit = (now - lastVisit) / (1000 * 60 * 60);
      
      return hoursSinceLastVisit >= 24;
    } catch (error) {
      console.error('Error checking popup status:', error);
      return false;
    }
  },

  async updateStreak() {
    try {
      const { currentStreak, lastVisit } = await this.getStreakData();
      const now = new Date();
      
      let newStreak = currentStreak;
      
      if (lastVisit) {
        const hoursSinceLastVisit = (now - lastVisit) / (1000 * 60 * 60);
        
        if (hoursSinceLastVisit > 48) {
          newStreak = 1;
        } else if (hoursSinceLastVisit >= 24) {
          newStreak = currentStreak + 1;
        }
      } else {
        newStreak = 1;
      }
      
      await simpleStorage.setItem(STREAK_KEYS.CURRENT_STREAK, newStreak.toString());
      await simpleStorage.setItem(STREAK_KEYS.LAST_VISIT, now.toISOString());
      
      await this.addToHistory(newStreak, now);
      
      return newStreak;
    } catch (error) {
      console.error('Error updating streak:', error);
      return 1;
    }
  },

  async isStreakBroken() {
    try {
      const { lastVisit } = await this.getStreakData();
      
      if (!lastVisit) return false;
      
      const now = new Date();
      const hoursSinceLastVisit = (now - lastVisit) / (1000 * 60 * 60);
      
      return hoursSinceLastVisit > 48;
    } catch (error) {
      console.error('Error checking streak status:', error);
      return false;
    }
  },

  async resetStreak() {
    try {
      await simpleStorage.setItem(STREAK_KEYS.CURRENT_STREAK, '1');
      await simpleStorage.setItem(STREAK_KEYS.LAST_VISIT, new Date().toISOString());
      return 1;
    } catch (error) {
      console.error('Error resetting streak:', error);
      return 1;
    }
  },

  async addToHistory(streak, date) {
    try {
      const history = await simpleStorage.getItem(STREAK_KEYS.STREAK_HISTORY);
      const historyArray = history ? JSON.parse(history) : [];
      
      historyArray.push({
        streak,
        date: date.toISOString()
      });
      
      if (historyArray.length > 30) {
        historyArray.shift();
      }
      
      await simpleStorage.setItem(STREAK_KEYS.STREAK_HISTORY, JSON.stringify(historyArray));
    } catch (error) {
      console.error('Error adding to history:', error);
    }
  },

  async getHistory() {
    try {
      const history = await simpleStorage.getItem(STREAK_KEYS.STREAK_HISTORY);
      return history ? JSON.parse(history) : [];
    } catch (error) {
      console.error('Error getting history:', error);
      return [];
    }
  }
};
