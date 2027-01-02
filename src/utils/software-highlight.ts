export function pickSoftware<T extends { data: { modifiedDate?: Date | string } }>(
  projects: T[],
  random = Math.random
): { project: T; date: Date | null } | undefined {
  const dated = projects.map((project) => {
    const value = project.data.modifiedDate;
    const time = value ? new Date(value).getTime() : NaN;
    return { project, time: Number.isFinite(time) ? time : -Infinity };
  });
  const latest = Math.max(...dated.map(({ time }) => time));
  const candidates = dated.filter(({ time }) => time === latest);
  if (!candidates.length) return;
  const { project } = candidates[Math.floor(random() * candidates.length)];
  return { project, date: Number.isFinite(latest) ? new Date(latest) : null };
}
