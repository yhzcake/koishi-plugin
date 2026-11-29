import { createAccounts, GameRole, Passport } from './accounts'

export async function runAutoPassport(
  passport: Passport,
  roles: GameRole[],
  date: string,
  accounts: ReturnType<typeof createAccounts>,
  attempted: Map<string, { date: string; count: number }>,
  active: Set<string>,
  signRole: (role: GameRole) => Promise<{ text?: string; retry: boolean }>,
  runCommunitySign: (role: GameRole) => Promise<string | void>,
): Promise<string[]> {
  const lines: string[] = []
  if (!passport.enabled || !passport.cookie || active.has(passport.id)) return lines
  active.add(passport.id)
  try {
    for (const role of roles) {
      const previous = attempted.get(role.id)
      if (role.lastDay === date || previous?.date === date && previous.count >= 2) continue
      const result = await signRole(role)
      if (result.text) lines.push(result.text)
      attempted.set(role.id, { date, count: result.retry && previous?.date === date ? previous.count + 1 : result.retry ? 1 : 2 })
      if (passport.followMissions && passport.stoken && await accounts.markMissionDay(passport.platform, passport.userId, passport.ltuid, date, 'follow')) {
        const community = await runCommunitySign(role)
        if (typeof community === 'string' && community) lines.push(community)
      }
    }
  } finally {
    active.delete(passport.id)
  }
  return lines
}
