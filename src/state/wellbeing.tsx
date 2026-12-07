
  const saveCheckIn = useCallback(
    (mood: Mood, stress: number, reflection: string) => {
      setState((current) => {
        const now = new Date();
        const today = localDateKey(now);

        // Every submission receives its own unique record.
        const checkIn: CheckIn = {
          id: makeId("check-in"),
          createdAt: now.toISOString(),
          mood,
          stress,
          reflection,
        };

        // Keep one activity per calendar day for the activity chart.
        const activity: Activity = {
          id: `check-in-${today}`,
          kind: "check-in",
          title: "Daily check-in",
          completedAt: now.toISOString(),
          minutes: 2,
        };

        return {
          ...current,
          checkIns: [checkIn, ...current.checkIns],
          activities: [
            activity,
            ...current.activities.filter((item) => item.id !== activity.id),
          ],
        };
      });
    },
    []
  );

