import React, { useState } from "react";

// DrinkItems.jsx — animated 3D motion background that changes with active drink color

const products = [
  {
    id: "original",
    name: "Red Bull Energy Drink",
    short: "Red Bull",
    price: "$2.99",
    rating: 5,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRW7rn1ID2EA8g8FFYY1LgE6Q5Q-pVcBQdP2g&s",
    bg: "#1f3a8a",
    accent: "#3b82f6",
  },
  {
    id: "sugarfree",
    name: "Red Bull Sugarfree",
    short: "Sugarfree",
    price: "$2.99",
    rating: 5,
    img: "https://snackje.com/cdn/shop/files/Red-Bull-Sugarfree-White-Peach-250ml-SE.webp?v=1759763437",
    bg: "#d142a4",
    accent: "#f472b6",
  },
  {
    id: "zero",
    name: "Red Bull Zero",
    short: "Zero",
    price: "$2.99",
    rating: 5,
    img: "https://target.scene7.com/is/image/Target/GUEST_3ea10e6c-7b1c-45bc-beb0-742793739b31",
    bg: "#afdcdf",
    accent: "#67e8f9",
  },
  {
    id: "zero1",
    name: "Red Bull Zero1",
    short: "Zero",
    price: "$2.99",
    rating: 5,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKjCtJJaMICE3IgFSxS2GJGjmSsMuWodJNrQ&s",
    bg: "#db8c0c",
    accent: "#c86611",
  }
];

const Stars = ({ count = 5 }) => (
  <div style={{ color: "#fbbf24", fontSize: 12, letterSpacing: 1 }}>
    {"★".repeat(count)}
  </div>
);

// Inject keyframes once
const injectKeyframes = () => {
  if (typeof document === "undefined") return;
  if (document.getElementById("drink-bg-keyframes")) return;
  const style = document.createElement("style");
  style.id = "drink-bg-keyframes";
  style.innerHTML = `
    @keyframes blobFloat1 {
      0%   { transform: translate3d(-10%, -10%, 0) scale(1) rotate(0deg); }
      50%  { transform: translate3d(15%, 20%, 0) scale(1.25) rotate(180deg); }
      100% { transform: translate3d(-10%, -10%, 0) scale(1) rotate(360deg); }
    }
    @keyframes blobFloat2 {
      0%   { transform: translate3d(20%, 10%, 0) scale(1.1) rotate(0deg); }
      50%  { transform: translate3d(-15%, -20%, 0) scale(0.9) rotate(-180deg); }
      100% { transform: translate3d(20%, 10%, 0) scale(1.1) rotate(-360deg); }
    }
    @keyframes blobFloat3 {
      0%   { transform: translate3d(-20%, 15%, 0) scale(0.95) rotate(0deg); }
      50%  { transform: translate3d(25%, -15%, 0) scale(1.3) rotate(120deg); }
      100% { transform: translate3d(-20%, 15%, 0) scale(0.95) rotate(360deg); }
    }
    @keyframes gridShift {
      0%   { transform: perspective(800px) rotateX(60deg) translateY(0); }
      100% { transform: perspective(800px) rotateX(60deg) translateY(60px); }
    }
    @keyframes canFloat {
      0%, 100% { transform: translateY(0) rotate(-2deg); }
      50%      { transform: translateY(-18px) rotate(2deg); }
    }
  `;
  document.head.appendChild(style);
};

export default function DrinkItems() {
  const [active, setActive] = useState(products[0]);
  injectKeyframes();

  const getGradient = (color) =>
    `linear-gradient(135deg, ${color} 0%, #0f172a 80%)`;

  const styles = {
    page: {
      position: "relative",
      overflow: "hidden",
      minHeight: "100vh",
      background: getGradient(active.bg),
      transition: "background 0.8s ease-in-out",
      fontFamily: "'Inter', system-ui, sans-serif",
      color: "#fff",
      padding: "32px 48px",
      boxSizing: "border-box",
    },

    // 🌌 Animated background layer
    bgLayer: {
      position: "absolute",
      inset: 0,
      overflow: "hidden",
      pointerEvents: "none",
      zIndex: 0,
    },

    blob: (size, color, anim, delay, top, left, opacity = 0.55) => ({
      position: "absolute",
      top,
      left,
      width: size,
      height: size,
      borderRadius: "50%",
      background: `radial-gradient(circle at 30% 30%, ${color}, transparent 70%)`,
      filter: "blur(60px)",
      opacity,
      animation: `${anim} 14s ease-in-out infinite`,
      animationDelay: delay,
      transition: "background 0.8s ease-in-out",
      willChange: "transform",
    }),

    grid: {
      position: "absolute",
      bottom: "-20%",
      left: "-10%",
      width: "120%",
      height: "70%",
      backgroundImage: `linear-gradient(${active.accent}40 1px, transparent 1px), linear-gradient(90deg, ${active.accent}40 1px, transparent 1px)`,
      backgroundSize: "60px 60px",
      transformOrigin: "center top",
      animation: "gridShift 4s linear infinite",
      maskImage: "linear-gradient(to top, rgba(0,0,0,1), transparent)",
      WebkitMaskImage: "linear-gradient(to top, rgba(0,0,0,1), transparent)",
      transition: "background-image 0.8s ease-in-out",
    },

    content: { position: "relative", zIndex: 1 },

    main: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr 280px",
      gap: 32,
      alignItems: "center",
    },

    desc: { fontSize: 13, opacity: 0.85, maxWidth: 320, margin: "20px 0" },
    price: { fontSize: 36, fontWeight: 700, marginTop: 12 },

    shopBtn: {
      marginTop: 16,
      background: "#fff",
      color: "#1e3a8a",
      border: "none",
      padding: "12px 28px",
      borderRadius: 999,
      fontWeight: 700,
      cursor: "pointer",
      fontSize: 14,
    },

    canWrap: {
      position: "relative",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: 480,
    },

    can: {
      maxHeight: 460,
      filter: "drop-shadow(0 30px 40px rgba(0,0,0,0.5))",
      animation: "canFloat 5s ease-in-out infinite",
    },

    sideList: { display: "flex", flexDirection: "column", gap: 14 },

    card: (isActive, bg) => ({
      background: bg,
      borderRadius: 16,
      padding: 14,
      display: "flex",
      alignItems: "center",
      gap: 12,
      cursor: "pointer",
      border: isActive ? "2px solid #fff" : "2px solid transparent",
      boxShadow: "0 8px 20px rgba(0,0,0,0.25)",
      transform: isActive ? "scale(1.03)" : "scale(1)",
      transition: "transform .3s, border .3s, background .8s",
    }),

    cardImg: { width: 50, height: 80, objectFit: "contain" },
    cardName: { fontSize: 13, fontWeight: 700 },
    cardPrice: { fontSize: 13, opacity: 0.9 },

    footer: {
      marginTop: 40,
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    },

    socialBtns: { display: "flex", gap: 10 },
    iconBtn: {
      width: 36,
      height: 36,
      borderRadius: "50%",
      background: "rgba(255,255,255,0.15)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      fontSize: 14,
    },

    cta: { textAlign: "right" },
    learnMore: {
      marginTop: 6,
      fontSize: 13,
      fontWeight: 600,
      color: "#fbbf24",
      cursor: "pointer",
    },
  };

  return (
    <div style={styles.page}>
      {/* 🌈 Animated 3D motion background */}
      <div style={styles.bgLayer}>
        <div style={styles.blob(600, active.bg, "blobFloat1", "0s", "-15%", "-10%")} />
        <div style={styles.blob(500, active.accent, "blobFloat2", "-3s", "20%", "55%", 0.5)} />
        <div style={styles.blob(450, active.bg, "blobFloat3", "-6s", "55%", "10%", 0.45)} />
        <div style={styles.blob(380, active.accent, "blobFloat1", "-9s", "60%", "65%", 0.4)} />
        <div style={styles.grid} />
      </div>

      <div style={styles.content}>
        <section style={styles.main}>
          <div>
            <p style={styles.desc}>
              Red Bull is enjoyed worldwide by athletes, pros, students, and long
              distance travelers.
            </p>
            <div style={styles.price}>{active.price}</div>
            <button style={styles.shopBtn}>Shop Now →</button>
          </div>

          <div style={styles.canWrap}>
            <img
              key={active.id}
              src={active.img}
              alt={active.name}
              style={styles.can}
            />
          </div>

          <div style={styles.sideList}>
            {products.map((p) => (
              <div
                key={p.id}
                style={styles.card(active.id === p.id, p.bg)}
                onClick={() => setActive(p)}
              >
                <img src={p.img} alt={p.name} style={styles.cardImg} />
                <div>
                  <div style={styles.cardName}>{p.name}</div>
                  <Stars count={p.rating} />
                  <div style={styles.cardPrice}>{p.price}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <footer style={styles.footer}>
          <div>
            <div style={{ fontSize: 12, opacity: 0.7, marginBottom: 6 }}>
              Follow Us
            </div>
            <div style={styles.socialBtns}>
              <div style={styles.iconBtn}>f</div>
              <div style={styles.iconBtn}>t</div>
              <div style={styles.iconBtn}>in</div>
            </div>
          </div>

          <div style={styles.cta}>
            <div style={{ fontSize: 14, fontWeight: 600 }}>Ready to take off?</div>
            <div style={{ fontSize: 12, opacity: 0.7 }}>
              Red Bull gives you wings.
            </div>
            <div style={styles.learnMore}>Learn More →</div>
          </div>
        </footer>
      </div>
    </div>
  );
}
