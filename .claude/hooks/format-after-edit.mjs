// PostToolUse Hook: Edit/Write로 수정된 파일에 Prettier와 ESLint --fix를 실행합니다.
// 결과와 실패 원인은 모두 stderr에 기록하며, 항상 exit 0으로 끝내 Claude 작업을 막지 않습니다.
import { execFile } from "node:child_process"
import { existsSync, statSync } from "node:fs"
import path from "node:path"

const LOG_PREFIX = "[format-after-edit]"
// Prettier가 처리할 확장자
const PRETTIER_EXTS = new Set([
  ".ts",
  ".tsx",
  ".js",
  ".jsx",
  ".mjs",
  ".cjs",
  ".json",
  ".css",
])
// ESLint가 처리할 확장자 (CSS, JSON은 제외)
const ESLINT_EXTS = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs"])
// 프로젝트 루트: Claude Code가 주입하는 환경 변수를 우선 사용합니다.
const projectDir = path.resolve(process.env.CLAUDE_PROJECT_DIR || process.cwd())
// 셸을 거치지 않고 node로 직접 실행해 Windows의 .cmd 래퍼 문제를 피합니다.
const PRETTIER_BIN = path.join(
  projectDir,
  "node_modules",
  "prettier",
  "bin",
  "prettier.cjs"
)
const ESLINT_BIN = path.join(
  projectDir,
  "node_modules",
  "eslint",
  "bin",
  "eslint.js"
)

function log(message) {
  process.stderr.write(`${LOG_PREFIX} ${message}\n`)
}

// stdin 전체를 문자열로 읽습니다.
function readStdin() {
  return new Promise((resolve, reject) => {
    let data = ""
    process.stdin.setEncoding("utf8")
    process.stdin.on("data", (chunk) => (data += chunk))
    process.stdin.on("end", () => resolve(data))
    process.stdin.on("error", reject)
  })
}

// 스크립트를 node로 실행하고, 실패하면 종료 코드와 첫 번째 오류 줄을 돌려줍니다.
function runScript(scriptPath, args) {
  return new Promise((resolve) => {
    execFile(
      process.execPath,
      [scriptPath, ...args],
      { cwd: projectDir, timeout: 45000, windowsHide: true },
      (error, stdout, stderr) => {
        if (!error) {
          resolve({ ok: true })
          return
        }
        // 원인 줄: "error"가 포함된 첫 줄을 우선 사용하고, 없으면 첫 번째 비어 있지 않은 줄을 사용합니다.
        const lines = String(stderr || stdout || error.message)
          .split("\n")
          .map((line) => line.trim())
          .filter(Boolean)
        const detail =
          lines.find((line) => /error/i.test(line)) ?? lines[0] ?? "원인 불명"
        resolve({
          ok: false,
          code: error.code ?? error.signal ?? "unknown",
          reason: detail,
        })
      }
    )
  })
}

async function main() {
  let input
  try {
    input = JSON.parse(await readStdin())
  } catch (error) {
    log(`FAIL input: stdin JSON 파싱 실패: ${error.message}`)
    return
  }

  // Edit 또는 Write 도구가 아니면 아무 작업도 하지 않습니다.
  const toolName = input?.tool_name
  if (toolName !== "Edit" && toolName !== "Write") return

  const rawPath = input?.tool_input?.file_path
  if (typeof rawPath !== "string" || rawPath.length === 0) {
    log("FAIL input: tool_input.file_path 값이 없습니다")
    return
  }

  const file = path.resolve(projectDir, rawPath)
  const rel = path.relative(projectDir, file)

  // 프로젝트 밖 파일은 건드리지 않습니다.
  if (rel === ".." || rel.startsWith(`..${path.sep}`) || path.isAbsolute(rel))
    return

  const ext = path.extname(file).toLowerCase()
  if (!PRETTIER_EXTS.has(ext)) return

  // Write 직후에도 파일이 없다면 실제 오류이므로 기록합니다.
  if (!existsSync(file) || !statSync(file).isFile()) {
    log(`FAIL input: 파일을 찾을 수 없습니다: ${rel}`)
    return
  }

  const steps = []
  const failures = []

  // 1단계: Prettier 포맷
  if (!existsSync(PRETTIER_BIN)) {
    failures.push(
      `FAIL prettier ${rel}: prettier가 설치되지 않았습니다 (npm install -D prettier 필요)`
    )
  } else {
    steps.push("prettier")
    const result = await runScript(PRETTIER_BIN, ["--write", file])
    if (!result.ok) {
      failures.push(
        `FAIL prettier ${rel}: 종료 코드 ${result.code}, ${result.reason}`
      )
    }
  }

  // 2단계: ESLint 자동 수정 (대상 확장자만)
  if (ESLINT_EXTS.has(ext)) {
    if (!existsSync(ESLINT_BIN)) {
      failures.push(`FAIL eslint ${rel}: eslint 실행 파일을 찾을 수 없습니다`)
    } else {
      steps.push("eslint")
      const result = await runScript(ESLINT_BIN, ["--fix", file])
      if (!result.ok) {
        // eslint는 수정 불가 오류가 남아도 종료 코드 1을 반환합니다.
        failures.push(
          `FAIL eslint ${rel}: 종료 코드 ${result.code}, ${result.reason}`
        )
      }
    }
  }

  if (failures.length > 0) {
    failures.forEach(log)
  } else {
    log(`OK ${steps.join(",")} ${rel}`)
  }
}

try {
  await main()
} catch (error) {
  log(`FAIL internal: ${error.stack || error.message}`)
}

// 포맷 실패가 Claude 작업을 막지 않도록 항상 성공 코드로 종료합니다.
process.exitCode = 0
