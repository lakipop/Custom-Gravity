#!/usr/bin/env node
'use strict';

/**
 * Antigravity Custom Theme Daemon (Windows / macOS / Linux)
 * Connects to Antigravity CDP (DevToolsActivePort), injects dist/theme_payload.js,
 * persists user theme preferences in theme_config.json, and hot-reloads on rebuild.
 */

const fs = require('fs');
const http = require('http');
const os = require('os');
const path = require('path');
const { execFile } = require('child_process');

const IMG_EXT_RE = /\.(png|jpe?g|webp|avif|gif|bmp)$/i;

function listFolderImages(dirPath) {
    try {
        const cleanDir = String(dirPath || '').trim().replace(/^"+|"+$/g, '');
        if (!cleanDir || !fs.existsSync(cleanDir)) return [];
        const entries = fs.readdirSync(cleanDir, { withFileTypes: true });
        return entries
            .filter((e) => e.isFile() && IMG_EXT_RE.test(e.name))
            .map((e) => path.join(cleanDir, e.name))
            .sort((a, b) => a.localeCompare(b));
    } catch (_) {
        return [];
    }
}

function listMultipleFoldersImages(foldersInput) {
    const rawList = Array.isArray(foldersInput) ? foldersInput : (foldersInput ? [foldersInput] : []);
    const seenFolders = new Set();
    const seenFiles = new Set();
    const folders = [];
    const files = [];
    const counts = {};

    for (const raw of rawList) {
        const cleanDir = String(raw || '').trim().replace(/^"+|"+$/g, '');
        if (!cleanDir) continue;
        const normKey = process.platform === 'win32' ? cleanDir.toLowerCase() : cleanDir;
        if (seenFolders.has(normKey)) continue;
        seenFolders.add(normKey);
        folders.push(cleanDir);
        const dirFiles = listFolderImages(cleanDir);
        counts[cleanDir] = dirFiles.length;
        for (const f of dirFiles) {
            const fKey = process.platform === 'win32' ? f.toLowerCase() : f;
            if (!seenFiles.has(fKey)) {
                seenFiles.add(fKey);
                files.push(f);
            }
        }
    }
    return { folders, files, counts };
}

const GIT_SKIP_DIRS = new Set(['node_modules', '.git', '.venv', 'venv', 'dist', 'build', '.next', '.nuxt', 'out', 'target', 'vendor', '__pycache__', '.cache']);
const GIT_CACHE_FILE = path.join(path.resolve(__dirname, '..'), 'git_cache.json');
const repoLogCache = new Map();
let cachedGitAuthor = null;
let gitCacheSaveTimer = null;

function loadDiskGitCache() {
    try {
        if (!fs.existsSync(GIT_CACHE_FILE)) return;
        const parsed = JSON.parse(fs.readFileSync(GIT_CACHE_FILE, 'utf8'));
        if (parsed && parsed.repos && typeof parsed.repos === 'object') {
            for (const [k, v] of Object.entries(parsed.repos)) {
                if (v && Array.isArray(v.dates)) repoLogCache.set(k, v);
            }
        }
        if (parsed && parsed.gh && parsed.gh.years && Array.isArray(parsed.gh.years)) {
            ghYearsListCache = { ts: parsed.gh.ts || 0, login: parsed.gh.login || '', years: parsed.gh.years };
            if (parsed.gh.yearData && typeof parsed.gh.yearData === 'object') {
                for (const [yStr, entry] of Object.entries(parsed.gh.yearData)) {
                    const y = parseInt(yStr, 10);
                    if (Number.isFinite(y) && entry && entry.dayCounts) ghYearCache.set(y, entry);
                }
            }
        }
    } catch (_) {}
}

function scheduleSaveDiskGitCache() {
    if (gitCacheSaveTimer) clearTimeout(gitCacheSaveTimer);
    gitCacheSaveTimer = setTimeout(() => {
        try {
            const reposObj = {};
            for (const [k, v] of repoLogCache.entries()) reposObj[k] = v;
            const yearData = {};
            for (const [y, v] of ghYearCache.entries()) yearData[String(y)] = v;
            const out = {
                v: 1,
                savedAt: Date.now(),
                repos: reposObj,
                gh: { ts: ghYearsListCache.ts, login: ghYearsListCache.login, years: ghYearsListCache.years, yearData }
            };
            fs.writeFileSync(GIT_CACHE_FILE, JSON.stringify(out), 'utf8');
        } catch (_) {}
    }, 500);
}

function getGlobalGitAuthor() {
    if (cachedGitAuthor !== null) return Promise.resolve(cachedGitAuthor);
    return new Promise((resolve) => {
        execFile('git', ['config', '--global', 'user.email'], { windowsHide: true, timeout: 4000 }, (err, stdout) => {
            const email = !err ? String(stdout || '').trim() : '';
            if (email) {
                cachedGitAuthor = email;
                return resolve(email);
            }
            execFile('git', ['config', '--global', 'user.name'], { windowsHide: true, timeout: 4000 }, (err2, stdout2) => {
                cachedGitAuthor = !err2 ? String(stdout2 || '').trim() : '';
                resolve(cachedGitAuthor);
            });
        });
    });
}

function getRepoGitFingerprint(repoPath) {
    let gitDir = path.join(repoPath, '.git');
    try {
        const st = fs.statSync(gitDir);
        if (st.isFile()) {
            const txt = fs.readFileSync(gitDir, 'utf8');
            const m = txt.match(/gitdir:\s*(.+)/i);
            if (m && m[1]) {
                gitDir = path.resolve(repoPath, m[1].trim());
            }
        }
    } catch (_) {
        return '';
    }
    let maxMtime = 0;
    const probe = (p) => {
        try {
            const mt = fs.statSync(p).mtimeMs || 0;
            if (mt > maxMtime) maxMtime = mt;
        } catch (_) {}
    };
    probe(path.join(gitDir, 'HEAD'));
    probe(path.join(gitDir, 'logs', 'HEAD'));
    probe(path.join(gitDir, 'packed-refs'));
    probe(path.join(gitDir, 'index'));
    const walkRefs = (dir, depth) => {
        if (depth > 3) return;
        try {
            const entries = fs.readdirSync(dir, { withFileTypes: true });
            for (const e of entries) {
                const full = path.join(dir, e.name);
                if (e.isDirectory()) walkRefs(full, depth + 1);
                else probe(full);
            }
        } catch (_) {}
    };
    walkRefs(path.join(gitDir, 'refs', 'heads'), 0);
    return String(Math.round(maxMtime));
}

function discoverGitRepos(rootsInput) {
    const rawList = Array.isArray(rootsInput) ? rootsInput : (rootsInput ? [rootsInput] : []);
    const seen = new Set();
    const repos = [];
    const addRepo = (dir) => {
        const key = process.platform === 'win32' ? dir.toLowerCase() : dir;
        if (seen.has(key)) return;
        seen.add(key);
        repos.push({ name: path.basename(dir) || dir, path: dir });
    };
    const walk = (dir, depth) => {
        if (!dir || depth > 2 || !fs.existsSync(dir)) return;
        try {
            if (fs.existsSync(path.join(dir, '.git'))) {
                addRepo(dir);
                return;
            }
            if (depth >= 2) return;
            const entries = fs.readdirSync(dir, { withFileTypes: true });
            for (const e of entries) {
                if (!e.isDirectory() || GIT_SKIP_DIRS.has(e.name) || e.name.startsWith('.')) continue;
                walk(path.join(dir, e.name), depth + 1);
            }
        } catch (_) {}
    };
    for (const raw of rawList) {
        const cleanDir = String(raw || '').trim().replace(/^"+|"+$/g, '');
        if (cleanDir) walk(cleanDir, 0);
    }
    return repos;
}

function runGitLogOnce(repoPath, authorFilter) {
    return new Promise((resolve) => {
        const args = ['log', '--all', '--date=short', '--format=%ad'];
        if (authorFilter) args.push(`--author=${authorFilter}`);
        execFile('git', args, { cwd: repoPath, windowsHide: true, timeout: 30000, maxBuffer: 16 * 1024 * 1024 }, (err, stdout) => {
            if (err) {
                // Empty repo with no commits exits non-zero; distinguish timeout/signal from empty repo
                if (err.killed || err.signal) return resolve({ ok: false, dates: [] });
                return resolve({ ok: true, dates: [] });
            }
            const lines = String(stdout || '').split(/\r?\n/).map((s) => s.trim()).filter((s) => /^\d{4}-\d{2}-\d{2}$/.test(s));
            resolve({ ok: true, dates: lines });
        });
    });
}

async function readRepoCommitDatesCached(repoPath, authorFilter, force = false) {
    const fp = getRepoGitFingerprint(repoPath);
    const key = `${process.platform === 'win32' ? repoPath.toLowerCase() : repoPath}::${authorFilter || '*'}`;
    const cached = repoLogCache.get(key);
    if (!force && cached && fp && cached.fp === fp) {
        return { dates: cached.dates, fromCache: true };
    }
    let res = await runGitLogOnce(repoPath, authorFilter);
    if (!res.ok) {
        // Retry once if git timed out under heavy load
        res = await runGitLogOnce(repoPath, authorFilter);
    }
    if (res.ok) {
        repoLogCache.set(key, { fp, dates: res.dates });
        scheduleSaveDiskGitCache();
        return { dates: res.dates, fromCache: false };
    }
    // On repeated timeout, keep previous cached dates rather than silently dropping the repo to 0
    return { dates: cached ? cached.dates : [], fromCache: Boolean(cached), timedOut: true };
}

function getAutoDiscoverRoots() {
    const home = os.homedir();
    const candidates = [
        path.join(home, 'Projects'),
        path.join(home, 'projects'),
        path.join(home, 'Documents', 'Projects'),
        path.join(home, 'Documents', 'GitHub'),
        path.join(home, 'dev'),
        path.join(home, 'code'),
        path.join(home, '.gemini', 'config', 'skills')
    ];
    if (process.platform === 'win32') {
        candidates.push('C:\\Projects', 'D:\\Projects', 'E:\\Projects', 'D:\\Dev', 'D:\\Code', 'D:\\Work');
    }
    const existing = [];
    const seen = new Set();
    for (const dir of candidates) {
        try {
            const key = process.platform === 'win32' ? dir.toLowerCase() : dir;
            if (!seen.has(key) && fs.existsSync(dir)) {
                seen.add(key);
                existing.push(dir);
            }
        } catch (_) {}
    }
    return existing;
}

const ghYearCache = new Map();
let ghYearsListCache = { ts: 0, login: '', years: null };
let lastGitScanParams = null;
let lastGitRepoFingerprints = new Map();
let lastGitDayKey = '';
let gitWatchTimer = null;
let gitWatchBusy = false;

function runGhGraphql(query) {
    return new Promise((resolve) => {
        execFile('gh', ['api', 'graphql', '-f', `query=${query}`], { windowsHide: true, timeout: 15000, maxBuffer: 8 * 1024 * 1024 }, (err, stdout) => {
            if (err || !stdout) return resolve(null);
            try {
                const parsed = JSON.parse(String(stdout));
                resolve(parsed && parsed.data ? parsed.data : null);
            } catch (_) {
                resolve(null);
            }
        });
    });
}

async function fetchGitHubCalendar(force = false) {
    const now = Date.now();
    const curYear = new Date().getFullYear();
    // Refresh years list at most once every 30 min (or on force)
    if (force || !ghYearsListCache.years || (now - ghYearsListCache.ts) > 30 * 60 * 1000) {
        const meta = await runGhGraphql('query { viewer { login contributionsCollection { contributionYears } } }');
        const v = meta && meta.viewer;
        const years = v && v.contributionsCollection && Array.isArray(v.contributionsCollection.contributionYears)
            ? v.contributionsCollection.contributionYears.filter(Number.isFinite)
            : null;
        if (!years || years.length === 0) {
            return ghYearsListCache.years ? buildGhCalendarAggregate() : null;
        }
        ghYearsListCache = { ts: now, login: v.login || '', years };
    }

    const yearsToFetch = ghYearsListCache.years.filter((y) => {
        const cached = ghYearCache.get(y);
        if (!cached) return true;
        // Completed past years never change — cache forever for daemon lifetime unless forced
        if (y < curYear && !force) return false;
        // Current year refreshes every 15 min (or on force)
        return force || (now - cached.ts) > 15 * 60 * 1000;
    });

    if (yearsToFetch.length > 0) {
        // Fetch ALL needed years in ONE single aliased GraphQL request (~2-3s total instead of N serial calls)
        const blocks = yearsToFetch.map((y) => {
            const from = `${y}-01-01T00:00:00Z`;
            const to = `${y}-12-31T23:59:59Z`;
            return `y${y}: contributionsCollection(from: "${from}", to: "${to}") { contributionCalendar { weeks { contributionDays { date contributionCount } } } }`;
        }).join(' ');
        const data = await runGhGraphql(`query { viewer { ${blocks} } }`);
        const viewer = data && data.viewer;
        if (viewer) {
            for (const y of yearsToFetch) {
                const weeks = viewer[`y${y}`]?.contributionCalendar?.weeks;
                if (!Array.isArray(weeks)) continue;
                const dayCounts = {};
                for (const wk of weeks) {
                    if (!wk || !Array.isArray(wk.contributionDays)) continue;
                    for (const d of wk.contributionDays) {
                        if (d && d.date && d.contributionCount > 0) {
                            dayCounts[d.date] = d.contributionCount;
                        }
                    }
                }
                ghYearCache.set(y, { ts: Date.now(), dayCounts });
            }
            scheduleSaveDiskGitCache();
        }
    }
    return buildGhCalendarAggregate();
}

function buildGhCalendarAggregate() {
    const days = {};
    let total = 0;
    for (const entry of ghYearCache.values()) {
        for (const [ymd, cnt] of Object.entries(entry.dayCounts)) {
            if (cnt > 0) {
                days[ymd] = Math.max(days[ymd] || 0, cnt);
            }
        }
    }
    for (const cnt of Object.values(days)) total += cnt;
    return { login: ghYearsListCache.login || '', days, total };
}

async function scanGitActivity(rootsInput, authorOnly = false, force = false, source = 'hybrid') {
    let cleanRoots = (Array.isArray(rootsInput) ? rootsInput : [])
        .map((r) => String(r || '').trim().replace(/^"+|"+$/g, ''))
        .filter(Boolean);
    if (cleanRoots.length === 0) {
        cleanRoots = getAutoDiscoverRoots();
    }
    const mode = (source === 'github' || source === 'local') ? source : 'hybrid';
    lastGitScanParams = { roots: cleanRoots, authorOnly: Boolean(authorOnly), source: mode };

    const needLocal = mode === 'hybrid' || mode === 'local';
    const needGh = mode === 'hybrid' || mode === 'github';

    const repos = needLocal ? discoverGitRepos(cleanRoots) : [];
    const authorFilter = (needLocal && authorOnly) ? await getGlobalGitAuthor() : '';

    // Run GitHub fetch (if needed) in parallel with local incremental mtime scan
    const ghPromise = needGh ? fetchGitHubCalendar(force) : Promise.resolve(null);

    const localDays = {};
    const repoTotals = {};
    let scannedLive = 0;
    const nextFingerprints = new Map();

    if (needLocal && repos.length > 0) {
        const BATCH = 4;
        for (let i = 0; i < repos.length; i += BATCH) {
            const slice = repos.slice(i, i + BATCH);
            const results = await Promise.all(slice.map((r) => {
                const fp = getRepoGitFingerprint(r.path);
                nextFingerprints.set(r.path, fp);
                return readRepoCommitDatesCached(r.path, authorFilter, force);
            }));
            for (let j = 0; j < slice.length; j++) {
                const repoName = slice[j].name;
                const { dates, fromCache } = results[j];
                if (!fromCache) scannedLive += 1;
                if (!dates.length) continue;
                repoTotals[repoName] = (repoTotals[repoName] || 0) + dates.length;
                for (const d of dates) {
                    if (!localDays[d]) localDays[d] = { total: 0, repos: {} };
                    localDays[d].total += 1;
                    localDays[d].repos[repoName] = (localDays[d].repos[repoName] || 0) + 1;
                }
            }
        }
        lastGitRepoFingerprints = nextFingerprints;
    }

    const ghData = await ghPromise;
    const ghActive = Boolean(ghData && ghData.total > 0);
    const days = {};
    const yearSet = new Set();
    let totalCommits = 0;

    if (mode === 'github' && ghActive) {
        for (const [d, cnt] of Object.entries(ghData.days)) {
            yearSet.add(parseInt(d.slice(0, 4), 10));
            days[d] = { total: cnt, repos: { [`GitHub (@${ghData.login || 'account'})`]: cnt } };
            totalCommits += cnt;
        }
    } else if (mode === 'hybrid' && ghActive) {
        const allDates = new Set([...Object.keys(ghData.days), ...Object.keys(localDays)]);
        for (const d of allDates) {
            yearSet.add(parseInt(d.slice(0, 4), 10));
            const ghCnt = ghData.days[d] || 0;
            const loc = localDays[d];
            const locCnt = loc ? loc.total : 0;
            const finalCnt = Math.max(ghCnt, locCnt);
            if (finalCnt <= 0) continue;
            const reposMap = loc ? { ...loc.repos } : {};
            if (ghCnt > locCnt) {
                reposMap['GitHub (other / PRs)'] = ghCnt - locCnt;
            }
            days[d] = { total: finalCnt, repos: reposMap };
            totalCommits += finalCnt;
        }
    } else {
        for (const [d, info] of Object.entries(localDays)) {
            yearSet.add(parseInt(d.slice(0, 4), 10));
            days[d] = info;
            totalCommits += info.total;
        }
    }

    const years = Array.from(yearSet).filter(Number.isFinite).sort((a, b) => b - a);
    const nowDt = new Date();
    lastGitDayKey = `${nowDt.getFullYear()}-${nowDt.getMonth() + 1}-${nowDt.getDate()}`;
    return {
        generatedAt: Date.now(),
        roots: cleanRoots,
        repoCount: repos.length,
        scannedLive,
        totalCommits,
        years,
        days,
        repoTotals,
        sourceUsed: ghActive ? (mode === 'github' ? 'github' : 'hybrid') : 'local',
        ghLogin: ghActive ? ghData.login : '',
        authorFilter: authorOnly ? authorFilter : ''
    };
}

function startGitLiveWatcher() {
    if (gitWatchTimer) clearInterval(gitWatchTimer);
    // Lightweight 8s .git mtime watcher (~3ms total across 80 repos, 0% CPU): pushes live updates on any commit
    gitWatchTimer = setInterval(async () => {
        if (gitWatchBusy || !lastGitScanParams || sessions.size === 0) return;
        const pageSessions = Array.from(sessions.values()).filter((s) => s.target && s.target.type === 'page' && s.ws && s.ws.readyState === 1);
        if (pageSessions.length === 0) return;

        const nowDt = new Date();
        const curDayKey = `${nowDt.getFullYear()}-${nowDt.getMonth() + 1}-${nowDt.getDate()}`;
        let changed = curDayKey !== lastGitDayKey;
        if (!changed && lastGitRepoFingerprints.size > 0) {
            for (const [repoPath, prevFp] of lastGitRepoFingerprints.entries()) {
                const curFp = getRepoGitFingerprint(repoPath);
                if (curFp && curFp !== prevFp) {
                    changed = true;
                    break;
                }
            }
        }
        if (!changed) return;

        gitWatchBusy = true;
        try {
            const p = lastGitScanParams;
            const res = await scanGitActivity(p.roots, p.authorOnly, false, p.source);
            log(`GitLivePush: ${res.repoCount} repo(s), ${res.totalCommits} commits (${res.scannedLive} updated, source=${res.sourceUsed})`);
            const expr = `window.__AGY_ON_GIT_PUSH__ && window.__AGY_ON_GIT_PUSH__(${JSON.stringify(res)})`;
            for (const s of pageSessions) {
                if (s.evalExpr) s.evalExpr(expr);
            }
        } catch (err) {
            log(`GitLivePush error: ${err.message}`);
        } finally {
            gitWatchBusy = false;
        }
    }, 8000);
}

function readImageAsDataUri(filePath) {
    try {
        if (!filePath || !fs.existsSync(filePath)) return '';
        const ext = path.extname(filePath).toLowerCase().replace('.', '');
        const mime = ext === 'jpg' || ext === 'jpeg' ? 'image/jpeg'
            : ext === 'png' ? 'image/png'
            : ext === 'webp' ? 'image/webp'
            : ext === 'gif' ? 'image/gif'
            : ext === 'avif' ? 'image/avif'
            : 'image/jpeg';
        const b64 = fs.readFileSync(filePath).toString('base64');
        return `data:${mime};base64,${b64}`;
    } catch (_) {
        return '';
    }
}

function pickFolderNative() {
    return new Promise((resolve) => {
        if (process.platform !== 'win32') return resolve('');
        const script = [
            'Add-Type -AssemblyName System.Windows.Forms',
            '[System.Windows.Forms.Application]::EnableVisualStyles()',
            '$owner = New-Object System.Windows.Forms.Form',
            '$owner.TopMost = $true',
            '$owner.ShowInTaskbar = $false',
            '$owner.StartPosition = "CenterScreen"',
            '$owner.Opacity = 0',
            '$owner.Size = New-Object System.Drawing.Size(1, 1)',
            '$owner.Show()',
            '$owner.Activate()',
            '$dlg = New-Object System.Windows.Forms.FolderBrowserDialog',
            '$dlg.Description = "Select Wallpaper Folder (Zero-Copy)"',
            '$dlg.UseDescriptionForTitle = $true',
            '$dlg.ShowNewFolderButton = $false',
            'if ($dlg.ShowDialog($owner) -eq [System.Windows.Forms.DialogResult]::OK) { Write-Output $dlg.SelectedPath }',
            '$owner.Close()',
            '$owner.Dispose()'
        ].join('; ');
        const ps = ['-NoProfile', '-STA', '-WindowStyle', 'Hidden', '-Command', script];
        execFile('powershell.exe', ps, { windowsHide: true, timeout: 120000 }, (err, stdout) => {
            if (err) {
                log(`pickFolderNative error: ${err.message}`);
                return resolve('');
            }
            resolve(String(stdout || '').trim());
        });
    });
}

if (typeof globalThis.WebSocket !== 'function') {
    console.error('[theme-daemon] Node.js >= 22 with built-in WebSocket is required.');
    process.exit(1);
}

const ROOT_DIR = path.resolve(__dirname, '..');
const PID_FILE = path.join(ROOT_DIR, 'daemon.pid');
const CONFIG_FILE = process.env.AGY_CONFIG_PATH || path.join(ROOT_DIR, 'theme_config.json');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const PAYLOAD_PATH = path.join(DIST_DIR, 'theme_payload.js');
const LOG_FILE = path.join(ROOT_DIR, 'daemon.log');
const DEFAULT_CONFIG = {};

function resolvePortFile() {
    if (process.env.AGY_PORT_FILE) {
        return process.env.AGY_PORT_FILE;
    }

    const home = os.homedir();
    let candidates;
    if (process.platform === 'win32') {
        const appData = process.env.APPDATA || path.join(home, 'AppData', 'Roaming');
        candidates = [
            path.join(appData, 'antigravity', 'DevToolsActivePort'),
            path.join(appData, 'Antigravity', 'DevToolsActivePort'),
        ];
    } else if (process.platform === 'darwin') {
        const appSupport = path.join(home, 'Library', 'Application Support');
        candidates = [
            path.join(appSupport, 'antigravity', 'DevToolsActivePort'),
            path.join(appSupport, 'Antigravity', 'DevToolsActivePort'),
        ];
    } else {
        const xdgConfig = process.env.XDG_CONFIG_HOME || path.join(home, '.config');
        candidates = [
            path.join(xdgConfig, 'antigravity', 'DevToolsActivePort'),
            path.join(xdgConfig, 'Antigravity', 'DevToolsActivePort'),
        ];
    }

    return candidates.find((p) => fs.existsSync(p)) || candidates[0];
}

function log(msg) {
    const line = `[${new Date().toISOString()}] ${msg}\n`;
    try {
        if (fs.existsSync(LOG_FILE) && fs.statSync(LOG_FILE).size > 512 * 1024) {
            fs.writeFileSync(LOG_FILE, '');
        }
        fs.appendFileSync(LOG_FILE, line);
    } catch (_) {}
    if (process.stdout.isTTY || process.env.AGY_DAEMON_STDOUT === '1') {
        process.stdout.write(line);
    }
}

function isPidAlive(pid) {
    try {
        process.kill(pid, 0);
        return true;
    } catch (_) {
        return false;
    }
}

function acquirePidLock() {
    if (fs.existsSync(PID_FILE)) {
        const existingPid = parseInt(fs.readFileSync(PID_FILE, 'utf8').trim(), 10);
        if (existingPid && existingPid !== process.pid && isPidAlive(existingPid)) {
            log(`Another daemon instance is already running (PID ${existingPid}). Exiting.`);
            process.exit(0);
        }
    }
    fs.writeFileSync(PID_FILE, String(process.pid), 'utf8');
}

function removePidLock() {
    try {
        if (fs.existsSync(PID_FILE)) {
            const pid = parseInt(fs.readFileSync(PID_FILE, 'utf8').trim(), 10);
            if (pid === process.pid) {
                fs.unlinkSync(PID_FILE);
            }
        }
    } catch (_) {}
}

function readConfig() {
    try {
        if (fs.existsSync(CONFIG_FILE)) {
            const parsed = JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf8'));
            if (parsed && typeof parsed === 'object') {
                return { ...DEFAULT_CONFIG, ...parsed };
            }
        }
    } catch (err) {
        log(`Failed reading theme_config.json: ${err.message}`);
    }
    return { ...DEFAULT_CONFIG };
}

function saveConfig(next) {
    try {
        const merged = { ...readConfig(), ...next };
        fs.writeFileSync(CONFIG_FILE, JSON.stringify(merged, null, 2), 'utf8');
        return merged;
    } catch (err) {
        log(`Failed saving theme_config.json: ${err.message}`);
        return null;
    }
}

let missingPayloadLogged = false;
function buildInjectedSource() {
    if (!fs.existsSync(PAYLOAD_PATH)) {
        if (!missingPayloadLogged) {
            log(`Payload not built yet (${PAYLOAD_PATH}). Run: python scripts/build_payload.py`);
            missingPayloadLogged = true;
        }
        return null;
    }
    missingPayloadLogged = false;

    const cfgJson = JSON.stringify(readConfig());
    const payloadCode = fs.readFileSync(PAYLOAD_PATH, 'utf8');
    return `window.__AGY_INITIAL_CONFIG__ = ${cfgJson};\n${payloadCode}`;
}

function getPortInfo() {
    const portFile = resolvePortFile();
    if (!fs.existsSync(portFile)) return null;
    const lines = fs
        .readFileSync(portFile, 'utf8')
        .trim()
        .split(/\r?\n/)
        .map((s) => s.trim())
        .filter(Boolean);
    const port = parseInt(lines[0], 10);
    if (!Number.isFinite(port) || port <= 0) return null;
    return { port, token: lines[1] || '' };
}

function fetchJson(url) {
    return new Promise((resolve, reject) => {
        const req = http.get(url, { timeout: 2000 }, (res) => {
            let body = '';
            res.on('data', (chunk) => {
                body += chunk;
            });
            res.on('end', () => {
                try {
                    resolve(JSON.parse(body));
                } catch (err) {
                    reject(err);
                }
            });
        });
        req.on('timeout', () => req.destroy(new Error('HTTP timeout')));
        req.on('error', reject);
    });
}

const sessions = new Map();
let lastPort = null;
let reloadTimer = null;

function createSession(target) {
    const ws = new globalThis.WebSocket(target.webSocketDebuggerUrl);
    let nextId = 1;
    const pending = new Map();
    const session = { id: target.id, ws, target };
    sessions.set(target.id, session);

    function send(method, params = {}) {
        return new Promise((resolve, reject) => {
            if (ws.readyState !== 1) {
                reject(new Error('WebSocket is not open'));
                return;
            }
            const id = nextId++;
            pending.set(id, { resolve, reject });
            ws.send(JSON.stringify({ id, method, params }));
        });
    }

    session.preloadScriptId = null;

    async function syncPreloadScript(src) {
        try {
            if (session.preloadScriptId) {
                await send('Page.removeScriptToEvaluateOnNewDocument', { identifier: session.preloadScriptId }).catch(() => {});
                session.preloadScriptId = null;
            }
            const res = await send('Page.addScriptToEvaluateOnNewDocument', { source: src });
            if (res && res.identifier) {
                session.preloadScriptId = res.identifier;
            }
        } catch (_) {}
    }

    session.evalExpr = (expression) => {
        send('Runtime.evaluate', { expression, awaitPromise: false }).catch(() => {});
    };

    session.reinject = async () => {
        const src = buildInjectedSource();
        if (!src) return;
        await syncPreloadScript(src);
        try {
            await send('Runtime.evaluate', { expression: src, awaitPromise: false });
        } catch (_) {}
    };

    ws.addEventListener('message', async (event) => {
        let msg;
        try {
            msg = JSON.parse(String(event.data));
        } catch (_) {
            return;
        }

        if (msg.id && pending.has(msg.id)) {
            const p = pending.get(msg.id);
            pending.delete(msg.id);
            if (msg.error) p.reject(new Error(msg.error.message || 'CDP error'));
            else p.resolve(msg.result);
            return;
        }

        if (msg.method === 'Runtime.bindingCalled' && msg.params && msg.params.name === 'agyThemeAction') {
            try {
                const req = JSON.parse(msg.params.payload || '{}');
                const reqId = req.reqId || '';
                const reply = async (data) => {
                    const expr = `window.__AGY_DAEMON_REPLY__ && window.__AGY_DAEMON_REPLY__(${JSON.stringify(reqId)}, ${JSON.stringify(data)})`;
                    await send('Runtime.evaluate', { expression: expr, awaitPromise: false }).catch(() => {});
                };
                if (req.action === 'pickFolder') {
                    log('ThemeAction: pickFolder');
                    const folder = await pickFolderNative();
                    const files = folder ? listFolderImages(folder) : [];
                    log(`ThemeAction: pickFolder -> ${folder || '(cancelled)'} (${files.length} images)`);
                    await reply({ folder, files });
                } else if (req.action === 'listFolder') {
                    const cleanDir = String(req.folder || '').trim().replace(/^"+|"+$/g, '');
                    const files = listFolderImages(cleanDir);
                    log(`ThemeAction: listFolder -> ${cleanDir} (${files.length} images)`);
                    await reply({ folder: cleanDir, files });
                } else if (req.action === 'listFolders') {
                    const res = listMultipleFoldersImages(req.folders || []);
                    log(`ThemeAction: listFolders -> ${res.folders.length} folder(s), ${res.files.length} images`);
                    await reply(res);
                } else if (req.action === 'scanGitActivity') {
                    const res = await scanGitActivity(req.roots || [], Boolean(req.authorOnly), Boolean(req.force), req.source || 'hybrid');
                    log(`ThemeAction: scanGitActivity -> ${res.repoCount} repo(s), ${res.totalCommits} commits (source=${res.sourceUsed})`);
                    await reply(res);
                } else if (req.action === 'readImage') {
                    const dataUrl = readImageAsDataUri(req.filePath || '');
                    await reply({ filePath: req.filePath || '', dataUrl });
                }
            } catch (err) {
                log(`ThemeAction error: ${err.message}`);
            }
            return;
        }

        if (msg.method === 'Runtime.bindingCalled' && msg.params && msg.params.name === 'agySaveThemeConfig') {
            try {
                const payload = JSON.parse(msg.params.payload || '{}');
                saveConfig(payload);
                for (const other of sessions.values()) {
                    if (other.id !== target.id) {
                        other.reinject();
                    }
                }
            } catch (err) {
                log(`Config binding error: ${err.message}`);
            }
            return;
        }

        if (msg.method === 'Page.frameNavigated' && msg.params && msg.params.frame && !msg.params.frame.parentId) {
            await session.reinject();
        }
    });

    ws.addEventListener('open', async () => {
        try {
            await send('Page.enable');
            await send('Runtime.enable');
            if (target.type === 'page') {
                try {
                    await send('Runtime.addBinding', { name: 'agySaveThemeConfig' });
                } catch (_) {}
                try {
                    await send('Runtime.addBinding', { name: 'agyThemeAction' });
                } catch (_) {}
            }

            const src = buildInjectedSource();
            if (src) {
                await syncPreloadScript(src);
                await send('Runtime.evaluate', { expression: src, awaitPromise: false });
            }
            log(`Attached target ${target.id} (${target.url})`);
        } catch (err) {
            log(`Attach error for ${target.id}: ${err.message}`);
        }
    });

    const cleanup = () => {
        for (const p of pending.values()) {
            p.reject(new Error('WebSocket closed'));
        }
        pending.clear();
        sessions.delete(target.id);
    };
    ws.addEventListener('close', cleanup);
    ws.addEventListener('error', cleanup);
}

let isScanning = false;
let scanTimer = null;
const SCAN_ACTIVE_MS = 2000;
const SCAN_IDLE_MS = 4000;

function scheduleNextScan(delayMs) {
    if (scanTimer) clearTimeout(scanTimer);
    scanTimer = setTimeout(scanPages, delayMs);
}

async function scanPages() {
    if (isScanning) return;
    isScanning = true;
    let nextDelay = SCAN_IDLE_MS;
    try {
    const info = getPortInfo();
    if (!info) return;
    nextDelay = SCAN_ACTIVE_MS;

    if (lastPort !== null && lastPort !== info.port) {
        for (const s of sessions.values()) {
            try {
                s.ws.close();
            } catch (_) {}
        }
        sessions.clear();
    }
    lastPort = info.port;

    let targets;
    try {
        targets = await fetchJson(`http://127.0.0.1:${info.port}/json`);
    } catch (_) {
        return;
    }
    if (!Array.isArray(targets)) return;

    const pages = targets.filter((t) => {
        if (!t || !t.webSocketDebuggerUrl) return false;
        const url = String(t.url || '');
        if (url.startsWith('devtools://') || url.startsWith('chrome-extension://')) return false;
        if (t.type === 'page') {
            return url.includes('127.0.0.1') || url.includes('workbench') || url.includes('launchpad');
        }
        if (t.type === 'iframe') {
            return url.startsWith('plugin://') || url.includes('127.0.0.1') || url.includes('localhost');
        }
        return false;
    });

    const liveIds = new Set(pages.map((p) => p.id));
    for (const [id, session] of sessions.entries()) {
        if (!liveIds.has(id)) {
            try {
                session.ws.close();
            } catch (_) {}
            sessions.delete(id);
        }
    }

    for (const page of pages) {
        if (!sessions.has(page.id)) {
            createSession(page);
        }
    }
    } finally {
        isScanning = false;
        scheduleNextScan(nextDelay);
    }
}

function watchPayload() {
    try {
        if (!fs.existsSync(DIST_DIR)) {
            fs.mkdirSync(DIST_DIR, { recursive: true });
        }
        fs.watch(DIST_DIR, (_eventType, filename) => {
            if (filename && filename !== 'theme_payload.js') return;
            clearTimeout(reloadTimer);
            reloadTimer = setTimeout(() => {
                log('Detected dist/theme_payload.js update; hot-reloading attached pages.');
                for (const s of sessions.values()) {
                    s.reinject();
                }
            }, 250);
        });
    } catch (err) {
        log(`fs.watch skipped: ${err.message}`);
    }
}

function shutdown(signal) {
    log(`Shutting down on ${signal}.`);
    if (scanTimer) clearTimeout(scanTimer);
    if (gitWatchTimer) clearInterval(gitWatchTimer);
    for (const s of sessions.values()) {
        try {
            s.ws.close();
        } catch (_) {}
    }
    sessions.clear();
    removePidLock();
    process.exit(0);
}

acquirePidLock();
process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('exit', removePidLock);

log(`Theme daemon started (PID ${process.pid}, platform=${process.platform}, portFile=${resolvePortFile()}).`);
loadDiskGitCache();
watchPayload();
startGitLiveWatcher();
scanPages();
