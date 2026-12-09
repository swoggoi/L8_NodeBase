export async function loadData(url) {
  const result = { data: [], isLoading: true, error: null };

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error('Ошибка загрузки: ' + response.status);
    }
    result.data = await response.json();
    result.isLoading = false;
    return result;
  } catch (err) {
    result.isLoading = false;
    result.error = err;
    return result;
  }
}
