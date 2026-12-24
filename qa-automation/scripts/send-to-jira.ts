import axios from 'axios';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
interface PlaywrightSpec {
  title: string;
  ok: boolean;
  tests: Array<{ results: Array<{ error?: { message?: string } }> }>;
};
interface PlaywrightSuite {
  title: string;
  specs: PlaywrightSpec[];
  suites?: PlaywrightSuite[];
};
interface PlaywrightJsonReport {
  suites: PlaywrightSuite[];
};
const ANSI_ESCAPE_PATTERN = /\x1B\[[0-9;]*m/g;
function stripAnsi(text: string): string {
  return text.replace(ANSI_ESCAPE_PATTERN, '');
};
function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Переменная среды ${name} не заданая`);
  }
  return value;
};
function collectFailedSpecs(
  suites: PlaywrightSuite[],
): PlaywrightSpec[] {
  const failed: PlaywrightSpec[] = [];

  for (const suite of suites) {
    failed.push(...suite.specs.filter((spec) => !spec.ok));

    if (suite.suites) {
      failed.push(...collectFailedSpecs(suite.suites));
    }
  }
  return failed;
};
async function reportFailuresToJira(): Promise<void> {
  const webhookUrl = requireEnv('JIRA_WEBHOOK_URL');
  const webhookToken = requireEnv('JIRA_SECRET');

  const report: PlaywrightJsonReport = JSON.parse(
    fs.readFileSync('results.json', 'utf-8'),
  );
  const failedSpecs = collectFailedSpecs(report.suites);
  if (failedSpecs.length === 0) {
    console.log(
      'Упавших тестов нету, запрос к Jira не шлётся',
    );
    return;
  }
  for (const spec of failedSpecs) {
    const rawMessage =
      spec.tests[0]?.results[0]?.error?.message ?? 'Причина неизвестная';

    await axios.post(
      webhookUrl,
      {
        summary: `E2E tests failure - ${spec.title}`,
        description: `Ошибка: ${stripAnsi(rawMessage)}`,
      },
      { headers: { 'X-Automation-Webhook-Token': webhookToken } },
    );
    console.log(`Отправлено к Jira: ${spec.title}`);
  }
};

function runPlaywrightTests(): number {
  const isWindows = process.platform === 'win32';
  const shell = isWindows ? process.env.ComSpec ?? 'cmd.exe' : '/bin/sh';
  const args = isWindows
    ? ['/d', '/s', '/c', 'playwright test']
    : ['-c', 'playwright test'];
  const result = spawnSync(shell, args, { stdio: 'inherit' });
  if (result.error) {
    throw result.error;
  };
  return result.status ?? 1;
};
async function main(): Promise<void> {
  const testExitCode = process.argv.includes('--run-tests')
    ? runPlaywrightTests()
    : 0;
  await reportFailuresToJira();
  if (testExitCode !== 0) {
    process.exitCode = testExitCode;
  };
};
main().catch((error) => {
  const message =
    error instanceof Error ? error.message : String(error);
  console.error(`Не получилось отослать на Jira: ${message}`);
  process.exitCode = 1;
});