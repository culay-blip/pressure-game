"use client";

import { useEffect, useRef } from "react";

type GameState = "start" | "playing" | "gameover";

export default function GamePage() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;

    canvas.width = 400;
    canvas.height = 600;

    // ===== GAME STATE =====
    let state: GameState = "start";

    // ===== BIRD =====
    let birdY = 300;
    let birdVelocity = 0;
    const gravity = 0.5;
    const jump = -8;

    // ===== PIPES =====
    let pipes: { x: number; gapY: number }[] = [];
    let frame = 0;

    // ===== SCORE =====
    let score = 0;
    let highScore = Number(localStorage.getItem("flappy-highscore") || 0);

    const resetGame = () => {
      birdY = 300;
      birdVelocity = 0;
      pipes = [];
      score = 0;
      frame = 0;
      state = "playing";
    };

    // ===== DRAW =====
    const drawBird = () => {
      ctx.fillStyle = "yellow";
      ctx.beginPath();
      ctx.arc(80, birdY, 12, 0, Math.PI * 2);
      ctx.fill();
    };

    const drawPipes = () => {
      ctx.fillStyle = "lime";
      pipes.forEach((p) => {
        ctx.fillRect(p.x, 0, 40, p.gapY);
        ctx.fillRect(p.x, p.gapY + 140, 40, canvas.height);
      });
    };

    const drawTextCenter = (text: string, y: number, size = 24) => {
      ctx.fillStyle = "white";
      ctx.font = `${size}px monospace`;
      ctx.textAlign = "center";
      ctx.fillText(text, canvas.width / 2, y);
    };

    // ===== UPDATE =====
    const update = () => {
      if (state !== "playing") return;

      birdVelocity += gravity;
      birdY += birdVelocity;

      if (frame % 100 === 0) {
        pipes.push({
          x: canvas.width,
          gapY: 80 + Math.random() * 260,
        });
      }

      pipes.forEach((p) => {
        p.x -= 2;

        // Collision
        if (
          p.x < 120 &&
          p.x + 40 > 60 &&
          (birdY < p.gapY || birdY > p.gapY + 140)
        ) {
          endGame();
        }

        // Score
        if (p.x === 60) score++;
      });

      pipes = pipes.filter((p) => p.x > -50);

      if (birdY > canvas.height || birdY < 0) {
        endGame();
      }
    };

    const endGame = () => {
      state = "gameover";
      if (score > highScore) {
        highScore = score;
        localStorage.setItem("flappy-highscore", String(highScore));
      }
    };

    // ===== DRAW LOOP =====
    const draw = () => {
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (state === "start") {
        drawTextCenter("🐤 FLAPPY BIRD", 220, 32);
        drawTextCenter("Click / Space to Start", 280, 20);
        drawTextCenter(`High Score: ${highScore}`, 330, 18);
        return;
      }

      drawBird();
      drawPipes();

      ctx.fillStyle = "white";
      ctx.font = "18px monospace";
      ctx.textAlign = "left";
      ctx.fillText(`Score: ${score}`, 16, 30);
      ctx.fillText(`Best: ${highScore}`, 16, 55);

      if (state === "gameover") {
        drawTextCenter("💀 GAME OVER", 260, 28);
        drawTextCenter("Click / Space to Restart", 310, 18);
      }
    };

    const loop = () => {
      frame++;
      update();
      draw();
      requestAnimationFrame(loop);
    };

    // ===== INPUT =====
    const handleAction = () => {
      if (state === "start") {
        resetGame();
      } else if (state === "playing") {
        birdVelocity = jump;
      } else if (state === "gameover") {
        resetGame();
      }
    };

    window.addEventListener("keydown", (e) => {
      if (e.code === "Space") handleAction();
    });

    canvas.addEventListener("click", handleAction);

    loop();

    return () => {
      canvas.removeEventListener("click", handleAction);
    };
  }, []);

  return (
    <div style={{ padding: 24 }}>
      <h1>🎮 Game</h1>
      <canvas
        ref={canvasRef}
        style={{
          border: "2px solid #333",
          marginTop: 12,
          cursor: "pointer",
        }}
      />
    </div>
  );
}