import { describe, it, expect } from 'vitest';
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

// Extract the `Validate inputs` step's shell script from action.yml and run it
// under bash, so the real script (not a copy) is what the tests exercise.
const actionYml = readFileSync(resolve(__dirname, '../../action.yml'), 'utf8');
const stepStart = actionYml.indexOf('- name: Validate inputs');
const runMarker = actionYml.indexOf('run: |\n', stepStart);
const scriptLines: string[] = [];
for (const line of actionYml.slice(runMarker + 'run: |\n'.length).split('\n')) {
  if (line.trim() !== '' && !line.startsWith('        ')) break;
  scriptLines.push(line.slice(8));
}
const script = scriptLines.join('\n');

function validate(env: Record<string, string>) {
  const result = spawnSync('bash', ['-c', script], {
    env: {
      PATH: process.env.PATH ?? '',
      DISCORD_BOT_TOKEN: 'token',
      CHANNEL_PRS: '123456789',
      ...env,
    },
    encoding: 'utf8',
  });
  return { status: result.status, stdout: result.stdout };
}

describe('action.yml Validate inputs step', () => {
  it('extracted a non-trivial script', () => {
    expect(script).toContain('Inputs validated successfully');
  });

  it('passes with only the required inputs (optional channels unset)', () => {
    const r = validate({});
    expect(r.status).toBe(0);
    expect(r.stdout).toContain('Inputs validated successfully');
  });

  it('passes with numeric optional channels', () => {
    const r = validate({
      CHANNEL_ISSUES: '1',
      CHANNEL_RELEASES: '2',
      CHANNEL_DEPLOYMENTS: '3',
      CHANNEL_SECURITY: '4',
    });
    expect(r.status).toBe(0);
  });

  it('keeps channel_prs required and numeric', () => {
    expect(validate({ CHANNEL_PRS: '' }).status).toBe(1);
    const bad = validate({ CHANNEL_PRS: 'abc' });
    expect(bad.status).toBe(1);
    expect(bad.stdout).toContain('channel_prs must be a numeric');
  });

  it.each([
    ['channel_issues', 'CHANNEL_ISSUES'],
    ['channel_releases', 'CHANNEL_RELEASES'],
    ['channel_deployments', 'CHANNEL_DEPLOYMENTS'],
    ['channel_security', 'CHANNEL_SECURITY'],
  ])('rejects a non-numeric %s and names it without echoing the value', (input, envVar) => {
    const r = validate({ [envVar]: 'not-a-number' });
    expect(r.status).toBe(1);
    expect(r.stdout).toContain(`::error::${input} must be a numeric Discord channel ID`);
    expect(r.stdout).not.toContain('not-a-number');
  });
});
