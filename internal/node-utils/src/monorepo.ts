import { dirname } from 'node:path'

import {
  getPackages as getPackagesFunc,
  getPackagesSync as getPackagesSyncFunc,
} from '@manypkg/get-packages'
import { findUpSync } from 'find-up'

/**
 * 查找 monorepo 根目录
 * @param cwd 当前工作目录
 */
function findMonorepoRoot(cwd: string = process.cwd()) {
  const lockFile = findUpSync('pnpm-lock.yaml', {
    cwd,
    type: 'file',
  })
  return dirname(lockFile ?? '')
}

/**
 * 获取 monorepo 所有包（同步）
 */
function getPackagesSync() {
  const root = findMonorepoRoot()
  return getPackagesSyncFunc(root)
}

/**
 * 获取 monorepo 所有包（异步）
 */
async function getPackages() {
  const root = findMonorepoRoot()
  return await getPackagesFunc(root)
}

export { findMonorepoRoot, getPackages, getPackagesSync }
