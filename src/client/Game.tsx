const saveScore = async (userId: string, score: number) => {
  await fetch('/api/saveScore', {
    method: 'POST',
    body: JSON.stringify({ userId, score }),
  });
};

const getScore = async (userId: string) => {
  const res = await fetch(`/api/getScore?userId=${userId}`);
  const data = await res.json();
  return data.score;
};
