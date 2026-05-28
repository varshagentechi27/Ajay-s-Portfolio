document.addEventListener('DOMContentLoaded', () => {
  const getBallMetrics = (el) => {
    const rect = el.getBoundingClientRect();
    return {
      width: rect.width,
      height: rect.height,
      radius: rect.width / 2,
    };
  };

  const createBall = (el) => {
    const { width, height, radius } = getBallMetrics(el);
    const speed = (Math.random() * 1 + 0.8) * (window.innerWidth <= 768 ? 0.6 : 1);

    return {
      el,
      width,
      height,
      radius,
      x: Math.random() * (window.innerWidth - width),
      y: Math.random() * (window.innerHeight - height),
      vx: speed * (Math.random() < 0.5 ? -1 : 1),
      vy: speed * (Math.random() < 0.5 ? -1 : 1),
    };
  };

  const balls = Array.from(document.querySelectorAll('.gradient-ball')).map(createBall);

  if (!balls.length) return;

  const bounds = () => ({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  const collide = (a, b) => {
    const ax = a.x + a.radius;
    const ay = a.y + a.radius;
    const bx = b.x + b.radius;
    const by = b.y + b.radius;
    const dx = bx - ax;
    const dy = by - ay;
    const dist = Math.hypot(dx, dy);
    const minDist = a.radius + b.radius;
    if (dist === 0 || dist >= minDist) return;

    const nx = dx / dist;
    const ny = dy / dist;
    const overlap = minDist - dist;
    a.x -= nx * overlap * 0.5;
    a.y -= ny * overlap * 0.5;
    b.x += nx * overlap * 0.5;
    b.y += ny * overlap * 0.5;

    const aSpeed = a.vx * nx + a.vy * ny;
    const bSpeed = b.vx * nx + b.vy * ny;

    a.vx += (bSpeed - aSpeed) * nx;
    a.vy += (bSpeed - aSpeed) * ny;
    b.vx += (aSpeed - bSpeed) * nx;
    b.vy += (aSpeed - bSpeed) * ny;
  };

  const updateBall = (ball, { width, height }) => {
    ball.x += ball.vx;
    ball.y += ball.vy;

    if (ball.x <= 0) {
      ball.x = 0;
      ball.vx = Math.abs(ball.vx);
    } else if (ball.x + ball.width >= width) {
      ball.x = width - ball.width;
      ball.vx = -Math.abs(ball.vx);
    }

    if (ball.y <= 0) {
      ball.y = 0;
      ball.vy = Math.abs(ball.vy);
    } else if (ball.y + ball.height >= height) {
      ball.y = height - ball.height;
      ball.vy = -Math.abs(ball.vy);
    }

    ball.el.style.transform = `translate3d(${ball.x}px, ${ball.y}px, 0)`;
  };

  const animate = () => {
    const size = bounds();

    balls.forEach((ball) => updateBall(ball, size));
    for (let i = 0; i < balls.length; i += 1) {
      for (let j = i + 1; j < balls.length; j += 1) {
        collide(balls[i], balls[j]);
      }
    }

    requestAnimationFrame(animate);
  };

  window.addEventListener('resize', () => {
    const size = bounds();
    balls.forEach((ball) => {
      const metrics = getBallMetrics(ball.el);
      ball.width = metrics.width;
      ball.height = metrics.height;
      ball.radius = metrics.radius;
      ball.x = Math.max(0, Math.min(ball.x, size.width - ball.width));
      ball.y = Math.max(0, Math.min(ball.y, size.height - ball.height));
    });
  });

  const professionTyping = () => {
    const careers = ['Data Analyst', 'Product Engineer', 'Data Engineer'];
    const target = document.getElementById('typed-profession');
    let index = 0;
    let char = 0;
    let deleting = false;

    const step = () => {
      const current = careers[index];
      if (!deleting) {
        target.textContent = current.slice(0, char + 1);
        char += 1;
        if (char === current.length) {
          deleting = true;
          setTimeout(step, 1400);
          return;
        }
      } else {
        target.textContent = current.slice(0, char - 1);
        char -= 1;
        if (char === 0) {
          deleting = false;
          index = (index + 1) % careers.length;
        }
      }
      setTimeout(step, deleting ? 70 : 110);
    };

    step();
  };

  professionTyping();
  animate();
});
