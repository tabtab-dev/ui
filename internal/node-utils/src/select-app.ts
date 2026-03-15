import * as p from '@clack/prompts'
import color from 'picocolors'
import { consola } from 'consola'
import { execa } from 'execa'
import { findMonorepoRoot, getPackages } from './monorepo'

interface AppInfo {
  name: string
  path: string
  relativePath: string
  packageJson: {
    name: string
    version?: string
    description?: string
    scripts?: Record<string, string>
  }
}

/**
 * 获取所有可用的 apps
 */
async function getAvailableApps(): Promise<AppInfo[]> {
  const root = findMonorepoRoot()
  const { packages } = await getPackages()

  // 过滤出 apps 目录下的项目
  const apps = packages
    .filter((pkg) => pkg.dir.includes('/apps/') || pkg.dir.includes('\\apps\\'))
    .map((pkg) => ({
      name: pkg.packageJson.name,
      path: pkg.dir,
      relativePath: pkg.dir.replace(root, '').replace(/^[/\\]/, ''),
      packageJson: pkg.packageJson,
    }))
    .sort((a, b) => a.name.localeCompare(b.name))

  return apps
}

/**
 * 获取项目类型图标
 */
function getAppIcon(appName: string): string {
  if (appName.includes('admin')) return '🔧'
  if (appName.includes('playground')) return '🎮'
  if (appName.includes('docs')) return '📚'
  return '📦'
}

/**
 * 交互式选择项目
 */
export async function selectApp() {
  console.clear()

  p.intro(color.bgCyan(color.black(' TabTab Dev ')))

  const apps = await getAvailableApps()

  if (apps.length === 0) {
    consola.error('没有找到可用的 apps')
    process.exit(1)
  }

  const selected = await p.select({
    message: '请选择要启动的项目',
    options: apps.map((app) => ({
      value: app,
      label: `${getAppIcon(app.name)} ${app.name}`,
      hint: app.relativePath,
    })),
  })

  if (p.isCancel(selected)) {
    p.cancel('已取消')
    process.exit(0)
  }

  const app = selected as AppInfo

  // 选择操作类型
  const action = await p.select({
    message: '请选择操作',
    options: [
      { value: 'dev', label: '🚀 启动开发服务器', hint: 'pnpm dev' },
      { value: 'build', label: '🔨 构建项目', hint: 'pnpm build' },
      { value: 'preview', label: '👁️ 预览构建结果', hint: 'pnpm preview' },
    ],
  })

  if (p.isCancel(action)) {
    p.cancel('已取消')
    process.exit(0)
  }

  const spinner = p.spinner()
  spinner.start(`正在启动 ${color.cyan(app.name)}...`)

  try {
    // 在选定的项目目录中执行命令
    const command = action as string
    const args = command === 'dev' ? ['dev'] : command === 'build' ? ['build'] : ['preview']

    spinner.stop()

    p.outro(`正在运行 ${color.green(`pnpm ${args[0]}`)} 在 ${color.cyan(app.relativePath)}`)

    // 使用 execa 运行命令，继承 stdio 以显示实时输出
    await execa('pnpm', args, {
      cwd: app.path,
      stdio: 'inherit',
    })
  } catch (error) {
    spinner.stop()
    consola.error('启动失败:', error)
    process.exit(1)
  }
}

/**
 * 直接启动指定项目
 */
export async function runApp(appName: string, command: string = 'dev') {
  const apps = await getAvailableApps()
  const app = apps.find((a) => a.name === appName || a.name.includes(appName))

  if (!app) {
    consola.error(`找不到项目: ${appName}`)
    consola.info('可用的项目:')
    apps.forEach((a) => consola.info(`  - ${a.name}`))
    process.exit(1)
  }

  const args = command === 'dev' ? ['dev'] : command === 'build' ? ['build'] : ['preview']

  consola.info(`正在运行 ${command} 在 ${app.relativePath}`)

  await execa('pnpm', args, {
    cwd: app.path,
    stdio: 'inherit',
  })
}

// 如果直接运行此脚本
if (import.meta.url === `file://${process.argv[1].replace(/\\/g, '/')}`) {
  selectApp().catch(consola.error)
}
