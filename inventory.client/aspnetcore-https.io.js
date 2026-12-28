const fs = require('node:fs');
const { spawn } = require('node:child_process');
const path = require('node:path');

const WINDOWS_PLATFORM = 'win32';

const WINDOWS_EXECUTABLE = 'dotnet.exe';

const DEFAULT_EXECUTABLE = 'dotnet';

const PROGRAM_FILES_FALLBACK = String.raw`C:\Program Files`;

const MACHINE_INSTALL_FOLDER = 'dotnet';

const USER_INSTALL_FOLDERS = ['Microsoft', 'dotnet'];

const SHARED_INSTALL_ROOTS = [
  '/usr/local/share/dotnet',
  '/opt/homebrew/share/dotnet',
  '/usr/share/dotnet',
  '/usr/lib/dotnet',
  '/usr/bin',
];

const EXPORT_CERTIFICATE = ['dev-certs', 'https', '--export-path'];

const PEM_WITHOUT_PASSWORD = ['--format', 'Pem', '--no-password'];

const INHERIT_STREAMS = { stdio: 'inherit' };

const runsOnWindows = process.platform === WINDOWS_PLATFORM;

const baseFolder = process.env.APPDATA ? `${process.env.APPDATA}/ASP.NET/https` : `${process.env.HOME}/.aspnet/https`;

const certificateArg = process.argv.map(arg => /--name=(?<value>.+)/i.exec(arg)).find(Boolean);
const certificateName = certificateArg ? certificateArg.groups.value : process.env.npm_package_name;

if (!certificateName) {
  throw new Error('Invalid certificate name. Run this script in the context of an npm/yarn script or pass --name=<<app>> explicitly.');
}

const certFilePath = path.join(baseFolder, `${certificateName}.pem`);
const keyFilePath = path.join(baseFolder, `${certificateName}.key`);

if (!fs.existsSync(baseFolder)) {
  fs.mkdirSync(baseFolder, { recursive: true });
}

function windowsInstallRoots() {
  const machineRoot = path.join(process.env.ProgramFiles ?? PROGRAM_FILES_FALLBACK, MACHINE_INSTALL_FOLDER);
  const userFolder = process.env.LOCALAPPDATA;
  return userFolder ? [machineRoot, path.join(userFolder, ...USER_INSTALL_FOLDERS)] : [machineRoot];
}

function resolveAbsoluteDotnetPathWithoutSearchingPath() {
  const executable = runsOnWindows ? WINDOWS_EXECUTABLE : DEFAULT_EXECUTABLE;
  const installRoots = [process.env.DOTNET_ROOT, ...(runsOnWindows ? windowsInstallRoots() : []), ...SHARED_INSTALL_ROOTS];
  return installRoots
    .filter(Boolean)
    .map(root => path.join(root, executable))
    .find(candidate => fs.existsSync(candidate));
}

if (!fs.existsSync(certFilePath) || !fs.existsSync(keyFilePath)) {
  const dotnetPath = resolveAbsoluteDotnetPathWithoutSearchingPath();
  if (!dotnetPath) {
    throw new Error('Could not locate the .NET SDK. Install it, or set DOTNET_ROOT to its directory.');
  }

  spawn(dotnetPath, [...EXPORT_CERTIFICATE, certFilePath, ...PEM_WITHOUT_PASSWORD], INHERIT_STREAMS)
    .on('exit', code => process.exit(code));
}
