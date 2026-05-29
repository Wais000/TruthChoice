const ATTEMPTS_KEY = "secplus_attempts";

/**
 * Attempt structure:
 * {
 *   id: "attempt-1",
 *   name: "Attempt 1",
 *   createdAt: number,
 *   questions: [],
 *   mastery: {}
 * }
 */

export const getAttempts = () => {
  const data = localStorage.getItem(ATTEMPTS_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveAttempts = (attempts) => {
  localStorage.setItem(ATTEMPTS_KEY, JSON.stringify(attempts));
};

export const createAttempt = (questions) => {
  const attempts = getAttempts();

  const newAttempt = {
    id: `attempt-${attempts.length + 1}`,
    name: `Attempt ${attempts.length + 1}`,
    createdAt: Date.now(),
    questions,
    mastery: {},
  };

  const updated = [...attempts, newAttempt];
  saveAttempts(updated);

  return newAttempt;
};

export const updateAttempt = (attemptId, data) => {
  const attempts = getAttempts();

  const updated = attempts.map((a) =>
    a.id === attemptId ? { ...a, ...data } : a
  );

  saveAttempts(updated);
};

export const getAttemptById = (id) => {
  return getAttempts().find((a) => a.id === id);
};