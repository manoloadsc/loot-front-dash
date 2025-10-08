export function formatCreatedAt(createdAt: string) {
  const now = new Date();
  const date = new Date(createdAt);

  const isSameDay = now.getFullYear() === date.getFullYear() &&
                    now.getMonth() === date.getMonth() &&
                    now.getDate() === date.getDate();

  if (isSameDay) {
    const diffMs = now.getTime() - date.getTime();
    const diffSec = Math.floor(diffMs / 1000);
    const diffMin = Math.floor(diffSec / 60);
    const diffHours = Math.floor(diffMin / 60);

    if (diffSec < 60) {
      return `Criado há ${diffSec} segundos`;
    } else if (diffMin < 60) {
      return `Criado há ${diffMin} minutos`;
    } else {
      return `Criado há ${diffHours} horas`;
    }
  }

  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  return `Criado em ${day}/${month}`;
}