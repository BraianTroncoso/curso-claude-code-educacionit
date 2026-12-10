import { spawn } from 'node:child_process';

const workspaces = {
  cv: { name: 'cv' },
  neil: { name: 'neil-landing' },
  'el-portugues': { name: 'elportugues-landing' },
};

const requestedWorkspace = process.argv[2];
const workspace = workspaces[requestedWorkspace];
const npmCliPath = process.env.npm_execpath;
const buildFlags = process.env.NEXT_BUILD_ENGINE === 'webpack' ? ['--', '--webpack'] : [];

if (!workspace) {
  console.error(`Unknown workspace: ${requestedWorkspace ?? '(missing)'}`);
  process.exit(1);
}

if (!npmCliPath) {
  console.error('Run workspace builds through an npm script so npm_execpath is available.');
  process.exit(1);
}

const child = spawn(
  process.execPath,
  [npmCliPath, 'run', 'build', `--workspace=${workspace.name}`, ...buildFlags],
  { env: process.env, shell: false, stdio: 'inherit' }
);

child.on('error', () => {
  console.error('Unable to start the workspace build.');
  process.exit(1);
});

child.on('exit', (code) => process.exit(code ?? 1));
