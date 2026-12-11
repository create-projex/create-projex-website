export interface Command {
  name: string
  description: string
  usage: string
  examples?: string[]
}

export interface Option {
  flag: string
  description: string
  type?: string
  default?: string
}

export const commands: Command[] = [
  {
    name: 'create-projex',
    description: 'Create a new project (default command)',
    usage: 'create-projex [project-name] [options]',
    examples: [
      'create-projex',
      'create-projex my-app',
      'create-projex my-portfolio --template portfolio-react --yes',
    ],
  },
  {
    name: 'templates list',
    description: 'List all available templates',
    usage: 'create-projex templates list',
    examples: ['create-projex templates list', 'create-projex --list'],
  },
  {
    name: 'templates info',
    description: 'Show all variables and options for a specific template',
    usage: 'create-projex templates info <template-id>',
    examples: ['create-projex templates info nextjs-saas', 'create-projex --info api-express'],
  },
  {
    name: 'doctor',
    description: 'Check system requirements and setup',
    usage: 'create-projex doctor [--build-check] [--only <template-id>]',
    examples: [
      'create-projex doctor',
      'create-projex doctor --build-check',
      'create-projex doctor --build-check --only nextjs-saas',
    ],
  },
]

export const globalOptions: Option[] = [
  { flag: '-t, --template <id>', description: 'Template ID to use', type: 'string' },
  { flag: '-n, --name <name>', description: 'Project name', type: 'string' },
  { flag: '-d, --dir <path>', description: 'Output directory', type: 'string' },
  { flag: '-y, --yes', description: 'Skip all prompts and use defaults', type: 'boolean' },
  { flag: '--non-interactive', description: 'Fail if any required input is missing', type: 'boolean' },
  { flag: '--pm <manager>', description: 'Package manager to use', type: 'npm|yarn|pnpm|bun' },
  { flag: '--dry-run', description: 'Preview files without writing anything', type: 'boolean' },
  { flag: '--deploy <target>', description: 'Deployment target', type: 'vercel|netlify|cloudflare|none' },
  { flag: '--open-vscode', description: 'Open the created project in VS Code', type: 'boolean' },
  { flag: '--var <key=value>', description: 'Set any template-specific variable (repeatable)', type: 'string' },
  { flag: '--debug', description: 'Enable verbose debug logging', type: 'boolean' },
]

export const templateOptions: Option[] = [
  { flag: '--router <yes|no>', description: 'Include React Router', type: 'yes|no', default: 'no' },
  { flag: '--testing <yes|no>', description: 'Include testing setup', type: 'yes|no', default: 'no' },
  { flag: '--fullName <name>', description: 'Your full name', type: 'string' },
  { flag: '--title <title>', description: 'Your professional title', type: 'string' },
  { flag: '--email <email>', description: 'Your email address', type: 'string' },
  { flag: '--github <username>', description: 'GitHub username', type: 'string' },
  { flag: '--linkedin <username>', description: 'LinkedIn username', type: 'string' },
  { flag: '--darkMode <yes|no>', description: 'Include dark mode toggle', type: 'yes|no', default: 'yes' },
  { flag: '--blog <yes|no>', description: 'Include blog section (portfolio-react)', type: 'yes|no', default: 'no' },
  { flag: '--animations <yes|no>', description: 'Include scroll animations', type: 'yes|no', default: 'yes' },
  { flag: '--analytics <yes|no>', description: 'Include Google Analytics', type: 'yes|no', default: 'no' },
  { flag: '--newsletter <yes|no>', description: 'Include newsletter signup', type: 'yes|no', default: 'no' },
  {
    flag: '--deploy <target>',
    description: 'Deployment platform',
    type: 'vercel|netlify|github-pages|cloudflare|railway|fly|render|none',
  },
  { flag: '--appName <name>', description: 'App display name (nextjs-saas, electron-app)', type: 'string' },
  { flag: '--database <db>', description: 'Database (nextjs-saas)', type: 'sqlite|postgres' },
  { flag: '--auth <provider>', description: 'Auth provider (nextjs-saas)', type: 'github|google|email' },
  { flag: '--apiName <name>', description: 'API name (api-express)', type: 'string' },
  { flag: '--extensionName <name>', description: 'Extension display name (chrome-extension)', type: 'string' },
  { flag: '--platform <target>', description: 'Build platform (electron-app)', type: 'all|mac|windows|linux' },
]
