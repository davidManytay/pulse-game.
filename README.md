
---

## 📱 Project Overview

**Pulse Game** is a mobile application built using React Native and Expo. It is designed as a rhythm-based timing game where players must interact with the screen in sync with visual pulses.

### 🎮 How to Play

**Objective:** Survive as long as possible by tapping in rhythm!

**Gameplay:**
- **Tap** when the ring closes on the heart
- **One miss** = Game Over (you only have ONE life!)
- The game gets faster as your score increases

**Timing Windows:**
| Rating | Description |
|--------|-------------|
| 🟣 **PERFECT** | Ring is 75-97% closed (2 points) |
| 🟢 **GOOD** | Ring is 60-100% closed (1 point) |
| 🔴 **MISS** | Too early or too late = Game Over |

**Controls:**
- 👆 Tap anywhere on screen (mobile)
- ⌨️ Press SPACEBAR (PC/Keyboard)

**Difficulty Progression:**
| Speed Level | Beat Interval |
|-------------|---------------|
| 🫀 STEADY | 1200ms+ |
| 💨 QUICK | 800-1000ms |
| 🔥 FAST | 650-800ms |
| ⚡ LIGHTNING | Under 650ms |

---

## 🧠 Project Reflection

### 1. What was your game idea?

The core idea behind Pulse was to create a **responsive, rhythm-based mobile experience** that tests player timing and reflexes. I wanted to build something visually clean but mechanically challenging—a game where success depends entirely on the player's ability to synchronize their taps with visual cues.

The inspiration came from classic rhythm games like Guitar Hero and Beat Saber, but I wanted to simplify the concept to its purest form: **one button, one life, one goal—survive**. The heart pulsing mechanic serves as both the visual anchor and the timing indicator, making the game instantly understandable while remaining difficult to master.

By using **React Native with Expo**, I aimed to prove that cross-platform tools could handle low-latency game logic without sacrificing performance. The goal was also to keep the final application size small and efficient, ensuring it could run smoothly on a wide range of Android devices without requiring heavy resources.

### 2. What was the most difficult part to implement?

The most challenging part was **Configuration and Deployment**. Despite having working game code, I encountered several technical hurdles that almost prevented the project from being completed:

- **Git Permissions**: I kept receiving "Permission Denied" errors when trying to push from my local terminal. This was frustrating because the code was ready but couldn't be uploaded. After checking my SSH keys and repository access settings, I discovered the issue was related to authentication tokens that had expired.

- **Repository Synchronization**: I encountered the dreaded "Repository not found" error multiple times. This was caused by URL syntax issues—my remote URL was incorrectly formatted. I had to carefully reconstruct the git remote URL to match the correct GitHub format.

- **Concurrency Locks**: Sometimes Git processes were interrupted, leaving an `index.lock` file that blocked any further operations. I had to learn how to safely remove this file without corrupting the repository.

Solving these issues required a deep dive into terminal management, Git internals, and repository settings. It was a valuable lesson that deployment and configuration are just as important as writing the code itself.

### 3. What would you improve with more time?

If I had additional time to work on this project, I would focus on two major areas:

- **Enhanced Feedback**: I would add haptic (vibration) feedback using expo-haptics to provide tactile responses when players hit the timing window correctly. More fluid animations and particle effects would also make the game feel more polished and rewarding. I could also add sound effects for different rating levels (PERFECT, GOOD, MISS).

- **CI/CD Pipeline**: I would set up automated builds using GitHub Actions or EAS (Expo Application Services) so that every code "push" automatically generates a new .apk release. This would ensure high availability and make testing much easier. Implementing a proper continuous integration workflow would also allow for automated testing before each deployment.

Overall, this project taught me the importance of planning for deployment from the beginning, not as an afterthought.

---

## 🛠️ Technical Stack

| Category | Technology |
|----------|------------|
| Framework | React Native / Expo |
| Language | JavaScript |
| Version Control | Git & GitHub |
| Platform | Android (via APK) |

---

## 📲 Installation Instructions

1. Go to the **Releases** section on this GitHub page.
2. Download `PulseGame_v1_David.apk`.
3. Transfer the file to your Android device.
4. Enable **"Install from Unknown Sources"** in your phone settings and install the app.

---

## 🔧 Development

```bash
# Install dependencies
npm install

# Start development server
npm start

# Run on Android
npm run android
```

---

