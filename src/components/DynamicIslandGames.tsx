import { useCallback, useEffect, useRef, useState } from 'react';

export type IslandGameId = 'runner' | 'snake' | 'pong';

interface DynamicIslandGamesProps {
  game: IslandGameId;
}

const GRID_W = 42;
const GRID_H = 16;

function readBestScore(game: IslandGameId): number {
  try {
    const raw = window.localStorage.getItem(`abid_island_best_${game}`);
    const parsed = raw ? Number(raw) : 0;
    return Number.isFinite(parsed) ? parsed : 0;
  } catch {
    return 0;
  }
}

function saveBestScore(game: IslandGameId, value: number) {
  try {
    window.localStorage.setItem(`abid_island_best_${game}`, String(value));
  } catch {
    // Ignore storage quota / privacy restrictions
  }
}

export function DynamicIslandGames({ game }: DynamicIslandGamesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(() => readBestScore(game));
  const [gameOver, setGameOver] = useState(false);
  const [isActive, setIsActive] = useState(true);
  const [runSeed, setRunSeed] = useState(0);

  // Mutable game refs to avoid React re-renders on every tick
  const runnerRef = useRef({
    y: 12, // ground baseline at row 12
    vy: 0,
    onGround: true,
    tick: 0,
    score: 0,
    obstacles: [{ x: 34, color: '#78b872', tall: false }],
  });

  const snakeRef = useRef({
    body: [
      { x: 14, y: 8 },
      { x: 13, y: 8 },
      { x: 12, y: 8 },
      { x: 11, y: 8 },
    ],
    dir: { x: 1, y: 0 },
    nextDir: { x: 1, y: 0 },
    food: { x: 28, y: 8 },
    score: 0,
  });

  const pongRef = useRef({
    playerY: 6,
    aiY: 6,
    ballX: 21,
    ballY: 8,
    vx: 1,
    vy: 0.65,
    score: 0,
  });

  const gameRef = useRef(game);
  const isActiveRef = useRef(isActive);
  const gameOverRef = useRef(gameOver);
  const bestScoreRef = useRef(bestScore);

  useEffect(() => {
    gameRef.current = game;
  }, [game]);

  useEffect(() => {
    isActiveRef.current = isActive;
  }, [isActive]);

  useEffect(() => {
    gameOverRef.current = gameOver;
  }, [gameOver]);

  useEffect(() => {
    bestScoreRef.current = bestScore;
  }, [bestScore]);

  const resetGameState = useCallback((targetGame: IslandGameId) => {
    if (targetGame === 'runner') {
      runnerRef.current = {
        y: 12,
        vy: 0,
        onGround: true,
        tick: 0,
        score: 0,
        obstacles: [{ x: 36, color: '#78b872', tall: false }],
      };
    } else if (targetGame === 'snake') {
      snakeRef.current = {
        body: [
          { x: 14, y: 8 },
          { x: 13, y: 8 },
          { x: 12, y: 8 },
          { x: 11, y: 8 },
        ],
        dir: { x: 1, y: 0 },
        nextDir: { x: 1, y: 0 },
        food: { x: 29, y: 8 },
        score: 0,
      };
    } else {
      pongRef.current = {
        playerY: 6,
        aiY: 6,
        ballX: 21,
        ballY: 8,
        vx: 1,
        vy: 0.6,
        score: 0,
      };
    }
    setScore(0);
    setBestScore(readBestScore(targetGame));
    setGameOver(false);
    setIsActive(true);
    setRunSeed((s) => s + 1);
  }, []);

  const triggerJump = useCallback(() => {
    if (gameOverRef.current) {
      resetGameState('runner');
      return;
    }
    const r = runnerRef.current;
    if (r.onGround) {
      r.vy = -1.72;
      r.onGround = false;
    }
  }, [resetGameState]);

  const setSnakeDir = useCallback(
    (dx: number, dy: number) => {
      if (gameOverRef.current) {
        resetGameState('snake');
        return;
      }
      const s = snakeRef.current;
      // Disallow 180-degree reversal
      if (s.dir.x === -dx && s.dir.y === -dy) return;
      s.nextDir = { x: dx, y: dy };
    },
    [resetGameState],
  );

  const movePongPaddle = useCallback(
    (dy: number) => {
      if (gameOverRef.current) {
        resetGameState('pong');
        return;
      }
      const p = pongRef.current;
      p.playerY = Math.max(1, Math.min(GRID_H - 5, p.playerY + dy));
    },
    [resetGameState],
  );

  // Keyboard controls while game is open
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const targetTag = (event.target as HTMLElement | null)?.tagName;
      if (targetTag === 'INPUT' || targetTag === 'TEXTAREA' || targetTag === 'SELECT') return;

      const key = event.key;
      const curGame = gameRef.current;

      if (curGame === 'runner') {
        if (key === ' ' || key === 'ArrowUp' || key === 'w' || key === 'W') {
          event.preventDefault();
          triggerJump();
        }
      } else if (curGame === 'snake') {
        if (key === 'ArrowUp' || key === 'w' || key === 'W') {
          event.preventDefault();
          setSnakeDir(0, -1);
        } else if (key === 'ArrowDown' || key === 's' || key === 'S') {
          event.preventDefault();
          setSnakeDir(0, 1);
        } else if (key === 'ArrowLeft' || key === 'a' || key === 'A') {
          event.preventDefault();
          setSnakeDir(-1, 0);
        } else if (key === 'ArrowRight' || key === 'd' || key === 'D') {
          event.preventDefault();
          setSnakeDir(1, 0);
        }
      } else if (curGame === 'pong') {
        if (key === 'ArrowUp' || key === 'w' || key === 'W') {
          event.preventDefault();
          movePongPaddle(-2);
        } else if (key === 'ArrowDown' || key === 's' || key === 'S') {
          event.preventDefault();
          movePongPaddle(2);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [movePongPaddle, setSnakeDir, triggerJump]);

  // Main LED matrix game loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = 236;
    const height = 84;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = '100%';
    canvas.style.height = 'auto';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cellW = width / GRID_W;
    const cellH = height / GRID_H;
    const dotRadius = 1.65;

    const drawDot = (col: number, row: number, color: string) => {
      const c = Math.round(col);
      const r = Math.round(row);
      if (c < 0 || c >= GRID_W || r < 0 || r >= GRID_H) return;
      ctx.beginPath();
      ctx.arc((c + 0.5) * cellW, (r + 0.5) * cellH, dotRadius, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
    };

    const drawBackdropGrid = () => {
      ctx.fillStyle = '#030305';
      ctx.fillRect(0, 0, width, height);
      for (let r = 0; r < GRID_H; r++) {
        for (let c = 0; c < GRID_W; c++) {
          drawDot(c, r, 'rgba(255, 255, 255, 0.045)');
        }
      }
    };

    const recordScore = (nextScore: number, targetGame: IslandGameId) => {
      setScore(nextScore);
      if (nextScore > bestScoreRef.current) {
        bestScoreRef.current = nextScore;
        setBestScore(nextScore);
        saveBestScore(targetGame, nextScore);
      }
    };

    const renderScene = () => {
      drawBackdropGrid();

      if (game === 'runner') {
        const r = runnerRef.current;
        // Scrolling ground dashes
        for (let c = 0; c < GRID_W; c++) {
          if ((c + r.tick) % 2 === 0) {
            const isPebble = (c + r.tick) % 14 === 4;
            drawDot(c, 14, isPebble ? '#de6c34' : 'rgba(255,255,255,0.45)');
          }
        }

        // Obstacles
        for (const obs of r.obstacles) {
          const ox = Math.round(obs.x);
          drawDot(ox, 13, obs.color);
          drawDot(ox, 12, obs.color);
          drawDot(ox - 1, 12, obs.color);
          drawDot(ox + 1, 12, obs.color);
          if (obs.tall) {
            drawDot(ox, 11, obs.color);
          }
        }

        // White pixel runner dog
        const py = Math.round(r.y);
        const stride = r.tick % 2;
        const bodyDots: [number, number][] = [
          [7, py - 2],
          [8, py - 1],
          [9, py - 1],
          [10, py - 1],
          [11, py - 1],
          [12, py - 1],
          [13, py - 1],
          [8, py],
          [9, py],
          [10, py],
          [11, py],
          [12, py],
          [12, py - 2],
          [13, py - 2],
          [12, py - 3],
          [13, py - 3],
          [14, py - 3],
          [13, py - 4],
        ];
        for (const [bx, by] of bodyDots) {
          drawDot(bx, by, gameOverRef.current ? '#f26b36' : '#ffffff');
        }
        const legDots: [number, number][] =
          !r.onGround
            ? [
                [8, py + 1],
                [12, py + 1],
              ]
            : stride === 0
              ? [
                  [8, py + 1],
                  [13, py + 1],
                ]
              : [
                  [9, py + 1],
                  [11, py + 1],
                ];
        for (const [lx, ly] of legDots) {
          drawDot(lx, ly, gameOverRef.current ? '#f26b36' : '#ffffff');
        }
      } else if (game === 'snake') {
        const s = snakeRef.current;
        // Food dot (neon lime)
        drawDot(s.food.x, s.food.y, '#bdf71b');
        // Snake segments
        s.body.forEach((seg, idx) => {
          drawDot(
            seg.x,
            seg.y,
            gameOverRef.current ? '#f26b36' : idx === 0 ? '#ffffff' : 'rgba(255,255,255,0.72)',
          );
        });
      } else {
        const p = pongRef.current;
        // Center dashed net
        for (let r = 1; r < GRID_H - 1; r += 2) {
          drawDot(Math.floor(GRID_W / 2), r, 'rgba(255,255,255,0.18)');
        }
        // Player left paddle (white)
        for (let k = 0; k < 4; k++) {
          drawDot(2, Math.round(p.playerY) + k, '#ffffff');
        }
        // AI right paddle (orange)
        for (let k = 0; k < 4; k++) {
          drawDot(GRID_W - 3, Math.round(p.aiY) + k, '#f26b36');
        }
        // Ball (neon lime)
        drawDot(p.ballX, p.ballY, gameOverRef.current ? '#f26b36' : '#bdf71b');
      }
    };

    const stepMs = game === 'snake' ? 115 : game === 'runner' ? 88 : 55;
    let rafId = 0;
    let lastStep = performance.now();

    renderScene();

    const loop = (now: number) => {
      if (isActiveRef.current && !gameOverRef.current && now - lastStep >= stepMs) {
        lastStep = now;

        if (game === 'runner') {
          const r = runnerRef.current;
          r.tick += 1;
          if (!r.onGround) {
            r.y += r.vy;
            r.vy += 0.3;
            if (r.y >= 12) {
              r.y = 12;
              r.vy = 0;
              r.onGround = true;
            }
          }

          const speed = Math.min(1.55, 0.92 + r.score * 0.015);
          r.obstacles.forEach((o) => {
            o.x -= speed;
          });
          r.obstacles = r.obstacles.filter((o) => o.x >= -2);

          const lastX = r.obstacles.length > 0 ? r.obstacles[r.obstacles.length - 1].x : 0;
          if (lastX < GRID_W - (15 + Math.floor(Math.random() * 11))) {
            r.obstacles.push({
              x: GRID_W + 1,
              color: Math.random() > 0.38 ? '#78b872' : '#de6c34',
              tall: Math.random() > 0.65,
            });
          }

          // Collision check around runner torso/feet (cols 8..13, row py+1)
          const py = Math.round(r.y);
          const hit = r.obstacles.some((o) => {
            const ox = Math.round(o.x);
            const topRow = o.tall ? 11 : 12;
            const overlapsX = ox >= 8 && ox <= 13;
            const overlapsY = py + 1 >= topRow;
            return overlapsX && overlapsY;
          });

          if (hit) {
            gameOverRef.current = true;
            setGameOver(true);
          } else {
            r.score += 1;
            if (r.tick % 2 === 0) {
              recordScore(Math.floor(r.score / 2), 'runner');
            }
          }
        } else if (game === 'snake') {
          const s = snakeRef.current;
          s.dir = s.nextDir;
          const head = s.body[0];
          const nx = (head.x + s.dir.x + GRID_W) % GRID_W;
          const ny = (head.y + s.dir.y + GRID_H) % GRID_H;

          const ateFood = nx === s.food.x && ny === s.food.y;
          const tailCheckLimit = ateFood ? s.body.length : s.body.length - 1;
          const selfHit = s.body.slice(0, tailCheckLimit).some((b) => b.x === nx && b.y === ny);

          if (selfHit) {
            gameOverRef.current = true;
            setGameOver(true);
          } else {
            const nextBody = [{ x: nx, y: ny }, ...s.body];
            if (!ateFood) {
              nextBody.pop();
            } else {
              s.score += 10;
              recordScore(s.score, 'snake');
              let fx = Math.floor(Math.random() * GRID_W);
              let fy = Math.floor(Math.random() * GRID_H);
              while (nextBody.some((b) => b.x === fx && b.y === fy)) {
                fx = (fx + 3) % GRID_W;
                fy = (fy + 2) % GRID_H;
              }
              s.food = { x: fx, y: fy };
            }
            s.body = nextBody;
          }
        } else {
          const p = pongRef.current;
          p.ballX += p.vx;
          p.ballY += p.vy;

          if (p.ballY <= 0.5) {
            p.ballY = 0.5;
            p.vy = Math.abs(p.vy);
          } else if (p.ballY >= GRID_H - 1.5) {
            p.ballY = GRID_H - 1.5;
            p.vy = -Math.abs(p.vy);
          }

          // AI tracking
          const aiCenter = p.aiY + 1.5;
          if (p.ballY > aiCenter + 0.6) p.aiY = Math.min(GRID_H - 5, p.aiY + 0.55);
          if (p.ballY < aiCenter - 0.6) p.aiY = Math.max(1, p.aiY - 0.55);

          // Player paddle bounce (x ~ 2..3)
          if (p.vx < 0 && p.ballX <= 3.2 && p.ballX >= 1.8) {
            if (p.ballY >= p.playerY - 0.6 && p.ballY <= p.playerY + 4.1) {
              p.ballX = 3.2;
              p.vx = Math.min(1.45, Math.abs(p.vx) + 0.04);
              const offset = (p.ballY - (p.playerY + 1.5)) * 0.28;
              p.vy = Math.max(-1.1, Math.min(1.1, p.vy + offset));
              p.score += 1;
              recordScore(p.score, 'pong');
            }
          }

          // AI paddle bounce
          if (p.vx > 0 && p.ballX >= GRID_W - 4.2 && p.ballX <= GRID_W - 2.6) {
            if (p.ballY >= p.aiY - 0.8 && p.ballY <= p.aiY + 4.3) {
              p.ballX = GRID_W - 4.2;
              p.vx = -Math.abs(p.vx);
            }
          }

          // Missed on player or AI side
          if (p.ballX < 0) {
            gameOverRef.current = true;
            setGameOver(true);
          } else if (p.ballX > GRID_W - 1) {
            p.score += 3;
            recordScore(p.score, 'pong');
            p.ballX = GRID_W / 2;
            p.ballY = GRID_H / 2;
            p.vx = -1;
          }
        }
      }

      renderScene();
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [game, runSeed]);

  const handleCanvasTap = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (game === 'runner') {
      triggerJump();
      return;
    }
    if (game === 'pong') {
      if (gameOverRef.current) {
        resetGameState('pong');
        return;
      }
      const rect = event.currentTarget.getBoundingClientRect();
      const relY = ((event.clientY - rect.top) / rect.height) * GRID_H;
      pongRef.current.playerY = Math.max(1, Math.min(GRID_H - 5, relY - 1.5));
    }
  };

  return (
    <div className="island-game-wrap">
      <div className="island-game-hud">
        <span>SCORE {String(score).padStart(3, '0')}</span>
        <span>BEST {String(bestScore).padStart(3, '0')}</span>
        <button
          type="button"
          className="island-hud-btn"
          onClick={() => setIsActive((a) => !a)}
        >
          {gameOver ? 'ENDED' : isActive ? 'PAUSE' : 'RESUME'}
        </button>
      </div>

      <div className="island-game-screen">
        <canvas
          ref={canvasRef}
          className="island-game-canvas"
          onPointerDown={handleCanvasTap}
          aria-label={`${game} dot-matrix mini-game`}
        />

        {gameOver && (
          <div className="island-gameover-overlay">
            <span className="island-gameover-title">GAME OVER · {score}</span>
            <button
              type="button"
              className="island-action-chip island-action-cta"
              onClick={() => resetGameState(game)}
            >
              PLAY AGAIN
            </button>
          </div>
        )}
      </div>

      {/* Tactile Mobile & Mouse Controls */}
      {game === 'runner' && (
        <div className="island-game-controls">
          <button type="button" className="island-ctrl-btn island-ctrl-wide" onClick={triggerJump}>
            JUMP (SPACE / TAP)
          </button>
        </div>
      )}

      {game === 'snake' && (
        <div className="island-game-controls island-dpad-row">
          <button
            type="button"
            className="island-ctrl-btn"
            aria-label="Move left"
            onClick={() => setSnakeDir(-1, 0)}
          >
            ◀
          </button>
          <button
            type="button"
            className="island-ctrl-btn"
            aria-label="Move up"
            onClick={() => setSnakeDir(0, -1)}
          >
            ▲
          </button>
          <button
            type="button"
            className="island-ctrl-btn"
            aria-label="Move down"
            onClick={() => setSnakeDir(0, 1)}
          >
            ▼
          </button>
          <button
            type="button"
            className="island-ctrl-btn"
            aria-label="Move right"
            onClick={() => setSnakeDir(1, 0)}
          >
            ▶
          </button>
        </div>
      )}

      {game === 'pong' && (
        <div className="island-game-controls">
          <button
            type="button"
            className="island-ctrl-btn island-ctrl-half"
            onClick={() => movePongPaddle(-2)}
          >
            ▲ UP
          </button>
          <button
            type="button"
            className="island-ctrl-btn island-ctrl-half"
            onClick={() => movePongPaddle(2)}
          >
            ▼ DOWN
          </button>
        </div>
      )}
    </div>
  );
}
