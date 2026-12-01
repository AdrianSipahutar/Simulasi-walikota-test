export async function loadGameData() {
  const [policiesRes, storiesRes, ethicsRes] = await Promise.all([
    fetch('./data/policies.json'),
    fetch('./data/stories.json'),
    fetch('./data/ethics.json')
  ]);

  if (!policiesRes.ok || !storiesRes.ok || !ethicsRes.ok) {
    throw new Error('Gagal memuat berkas JSON. Pastikan proyek dijalankan melalui Live Server.');
  }

  const [policies, stories, ethics] = await Promise.all([
    policiesRes.json(),
    storiesRes.json(),
    ethicsRes.json()
  ]);

  return { policies, stories, ethics };
}