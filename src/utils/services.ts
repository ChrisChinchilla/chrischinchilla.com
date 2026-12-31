import services from '~/data/services.json';

export type Service = (typeof services)[number];

// No ids: every service, in file order. Unknown ids fail the build so a typo can't silently drop a service.
export function getServices(ids?: string[]): Service[] {
  if (!ids) return services;
  return ids.map((id) => {
    const service = services.find((s) => s.id === id);
    if (!service) throw new Error(`Unknown service id "${id}" (see src/data/services.json)`);
    return service;
  });
}

export function servicesMarkdown(ids?: string[], level = 3): string {
  const hashes = '#'.repeat(level);
  return getServices(ids)
    .map((s) => `${hashes} ${s.title}\n\n${s.intro}\n\n${s.items.map((item) => `- ${item}`).join('\n')}`)
    .join('\n\n');
}
